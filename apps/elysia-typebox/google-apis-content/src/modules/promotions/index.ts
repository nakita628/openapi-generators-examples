import { Elysia } from 'elysia'
import {
  PriceAmountSchema,
  PromotionSchema,
  PromotionPromotionStatusSchema,
  PromotionPromotionStatusDestinationStatusSchema,
  PromotionPromotionStatusPromotionIssueSchema,
  TimePeriodSchema,
} from '../../components/schemas'
import { PromotionsModel } from './model'

export const promotions = new Elysia()
  .model({
    PriceAmount: PriceAmountSchema,
    Promotion: PromotionSchema,
    PromotionPromotionStatus: PromotionPromotionStatusSchema,
    PromotionPromotionStatusDestinationStatus: PromotionPromotionStatusDestinationStatusSchema,
    PromotionPromotionStatusPromotionIssue: PromotionPromotionStatusPromotionIssueSchema,
    TimePeriod: TimePeriodSchema,
  })
  .post('/:cssGroupId/promotions', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: PromotionsModel.contentPromotionsCreateParams,
    query: PromotionsModel.contentPromotionsCreateQuery,
    body: 'Promotion',
    response: { 200: 'Promotion' },
    detail: {
      tags: ['promotions'],
      description:
        'Inserts a promotion for your Merchant Center account. If the promotion already exists, then it updates the promotion instead. To [end or delete] (https://developers.google.com/shopping-content/guides/promotions#end_a_promotion) a promotion update the time period of the promotion to a time that has already passed.',
      operationId: 'content.promotions.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
  .get('/:cssGroupId/promotions/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PromotionsModel.contentPromotionsGetParams,
    query: PromotionsModel.contentPromotionsGetQuery,
    response: { 200: 'Promotion' },
    detail: {
      tags: ['promotions'],
      description: 'Retrieves a promotion from your Merchant Center account.',
      operationId: 'content.promotions.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/content'],
          Oauth2c: ['https://www.googleapis.com/auth/content'],
        },
      ],
    },
  })
