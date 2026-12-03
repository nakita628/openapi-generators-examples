import { Hono } from 'hono'
import { postFreezeAccountHandler } from '../routes'

export const freezeAccountHandler = new Hono().post(
  '/freeze-account',
  postFreezeAccountHandler(async (c) => { throw new Error('Not implemented') }),
)
