import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DbaasEndpointOpensearchInputUpdateSchema,
  DbaasEndpointOpensearchInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointOpensearchHandler = new Hono()
  .get(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    sValidator('json', DbaasEndpointOpensearchInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-opensearch/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dbaas-external-endpoint-opensearch/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DbaasEndpointOpensearchInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
