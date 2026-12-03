import { Hono } from 'hono'
import {
  postVirtualBankAccountsVirtualBankAccountIdDeleteLocalHandler,
  postVirtualBankAccountsVirtualBankAccountIdDeleteHandler,
  getVirtualBankAccountsHandler,
  postVirtualBankAccountsHandler,
  getVirtualBankAccountsVirtualBankAccountIdHandler,
  postVirtualBankAccountsCreateUsingPermanentTokenHandler,
} from '../routes'

export const virtualBankAccountsHandler = new Hono()
  .post(
    '/virtual_bank_accounts/:virtual-bank-account-id/delete_local',
    postVirtualBankAccountsVirtualBankAccountIdDeleteLocalHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/virtual_bank_accounts/:virtual-bank-account-id/delete',
    postVirtualBankAccountsVirtualBankAccountIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtual_bank_accounts',
    getVirtualBankAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtual_bank_accounts',
    postVirtualBankAccountsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/virtual_bank_accounts/:virtual-bank-account-id',
    getVirtualBankAccountsVirtualBankAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/virtual_bank_accounts/create_using_permanent_token',
    postVirtualBankAccountsCreateUsingPermanentTokenHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
