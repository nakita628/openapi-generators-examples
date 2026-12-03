import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { PagedEligibleItemCollectionSchema } from '../components'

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
            schema: resolver(toStandardSchemaV1(PagedEligibleItemCollectionSchema)),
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
    toStandardSchemaV1(
      Type.Object({ limit: Type.Optional(Type.String()), offset: Type.Optional(Type.String()) }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
