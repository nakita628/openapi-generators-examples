import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const basicAuthHandler = new Hono().get(
  '/basic-auth/:user/:passwd',
  describeRoute({
    responses: {
      '200': { description: 'Sucessful authentication.' },
      '401': { description: 'Unsuccessful authentication.' },
    },
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    tags: ['Auth'],
  }),
  validator('param', z.object({ user: z.string(), passwd: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
