import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalErrorExceptionSchema,
  GetProtectionStatusResponseSchema,
  GetProtectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAwsfms20180101GetProtectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
  describeRoute({
    operationId: 'GetProtectionStatus',
    description:
      'If you created a Shield Advanced policy, returns policy-level attack summary information in the event of a potential DDoS attack. Other policy types are currently unsupported.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetProtectionStatusResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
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
      'x-amz-target': v.literal('AWSFMS_20180101.GetProtectionStatus'),
    }),
  ),
  validator('json', GetProtectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
