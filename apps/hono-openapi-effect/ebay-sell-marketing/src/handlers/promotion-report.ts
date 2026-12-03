import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PromotionsReportPagedCollectionSchema } from '../components'

export const promotionReportHandler = new Hono().get(
  '/promotion_report',
  describeRoute({
    description:
      "This method generates a report that lists the seller's running, paused, and ended promotions for the specified eBay marketplace. The result set can be filtered by the promotion status and the number of results to return. You can also supply <i>keywords</i> to limit the report to promotions that contain the specified keywords. <br><br>Specify the eBay marketplace for which you want the report run using the <b>marketplace_id</b> query parameter. Supply additional query parameters to control the report as needed.",
    operationId: 'getPromotionReports',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PromotionsReportPagedCollectionSchema)),
          },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '38204': {
              category: 'REQUEST',
              description:
                'The seller is not eligible for promotions because they do not have an eBay Store or they have not accepted the terms and conditions for creating a promotion on this Marketplace, see the documentation for this call.',
              domain: 'API_MARKETING',
            },
            '38211': {
              category: 'REQUEST',
              description:
                'The offset value must be an integer value greater than or equal to zero.',
              domain: 'API_MARKETING',
            },
            '38213': {
              category: 'REQUEST',
              description:
                'You can query a limit of between 0 and 200 promotion records at a time. Update the request and resubmit the call.',
              domain: 'API_MARKETING',
            },
            '38240': {
              category: 'REQUEST',
              description:
                "Invalid input for the 'promotionStatus' field. For help, see the documentation for this call.",
              domain: 'API_MARKETING',
            },
            '345141': {
              category: 'REQUEST',
              description:
                "Invalid input for the 'promotionType' field. For help, see the documentation for this call.",
              domain: 'API_MARKETING',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '38201': {
              category: 'APPLICATION',
              description:
                'Internal server error encountered. If this problem persists, contact the eBay Developers Program for support.',
              domain: 'API_MARKETING',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.marketing.readonly',
          'https://api.ebay.com/oauth/api_scope/sell.marketing',
        ],
      },
    ],
    tags: ['promotion_report'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        marketplace_id: Schema.String,
        offset: Schema.optionalKey(Schema.String),
        promotion_status: Schema.optionalKey(Schema.String),
        promotion_type: Schema.optionalKey(Schema.String),
        q: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
