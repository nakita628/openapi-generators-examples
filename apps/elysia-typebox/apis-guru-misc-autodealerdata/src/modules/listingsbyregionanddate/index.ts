import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ListingSchema,
  ListingRespSchema,
  ListingRespPaginatedSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ListingsbyregionanddateModel } from './model'

export const listingsbyregionanddate = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Listing: ListingSchema,
    ListingResp: ListingRespSchema,
    ListingRespPaginated: ListingRespPaginatedSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/listingsByRegionAndDate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsbyregionanddateModel.getListingsByRegionAndDate_listingsByRegionAndDate_getQuery,
    response: { 200: 'ListingResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
      summary: 'Listings by Region and Date',
      description:
        "See /listings2 endpoint for more flexible listing search.\nReturns listings active in a region in the given date range [startdate, endDate), or in other words dates that satisfy startDate <= X < endDate. Maximum range is 45 days \nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
      operationId: 'getListingsByRegionAndDate_listingsByRegionAndDate_get',
    },
  })
