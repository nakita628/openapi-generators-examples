import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  EpisodeSimpleSchema,
  ServerErrorResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const justListenHandler = new Hono().get(
  '/just_listen',
  describeRoute({
    description: 'Recently published episodes are more likely to be fetched. Good luck!',
    operationId: 'justListen',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(EpisodeSimpleSchema) } },
        description: 'OK',
        headers: {
          'X-ListenAPI-FreeQuota': { $ref: '#/components/headers/X-ListenAPI-FreeQuota' },
          'X-ListenAPI-NextBillingDate': {
            $ref: '#/components/headers/X-ListenAPI-NextBillingDate',
          },
          'X-ListenAPI-Usage': { $ref: '#/components/headers/X-ListenAPI-Usage' },
          'X-listenAPI-Latency-Seconds': {
            $ref: '#/components/headers/X-listenAPI-Latency-Seconds',
          },
        },
      },
      '401': UnauthorizedResponse,
      '429': TooManyRequestsResponse,
      '5XX': ServerErrorResponse,
    },
    summary: 'Fetch a random podcast episode',
    tags: ['Directory API'],
  }),
  validator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
