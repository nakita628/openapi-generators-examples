import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserValidationSchema } from '../components'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserValidationSchema) } },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', type({ name: 'string' })),
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/validate/uuid/:uuid',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserValidationSchema) } },
          description: 'Validation info about the requested user',
        },
      },
      tags: ['util'],
    }),
    validator('param', type({ uuid: 'string' })),
    validator('header', type({ 'user-agent': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
