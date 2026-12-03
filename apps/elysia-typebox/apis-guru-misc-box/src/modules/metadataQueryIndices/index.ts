import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  MetadataQueryIndexSchema,
  MetadataQueryIndicesSchema,
} from '../../components/schemas'
import { MetadataQueryIndicesModel } from './model'

export const metadataQueryIndices = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    MetadataQueryIndex: MetadataQueryIndexSchema,
    MetadataQueryIndices: MetadataQueryIndicesSchema,
  })
  .get('/metadata_query_indices', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataQueryIndicesModel.get_metadata_query_indicesQuery,
    response: {
      200: 'MetadataQueryIndices',
      400: 'ClientError',
      404: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Search'],
      summary: 'List metadata query indices',
      description: 'Retrieves the metadata query indices for a given scope and template key.',
      operationId: 'get_metadata_query_indices',
    },
  })
