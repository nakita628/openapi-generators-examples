import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  GetConnectionStatusResponseSchema,
  GetConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
  describeRoute({
    operationId: 'GetConnectionStatus',
    description:
      'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetConnectionStatusResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': v.literal('AmazonSSM.GetConnectionStatus'),
    }),
  ),
  validator('json', GetConnectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
