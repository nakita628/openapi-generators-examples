import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSMPEntitlementService.GetEntitlements'",
    }),
  ),
  validator('json', GetEntitlementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
