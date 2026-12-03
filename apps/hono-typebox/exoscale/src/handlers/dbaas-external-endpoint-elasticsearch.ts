import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    tbValidator('json', DbaasEndpointElasticsearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-elasticsearch/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', DbaasEndpointElasticsearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
