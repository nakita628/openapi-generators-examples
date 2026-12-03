import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  FindListingRecommendationRequestSchema,
  PagedListingRecommendationCollectionSchema,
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

export const findHandler = new Hono().post(
  '/find',
  describeRoute({
    description:
      "The find method currently returns information for a single recommendation type (AD) which contains information that sellers can use to configure Promoted Listings ad campaigns. The response from this method includes an array of the seller's listing IDs, where each element in the array contains recommendations related to the associated listing ID. For details on how to use this method, see Using the Recommendation API to help configure campaigns. The AD recommendation type The AD type contains two sets of information: The promoteWithAd indicator The promoteWithAd response field indicates whether or not eBay recommends you place the associated listing in a Promoted Listings ad campaign. The returned value is set to either RECOMMENDED or UNDETERMINED, where RECOMMENDED identifies the listings that will benefit the most from having them included in an ad campaign. The bid percentage Also known as the &quot;ad rate,&quot; the bidPercentage field provides the current trending bid percentage of similarly promoted items in the marketplace. The ad rate is a user-specified value that indicates the level of promotion that eBay applies to the campaign across the marketplace. The value is also used to calculate the Promotion Listings fee, which is assessed to the seller if a Promoted Listings action results in the sale of an item. Configuring the request You can configure a request to review all of a seller's currently active listings, or just a subset of them. All active listings &ndash; If you leave the request body empty, the request targets all the items currently listed by the seller. Here, the response is filtered to contain only the items where promoteWithAd equals RECOMMENDED. In this case, eBay recommends that all the returned listings should be included in a Promoted Listings ad campaign. Selected listing IDs &ndash; If you populate the request body with a set of listingIds, the response contains data for all the specified listing IDs. In this scenario, the response provides you with information on listings where the promoteWithAd can be either RECOMMENDED or UNDETERMINED. The paginated response Because the response can contain many listing IDs, the findListingRecommendations method paginates the response set. You can control size of the returned pages, as well as an offset that dictates where to start the pagination, using query parameters in the request.",
    operationId: 'findListingRecommendations',
    responses: {
      '200': {
        content: {
          'application/json;charset=UTF-8': {
            schema: resolver(toStandardSchemaV1(PagedListingRecommendationCollectionSchema)),
          },
        },
        description: 'Success',
      },
      '204': { description: 'No Content' },
      '400': {
        description: 'Bad Request',
        'x-response-codes': {
          errors: {
            '145101': {
              category: 'REQUEST',
              description:
                'The marketplace value {marketplaceId} is not supported. The supported values are: {marketplaceIds}. ',
              domain: 'API_RECOMMENDATION',
            },
            '145102': {
              category: 'REQUEST',
              description: 'Invalid value {recommendationTypes} for recommendationTypes filter',
              domain: 'API_RECOMMENDATION',
            },
            '145103': {
              category: 'REQUEST',
              description: 'You must specify at least one listing ID.',
              domain: 'API_RECOMMENDATION',
            },
            '145104': {
              category: 'REQUEST',
              description: 'The recommendationTypes filter accepts a single value only.',
              domain: 'API_RECOMMENDATION',
            },
            '145105': {
              category: 'REQUEST',
              description: 'Invalid listing Ids {listingIds}.',
              domain: 'API_RECOMMENDATION',
            },
            '145106': {
              category: 'REQUEST',
              description:
                'Listing ID limit exceeded. You can pass up to a maximum of 500 listing IDs per request.',
              domain: 'API_RECOMMENDATION',
            },
          },
        },
      },
      '500': {
        description: 'Internal Server Error',
        'x-response-codes': {
          errors: {
            '145000': {
              category: 'APPLICATION',
              description: 'Internal error. Please wait a few minutes and try the call again',
              domain: 'API_RECOMMENDATION',
            },
          },
        },
      },
    },
    security: [{ api_auth: ['https://api.ebay.com/oauth/api_scope/sell.inventory'] }],
    tags: ['listing_recommendation'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        filter: Type.Optional(Type.String()),
        limit: Type.Optional(Type.String()),
        offset: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-ebay-c-marketplace-id': Type.String() })),
  ),
  validator('json', toStandardSchemaV1(FindListingRecommendationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
