import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { UserAccountSchema, UserAccountPagesSchema } from '../components'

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

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserAccountPagesSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of userAccounts',
      tags: ['userAccounts : Find and modify user accounts '],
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
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer account is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userAccountId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: "Updates the user account or adds the user account if it doesn't exist",
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userAccountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          email: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { description: 'OK' },
      },
      summary: 'Removes the user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userAccountId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User account is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(UserAccountSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Updates the user account fields',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userAccountId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          email: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          customData: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
