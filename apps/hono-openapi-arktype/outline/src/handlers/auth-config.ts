import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'
import { RateLimitedResponse } from '../components'

export const authConfigHandler = new Hono().post(
  '/auth.config',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    security: [],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type({
                'data?': type({
                  'name?': 'string',
                  'hostname?': 'string',
                  'services?': type(
                    type({ 'id?': 'string', 'name?': 'string', 'authUrl?': 'string' }),
                  ).array(),
                }),
              }),
            ),
          },
        },
      },
      '429': RateLimitedResponse,
    },
    operationId: 'authConfig',
  }),
  (c) => { throw new Error('Not implemented') },
)
