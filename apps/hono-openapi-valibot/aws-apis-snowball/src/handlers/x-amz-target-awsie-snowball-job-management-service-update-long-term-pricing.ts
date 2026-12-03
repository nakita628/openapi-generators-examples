import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidResourceExceptionSchema,
  UpdateLongTermPricingResultSchema,
  UpdateLongTermPricingRequestSchema,
} from '../components'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    describeRoute({
      operationId: 'UpdateLongTermPricing',
      description: 'Updates the long-term pricing type.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateLongTermPricingResultSchema) } },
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
        'x-amz-target': v.literal('AWSIESnowballJobManagementService.UpdateLongTermPricing'),
      }),
    ),
    validator('json', UpdateLongTermPricingRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
