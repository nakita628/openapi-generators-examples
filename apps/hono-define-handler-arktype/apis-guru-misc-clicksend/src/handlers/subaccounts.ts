import { Hono } from 'hono'
import {
  getSubaccountsHandler,
  postSubaccountsHandler,
  getSubaccountsSubaccountIdHandler,
  putSubaccountsSubaccountIdHandler,
  deleteSubaccountsSubaccountIdHandler,
  putSubaccountsSubaccountIdRegenApiKeyHandler,
} from '../routes'

export const subaccountsHandler = new Hono()
  .get(
    '/subaccounts',
    getSubaccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/subaccounts',
    postSubaccountsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/subaccounts/:subaccount_id',
    getSubaccountsSubaccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subaccounts/:subaccount_id',
    putSubaccountsSubaccountIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/subaccounts/:subaccount_id',
    deleteSubaccountsSubaccountIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/subaccounts/:subaccount_id/regen-api-key',
    putSubaccountsSubaccountIdRegenApiKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
