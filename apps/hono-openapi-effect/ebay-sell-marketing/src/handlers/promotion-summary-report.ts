import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SummaryReportResponseSchema } from '../components'

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  describeRoute({
    description:
      'This method generates a report that summarizes the seller\'s promotions for the specified eBay marketplace. The report returns information on <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code> promotions (deleted reports are not returned) and summarizes the seller\'s campaign performance for all promotions on a given site.  <br><br>For information about summary reports, see <a href="/api-docs/sell/static/marketing/pm-summary-report.html">Reading the item promotion Summary report</a>.',
    operationId: 'getPromotionSummaryReport',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SummaryReportResponseSchema)),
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
          },
        },
      },
      '404': { description: 'Not Found' },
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
    tags: ['promotion_summary_report'],
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ marketplace_id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
