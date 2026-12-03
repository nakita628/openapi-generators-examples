import { Elysia, t } from 'elysia'
import {
  RequestReviewShoppingAdsRequestSchema,
  ShoppingAdsProgramStatusSchema,
  ShoppingAdsProgramStatusRegionStatusSchema,
  ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema,
} from '../../components/schemas'
import { ShoppingadsprogramModel } from './model'

export const shoppingadsprogram = new Elysia()
  .model({
    RequestReviewShoppingAdsRequest: RequestReviewShoppingAdsRequestSchema,
    ShoppingAdsProgramStatus: ShoppingAdsProgramStatusSchema,
    ShoppingAdsProgramStatusRegionStatus: ShoppingAdsProgramStatusRegionStatusSchema,
    ShoppingAdsProgramStatusReviewIneligibilityReasonDetails:
      ShoppingAdsProgramStatusReviewIneligibilityReasonDetailsSchema,
  })
  .get('/:cssGroupId/shoppingadsprogram', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ShoppingadsprogramModel.contentShoppingadsprogramGetParams,
    query: ShoppingadsprogramModel.contentShoppingadsprogramGetQuery,
    response: { 200: 'ShoppingAdsProgramStatus' },
    detail: {
      tags: ['shoppingadsprogram'],
      description:
        'Retrieves the status and review eligibility for the Shopping Ads program. Returns errors and warnings if they require action to resolve, will become disapprovals, or impact impressions. Use `accountstatuses` to view all issues for an account.',
      operationId: 'content.shoppingadsprogram.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .post('/:cssGroupId/shoppingadsprogram/requestreview', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ShoppingadsprogramModel.contentShoppingadsprogramRequestreviewParams,
    query: ShoppingadsprogramModel.contentShoppingadsprogramRequestreviewQuery,
    body: 'RequestReviewShoppingAdsRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['shoppingadsprogram'],
      description:
        'Requests a review of Shopping ads in a specific region. This method is only available to selected merchants.',
      operationId: 'content.shoppingadsprogram.requestreview',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
