import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetTaskResponseSchema, IndexNotFoundResponse } from '../components'

export const waitForAppTaskHandler = new Hono().get(
  '/waitForAppTask',
  describeRoute({
    operationId: 'waitForAppTask',
    summary: 'Wait for application-level operation to complete',
    description: 'Wait for a application-level task to complete.',
    responses: {
      '200': {
        description: 'OK',
        content: { 'application/json': { schema: resolver(GetTaskResponseSchema) } },
      },
      '400': IndexNotFoundResponse,
    },
    tags: ['search'],
  }),
  validator('query', z.object({ taskID: z.coerce.bigint().pipe(z.int64()) })),
  (c) => { throw new Error('Not implemented') },
)
