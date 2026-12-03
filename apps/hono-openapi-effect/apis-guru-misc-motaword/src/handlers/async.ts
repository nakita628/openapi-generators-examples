import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorSchema } from '../components'

export const asyncHandler = new Hono().get(
  '/async/download',
  describeRoute({
    description:
      'Download the result of an async operation that you have requested in other endpoints.',
    operationId: 'downloadAsync',
    responses: {
      '200': {
        content: {
          'application/octet-stream': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
          },
        },
        description: 'File',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'ProjectNotFound',
      },
    },
    summary: 'Download result of an async operation',
    tags: ['Async'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ async_request_key: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
