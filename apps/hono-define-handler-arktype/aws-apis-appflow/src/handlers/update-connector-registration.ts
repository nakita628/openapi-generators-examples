import { Hono } from 'hono'
import { postUpdateConnectorRegistrationHandler } from '../routes'

export const updateConnectorRegistrationHandler = new Hono().post(
  '/update-connector-registration',
  postUpdateConnectorRegistrationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
