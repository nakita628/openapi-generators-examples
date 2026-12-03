import { Hono } from 'hono'
import { postWorldTimeHandler } from '../routes'

export const worldTimeHandler = new Hono().post(
  '/WorldTime',
  postWorldTimeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
