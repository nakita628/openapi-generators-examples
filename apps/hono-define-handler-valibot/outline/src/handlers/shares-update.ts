import { Hono } from 'hono'
import { postSharesUpdateHandler } from '../routes'

export const sharesUpdateHandler = new Hono().post(
  '/shares.update',
  postSharesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
