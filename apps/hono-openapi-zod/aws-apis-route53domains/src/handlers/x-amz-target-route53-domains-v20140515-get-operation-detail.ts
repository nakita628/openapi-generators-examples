import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.GetOperationDetail'),
    }),
  ),
  validator('json', GetOperationDetailRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
