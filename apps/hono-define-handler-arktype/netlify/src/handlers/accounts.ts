import { Hono } from 'hono'
import {
  getAccountsAccountIdEnvHandler,
  postAccountsAccountIdEnvHandler,
  getAccountsAccountIdEnvKeyHandler,
  putAccountsAccountIdEnvKeyHandler,
  deleteAccountsAccountIdEnvKeyHandler,
  patchAccountsAccountIdEnvKeyHandler,
  deleteAccountsAccountIdEnvKeyValueIdHandler,
  getAccountsTypesHandler,
  getAccountsHandler,
  postAccountsHandler,
  getAccountsAccountIdHandler,
  putAccountsAccountIdHandler,
  deleteAccountsAccountIdHandler,
  getAccountsAccountIdAuditHandler,
  getAccountsAccountIdAiGatewayTokenHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts/:account_id/env',
    getAccountsAccountIdEnvHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:account_id/env',
    postAccountsAccountIdEnvHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id/env/:key',
    getAccountsAccountIdEnvKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:account_id/env/:key',
    putAccountsAccountIdEnvKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:account_id/env/:key',
    deleteAccountsAccountIdEnvKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounts/:account_id/env/:key',
    patchAccountsAccountIdEnvKeyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:account_id/env/:key/value/:id',
    deleteAccountsAccountIdEnvKeyValueIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/types',
    getAccountsTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts',
    getAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id',
    getAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:account_id',
    putAccountsAccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:account_id',
    deleteAccountsAccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id/audit',
    getAccountsAccountIdAuditHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:account_id/ai-gateway/token',
    getAccountsAccountIdAiGatewayTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
