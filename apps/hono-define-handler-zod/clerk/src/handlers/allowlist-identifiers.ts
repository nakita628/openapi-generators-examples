import { Hono } from 'hono'
import {
  getAllowlistIdentifiersHandler,
  postAllowlistIdentifiersHandler,
  deleteAllowlistIdentifiersIdentifierIdHandler,
} from '../routes'

export const allowlistIdentifiersHandler = new Hono()
  .get(
    '/allowlist_identifiers',
    getAllowlistIdentifiersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/allowlist_identifiers',
    postAllowlistIdentifiersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/allowlist_identifiers/:identifier_id',
    deleteAllowlistIdentifiersIdentifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
