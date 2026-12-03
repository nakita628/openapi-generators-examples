import { Elysia } from 'elysia'
import {
  ArgumentExceptionSchema,
  LimitExceededExceptionSchema,
  ListOfferingPromotionsRequestSchema,
  ListOfferingPromotionsResultSchema,
  MessageSchema,
  NotEligibleExceptionSchema,
  NotFoundExceptionSchema,
  OfferingPromotionSchema,
  OfferingPromotionIdentifierSchema,
  OfferingPromotionsSchema,
  PaginationTokenSchema,
  ServiceAccountExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetDevicefarm20150623ListofferingpromotionsModel } from './model'

export const xAmzTargetDevicefarm20150623Listofferingpromotions = new Elysia()
  .model({
    ArgumentException: ArgumentExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOfferingPromotionsRequest: ListOfferingPromotionsRequestSchema,
    ListOfferingPromotionsResult: ListOfferingPromotionsResultSchema,
    Message: MessageSchema,
    NotEligibleException: NotEligibleExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OfferingPromotion: OfferingPromotionSchema,
    OfferingPromotionIdentifier: OfferingPromotionIdentifierSchema,
    OfferingPromotions: OfferingPromotionsSchema,
    PaginationToken: PaginationTokenSchema,
    ServiceAccountException: ServiceAccountExceptionSchema,
  })
  .post('/#X-Amz-Target=DeviceFarm_20150623.ListOfferingPromotions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetDevicefarm20150623ListofferingpromotionsModel.ListOfferingPromotionsHeaders,
    body: 'ListOfferingPromotionsRequest',
    response: {
      200: 'ListOfferingPromotionsResult',
      480: 'ArgumentException',
      481: 'NotFoundException',
      482: 'NotEligibleException',
      483: 'LimitExceededException',
      484: 'ServiceAccountException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of offering promotions. Each offering promotion record contains the ID and description of the promotion. The API returns a <code>NotEligible</code> error if the caller is not permitted to invoke the operation. Contact <a href="mailto:aws-devicefarm-support@amazon.com">aws-devicefarm-support@amazon.com</a> if you must be able to invoke this operation.',
      operationId: 'ListOfferingPromotions',
    },
  })
