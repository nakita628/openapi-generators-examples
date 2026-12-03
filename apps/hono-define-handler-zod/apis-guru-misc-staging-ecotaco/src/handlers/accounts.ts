import { Hono } from 'hono'
import {
  getAccountsHandler,
  putAccountsHandler,
  postAccountsHandler,
  postAccountsPasswordHandler,
  getAccountsPaymentMethodsHandler,
  postAccountsSettingsHandler,
  postAccountsSignInHandler,
  putAccountsUpdatePasswordHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    getAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts',
    putAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/password',
    postAccountsPasswordHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/payment_methods',
    getAccountsPaymentMethodsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/settings',
    postAccountsSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/sign_in',
    postAccountsSignInHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/update_password',
    putAccountsUpdatePasswordHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
