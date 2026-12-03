import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  UserSchema,
  GroupMembershipSchema,
  ValidationResponse,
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

export const groupsMembershipsHandler = new Hono().post(
  '/groups.memberships',
  describeRoute({
    tags: ['Groups'],
    summary: 'List all group members',
    description: 'List and filter all the members in a group.',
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
                      users: Type.Optional(Type.Array(UserSchema)),
                      groupMemberships: Type.Optional(Type.Array(GroupMembershipSchema)),
                    }),
                  ),
                  pagination: Type.Optional(PaginationSchema),
                }),
              ),
            ),
          },
        },
      },
      '400': ValidationResponse,
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'groupsMemberships',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        Type.Object({
          id: Type.String({
            description: 'Group id',
            examples: ['a32c2ee6-fbde-4654-841b-0eabdc71b812'],
          }),
          query: Type.Optional(
            Type.String({ description: 'Filter memberships by user names', examples: ['jenny'] }),
          ),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
