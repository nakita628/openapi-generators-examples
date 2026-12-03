import { Hono } from 'hono'
import { postDeleteConnectorProfileHandler } from '../routes'

export const deleteConnectorProfileHandler = new Hono().post(
  '/delete-connector-profile',
  postDeleteConnectorProfileHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
