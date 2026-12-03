import { Elysia, t } from 'elysia'
import { MetadataModel } from './model'

export const metadata = new Elysia().get('/metadata/datasets', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['metadata'],
    summary: 'Get metadata for all datasets from SciGraph',
    operationId: 'get_metadata_for_datasets',
  },
})
