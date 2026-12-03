import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DbaasEndpointElasticsearchInputCreateSchema,
  DbaasEndpointElasticsearchInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointElasticsearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    sValidator('json', DbaasEndpointElasticsearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-elasticsearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-elasticsearch/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DbaasEndpointElasticsearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
