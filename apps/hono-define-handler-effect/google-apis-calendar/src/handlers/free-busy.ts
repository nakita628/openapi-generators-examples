import { Hono } from 'hono'
import { postFreeBusyHandler } from '../routes'

export const freeBusyHandler = new Hono().post(
  '/freeBusy',
  postFreeBusyHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
