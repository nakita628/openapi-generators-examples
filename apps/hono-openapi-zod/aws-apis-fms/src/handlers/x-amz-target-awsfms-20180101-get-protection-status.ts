import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSFMS_20180101.GetProtectionStatus'),
    }),
  ),
  validator('json', GetProtectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
