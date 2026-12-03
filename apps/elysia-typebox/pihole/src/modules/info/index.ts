import { Elysia, t } from 'elysia'
import { InfoModel } from './model'

export const info = new Elysia()
  .get('/info/client', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_clientResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get information about requesting client',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      operationId: 'get_client',
    },
  })
  .get('/info/system', () => { throw new Error('Not implemented') }, {
    response: {
      200: InfoModel.get_systeminfoResponse200,
      401: InfoModel.get_systeminfoResponse401,
    },
    detail: {
      tags: ['FTL information'],
      summary: 'Get info about various system parameters',
      description: 'This API hook returns a collection of various system infos.\n',
      operationId: 'get_systeminfo',
    },
  })
  .get('/info/database', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_dbinfoResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get info about long-term database',
      description:
        'This API hook returns a collection of various long-term database properties infos.\n',
      operationId: 'get_dbinfo',
    },
  })
  .get('/info/ftl', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_ftlinfoResponse200, 401: InfoModel.get_ftlinfoResponse401 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get info about various ftl parameters',
      description: 'This API hook returns a collection of various ftl infos.\n',
      operationId: 'get_ftlinfo',
    },
  })
  .get('/info/host', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_hostinfoResponse200, 401: InfoModel.get_hostinfoResponse401 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get info about various host parameters',
      description: 'This API hook returns a collection of host infos.\n',
      operationId: 'get_hostinfo',
    },
  })
  .get('/info/sensors', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_sensorsResponse200, 401: InfoModel.get_sensorsResponse401 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get info about various sensors',
      description: 'This API hook returns a collection of various sensors.\n',
      operationId: 'get_sensors',
    },
  })
  .get('/info/version', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_versionResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get Pi-hole version',
      description: 'Request versions of the individual Pi-hole components\n',
      operationId: 'get_version',
    },
  })
  .get('/info/messages', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_messagesResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get Pi-hole diagnosis messages',
      description: 'Request Pi-hole diagnosis messages\n',
      operationId: 'get_messages',
    },
  })
  .delete('/info/messages/:message_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: InfoModel.delete_messageParams,
    response: {
      204: t.Void(),
      400: InfoModel.delete_messageResponse400,
      401: InfoModel.delete_messageResponse401,
      404: InfoModel.delete_messageResponse404,
    },
    detail: {
      tags: ['FTL information'],
      summary: 'Delete Pi-hole diagnosis message',
      description:
        'You may specify multiple IDs to delete multiple messages at once (comma-separated in the path like `1,2,3`)\n',
      operationId: 'delete_message',
    },
  })
  .get('/info/messages/count', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_messages_countResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get count of Pi-hole diagnosis messages',
      description: 'Request number of Pi-hole diagnosis messages\n',
      operationId: 'get_messages_count',
    },
  })
  .get('/info/metrics', () => { throw new Error('Not implemented') }, {
    response: {
      200: InfoModel.get_metricsinfoResponse200,
      401: InfoModel.get_metricsinfoResponse401,
    },
    detail: {
      tags: ['FTL information'],
      summary: 'Get metrics info',
      description: 'This API hook returns live information about the DNS and DHCP metrics.\n',
      operationId: 'get_metricsinfo',
    },
  })
  .get('/info/login', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.get_logininfoResponse200 },
    detail: {
      tags: ['FTL information'],
      summary: 'Login page related information',
      description:
        'This API hook returns information used on the login page to possibly display messages/warnings.\n',
      operationId: 'get_logininfo',
    },
  })
