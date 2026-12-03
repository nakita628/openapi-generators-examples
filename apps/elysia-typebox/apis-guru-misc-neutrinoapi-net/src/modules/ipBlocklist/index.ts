import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  BlocklistSensorSchema,
  IPBlocklistResponseSchema,
} from '../../components/schemas'
import { IpBlocklistModel } from './model'

export const ipBlocklist = new Elysia()
  .model({
    APIError: APIErrorSchema,
    BlocklistSensor: BlocklistSensorSchema,
    IPBlocklistResponse: IPBlocklistResponseSchema,
  })
  .get('/ip-blocklist', ({ query }) => { throw new Error('Not implemented') }, {
    query: IpBlocklistModel.IPBlocklistQuery,
    response: {
      200: 'IPBlocklistResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Security and Networking'],
      summary: 'IP Blocklist',
      description:
        'The IP Blocklist API will detect potentially malicious or dangerous IP addresses',
      operationId: 'IPBlocklist',
    },
  })
