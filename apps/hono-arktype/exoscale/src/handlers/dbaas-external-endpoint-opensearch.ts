import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DbaasEndpointOpensearchInputUpdateSchema,
  DbaasEndpointOpensearchInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    sValidator('json', DbaasEndpointOpensearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', DbaasEndpointOpensearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
