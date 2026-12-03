import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, PasswordResetBodySchema, UserResponseSchema } from '../components'

export const meHandler = new Hono()
  .get(
    '/me',
    describeRoute({
      operationId: 'GetMe',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UserResponseSchema) } },
          description: 'The currently authenticated user.',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unexpected error',
        },
      },
      summary: 'Retrieve the currently authenticated user',
      tags: ['Users'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/me/password',
    describeRoute({
      operationId: 'PutMePassword',
      responses: {
        '204': { description: 'Password successfully updated' },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Unsuccessful authentication',
        },
      },
      security: [{ BasicAuth: [] }],
      summary: 'Update a password',
      tags: ['Users'],
    }),
    validator('header', z.object({ 'zap-trace-span': z.string().exactOptional() })),
    validator('json', PasswordResetBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
