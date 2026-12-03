import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetEntitlementsResultSchema,
  GetEntitlementsRequestSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServiceErrorExceptionSchema,
} from '../components'

export const xAmzTargetAwsmpEntitlementServiceGetEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=AWSMPEntitlementService.GetEntitlements',
  describeRoute({
    operationId: 'GetEntitlements',
    description:
      'GetEntitlements retrieves entitlement values for a given product. The results can be filtered based on customer identifier or product dimensions.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetEntitlementsResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSMPEntitlementService.GetEntitlements'),
    }),
  ),
  validator('json', GetEntitlementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
