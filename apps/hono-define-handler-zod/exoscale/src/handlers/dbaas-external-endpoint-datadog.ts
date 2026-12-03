import { Hono } from 'hono'
import {
  postDbaasExternalEndpointDatadogNameHandler,
  getDbaasExternalEndpointDatadogEndpointIdHandler,
  putDbaasExternalEndpointDatadogEndpointIdHandler,
  deleteDbaasExternalEndpointDatadogEndpointIdHandler,
} from '../routes'

export const dbaasExternalEndpointDatadogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-datadog/:name',
    postDbaasExternalEndpointDatadogNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    getDbaasExternalEndpointDatadogEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    putDbaasExternalEndpointDatadogEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    deleteDbaasExternalEndpointDatadogEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
