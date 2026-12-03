import { Hono } from 'hono'
import { getAppsEventAuthorizationsListHandler } from '../routes'

export const appsEventAuthorizationsListHandler = new Hono().get(
  '/apps.event.authorizations.list',
  getAppsEventAuthorizationsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
