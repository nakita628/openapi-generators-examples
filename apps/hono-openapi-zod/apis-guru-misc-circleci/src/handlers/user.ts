import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const userHandler = new Hono().post(
  '/user/heroku-key',
  describeRoute({
    description: 'Adds your Heroku API key to CircleCI, takes apikey as form param name.\n',
    responses: {
      '403': {
        content: {
          'application/json': {
            schema: resolver(z.object({ message: z.string().exactOptional() })),
          },
        },
        description: 'Your Heroku API key is invalid.\n',
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
