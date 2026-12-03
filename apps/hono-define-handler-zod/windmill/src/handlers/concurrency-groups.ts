import { Hono } from 'hono'
import {
  getConcurrencyGroupsListHandler,
  deleteConcurrencyGroupsPruneConcurrencyIdHandler,
  getConcurrencyGroupsIdKeyHandler,
  getConcurrencyGroupsIdKeyStatusHandler,
} from '../routes'

export const concurrencyGroupsHandler = new Hono()
  .get(
    '/concurrency_groups/list',
    getConcurrencyGroupsListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/concurrency_groups/prune/:concurrency_id',
    deleteConcurrencyGroupsPruneConcurrencyIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/concurrency_groups/:id/key',
    getConcurrencyGroupsIdKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/concurrency_groups/:id/key_status',
    getConcurrencyGroupsIdKeyStatusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
