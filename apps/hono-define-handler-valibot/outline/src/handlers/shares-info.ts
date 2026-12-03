import { Hono } from 'hono'
import { postSharesInfoHandler } from '../routes'

export const sharesInfoHandler = new Hono().post(
  '/shares.info',
  postSharesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
