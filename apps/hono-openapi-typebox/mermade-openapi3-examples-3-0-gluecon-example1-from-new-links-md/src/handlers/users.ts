import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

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
    '/users/:username',
    describeRoute({
      responses: {
        '200': {
          description: 'A representation of a user',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.Optional(Type.Integer()),
                    firstname: Type.Optional(Type.String()),
                    lastname: Type.Optional(Type.String()),
                  }),
                ),
              ),
              example: { id: 243, firstname: 'Reginald', lastname: 'McDougall' },
            },
          },
          links: {
            userPhotoLink: {
              operationId: 'getPhoto',
              parameters: { userid: '$response.body#/id' },
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ username: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userid/photo',
    describeRoute({
      operationId: 'getPhoto',
      responses: { '200': { description: 'A photo image', content: { 'image/jpeg': {} } } },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          userid: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
