import { Hono } from 'hono'
import {
  postReadCoreAsyncBatchAnalyzeHandler,
  getReadOperationsOperationIdHandler,
} from '../routes'

export const readHandler = new Hono()
  .post(
    '/read/core/asyncBatchAnalyze',
    postReadCoreAsyncBatchAnalyzeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/read/operations/:operationId',
    getReadOperationsOperationIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
