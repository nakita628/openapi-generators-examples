import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ name: z.string() })),
    validator('header', z.object({ 'user-agent': z.string() })),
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
    validator('param', z.object({ uuid: z.string() })),
    validator('header', z.object({ 'user-agent': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
