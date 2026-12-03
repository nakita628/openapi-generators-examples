import { Elysia } from 'elysia'
import {
  AftermarketListingActionSchema,
  AftermarketListingExpiryCreateSchema,
  ErrorSchema,
  ErrorFieldSchema,
  ErrorLimitSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AftermarketListingAction: AftermarketListingActionSchema,
    AftermarketListingExpiryCreate: AftermarketListingExpiryCreateSchema,
    Error: ErrorSchema,
    ErrorField: ErrorFieldSchema,
    ErrorLimit: ErrorLimitSchema,
  })
  .delete('/v1/aftermarket/listings', ({ query }) => { throw new Error('Not implemented') }, {
    query: V1Model.deleteListingsQuery,
    response: {
      200: 'AftermarketListingAction',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Remove listings from GoDaddy Auction',
      operationId: 'deleteListings',
    },
  })
  .post('/v1/aftermarket/listings/expiry', ({ body }) => { throw new Error('Not implemented') }, {
    body: V1Model.addExpiryListingsBody,
    response: {
      200: 'AftermarketListingAction',
      400: 'Error',
      401: 'Error',
      403: 'Error',
      422: 'Error',
      429: 'ErrorLimit',
      500: 'Error',
    },
    detail: {
      tags: ['v1'],
      summary: 'Add expiry listings into GoDaddy Auction',
      operationId: 'addExpiryListings',
    },
  })
