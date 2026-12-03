import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasEndpointPrometheusPayloadSchema } from '../components'

export const dbaasExternalEndpointPrometheusHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    sValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-prometheus/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-prometheus/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DbaasEndpointPrometheusPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
