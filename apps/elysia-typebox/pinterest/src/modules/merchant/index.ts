import { Elysia } from 'elysia'
import {
  MerchantApprovalStatusTypeSchema,
  MerchantPendingReasonSchema,
  MerchantStatusResponseSchema,
  PinterestLibErrorSchema,
} from '../../components/schemas'
import { MerchantModel } from './model'

export const merchant = new Elysia()
  .model({
    MerchantApprovalStatusType: MerchantApprovalStatusTypeSchema,
    MerchantPendingReason: MerchantPendingReasonSchema,
    MerchantStatusResponse: MerchantStatusResponseSchema,
    PinterestLibError: PinterestLibErrorSchema,
  })
  .get('/merchant/:merchant_id/status', ({ params }) => { throw new Error('Not implemented') }, {
    params: MerchantModel.merchantStatusGetParams,
    response: {
      200: 'MerchantStatusResponse',
      400: 'PinterestLibError',
      401: 'PinterestLibError',
      403: 'PinterestLibError',
      404: 'PinterestLibError',
      429: 'PinterestLibError',
      default: 'PinterestLibError',
    },
    detail: {
      tags: ['merchant_status'],
      summary: 'Get merchant status',
      description: 'Get the approval status of a merchant, including any pending reasons.',
      operationId: 'merchant_status/get',
      security: [{ pinterest_oauth2: ['catalogs:read'] }],
    },
  })
