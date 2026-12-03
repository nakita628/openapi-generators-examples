import { Hono } from 'hono'
import {
  getDbaasExternalEndpointOpensearchEndpointIdHandler,
  putDbaasExternalEndpointOpensearchEndpointIdHandler,
  deleteDbaasExternalEndpointOpensearchEndpointIdHandler,
  postDbaasExternalEndpointOpensearchNameHandler,
} from '../routes'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    getDbaasExternalEndpointOpensearchEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    putDbaasExternalEndpointOpensearchEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    deleteDbaasExternalEndpointOpensearchEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    postDbaasExternalEndpointOpensearchNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
