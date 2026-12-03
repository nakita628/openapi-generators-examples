import { Elysia } from 'elysia'
import {
  InvalidNextTokenExceptionSchema,
  InvalidResourceExceptionSchema,
  JavaBooleanSchema,
  JobIdSchema,
  ListLimitSchema,
  ListLongTermPricingRequestSchema,
  ListLongTermPricingResultSchema,
  LongTermPricingAssociatedJobIdListSchema,
  LongTermPricingEntryListSchema,
  LongTermPricingIdSchema,
  LongTermPricingListEntrySchema,
  LongTermPricingTypeSchema,
  SnowballTypeSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwsiesnowballjobmanagementserviceListlongtermpricingModel } from './model'

export const xAmzTargetAwsiesnowballjobmanagementserviceListlongtermpricing = new Elysia()
  .model({
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidResourceException: InvalidResourceExceptionSchema,
    JavaBoolean: JavaBooleanSchema,
    JobId: JobIdSchema,
    ListLimit: ListLimitSchema,
    ListLongTermPricingRequest: ListLongTermPricingRequestSchema,
    ListLongTermPricingResult: ListLongTermPricingResultSchema,
    LongTermPricingAssociatedJobIdList: LongTermPricingAssociatedJobIdListSchema,
    LongTermPricingEntryList: LongTermPricingEntryListSchema,
    LongTermPricingId: LongTermPricingIdSchema,
    LongTermPricingListEntry: LongTermPricingListEntrySchema,
    LongTermPricingType: LongTermPricingTypeSchema,
    SnowballType: SnowballTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsiesnowballjobmanagementserviceListlongtermpricingModel.ListLongTermPricingQuery,
      headers:
        XAmzTargetAwsiesnowballjobmanagementserviceListlongtermpricingModel.ListLongTermPricingHeaders,
      body: 'ListLongTermPricingRequest',
      response: {
        200: 'ListLongTermPricingResult',
        480: 'InvalidResourceException',
        481: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description: 'Lists all long-term pricing types.',
        operationId: 'ListLongTermPricing',
      },
    },
  )
