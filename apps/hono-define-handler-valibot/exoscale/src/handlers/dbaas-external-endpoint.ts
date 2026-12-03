import { Hono } from 'hono'
import {
  putDbaasExternalEndpointSourceServiceNameAttachHandler,
  putDbaasExternalEndpointSourceServiceNameDetachHandler,
} from '../routes'

export const dbaasExternalEndpointHandler = new Hono()
  .put(
    '/dbaas-external-endpoint/:source-service-name/attach',
    putDbaasExternalEndpointSourceServiceNameAttachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint/:source-service-name/detach',
    putDbaasExternalEndpointSourceServiceNameDetachHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
