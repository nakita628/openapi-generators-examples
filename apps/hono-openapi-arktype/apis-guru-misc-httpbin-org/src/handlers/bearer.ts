import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
  validator('header', type({ 'authorization?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
