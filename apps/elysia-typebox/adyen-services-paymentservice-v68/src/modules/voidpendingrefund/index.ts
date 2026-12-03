import { Elysia } from 'elysia'
import {
  AmountSchema,
  ModificationResultSchema,
  PlatformChargebackLogicSchema,
  ServiceErrorSchema,
  SplitSchema,
  SplitAmountSchema,
  ThreeDSecureDataSchema,
  VoidPendingRefundRequestSchema,
} from '../../components/schemas'
import { VoidpendingrefundModel } from './model'

export const voidpendingrefund = new Elysia()
  .model({
    Amount: AmountSchema,
    ModificationResult: ModificationResultSchema,
    PlatformChargebackLogic: PlatformChargebackLogicSchema,
    ServiceError: ServiceErrorSchema,
    Split: SplitSchema,
    SplitAmount: SplitAmountSchema,
    ThreeDSecureData: ThreeDSecureDataSchema,
    VoidPendingRefundRequest: VoidPendingRefundRequestSchema,
  })
  .post('/voidPendingRefund', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'VoidPendingRefundRequest',
    response: {
      200: 'ModificationResult',
      400: 'ServiceError',
      401: 'ServiceError',
      403: 'ServiceError',
      422: 'ServiceError',
      500: 'ServiceError',
    },
    detail: {
      tags: ['Modifications'],
      summary: 'Cancel an in-person refund',
      description:
        'This endpoint allows you to cancel an unreferenced refund request before it has been completed.\n\nIn your call, you can refer to the original refund request either by using the `tenderReference`, or the `pspReference`. We recommend implementing based on the `tenderReference`, as this is generated for both offline and online transactions.\n\nFor more information, refer to [Cancel an unreferenced refund](https://docs.adyen.com/point-of-sale/basic-tapi-integration/refund-payment/cancel-unreferenced).',
      operationId: 'post-voidPendingRefund',
      security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    },
  })
