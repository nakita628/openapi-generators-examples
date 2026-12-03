import { Hono } from 'hono'
import { getDbaasExternalEndpointTypesHandler } from '../routes'

export const dbaasExternalEndpointTypesHandler = new Hono().get(
  '/dbaas-external-endpoint-types',
  getDbaasExternalEndpointTypesHandler(async (c) => { throw new Error('Not implemented') }),
)
