import { Hono } from 'hono'
import { getDbaasExternalEndpointsHandler } from '../routes'

export const dbaasExternalEndpointsHandler = new Hono().get(
  '/dbaas-external-endpoints',
  getDbaasExternalEndpointsHandler(async (c) => { throw new Error('Not implemented') }),
)
