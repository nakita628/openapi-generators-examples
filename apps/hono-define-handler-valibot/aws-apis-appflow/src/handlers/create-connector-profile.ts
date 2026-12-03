import { Hono } from 'hono'
import { postCreateConnectorProfileHandler } from '../routes'

export const createConnectorProfileHandler = new Hono().post(
  '/create-connector-profile',
  postCreateConnectorProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
