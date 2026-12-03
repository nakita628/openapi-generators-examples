import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DbaasEndpointDatadogInputCreateSchema,
  DbaasEndpointDatadogInputUpdateSchema,
} from '../components'

export const dbaasExternalEndpointDatadogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-datadog/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DbaasEndpointDatadogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    sValidator('json', DbaasEndpointDatadogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-datadog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
