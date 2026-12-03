import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.partial(
                v.object({
                  result: v.array(
                    v.partial(
                      v.object({
                        channel_id: v.string(),
                        errors: v.array(v.object({})),
                        id: v.string(),
                        job_id: v.string(),
                        result_url: v.string(),
                        status: v.string(),
                        user_id: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  ),
                }),
              ),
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
  validator('query', v.partial(v.object({ last_id: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
