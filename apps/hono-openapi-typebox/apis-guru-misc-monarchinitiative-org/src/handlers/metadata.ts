import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const metadataHandler = new Hono().get(
  '/metadata/datasets',
  describeRoute({
    operationId: 'get_metadata_for_datasets',
    responses: { '200': { description: 'Success' } },
    summary: 'Get metadata for all datasets from SciGraph',
    tags: ['metadata'],
  }),
  (c) => { throw new Error('Not implemented') },
)
