import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidStateExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  UpdateServerResponseSchema,
  UpdateServerRequestSchema,
} from '../components'

export const xAmzTargetOpsWorksCmV20161101UpdateServerHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorksCM_V2016_11_01.UpdateServer',
  describeRoute({
    operationId: 'UpdateServer',
    description: '<p> Updates settings for a server. </p> <p> This operation is synchronous. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateServerResponseSchema) } },
      },
      '480': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OpsWorksCM_V2016_11_01.UpdateServer'),
    }),
  ),
  validator('json', UpdateServerRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
