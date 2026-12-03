import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SummaryReportResponseSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const promotionSummaryReportHandler = new Hono().get(
  '/promotion_summary_report',
  describeRoute({
    description:
      'This method generates a report that summarizes the seller\'s promotions for the specified eBay marketplace. The report returns information on <code>RUNNING</code>, <code>PAUSED</code>, and <code>ENDED</code> promotions (deleted reports are not returned) and summarizes the seller\'s campaign performance for all promotions on a given site.  <br><br>For information about summary reports, see <a href="/api-docs/sell/static/marketing/pm-summary-report.html">Reading the item promotion Summary report</a>.',
    operationId: 'getPromotionSummaryReport',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SummaryReportResponseSchema)) },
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
  validator('query', toStandardSchemaV1(Type.Object({ marketplace_id: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
