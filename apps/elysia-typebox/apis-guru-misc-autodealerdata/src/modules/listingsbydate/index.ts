import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ListingSchema,
  ListingRespSchema,
  ListingRespPaginatedSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ListingsbydateModel } from './model'

export const listingsbydate = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Listing: ListingSchema,
    ListingResp: ListingRespSchema,
    ListingRespPaginated: ListingRespPaginatedSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/listingsByDate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsbydateModel.getListingsByDealer_listingsByDate_getQuery,
    response: { 200: 'ListingResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
      summary: 'Listings by Dealer ID and Date',
      description:
        "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over the given timespan by dealer ID. The ID can be found by calling the /getDealers endpoint. \nMaximum time interval between startDate and endDate is 45 days.\nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
      operationId: 'getListingsByDealer_listingsByDate_get',
    },
  })
