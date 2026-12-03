import { Hono } from 'hono'
import { postUpdateConnectorProfileHandler } from '../routes'

export const updateConnectorProfileHandler = new Hono().post(
  '/update-connector-profile',
  postUpdateConnectorProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
