import { Hono } from 'hono'
import { postPayoutsHandler } from '../routes'

export const payoutsHandler = new Hono().post(
  '/payouts',
  postPayoutsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
