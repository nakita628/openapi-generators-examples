import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const bearerHandler = new Hono().get(
  '/bearer',
  describeRoute({
    responses: {
      '200': { description: 'Sucessful authentication.' },
      '401': { description: 'Unsuccessful authentication.' },
    },
    summary: 'Prompts the user for authorization using bearer authentication.',
    tags: ['Auth'],
  }),
  validator('header', v.partial(v.object({ authorization: v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
