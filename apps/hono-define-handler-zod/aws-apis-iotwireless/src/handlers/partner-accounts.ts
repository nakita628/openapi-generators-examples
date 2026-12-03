import { Hono } from 'hono'
import {
  getPartnerAccountsHandler,
  postPartnerAccountsHandler,
  getPartnerAccountsPartnerAccountIdPartnerTypeHandler,
  deletePartnerAccountsPartnerAccountIdPartnerTypeHandler,
  patchPartnerAccountsPartnerAccountIdPartnerTypeHandler,
} from '../routes'

export const partnerAccountsHandler = new Hono()
  .get(
    '/partner-accounts',
    getPartnerAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/partner-accounts',
    postPartnerAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/partner-accounts/:PartnerAccountId#partnerType',
    getPartnerAccountsPartnerAccountIdPartnerTypeHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/partner-accounts/:PartnerAccountId#partnerType',
    deletePartnerAccountsPartnerAccountIdPartnerTypeHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .patch(
    '/partner-accounts/:PartnerAccountId#partnerType',
    patchPartnerAccountsPartnerAccountIdPartnerTypeHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
