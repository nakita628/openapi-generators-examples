import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PagedEligibleItemCollectionSchema } from '../components'

export const findEligibleItemsHandler = new Hono().get(
  '/find_eligible_items',
  describeRoute({
    description:
      "This method evaluates a seller's current listings and returns the set of IDs that are eligible for a seller-initiated discount offer to a buyer. A listing ID is returned only when one or more buyers have shown an &quot;interest&quot; in the listing. If any buyers have shown interest in a listing, the seller can initiate a &quot;negotiation&quot; with them by calling sendOfferToInterestedBuyers, which sends all interested buyers a message that offers the listing at a discount. For details about how to create seller offers to buyers, see Sending offers to buyers.",
    operationId: 'findEligibleItems',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PagedEligibleItemCollectionSchema)),
          },
        },
        description: 'Success',
      },
      '204': { description: 'No Content' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '150001': {
              category: 'REQUEST',
              description: 'Mandatory headers are missing.',
              domain: 'API_NEGOTIATION',
            },
            '150002': {
              category: 'REQUEST',
              description:
                'The marketplace value {marketplaceId} is not supported. The supported values are: {marketplaceIds}',
              domain: 'API_NEGOTIATION',
            },
            '150003': {
              category: 'REQUEST',
              description: 'Invalid limit. Limit should be between {minLimit} and {maxLimit}.',
              domain: 'API_NEGOTIATION',
            },
            '150004': {
              category: 'REQUEST',
              description: 'Invalid offset. Offset cannot be less than 0.',
              domain: 'API_NEGOTIATION',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '150000': {
              category: 'APPLICATION',
              description:
                'Internal error. Please try the call again after a minute or two. If the error persists, contact eBay developer support for assistance.',
              domain: 'API_NEGOTIATION',
            },
          },
        },
      },
    },
    security: [
      {
        api_auth: [
          'https://api.ebay.com/oauth/api_scope/sell.inventory.readonly',
          'https://api.ebay.com/oauth/api_scope/sell.inventory',
        ],
      },
    ],
    tags: ['offer'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        limit: Schema.optionalKey(Schema.String),
        offset: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(Schema.Struct({ 'x-ebay-c-marketplace-id': Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
