import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, MetadataQueryIndicesSchema } from '../components'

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

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  describeRoute({
    description: 'Retrieves the metadata query indices for a given scope and template key.',
    operationId: 'get_metadata_query_indices',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(MetadataQueryIndicesSchema)) },
        },
        description: 'Returns a collection of metadata query indices for scope and template key.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'Returns an error when any of the parameters are not in a valid format.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'Returns an error when the scope and template combination cannot be found.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'List metadata query indices',
    tags: ['Search'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        scope: Type.Union([Type.Literal('global'), Type.Literal('enterprise')]),
        template_key: Type.String(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
