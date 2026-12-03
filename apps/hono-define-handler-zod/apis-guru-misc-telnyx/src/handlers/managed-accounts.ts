import { Hono } from 'hono'
import {
  getManagedAccountsHandler,
  postManagedAccountsHandler,
  getManagedAccountsIdHandler,
  postManagedAccountsIdActionsDisableHandler,
  postManagedAccountsIdActionsEnableHandler,
} from '../routes'

export const managedAccountsHandler = new Hono()
  .get(
    '/managed_accounts',
    getManagedAccountsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed_accounts',
    postManagedAccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/managed_accounts/:id',
    getManagedAccountsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed_accounts/:id/actions/disable',
    postManagedAccountsIdActionsDisableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/managed_accounts/:id/actions/enable',
    postManagedAccountsIdActionsEnableHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
