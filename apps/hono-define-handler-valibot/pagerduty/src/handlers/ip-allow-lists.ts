import { Hono } from 'hono'
import {
  getIpAllowListsHandler,
  postIpAllowListsHandler,
  getIpAllowListsIdHandler,
  putIpAllowListsIdHandler,
  deleteIpAllowListsIdHandler,
  getIpAllowListsIdAuditRecordsHandler,
} from '../routes'

export const ipAllowListsHandler = new Hono()
  .get(
    '/ip_allow_lists',
    getIpAllowListsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ip_allow_lists',
    postIpAllowListsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip_allow_lists/:id',
    getIpAllowListsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ip_allow_lists/:id',
    putIpAllowListsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ip_allow_lists/:id',
    deleteIpAllowListsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ip_allow_lists/:id/audit/records',
    getIpAllowListsIdAuditRecordsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
