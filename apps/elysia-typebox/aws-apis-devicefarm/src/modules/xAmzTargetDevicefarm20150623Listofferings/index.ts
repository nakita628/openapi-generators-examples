import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  CurrencyCodeSchema,
  DevicePlatformSchema,
  DoubleSchema,
  LimitExceededExceptionSchema,
  ListOfferingsRequestSchema,
  ListOfferingsResultSchema,
  MessageSchema,
  MonetaryAmountSchema,
  NotEligibleExceptionSchema,
  NotFoundExceptionSchema,
  OfferingSchema,
  OfferingIdentifierSchema,
  OfferingTypeSchema,
  OfferingsSchema,
  PaginationTokenSchema,
  RecurringChargeSchema,
  RecurringChargeFrequencySchema,
  RecurringChargesSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListofferingsModel } from './model'

export const xAmzTargetDevicefarm20150623Listofferings = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    CurrencyCode: CurrencyCodeSchema,
    DevicePlatform: DevicePlatformSchema,
    Double: DoubleSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfferingsRequest: ListOfferingsRequestSchema,
    ListOfferingsResult: ListOfferingsResultSchema,
    Message: MessageSchema,
    MonetaryAmount: MonetaryAmountSchema,
    NotEligibleException: NotEligibleExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Offering: OfferingSchema,
    OfferingIdentifier: OfferingIdentifierSchema,
    OfferingType: OfferingTypeSchema,
    Offerings: OfferingsSchema,
    PaginationToken: PaginationTokenSchema,
    RecurringCharge: RecurringChargeSchema,
    RecurringChargeFrequency: RecurringChargeFrequencySchema,
    RecurringCharges: RecurringChargesSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListOfferings', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetDevicefarm20150623ListofferingsModel.ListOfferingsQuery,
    headers: XAmzTargetDevicefarm20150623ListofferingsModel.ListOfferingsHeaders,
    body: 'ListOfferingsRequest',
    response: {
      200: 'ListOfferingsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'NotEligibleException',
      483: 'LimitExceededException',
      484: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of products or offerings that the user can manage through the API. Each offering record indicates the recurring price per unit and the frequency for that offering. The API returns a <code>NotEligible</code> error if the user is not permitted to invoke the operation. If you must be able to invoke this operation, contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a>.',
      operationId: 'ListOfferings',
    },
  })
