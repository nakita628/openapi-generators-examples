import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { GcsImportSchema, S3ImportSchema } from '../components'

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

export const improperDiscriminatorPlacementHandler = new Hono().patch(
  '/improper-discriminator-placement',
  describeRoute({
    operationId: 'oneOfWithImproperlyPlacedDiscriminator',
    summary: 'oneOf with a discriminator that is referencing a property up a level',
    description:
      "This operation has a `discriminator` that's in reference to a property a level above it. **This is an improper use of discriminators.** Though this is improper, in this case we should ignore the discriminator instead of failing to render the operation.",
    tags: ['Quirks'],
    responses: { '200': { description: 'OK' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        connector_type: Type.Optional(
          Type.Union([Type.Literal('s3Import'), Type.Literal('gcsImport')]),
        ),
        connector_properties: Type.Optional(
          Type.Union([
            Type.Intersect([
              GcsImportSchema,
              Type.Object({ connector_type: Type.Literal('gcsImport') }),
            ]),
            Type.Intersect([
              S3ImportSchema,
              Type.Object({ connector_type: Type.Literal('s3Import') }),
            ]),
          ]),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
