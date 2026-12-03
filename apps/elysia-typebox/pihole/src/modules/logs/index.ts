import { Elysia } from 'elysia'
import { LogsModel } from './model'

export const logs = new Elysia()
  .get('/logs/dnsmasq', () => { throw new Error('Not implemented') }, {
    response: { 200: LogsModel.get_dns_logResponse200, 401: LogsModel.get_dns_logResponse401 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get DNS log content',
      description:
        'This API hook returns content from the log of the embedded DNS resolver `dnsmasq`.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      operationId: 'get_dns_log',
    },
  })
  .get('/logs/ftl', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogsModel.get_ftl_logQuery,
    response: { 200: LogsModel.get_ftl_logResponse200, 401: LogsModel.get_ftl_logResponse401 },
    detail: {
      tags: ['FTL information'],
      summary: 'Get DNS log content',
      description:
        'This API hook returns content from the log of FTL.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      operationId: 'get_ftl_log',
    },
  })
  .get('/logs/webserver', () => { throw new Error('Not implemented') }, {
    response: {
      200: LogsModel.get_webserver_logResponse200,
      401: LogsModel.get_webserver_logResponse401,
    },
    detail: {
      tags: ['FTL information'],
      summary: 'Get DNS log content',
      description:
        'This API hook returns content from the log of the embedded CivetWeb HTTP server.\n\nEvery successful request will return a `nextID`.\nThis ID can be used on the next request to only get lines which were added *after* the last request.\nThis makes periodic polling for new log lines easy as no check for duplicated log lines is necessary.\nThe expected behavior for an immediate re-request of a log line with the same ID is an empty response.\nAs soon as the next message arrived, this will be included in your request and `nextID` is incremented by one.\n',
      operationId: 'get_webserver_log',
    },
  })
