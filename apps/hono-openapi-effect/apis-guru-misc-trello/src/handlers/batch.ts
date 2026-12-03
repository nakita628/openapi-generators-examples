import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const batchHandler = new Hono().get(
  '/batch',
  describeRoute({
    operationId: 'getBatch',
    responses: { '200': { description: 'Success' }, '400': { description: 'Server rejection' } },
    summary: 'getBatch()',
    tags: ['batch'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ urls: Schema.String, key: Schema.String, token: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
