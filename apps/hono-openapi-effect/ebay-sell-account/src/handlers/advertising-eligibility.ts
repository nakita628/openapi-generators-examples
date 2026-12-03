import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SellerEligibilityMultiProgramResponseSchema } from '../components'

export const advertisingEligibilityHandler = new Hono().get(
  '/advertising_eligibility',
  describeRoute({
    description:
      'This method allows developers to check the seller eligibility status for eBay advertising programs.',
    operationId: 'getAdvertisingEligibility',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(SellerEligibilityMultiProgramResponseSchema),
            ),
          },
        },
        description: 'Success',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '50114': {
              category: 'REQUEST',
              description: "The HTTP request header 'X-EBAY-C-MARKETPLACE-ID' is required.",
              domain: 'API_ACCOUNT',
            },
            '50116': {
              category: 'REQUEST',
              description: 'Invalid program_type(s) {programTypes}.',
              domain: 'API_ACCOUNT',
            },
            '50117': {
              category: 'REQUEST',
              description:
                "Invalid marketplaceId in HTTP request header 'X-EBAY-C-MARKETPLACE-ID' {marketplaceId}.",
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '35001': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_ACCOUNT',
            },
            '35002': {
              category: 'APPLICATION',
              description: 'Internal error. Please wait a few minutes and try the call again.',
              domain: 'API_ACCOUNT',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.account',
          'https://api.ebay.com/oauth/api_scope/sell.account.readonly',
        ],
      },
    ],
    tags: ['advertising_eligibility'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ program_types: Schema.optionalKey(Schema.String) })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
