import { Hono } from 'hono'
import {
  deleteIndexerDeleteIdxNameHandler,
  getIndexerStorageHandler,
  getIndexerStatusHandler,
} from '../routes'

export const indexerHandler = new Hono()
  .delete(
    '/indexer/delete/:idx_name',
    deleteIndexerDeleteIdxNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexer/storage',
    getIndexerStorageHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/indexer/status',
    getIndexerStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
