import { Hono } from 'hono'
import { postRegisterConnectorHandler } from '../routes'

export const registerConnectorHandler = new Hono().post(
  '/register-connector',
  postRegisterConnectorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
