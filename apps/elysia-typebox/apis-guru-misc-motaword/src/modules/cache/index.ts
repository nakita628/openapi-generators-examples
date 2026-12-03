import { Elysia } from 'elysia'
import { OperationStatusSchema, OperationStatusEnumSchema } from '../../components/schemas'
import { CacheModel } from './model'

export const cache = new Elysia()
  .model({ OperationStatus: OperationStatusSchema, OperationStatusEnum: OperationStatusEnumSchema })
  .delete('/cache/:key', ({ params }) => { throw new Error('Not implemented') }, {
    params: CacheModel.deleteCacheParams,
    response: { 200: 'OperationStatus' },
    detail: { tags: [], summary: 'Clear cache by key', operationId: 'deleteCache' },
  })
