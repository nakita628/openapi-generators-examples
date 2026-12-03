import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const applicationsHandler = new Hono().get(
  '/applications/:key/compliance',
  describeRoute({
    tags: [],
    summary: "Get Application's compliance data",
    description: '',
    operationId: 'applications-key-compliance',
    deprecated: false,
    responses: { '200': { description: 'Success' } },
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
