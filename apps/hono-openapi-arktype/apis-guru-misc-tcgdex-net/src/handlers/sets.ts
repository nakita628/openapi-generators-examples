import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CardSchema, SetSchema, SetResumeSchema } from '../components'

export const setsHandler = new Hono()
  .get(
    '/sets',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(SetResumeSchema).array()) } },
          description: 'Successful request',
        },
      },
      tags: ['filters'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SetSchema) } },
          description: 'Success',
        },
        '404': { description: "The Set doesn't exist" },
      },
      tags: ['filters'],
    }),
    validator('param', type({ set: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sets/:set/:cardLocalId',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(CardSchema) } },
          description: 'Success',
        },
        '404': { description: 'the Set or cardLocalId are incorrect' },
      },
      tags: ['cards'],
    }),
    validator('param', type({ set: 'string', cardLocalId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
