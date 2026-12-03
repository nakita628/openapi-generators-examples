import { Hono } from 'hono'
import {
  getBankAccountsHandler,
  postBankAccountsHandler,
  getBankAccountsIdHandler,
  putBankAccountsIdHandler,
  patchBankAccountsIdHandler,
  postBankAccountsIdDeactivationHandler,
} from '../routes'

export const bankAccountsHandler = new Hono()
  .get(
    '/bank-accounts',
    getBankAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank-accounts',
    postBankAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/bank-accounts/:id',
    getBankAccountsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/bank-accounts/:id',
    putBankAccountsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/bank-accounts/:id',
    patchBankAccountsIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/bank-accounts/:id/deactivation',
    postBankAccountsIdDeactivationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
