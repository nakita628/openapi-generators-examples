import { Hono } from 'hono'
import {
  getDbaasExternalEndpointPrometheusEndpointIdHandler,
  putDbaasExternalEndpointPrometheusEndpointIdHandler,
  deleteDbaasExternalEndpointPrometheusEndpointIdHandler,
  postDbaasExternalEndpointPrometheusNameHandler,
} from '../routes'

export const dbaasExternalEndpointPrometheusHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    getDbaasExternalEndpointPrometheusEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    putDbaasExternalEndpointPrometheusEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    deleteDbaasExternalEndpointPrometheusEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-external-endpoint-prometheus/:name',
    postDbaasExternalEndpointPrometheusNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
