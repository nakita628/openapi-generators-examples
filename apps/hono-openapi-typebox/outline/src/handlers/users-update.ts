import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UserSchema,
  PolicySchema,
  NotFoundResponse,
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

export const usersUpdateHandler = new Hono().post(
  '/users.update',
  describeRoute({
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Update a users name or avatar. If no `id` is passed then the user associated with the authentication will be updated by default.',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  data: Type.Optional(UserSchema),
                  policies: Type.Optional(Type.Array(PolicySchema)),
                }),
              ),
            ),
          },
        },
      },
      '401': UnauthenticatedResponse,
      '403': UnauthorizedResponse,
      '404': NotFoundResponse,
      '429': RateLimitedResponse,
    },
    operationId: 'usersUpdate',
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        name: Type.Optional(Type.String({ maxLength: 255 })),
        language: Type.Optional(Type.String()),
        avatarUrl: Type.Optional(Type.String({ format: 'uri' })),
        preferences: Type.Optional(
          Type.Object(
            {
              sidebarSectionOrder: Type.Optional(
                Type.Array(
                  Type.Union([
                    Type.Literal('starred'),
                    Type.Literal('shared'),
                    Type.Literal('collections'),
                  ]),
                  {
                    description:
                      'The order in which the top-level sections appear in the sidebar of the app UI.',
                  },
                ),
              ),
            },
            {
              description:
                'User-level preference flags. Only the fields supplied are updated; existing values for other preferences are preserved.',
            },
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
