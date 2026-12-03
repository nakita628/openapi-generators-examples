import { Elysia } from 'elysia'
import { APIErrorSchema } from '../../components/schemas'
import { IpBlocklistDownloadModel } from './model'

export const ipBlocklistDownload = new Elysia()
  .model({ APIError: APIErrorSchema })
  .get('/ip-blocklist-download', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpBlocklistDownloadModel.IPBlocklistDownloadQuery,
    response: {
      200: IpBlocklistDownloadModel.IPBlocklistDownloadResponse200,
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Security and Networking'],
      summary: 'IP Blocklist Download',
      description: 'This API is a direct feed to our IP blocklist data',
      operationId: 'IPBlocklistDownload',
    },
  })
