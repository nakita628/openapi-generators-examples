import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ProductSchema } from '../components'

export const productHandler = new Hono().get(
  '/product/:epid',
  describeRoute({
    description:
      "This method retrieves details of the catalog product identified by the eBay product identifier (ePID) specified in the request. These details include the product's title and description, aspects and their values, associated images, applicable category IDs, and any recognized identifiers that apply to the product. <br /><br /> For a new listing, you can use the <b>search</b> method to identify candidate products on which to base the listing, then use the <b>getProduct</b> method to present the full details of those candidate products to the seller to make a a final selection.",
    operationId: 'getProduct',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProductSchema)) },
        },
        description: 'OK',
      },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '75007': {
              category: 'REQUEST',
              description:
                'Currently, the {marketplaceId} marketplace is not supported. The supported Marketplaces are: {allowedMarketplaces}.',
              domain: 'API_CATALOG',
            },
            '75010': {
              category: 'REQUEST',
              description: 'The specified EPID value {epid} was not found.',
              domain: 'API_CATALOG',
            },
            '75011': {
              category: 'REQUEST',
              description:
                'The specified EPID value {epid} no longer exists. Its new value is {newepid}.',
              domain: 'API_CATALOG',
            },
            '75015': {
              category: 'REQUEST',
              description: 'Insufficient permissions to fulfill the request.',
              domain: 'API_CATALOG',
            },
            '75016': {
              category: 'REQUEST',
              description: 'The specified EPID value {epid} is no longer available.',
              domain: 'API_CATALOG',
            },
          },
        },
      },
      '403': { description: 'Forbidden' },
      '404': { description: 'Not Found' },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '75000': {
              category: 'APPLICATION',
              description:
                'There was a problem with an eBay internal system or process. Contact eBay developer support for assistance.',
              domain: 'API_CATALOG',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.inventory',
          'https://api.ebay.com/oauth/api_scope/commerce.catalog.readonly',
        ],
      },
    ],
    tags: ['product'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ epid: Schema.String }))),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
