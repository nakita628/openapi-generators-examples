import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PromotionsReportPagedCollectionSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(PromotionsReportPagedCollectionSchema)),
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
    toStandardSchemaV1(
      Type.Object({
        limit: Type.Optional(Type.String()),
        marketplace_id: Type.String(),
        offset: Type.Optional(Type.String()),
        promotion_status: Type.Optional(Type.String()),
        promotion_type: Type.Optional(Type.String()),
        q: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
