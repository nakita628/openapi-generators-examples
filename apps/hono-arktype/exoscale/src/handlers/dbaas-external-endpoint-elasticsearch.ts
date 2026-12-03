import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    sValidator('json', DbaasEndpointElasticsearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-elasticsearch/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', DbaasEndpointElasticsearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
