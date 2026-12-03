import { Hono } from 'hono'
import { postDonateHandler } from '../routes'

export const donateHandler = new Hono().post(
  '/donate',
  postDonateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
