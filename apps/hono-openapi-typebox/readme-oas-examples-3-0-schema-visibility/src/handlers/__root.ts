import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const rootHandler = new Hono().post(
  '/',
  describeRoute({
    description:
      'This operation has a `requestBody` with a `readOnly` and a `writeOnly` property, as well as a response with the same. `writeOnly` properties should show up in the form and `readOnly` properties should show up in response examples.',
    responses: {
      '200': {
        description: '',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  id: Type.Optional(Type.String()),
                  propWithReadOnly: Type.Optional(Type.String({ readOnly: true })),
                  propWithWriteOnly: Type.Optional(Type.String({ writeOnly: true })),
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        id: Type.Optional(Type.String()),
        propWithReadOnly: Type.Optional(Type.String({ readOnly: true })),
        propWithWriteOnly: Type.Optional(Type.String({ writeOnly: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
