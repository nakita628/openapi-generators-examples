import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator(
    'query',
    type({
      taskID: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
