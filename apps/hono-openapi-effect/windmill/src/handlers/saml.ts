import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  describeRoute({
    summary: 'test metadata',
    operationId: 'testMetadata',
    tags: ['setting'],
    responses: {
      '200': {
        description: 'status',
        content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(Schema.String)),
  (c) => { throw new Error('Not implemented') },
)
