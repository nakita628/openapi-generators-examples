import { Hono } from 'hono'

export const dbaasExternalEndpointTypesHandler = new Hono().get(
  '/dbaas-external-endpoint-types',
  (c) => { throw new Error('Not implemented') },
)
