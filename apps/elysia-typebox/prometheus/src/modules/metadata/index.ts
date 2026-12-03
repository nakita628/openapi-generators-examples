import { Elysia } from 'elysia'
import { ErrorSchema, MetadataSchema, MetadataOutputBodySchema } from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({
    Error: ErrorSchema,
    Metadata: MetadataSchema,
    MetadataOutputBody: MetadataOutputBodySchema,
  })
  .get('/metadata', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetadataModel.getMetadataQuery,
    response: { 200: 'MetadataOutputBody', default: 'Error' },
    detail: { tags: ['metadata'], summary: 'Get metadata', operationId: 'get-metadata' },
  })
