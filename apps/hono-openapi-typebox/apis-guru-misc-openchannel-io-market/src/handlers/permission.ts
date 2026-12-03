import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AccessSchema } from '../components'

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

export const permissionHandler = new Hono()
  .get(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The access is not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AccessSchema)) } },
          description: 'OK',
        },
      },
      summary: "Returns permission that allows the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - App not found' },
        default: {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(AccessSchema)) } },
          description: 'OK',
        },
      },
      summary: "Adds permission to allow the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          userId: Type.String(),
          date: Type.Optional(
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
          ip: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission/apps/:appId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The access is not found' },
      },
      summary: "Removes permission that allows the app to access this user's data",
      tags: ['permission : Add and remove permissions '],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
