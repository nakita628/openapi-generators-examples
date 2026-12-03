import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const nestedTestHandler = new Hono().put(
  '/nestedTest',
  describeRoute({ responses: { '200': { description: 'OK' } } }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        foo: Type.Optional(Type.String()),
        arr: Type.Optional(
          Type.Array(
            Type.Array(
              Type.Array(
                Type.Array(
                  Type.Array(Type.Array(Type.Array(Type.Array(Type.Array(Type.String()))))),
                ),
              ),
            ),
          ),
        ),
        obj: Type.Optional(
          Type.Object({
            ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
              Type.Optional(
                Type.Object({
                  fooa: Type.Optional(
                    Type.Object({
                      'foob:': Type.Optional(Type.Object({ fooc: Type.Optional(Type.String()) })),
                    }),
                  ),
                }),
              ),
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
