import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _401Response, _500Response } from '../components'

export const asyncEventHandler = new Hono().get(
  '/async_event/',
  describeRoute({
    description:
      "Reads off of the Redis events stream, using the user's JWT token and optional query params for last event received.",
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'result?': type(
                  type({
                    'channel_id?': 'string',
                    'errors?': type(type({})).array(),
                    'id?': 'string',
                    'job_id?': 'string',
                    'result_url?': 'string',
                    'status?': 'string',
                    'user_id?': 'number.integer',
                  }),
                ).array(),
              }),
            ),
          },
        },
        description: 'Async event results',
      },
      '401': _401Response,
      '500': _500Response,
    },
    security: [{ jwt: [] }],
    tags: ['AsyncEventsRestApi'],
  }),
  validator('query', type({ 'last_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
