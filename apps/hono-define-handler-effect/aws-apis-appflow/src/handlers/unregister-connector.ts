import { Hono } from 'hono'
import { postUnregisterConnectorHandler } from '../routes'

export const unregisterConnectorHandler = new Hono().post(
  '/unregister-connector',
  postUnregisterConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
