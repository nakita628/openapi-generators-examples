import { Elysia, t } from 'elysia'
import {
  ApiCoreDtoClickStreamHitSchema,
  ApiCoreDtoClickStreamHitBrowserInfoSchema,
  ApiCoreDtoClickStreamHitConversionInfoSchema,
  ApiCoreDtoClickStreamHitDatapointInfoSchema,
  ApiCoreDtoClickStreamHitLocationInfoSchema,
  ApiCoreDtoClickStreamHitOsInfoSchema,
  ApiCoreDtoClickStreamHitSourceSchema,
  ApiCoreDtoTagsTagSchema,
  ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
} from '../../components/schemas'
import { ClickstreamModel } from './model'

export const clickstream = new Elysia()
  .model({
    ApiCoreDtoClickStreamHit: ApiCoreDtoClickStreamHitSchema,
    ApiCoreDtoClickStreamHitBrowserInfo: ApiCoreDtoClickStreamHitBrowserInfoSchema,
    ApiCoreDtoClickStreamHitConversionInfo: ApiCoreDtoClickStreamHitConversionInfoSchema,
    ApiCoreDtoClickStreamHitDatapointInfo: ApiCoreDtoClickStreamHitDatapointInfoSchema,
    ApiCoreDtoClickStreamHitLocationInfo: ApiCoreDtoClickStreamHitLocationInfoSchema,
    ApiCoreDtoClickStreamHitOsInfo: ApiCoreDtoClickStreamHitOsInfoSchema,
    ApiCoreDtoClickStreamHitSource: ApiCoreDtoClickStreamHitSourceSchema,
    ApiCoreDtoTagsTag: ApiCoreDtoTagsTagSchema,
    ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit:
      ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHitSchema,
  })
  .get('/clickstream', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClickstreamModel.ClickStream_GetQuery,
    response: {
      200: 'ApiCoreResponsesEntitiesResponseApiCoreDtoClickStreamHit',
      401: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['ClickStream'],
      summary: 'Retrieve the latest list of events of this account. Limited to last 100.',
      operationId: 'ClickStream_Get',
    },
  })
