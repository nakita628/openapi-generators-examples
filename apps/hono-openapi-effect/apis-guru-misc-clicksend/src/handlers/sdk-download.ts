import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const sdkDownloadHandler = new Hono().get(
  '/sdk-download/:type',
  describeRoute({
    description: '',
    operationId: 'SDK Download',
    responses: { '200': { description: 'OK', headers: {} } },
    summary: 'SDK Download',
    tags: ['SDK'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
