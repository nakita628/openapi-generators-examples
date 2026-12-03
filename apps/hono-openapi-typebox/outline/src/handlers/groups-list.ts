import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  GroupSchema,
  PolicySchema,
  GroupMembershipSchema,
  UnauthorizedResponse,
  UnauthenticatedResponse,
  RateLimitedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const groupsListHandler = new Hono().post(
  '/groups.list',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all groups',
    description:
      'List all groups in the workspace. Groups are used to organize users and manage permissions for collections.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(
                    Type.Object({
                      groups: Type.Optional(Type.Array(GroupSchema)),
                      groupMemberships: Type.Optional(
                        Type.Array(GroupMembershipSchema, {
                          description:
                            'A preview of memberships in the group, note that this is not all memberships which can be queried from `groups.memberships`.',
                        }),
                      ),
                    }),
                  ),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                  pagination: Type.Optional(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsList',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          userId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to groups including a specific user',
            }),
          ),
          externalId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to groups matching an external ID',
            }),
          ),
          query: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Filter to groups matching a search query',
            }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
