import { Hono } from 'hono'
import { getFederationServersHandler } from '../routes'

export const federationHandler = new Hono().get(
  '/federation/servers',
  getFederationServersHandler(async (c) => { throw new Error('Not implemented') }),
)
