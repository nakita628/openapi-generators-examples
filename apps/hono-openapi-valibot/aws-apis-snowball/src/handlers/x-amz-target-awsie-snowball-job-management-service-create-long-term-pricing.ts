import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceExceptionSchema,
  CreateLongTermPricingResultSchema,
  CreateLongTermPricingRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    describeRoute({
      operationId: 'CreateLongTermPricing',
      description:
        'Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. ',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateLongTermPricingResultSchema) } },
        },
        '480': {
          description: 'InvalidResourceException',
          content: { 'application/json': { schema: resolver(InvalidResourceExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.CreateLongTermPricing'),
      }),
    ),
    validator('json', CreateLongTermPricingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
