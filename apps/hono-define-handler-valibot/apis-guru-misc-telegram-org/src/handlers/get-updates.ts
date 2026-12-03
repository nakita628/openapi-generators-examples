import { Hono } from 'hono'
import { postGetUpdatesHandler } from '../routes'

export const getUpdatesHandler = new Hono().post(
  '/getUpdates',
  postGetUpdatesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
)
