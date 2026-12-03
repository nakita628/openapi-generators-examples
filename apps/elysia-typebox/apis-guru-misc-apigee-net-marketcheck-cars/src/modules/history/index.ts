import { Elysia } from 'elysia'
import {
  ErrorSchema,
  HistoricalListingSchema,
  ListingFinanceSchema,
  ListingLeaseSchema,
} from '../../components/schemas'
import { HistoryModel } from './model'

export const history = new Elysia()
  .model({
    Error: ErrorSchema,
    HistoricalListing: HistoricalListingSchema,
    ListingFinance: ListingFinanceSchema,
    ListingLease: ListingLeaseSchema,
  })
  .get('/history/car/uk/:vrm', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HistoryModel.getHistoryCarUkByVrmParams,
    query: HistoryModel.getHistoryCarUkByVrmQuery,
    response: { 200: HistoryModel.getHistoryCarUkByVrmResponse200, default: 'Error' },
    detail: {
      tags: ['Cars History API'],
      summary: 'Get a cars online listing history',
      description:
        'The history API returns online listing history for a car identified by its VRM. History listings are sorted in the descending order of the listing date / last seen date',
      operationId: 'getHistoryCarUkByVrm',
    },
  })
  .get('/history/car/:vin', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: HistoryModel.getCarHistoryParams,
    query: HistoryModel.getCarHistoryQuery,
    response: { 200: HistoryModel.getCarHistoryResponse200, default: 'Error' },
    detail: {
      tags: ['Cars History API'],
      summary: 'Get a cars online listing history',
      description:
        'The history API returns online listing history for a car identified by its VIN. History listings are sorted in the descending order of the listing date / last seen date',
      operationId: 'getCarHistory',
    },
  })
