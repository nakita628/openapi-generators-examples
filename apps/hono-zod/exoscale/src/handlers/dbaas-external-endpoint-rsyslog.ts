import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DbaasEndpointRsyslogInputUpdateSchema,
  DbaasEndpointRsyslogInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DbaasEndpointRsyslogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    sValidator('json', DbaasEndpointRsyslogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', z.object({ 'endpoint-id': z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
