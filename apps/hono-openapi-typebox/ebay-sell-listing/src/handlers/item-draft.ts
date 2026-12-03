import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ItemDraftSchema, ItemDraftResponseSchema } from '../components'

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

export const itemDraftHandler = new Hono().post(
  '/item_draft/',
  describeRoute({
    description:
      'This call gives Partners the ability to create an eBay draft of a item for their seller using information from their site. This lets the Partner increase the exposure of items on their site and leverage the eBay user listing experience seamlessly. This experience provides guidance on pricing, aspects, etc. and recommendations that help create a listing that is complete and improves the exposure of the listing in search results. After the listing draft is created, the seller logs into their eBay account and uses the listing experience to finish the listing and publish the item on eBay.',
    operationId: 'createItemDraft',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ItemDraftResponseSchema)) },
        },
        description: 'OK',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '155001': {
              category: 'REQUEST',
              description:
                'Missing field: {fieldName}. The indicated field is required for this request. Add the field and resubmit the call.',
              domain: 'API_LISTING',
            },
            '155002': {
              category: 'REQUEST',
              description:
                'The X-EBAY-C-MARKETPLACE-ID header is missing. This is a required header.',
              domain: 'API_LISTING',
            },
            '155003': {
              category: 'REQUEST',
              description:
                'The Marketplace {marketplaceId} is not supported. Supported values are {allowedMarketplaces}.',
              domain: 'API_LISTING',
            },
            '155004': {
              category: 'REQUEST',
              description:
                "To create the draft, we need more information about the item. Please update the title to include unique characteristics of the item, such as brand, model, color, size, capacity, etc. For example, Levi's 501 size 10 black jeans.",
              domain: 'API_LISTING',
            },
            '155005': {
              category: 'REQUEST',
              description: 'Invalid header: {fieldName}. Correct the value and resubmit the call.',
              domain: 'API_LISTING',
            },
            '155006': {
              category: 'REQUEST',
              description: 'Image URLs must be HTTPS.',
              domain: 'API_LISTING',
            },
            '155007': {
              category: 'REQUEST',
              description:
                'Invalid field: {fieldName}. The indicated field contains an invalid value. Correct the value and resubmit the call.',
              domain: 'API_LISTING',
            },
            '155008': {
              category: 'REQUEST',
              description:
                'The currency {currency} is not supported for {fieldName}. The supported currency for the {marketplaceId} marketplace is {supportedCurrencyCode}.',
              domain: 'API_LISTING',
            },
            '155009': {
              category: 'REQUEST',
              description:
                "The 'auctionStartPrice' value must be less than 'auctionReservePrice' value.",
              domain: 'API_LISTING',
            },
            '155010': {
              category: 'REQUEST',
              description: "The 'price' value must be greater than 'auctionReservePrice' value.",
              domain: 'API_LISTING',
            },
            '155011': {
              category: 'REQUEST',
              description:
                "The 'auctionReservePrice' value is not supported for FIXED_PRICE format.",
              domain: 'API_LISTING',
            },
            '155012': {
              category: 'REQUEST',
              description: "The 'price' value must be greater than 'auctionStartPrice' value.",
              domain: 'API_LISTING',
            },
            '155013': {
              category: 'REQUEST',
              description: "The 'auctionStartPrice' value is not supported for FIXED_PRICE format.",
              domain: 'API_LISTING',
            },
            '155014': {
              category: 'REQUEST',
              description: "The 'price' value format is a maximum of two decimal points.",
              domain: 'API_LISTING',
            },
            '155015': {
              category: 'REQUEST',
              description:
                "The 'auctionStartPrice' value format is a maximum of two decimal points.",
              domain: 'API_LISTING',
            },
            '155016': {
              category: 'REQUEST',
              description:
                "The 'auctionReservePrice' value format is a maximum of two decimal points.",
              domain: 'API_LISTING',
            },
            '155017': {
              category: 'REQUEST',
              description:
                "To enable a charity donation, you must submit both 'charityId' and 'donationPercentage'.",
              domain: 'API_LISTING',
            },
            '155018': {
              category: 'REQUEST',
              description:
                'The {condition} item condition is restricted. Please select another item condition. For more details, please refer to the API documentation.',
              domain: 'API_LISTING',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '155000': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_LISTING',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.item.draft'] }],
    tags: ['item_draft'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'content-language': Type.Optional(Type.String()),
        'x-ebay-c-marketplace-id': Type.String(),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ItemDraftSchema)),
  (c) => { throw new Error('Not implemented') },
)
