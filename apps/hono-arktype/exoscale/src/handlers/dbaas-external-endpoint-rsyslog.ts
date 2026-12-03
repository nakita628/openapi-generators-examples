import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  DbaasEndpointRsyslogInputUpdateSchema,
  DbaasEndpointRsyslogInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
    sValidator('param', type({ name: 'string' })),
    sValidator('json', DbaasEndpointRsyslogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    sValidator('json', DbaasEndpointRsyslogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    sValidator('param', type({ 'endpoint-id': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
