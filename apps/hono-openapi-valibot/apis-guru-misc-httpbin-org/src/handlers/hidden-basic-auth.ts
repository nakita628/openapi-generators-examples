import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const hiddenBasicAuthHandler = new Hono().get(
  '/hidden-basic-auth/:user/:passwd',
  describeRoute({
    responses: {
      '200': { description: 'Sucessful authentication.' },
      '404': { description: 'Unsuccessful authentication.' },
    },
    summary: 'Prompts the user for authorization using HTTP Basic Auth.',
    tags: ['Auth'],
  }),
  validator('param', v.object({ user: v.string(), passwd: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
