import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ClientErrorSchema, MetadataQueryIndicesSchema } from '../components'

export const metadataQueryIndicesHandler = new Hono().get(
  '/metadata_query_indices',
  describeRoute({
    description: 'Retrieves the metadata query indices for a given scope and template key.',
    operationId: 'get_metadata_query_indices',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(MetadataQueryIndicesSchema)),
          },
        },
        description: 'Returns a collection of metadata query indices for scope and template key.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'Returns an error when any of the parameters are not in a valid format.',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'Returns an error when the scope and template combination cannot be found.',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
        },
        description: 'An unexpected client error.',
      },
    },
    summary: 'List metadata query indices',
    tags: ['Search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        scope: Schema.Literals(['global', 'enterprise']),
        template_key: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
