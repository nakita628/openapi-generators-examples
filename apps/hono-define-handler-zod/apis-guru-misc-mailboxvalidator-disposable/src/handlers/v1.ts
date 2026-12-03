import { Hono } from 'hono'
import { getV1EmailDisposableHandler } from '../routes'

export const v1Handler = new Hono().get(
  '/v1/email/disposable',
  getV1EmailDisposableHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
