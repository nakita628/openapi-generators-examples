import { Hono } from 'hono'
import {
  postDbaasExternalEndpointRsyslogNameHandler,
  getDbaasExternalEndpointRsyslogEndpointIdHandler,
  putDbaasExternalEndpointRsyslogEndpointIdHandler,
  deleteDbaasExternalEndpointRsyslogEndpointIdHandler,
} from '../routes'

export const dbaasExternalEndpointRsyslogHandler = new Hono()
  .post(
    '/dbaas-external-endpoint-rsyslog/:name',
    postDbaasExternalEndpointRsyslogNameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    getDbaasExternalEndpointRsyslogEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    putDbaasExternalEndpointRsyslogEndpointIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/dbaas-external-endpoint-rsyslog/:endpoint-id',
    deleteDbaasExternalEndpointRsyslogEndpointIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
