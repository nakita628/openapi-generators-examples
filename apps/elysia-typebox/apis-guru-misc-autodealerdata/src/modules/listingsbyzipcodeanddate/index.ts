import { Elysia } from 'elysia'
import {
  HTTPValidationErrorSchema,
  ListingSchema,
  ListingRespSchema,
  ListingRespPaginatedSchema,
  ValidationErrorSchema,
} from '../../components/schemas'
import { ListingsbyzipcodeanddateModel } from './model'

export const listingsbyzipcodeanddate = new Elysia()
  .model({
    HTTPValidationError: HTTPValidationErrorSchema,
    Listing: ListingSchema,
    ListingResp: ListingRespSchema,
    ListingRespPaginated: ListingRespPaginatedSchema,
    ValidationError: ValidationErrorSchema,
  })
  .get('/listingsByZipCodeAndDate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ListingsbyzipcodeanddateModel.listingsByZipCodeAndDate_listingsByZipCodeAndDate_getQuery,
    response: { 200: 'ListingResp', 422: 'HTTPValidationError' },
    detail: {
      tags: ['Vehicle Data', 'Analyst Plan Or Greater'],
      summary: 'Listings by ZipCode and Date',
      description:
        "See /listings2 endpoint for more flexible listing search.\nReturns a dealer's listings over up to the last 45 days in the provided dealership's zip code. For example 92701.\nListing keys are: vin, askPrice, msrp, isNew, firstSeen, lastSeen, modelName, brandName.\nResults are paginated in chunks of up to 20 vehicles. Prices are in the dealer's local currency (generally USD).",
      operationId: 'listingsByZipCodeAndDate_listingsByZipCodeAndDate_get',
    },
  })
