import { Hono } from 'hono'
import {
  getAccountGetBalanceHandler,
  postAccountRegisterSenderHandler,
  postAccountSettingsHandler,
  postAccountTopUpHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account/get-balance',
    getAccountGetBalanceHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/register-sender',
    postAccountRegisterSenderHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/settings',
    postAccountSettingsHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/top-up',
    postAccountTopUpHandler(async (c, { query, form }) => { throw new Error('Not implemented') }),
  )
