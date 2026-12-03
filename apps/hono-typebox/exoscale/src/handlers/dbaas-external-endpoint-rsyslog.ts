import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  DbaasEndpointRsyslogInputUpdateSchema,
  DbaasEndpointRsyslogInputCreateSchema,
} from '../components'

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', DbaasEndpointRsyslogInputCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    tbValidator('json', DbaasEndpointRsyslogInputUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    tbValidator('param', Type.Object({ 'endpoint-id': Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
