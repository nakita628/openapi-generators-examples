import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SequenceFeatureSchema } from '../components'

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

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  describeRoute({
    operationId: 'get_features_within_resource',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(SequenceFeatureSchema))),
          },
        },
        description: 'Success',
      },
    },
    summary: 'Returns list of matches',
    tags: ['genome/features'],
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        build: Type.String(),
        reference: Type.String(),
        begin: Type.String(),
        end: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
