import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorResponseSchema } from '../components'

export const daemonsHandler = new Hono().get(
  '/daemons/:daemon/token',
  describeRoute({
    operationId: 'getDaemonToken',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.object({ token: z.string() })) } },
        description: 'Successful get operation',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Failure',
      },
      '403': {
        content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
        description: 'Bad credentials',
      },
    },
    summary: 'Get a token for opening a daemon connection',
    tags: ['daemon'],
  }),
  validator('param', z.object({ daemon: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
