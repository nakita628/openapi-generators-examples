import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasEndpointPrometheusPayloadSchema } from '../components'

export const dbaasExternalEndpointPrometheusHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    sValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-prometheus/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
