import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DogSchema, CatSchema } from '../components'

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

export const petsHandler = new Hono().patch(
  '/pets',
  describeRoute({
    summary: 'oneOf request with a nested allOf',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([CatSchema, Type.Object({ pet_type: Type.Literal('Cat') })]),
        Type.Intersect([DogSchema, Type.Object({ pet_type: Type.Literal('Dog') })]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
