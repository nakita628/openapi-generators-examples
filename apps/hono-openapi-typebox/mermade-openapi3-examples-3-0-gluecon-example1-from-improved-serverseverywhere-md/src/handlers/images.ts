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

export const imagesHandler = new Hono()
  .get(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/images/:filename',
    describeRoute({ responses: { '200': { description: 'Ok' } } }),
    validator('param', toStandardSchemaV1(Type.Object({ filename: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
