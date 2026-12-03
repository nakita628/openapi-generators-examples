import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DogNoDiscSchema, CatNoDiscSchema } from '../components'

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

export const oneofAllofTopLevelDiscHandler = new Hono().patch(
  '/oneof-allof-top-level-disc',
  describeRoute({
    summary: 'oneOf request with a nested allOf and top level discriminator',
    description:
      'This operation has a `oneOf`, with a discriminator, but its `oneOf` contents contain an `allOf` where that discriminator `propertyName` is in reference to.',
    responses: { '200': { description: 'Updated' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([CatNoDiscSchema, Type.Object({ pet_type: Type.Literal('CatNoDisc') })]),
        Type.Intersect([DogNoDiscSchema, Type.Object({ pet_type: Type.Literal('DogNoDisc') })]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
