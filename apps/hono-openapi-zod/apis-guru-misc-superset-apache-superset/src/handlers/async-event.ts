import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z.object({
                result: z
                  .array(
                    z.object({
                      channel_id: z.string().exactOptional(),
                      errors: z.array(z.object({})).exactOptional(),
                      id: z.string().exactOptional(),
                      job_id: z.string().exactOptional(),
                      result_url: z.string().exactOptional(),
                      status: z.string().exactOptional(),
                      user_id: z.int().exactOptional(),
                    }),
                  )
                  .exactOptional(),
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
  validator('query', z.object({ last_id: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
