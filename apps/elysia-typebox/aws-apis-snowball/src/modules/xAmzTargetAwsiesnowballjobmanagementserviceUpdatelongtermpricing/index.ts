import { Elysia } from 'elysia'
import {
  InvalidResourceExceptionSchema,
  JavaBooleanSchema,
  JobIdSchema,
  LongTermPricingIdSchema,
  UpdateLongTermPricingRequestSchema,
  UpdateLongTermPricingResultSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceUpdatelongtermpricingModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceUpdatelongtermpricing = new Elysia()
  .model({
    InvalidResourceException: InvalidResourceExceptionSchema,
    JavaBoolean: JavaBooleanSchema,
    JobId: JobIdSchema,
    LongTermPricingId: LongTermPricingIdSchema,
    UpdateLongTermPricingRequest: UpdateLongTermPricingRequestSchema,
    UpdateLongTermPricingResult: UpdateLongTermPricingResultSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceUpdatelongtermpricingModel.UpdateLongTermPricingHeaders,
      body: 'UpdateLongTermPricingRequest',
      response: { 200: 'UpdateLongTermPricingResult', 480: 'InvalidResourceException' },
      detail: {
        tags: [],
        description: 'Updates the long-term pricing type.',
        operationId: 'UpdateLongTermPricing',
      },
    },
  )
