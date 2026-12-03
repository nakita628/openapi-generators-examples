import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  BlacklistSchema,
  HostReputationResponseSchema,
} from '../../components/schemas'
import { HostReputationModel } from './model'

export const hostReputation = new Elysia()
  .model({
    APIError: APIErrorSchema,
    Blacklist: BlacklistSchema,
    HostReputationResponse: HostReputationResponseSchema,
  })
  .get('/host-reputation', ({ query }) => { throw new Error('Not implemented') }, {
    query: HostReputationModel.HostReputationQuery,
    response: {
      200: 'HostReputationResponse',
      400: 'APIError',
      403: 'APIError',
      500: 'APIError',
      default: 'APIError',
    },
    detail: {
      tags: ['Security and Networking'],
      summary: 'Host Reputation',
      description:
        'Check the reputation of an IP address, domain name or URL against a comprehensive list of blacklists and blocklists',
      operationId: 'HostReputation',
    },
  })
