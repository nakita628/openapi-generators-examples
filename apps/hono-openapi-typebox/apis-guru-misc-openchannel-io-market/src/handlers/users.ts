import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserSchema, UserPagesSchema } from '../components'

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

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of users',
      tags: ['users : Find and modify users '],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String()),
          sort: Type.Optional(Type.String()),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Return a single user',
      tags: ['users : Find and modify users '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
      },
      summary: "Updates a single user or adds the user if they don't exist",
      tags: ['users : Find and modify users '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: { description: 'OK' },
      },
      summary: 'Removes a single user',
      tags: ['users : Find and modify users '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates user fields',
      tags: ['users : Find and modify users '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
