import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ListingSchema,
  ListingRespSchema,
  ListingRespPaginatedSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ListingsModel } from './model'

export const listings = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Listing: ListingSchema,
    ListingResp: ListingRespSchema,
    ListingRespPaginated: ListingRespPaginatedSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/listings', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsModel.getListingsByDealer_listings_getQuery,
    response: { 200: 'ListingResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
      summary: 'Listings by Dealer ID',
      description:
        "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over the last 45 days by dealer ID. The ID can be found by calling the /getDealers endpoint. \nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
      operationId: 'getListingsByDealer_listings_get',
    },
  })
