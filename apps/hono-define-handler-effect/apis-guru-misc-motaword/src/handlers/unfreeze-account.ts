import { Hono } from 'hono'
import { postUnfreezeAccountHandler } from '../routes'

export const unfreezeAccountHandler = new Hono().post(
  '/unfreeze-account',
  postUnfreezeAccountHandler(async (c) => { throw new Error('Not implemented') }),
)
