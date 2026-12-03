import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  describeRoute({
    summary: 'test metadata',
    operationId: 'testMetadata',
    tags: ['setting'],
    responses: {
      '200': { description: 'status', content: { 'text/plain': { schema: resolver(v.string()) } } },
    },
  }),
  validator('json', v.string()),
  (c) => { throw new Error('Not implemented') },
)
