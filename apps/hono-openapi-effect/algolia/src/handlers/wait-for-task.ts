import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GetTaskResponseSchema, IndexNotFoundResponse } from '../components'

export const waitForTaskHandler = new Hono().get(
  '/waitForTask',
  describeRoute({
    tags: ['search'],
    operationId: 'waitForTask',
    summary: 'Wait for operation to complete',
    description:
      'Wait for a task to complete to ensure synchronized index updates.\n\nAll Algolia write operations are asynchronous. When you make a request for a write operation, for example, to add or update records in your index, Algolia creates a task on a queue and returns a taskID. The task itself runs separately, depending on the server load.\n',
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
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        indexName: Schema.String,
        taskID: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
