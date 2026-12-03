import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoClickStreamHitSchema,
  ApiCoreDtoClickStreamHitBrowserInfoSchema,
  ApiCoreDtoClickStreamHitConversionInfoSchema,
  ApiCoreDtoClickStreamHitDatapointInfoSchema,
  ApiCoreDtoClickStreamHitListPageSchema,
  ApiCoreDtoClickStreamHitLocationInfoSchema,
  ApiCoreDtoClickStreamHitOsInfoSchema,
  ApiCoreDtoClickStreamHitSourceSchema,
  ApiCoreDtoTagsTagSchema,
} from '../../components/schemas'
import { HitsModel } from './model'

export const hits = new Elysia()
  .model({
    ApiCoreDtoClickStreamHit: ApiCoreDtoClickStreamHitSchema,
    ApiCoreDtoClickStreamHitBrowserInfo: ApiCoreDtoClickStreamHitBrowserInfoSchema,
    ApiCoreDtoClickStreamHitConversionInfo: ApiCoreDtoClickStreamHitConversionInfoSchema,
    ApiCoreDtoClickStreamHitDatapointInfo: ApiCoreDtoClickStreamHitDatapointInfoSchema,
    ApiCoreDtoClickStreamHitListPage: ApiCoreDtoClickStreamHitListPageSchema,
    ApiCoreDtoClickStreamHitLocationInfo: ApiCoreDtoClickStreamHitLocationInfoSchema,
    ApiCoreDtoClickStreamHitOsInfo: ApiCoreDtoClickStreamHitOsInfoSchema,
    ApiCoreDtoClickStreamHitSource: ApiCoreDtoClickStreamHitSourceSchema,
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
  })
  .get('/hits', ({ query }) => { throw new Error('Not implemented') }, {
    query: HitsModel.Hits_GetHitsQuery,
    response: { 200: 'ApiCoreDtoClickStreamHitListPage', 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Hits'],
      summary: 'Retrieve the list of events related to this account.',
      operationId: 'Hits_GetHits',
    },
  })
