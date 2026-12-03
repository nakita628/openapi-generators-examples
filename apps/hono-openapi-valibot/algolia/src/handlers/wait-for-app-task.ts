import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      taskID: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
