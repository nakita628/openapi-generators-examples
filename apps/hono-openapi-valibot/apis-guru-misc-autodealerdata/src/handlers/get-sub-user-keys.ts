import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const getSubUserKeysHandler = new Hono().get(
  '/getSubUserKeys',
  describeRoute({
    description: 'Get a list of your issued SubUser API Keys. Includes active and revoked keys.',
    operationId: 'getSubUserKeys_getSubUserKeys_get',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(GenericResponseSchema) } },
        description: 'Successful Response',
      },
      '422': {
        content: { 'application/json': { schema: resolver(HTTPValidationErrorSchema) } },
        description: 'Validation Error',
      },
    },
    summary: 'Get all Sub User Keys associated with your account.',
    tags: ['Authentication'],
  }),
  validator('query', v.object({ apiID: v.string(), apiKey: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
