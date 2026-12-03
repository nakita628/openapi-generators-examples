import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PaginationSchema,
  SortingSchema,
  UserFilterSchema,
  UserSchema,
  UserRoleSchema,
  PolicySchema,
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

export const usersListHandler = new Hono().post(
  '/users.list',
  describeRoute({
    tags: ['Users'],
    summary: 'List all users',
    description: 'List and filter all the users in the workspace',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(Type.Array(UserSchema)),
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
    operationId: 'usersList',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Intersect([
        PaginationSchema,
        SortingSchema,
        Type.Object({
          query: Type.Optional(Type.String({ examples: ['jane'] })),
          filters: Type.Optional(
            Type.Array(UserFilterSchema, {
              description:
                'Structured filter expression, evaluated as an AND of top-level entries. Cannot be combined with the deprecated `emails`, `role` or `filter` parameters.',
            }),
          ),
          emails: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'Array of emails. Deprecated – prefer the `filters` parameter with an `email` field and the `in` operator.',
              examples: [['jane.crandall@mail.com', 'prudence.crandall@mail.com']],
              deprecated: true,
            }),
          ),
          filter: Type.Optional(
            Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('invited'),
                Type.Literal('active'),
                Type.Literal('suspended'),
              ],
              {
                description:
                  'The status to filter by. Deprecated – prefer the `filters` parameter (for example filter on `suspendedAt` or `lastActiveAt`).',
                deprecated: true,
              },
            ),
          ),
          role: Type.Optional(UserRoleSchema),
        }),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
