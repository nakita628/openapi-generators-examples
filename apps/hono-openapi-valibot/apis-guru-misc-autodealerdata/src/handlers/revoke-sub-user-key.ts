import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { GenericResponseSchema, HTTPValidationErrorSchema } from '../components'

export const revokeSubUserKeyHandler = new Hono().put(
  '/revokeSubUserKey',
  describeRoute({
    description: 'Revoke a SubUser API Key with the given UUID. This action can not be undone.',
    operationId: 'revokeSubUserKey_revokeSubUserKey_put',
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
    summary: 'Revoke a Sub User Key associated with your account.',
    tags: ['Authentication'],
  }),
  validator(
    'query',
    v.object({ apiID: v.string(), apiKey: v.string(), subUserKeyUUID: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
