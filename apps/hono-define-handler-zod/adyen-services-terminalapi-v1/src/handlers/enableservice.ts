import { Hono } from 'hono'
import { postEnableserviceHandler } from '../routes'

export const enableserviceHandler = new Hono().post(
  '/enableservice',
  postEnableserviceHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
