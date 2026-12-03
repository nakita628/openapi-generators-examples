import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DbaasEndpointOpensearchInputUpdateSchema,
  DbaasEndpointOpensearchInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    tbValidator('json', DbaasEndpointOpensearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', DbaasEndpointOpensearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
