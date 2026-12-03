import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateOffersRequestSchema,
  SendOfferToInterestedBuyersCollectionResponseSchema,
} from '../components'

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

export const sendOfferToInterestedBuyersHandler = new Hono().post(
  '/send_offer_to_interested_buyers',
  describeRoute({
    description:
      'This method sends eligible buyers offers to purchase items in a listing at a discount. When a buyer has shown interest in a listing, they become &quot;eligible&quot; to receive a seller-initiated offer to purchase the item(s). Sellers use findEligibleItems to get the set of listings that have interested buyers. If a listing has interested buyers, sellers can use this method (sendOfferToInterestedBuyers) to send an offer to the buyers who are interested in the listing. The offer gives buyers the ability to purchase the associated listings at a discounted price. For details about how to create seller offers to buyers, see Sending offers to buyers.',
    operationId: 'sendOfferToInterestedBuyers',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(SendOfferToInterestedBuyersCollectionResponseSchema),
            ),
          },
        },
        description: 'Success',
      },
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
            '150005': {
              category: 'REQUEST',
              description: 'Offer contains multiple listings {listingIds}.',
              domain: 'API_NEGOTIATION',
            },
            '150006': {
              category: 'REQUEST',
              description: 'Request cannot be null/empty.',
              domain: 'API_NEGOTIATION',
            },
            '150007': {
              category: 'REQUEST',
              description:
                'Both offer price and discount percentage cannot be present in the request.',
              domain: 'API_NEGOTIATION',
            },
            '150008': {
              category: 'REQUEST',
              description:
                'Price must be at least {minPercentageDifference} less than your Buy It Now price.',
              domain: 'API_NEGOTIATION',
            },
            '150009': {
              category: 'REQUEST',
              description: 'Invalid value for {fieldName}. {additionalInfo}',
              domain: 'API_NEGOTIATION',
            },
            '150027': {
              category: 'REQUEST',
              description:
                'Offer is invalid. Please specify a valid duration of {durationValue} {durationUnit}',
              domain: 'API_NEGOTIATION',
            },
          },
        },
      },
      '409': {
        description: 'Conflict',
        'x-response-codes': {
          errors: {
            '150010': {
              category: 'BUSINESS',
              description:
                'Invalid message. Message cannot contain HTML or blocked words and cannot exceed maximum character limit of 2000.',
              domain: 'API_NEGOTIATION',
            },
            '150011': {
              category: 'BUSINESS',
              description: 'Invalid listingId {listingId}. The listing for this offer has ended.',
              domain: 'API_NEGOTIATION',
            },
            '150012': {
              category: 'BUSINESS',
              description: 'Invalid listingId {listingId}. No such listing for this seller.',
              domain: 'API_NEGOTIATION',
            },
            '150013': {
              category: 'BUSINESS',
              description: 'Invalid listingId {listingId}. {additionalInfo}',
              domain: 'API_NEGOTIATION',
            },
            '150014': {
              category: 'BUSINESS',
              description:
                'Current available quantity for this listing {listingId} is less than the offer quantity.',
              domain: 'API_NEGOTIATION',
            },
            '150015': {
              category: 'BUSINESS',
              description:
                'Invalid price for listing {listingId}. Minimum offer price of {minPrice} not met.',
              domain: 'API_NEGOTIATION',
            },
            '150016': {
              category: 'BUSINESS',
              description:
                'Invalid price for listing {listingId}. Price value exceeds the listing price.',
              domain: 'API_NEGOTIATION',
            },
            '150017': {
              category: 'BUSINESS',
              description: 'Listing {listingId} does not support offer.',
              domain: 'API_NEGOTIATION',
            },
            '150018': {
              category: 'BUSINESS',
              description:
                'Offer is invalid. A best offer currently exists on the listing {listingId}.',
              domain: 'API_NEGOTIATION',
            },
            '150019': {
              category: 'BUSINESS',
              description:
                'Offer is invalid. Listing {listingId} currently has a seller-initiated negotiation.',
              domain: 'API_NEGOTIATION',
            },
            '150020': {
              category: 'BUSINESS',
              description: 'Listing {listingId} has no interested buyers.',
              domain: 'API_NEGOTIATION',
            },
            '150021': {
              category: 'BUSINESS',
              description: 'Seller initiating the offer is not active.',
              domain: 'API_NEGOTIATION',
            },
            '150022': {
              category: 'BUSINESS',
              description: 'Offer is invalid. Maximum allowed offer limit reached.',
              domain: 'API_NEGOTIATION',
            },
            '150023': {
              category: 'BUSINESS',
              description:
                'Offer is invalid. Seller has exceeded their seller-initiated offer limit.',
              domain: 'API_NEGOTIATION',
            },
            '150024': {
              category: 'BUSINESS',
              description: 'Offer is invalid. Items are listed on different sites.',
              domain: 'API_NEGOTIATION',
            },
            '150025': {
              category: 'BUSINESS',
              description: 'Offer is invalid. {additionalInfo}',
              domain: 'API_NEGOTIATION',
            },
            '150026': {
              category: 'BUSINESS',
              description:
                'Listing ID {listingId} is invalid, sellers cannot initiate an offer to a buyer for a Motors listing.',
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
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    tags: ['offer'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  validator('json', toStandardSchemaV1(CreateOffersRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
