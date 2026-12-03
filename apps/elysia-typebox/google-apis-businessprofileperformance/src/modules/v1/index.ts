import { Elysia } from 'elysia'
import {
  InsightsValueSchema,
  ListSearchKeywordImpressionsMonthlyResponseSchema,
  SearchKeywordCountSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    InsightsValue: InsightsValueSchema,
    ListSearchKeywordImpressionsMonthlyResponse: ListSearchKeywordImpressionsMonthlyResponseSchema,
    SearchKeywordCount: SearchKeywordCountSchema,
  })
  .get('/v1/:parent/searchkeywords/impressions/monthly', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.businessprofileperformanceLocationsSearchkeywordsImpressionsMonthlyListParams,
    query: V1Model.businessprofileperformanceLocationsSearchkeywordsImpressionsMonthlyListQuery,
    response: { 200: 'ListSearchKeywordImpressionsMonthlyResponse' },
    detail: {
      tags: ['locations'],
      description:
        'Returns the search keywords used to find a business in search or maps. Each search keyword is accompanied by impressions which are aggregated on a monthly basis. Example request: `GET https://businessprofileperformance.googleapis.com/v1/locations/12345/searchkeywords/impressions/monthly?monthly_range.start_month.year=2022&monthly_range.start_month.month=1&monthly_range.end_month.year=2022&monthly_range.end_month.month=3`',
      operationId: 'businessprofileperformance.locations.searchkeywords.impressions.monthly.list',
    },
  })
