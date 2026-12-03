import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  describeRoute({
    deprecated: false,
    description: 'Send Bulk SMS  to multiple recipients using D7 SMS Gateway',
    operationId: 'SendbatchPost',
    responses: { '200': { description: '', headers: {} } },
    summary: 'Bulk SMS',
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'content-type': Schema.String, accept: Schema.String }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(BulkSMSRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
