import { Elysia, t } from 'elysia'
import {
  APIKeyInfoSchema,
  ResponseParametersSchema,
  ZoneInfoSchema,
  ZoneStatisticsSchema,
  ZoneStatsSchema,
} from '../../components/schemas'
import { InfoModel } from './model'

export const info = new Elysia()
  .model({
    APIKeyInfo: APIKeyInfoSchema,
    ResponseParameters: ResponseParametersSchema,
    ZoneInfo: ZoneInfoSchema,
    ZoneStatistics: ZoneStatisticsSchema,
    ZoneStats: ZoneStatsSchema,
  })
  .get('/info/api', ({ query }) => { throw new Error('Not implemented') }, {
    query: InfoModel.get_api_info_itemQuery,
    response: { 200: 'APIKeyInfo' },
    detail: { tags: ['info/'], operationId: 'get_api_info_item' },
  })
  .get('/info/stat', ({ query }) => { throw new Error('Not implemented') }, {
    query: InfoModel.get_statistics_collectionQuery,
    response: { 200: InfoModel.get_statistics_collectionResponse200 },
    detail: {
      tags: ['info/'],
      summary: 'Returns overall stagtistics',
      operationId: 'get_statistics_collection',
    },
  })
  .get('/info/stat/:zone', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InfoModel.get_statistics_itemParams,
    query: InfoModel.get_statistics_itemQuery,
    response: { 200: 'ZoneStats', 404: t.Void() },
    detail: {
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      operationId: 'get_statistics_item',
    },
  })
  .get('/info/tld', () => { throw new Error('Not implemented') }, {
    response: { 200: InfoModel.getInfoTldResponse200 },
    detail: { tags: ['info/'], summary: 'Returns overall Tld info', operationId: 'getInfoTld' },
  })
  .get('/info/tld/:zone', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: InfoModel.getInfoTldByZoneParams,
    query: InfoModel.getInfoTldByZoneQuery,
    response: { 200: 'ZoneInfo', 404: t.Void() },
    detail: {
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      operationId: 'getInfoTldByZone',
    },
  })
