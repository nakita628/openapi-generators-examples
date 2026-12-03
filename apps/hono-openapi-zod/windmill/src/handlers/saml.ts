import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const samlHandler = new Hono().post(
  '/saml/test_metadata',
  describeRoute({
    summary: 'test metadata',
    operationId: 'testMetadata',
    tags: ['setting'],
    responses: {
      '200': { description: 'status', content: { 'text/plain': { schema: resolver(z.string()) } } },
    },
  }),
  validator('json', z.string()),
  (c) => { throw new Error('Not implemented') },
)
