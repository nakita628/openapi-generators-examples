import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  OptionOneNoDiscSchema,
  OptionTwoNoDiscSchema,
  OptionThreeNoDiscSchema,
} from '../components'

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

export const mappingWithDuplicateSchemasHandler = new Hono().patch(
  '/mapping-with-duplicate-schemas',
  describeRoute({
    summary: 'Handle a schema with duplicate mapping schemas',
    description:
      'Render a schema with a discriminator, where the mapping reuses a schema more than once.\n> **Note:** the discriminator is `discrimValue`, not `discrim`.',
    responses: { '201': { description: 'OK' } },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Union([
        Type.Intersect([
          OptionOneNoDiscSchema,
          Type.Object({
            discrimValue: Type.Union([
              Type.Literal('oneA'),
              Type.Literal('oneB'),
              Type.Literal('oneC'),
            ]),
          }),
        ]),
        Type.Intersect([
          OptionTwoNoDiscSchema,
          Type.Object({ discrimValue: Type.Union([Type.Literal('twoA'), Type.Literal('twoB')]) }),
        ]),
        Type.Intersect([
          OptionThreeNoDiscSchema,
          Type.Object({ discrimValue: Type.Literal('three') }),
        ]),
      ]),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
