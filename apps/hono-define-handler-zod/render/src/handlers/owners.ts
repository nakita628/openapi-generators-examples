import { Hono } from 'hono'
import {
  deleteOwnersOwnerIdMembersUserIdHandler,
  patchOwnersOwnerIdMembersUserIdHandler,
  getOwnersHandler,
  getOwnersOwnerIdHandler,
  getOwnersOwnerIdMembersHandler,
  getOwnersOwnerIdAuditLogsHandler,
} from '../routes'

export const ownersHandler = new Hono()
  .delete(
    '/owners/:ownerId/members/:userId',
    deleteOwnersOwnerIdMembersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/owners/:ownerId/members/:userId',
    patchOwnersOwnerIdMembersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owners',
    getOwnersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owners/:ownerId',
    getOwnersOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owners/:ownerId/members',
    getOwnersOwnerIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/owners/:ownerId/audit-logs',
    getOwnersOwnerIdAuditLogsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
