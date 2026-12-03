import { Elysia } from 'elysia'
import {
  CreateLongTermPricingRequestSchema,
  CreateLongTermPricingResultSchema,
  InvalidResourceExceptionSchema,
  JavaBooleanSchema,
  LongTermPricingIdSchema,
  LongTermPricingTypeSchema,
  SnowballTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceCreatelongtermpricingModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceCreatelongtermpricing = new Elysia()
  .model({
    CreateLongTermPricingRequest: CreateLongTermPricingRequestSchema,
    CreateLongTermPricingResult: CreateLongTermPricingResultSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JavaBoolean: JavaBooleanSchema,
    LongTermPricingId: LongTermPricingIdSchema,
    LongTermPricingType: LongTermPricingTypeSchema,
    SnowballType: SnowballTypeSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceCreatelongtermpricingModel.CreateLongTermPricingHeaders,
      body: 'CreateLongTermPricingRequest',
      response: { 200: 'CreateLongTermPricingResult', 480: 'InvalidResourceException' },
      detail: {
        tags: [],
        description:
          'Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. ',
        operationId: 'CreateLongTermPricing',
      },
    },
  )
