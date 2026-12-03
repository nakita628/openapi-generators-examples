import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { SuccessResponseSchema, ConnectionRequestSchema } from '../components'

export const connHandler = new Hono()
  .post(
    '/conn/remove',
    describeRoute({
      summary: 'Remove Connection',
      description: 'Remove a specific user connection',
      tags: ['Connection'],
      responses: {
        '200': {
          description: 'Connection removed successfully',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
      },
    }),
    validator('json', ConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conn/kick',
    describeRoute({
      summary: 'Kick Connection',
      description: 'Kick/disconnect a specific user connection',
      tags: ['Connection'],
      responses: {
        '200': {
          description: 'Connection kicked successfully',
          content: { 'application/json': { schema: resolver(SuccessResponseSchema) } },
        },
      },
    }),
    validator('json', ConnectionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
