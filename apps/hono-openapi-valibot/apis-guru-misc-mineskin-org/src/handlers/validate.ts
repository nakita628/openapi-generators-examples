import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    validator('param', v.object({ name: v.string() })),
    validator('header', v.object({ 'user-agent': v.string() })),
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
    validator('param', v.object({ uuid: v.string() })),
    validator('header', v.object({ 'user-agent': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
