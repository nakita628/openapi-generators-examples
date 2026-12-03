import { Hono } from 'hono'
import { postSharesCreateHandler } from '../routes'

export const sharesCreateHandler = new Hono().post(
  '/shares.create',
  postSharesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
