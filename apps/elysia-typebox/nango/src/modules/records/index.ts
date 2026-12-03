import { Elysia } from 'elysia'
import { StdErrorSchema } from '../../components/schemas'
import { RecordsModel } from './model'

export const records = new Elysia()
  .model({ StdError: StdErrorSchema })
  .get('/records', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RecordsModel.getRecordsQuery,
    headers: RecordsModel.getRecordsHeaders,
    response: { 200: RecordsModel.getRecordsResponse200, 400: 'StdError', 401: 'StdError' },
    detail: {
      tags: [],
      summary: 'Get synced records',
      description: 'Returns data synced with Nango Sync',
      operationId: 'getRecords',
    },
  })
  .patch('/records/prune', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RecordsModel.patchRecordsPruneHeaders,
    body: RecordsModel.patchRecordsPruneBody,
    response: { 200: RecordsModel.patchRecordsPruneResponse200, 400: 'StdError', 401: 'StdError' },
    detail: {
      tags: [],
      summary: 'Prune records',
      description:
        'Prunes synced records for a given connection and model using cursor-based pagination.\n\n**What is pruning:**\nPruning empties the record payload while preserving the record metadata.\n\n**Cursor behavior:**\nRecords are pruned up to and including the specified cursor.',
      operationId: 'patchRecordsPrune',
    },
  })
