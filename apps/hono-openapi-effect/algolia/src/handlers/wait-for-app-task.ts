import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(GetTaskResponseSchema)),
          },
        },
      },
      '400': IndexNotFoundResponse,
    },
    tags: ['search'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        taskID: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
