import { Hono } from 'hono'
import { getWhoamiHandler } from '../routes'

export const whoamiHandler = new Hono().get(
  '/whoami',
  getWhoamiHandler(async (c, { header }) => { throw new Error('Not implemented') }),
)
