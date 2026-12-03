import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeEmergencyContactSettingsResponseSchema,
  DescribeEmergencyContactSettingsRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616DescribeEmergencyContactSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.DescribeEmergencyContactSettings',
  describeRoute({
    operationId: 'DescribeEmergencyContactSettings',
    description:
      'A list of email addresses and phone numbers that the Shield Response Team (SRT) can use to contact you if you have proactive engagement enabled, for escalations to the SRT and to initiate proactive customer support.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEmergencyContactSettingsResponseSchema) },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.DescribeEmergencyContactSettings'),
    }),
  ),
  validator('json', DescribeEmergencyContactSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
