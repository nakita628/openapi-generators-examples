import { Hono } from 'hono'
import {
  getBlocklistIdentifiersHandler,
  postBlocklistIdentifiersHandler,
  deleteBlocklistIdentifiersIdentifierIdHandler,
} from '../routes'

export const blocklistIdentifiersHandler = new Hono()
  .get(
    '/blocklist_identifiers',
    getBlocklistIdentifiersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/blocklist_identifiers',
    postBlocklistIdentifiersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/blocklist_identifiers/:identifier_id',
    deleteBlocklistIdentifiersIdentifierIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
