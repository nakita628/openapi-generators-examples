import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasEndpointPrometheusPayloadSchema } from '../components'

export const dbaasExternalEndpointPrometheusHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    tbValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-prometheus/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
