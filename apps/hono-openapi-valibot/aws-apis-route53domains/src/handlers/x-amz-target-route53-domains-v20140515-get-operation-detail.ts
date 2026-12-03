import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  GetOperationDetailResponseSchema,
  GetOperationDetailRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.GetOperationDetail',
  describeRoute({
    operationId: 'GetOperationDetail',
    description: 'This operation returns the current status of an operation that is not completed.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetOperationDetailResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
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
      'x-amz-target': v.literal('Route53Domains_v20140515.GetOperationDetail'),
    }),
  ),
  validator('json', GetOperationDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
