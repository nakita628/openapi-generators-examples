import { Hono } from 'hono'
import {
  getDbaasExternalEndpointElasticsearchEndpointIdHandler,
  putDbaasExternalEndpointElasticsearchEndpointIdHandler,
  deleteDbaasExternalEndpointElasticsearchEndpointIdHandler,
  postDbaasExternalEndpointElasticsearchNameHandler,
} from '../routes'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    getDbaasExternalEndpointElasticsearchEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    putDbaasExternalEndpointElasticsearchEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    deleteDbaasExternalEndpointElasticsearchEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-external-endpoint-elasticsearch/:name',
    postDbaasExternalEndpointElasticsearchNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
