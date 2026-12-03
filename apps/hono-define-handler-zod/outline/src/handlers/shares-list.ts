import { Hono } from 'hono'
import { postSharesListHandler } from '../routes'

export const sharesListHandler = new Hono().post(
  '/shares.list',
  postSharesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
