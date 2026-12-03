import { Hono } from 'hono'
import {
  getCollaborationWhitelistEntriesHandler,
  postCollaborationWhitelistEntriesHandler,
  getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler,
  deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler,
} from '../routes'

export const collaborationWhitelistEntriesHandler = new Hono()
  .get(
    '/collaboration_whitelist_entries',
    getCollaborationWhitelistEntriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/collaboration_whitelist_entries',
    postCollaborationWhitelistEntriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    getCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/collaboration_whitelist_entries/:collaboration_whitelist_entry_id',
    deleteCollaborationWhitelistEntriesCollaborationWhitelistEntryIdHandler(
      async (c, { param }) => { throw new Error('Not implemented') },
    ),
  )
