import { Elysia, t } from 'elysia'
import {
  AreaSchema,
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  QualitiesSchema,
  SiteResponseSchema,
  SiteResultSchema,
  SiteTypeSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
  SitesSchema,
} from '../../components/schemas'
import { VVersionModel } from './model'

export const vVersion = new Elysia()
  .model({
    Area: AreaSchema,
    AreaResponse: AreaResponseSchema,
    DailyQualityResponse: DailyQualityResponseSchema,
    Object: ObjectSchema,
    OverallQualityResponse: OverallQualityResponseSchema,
    Qualities: QualitiesSchema,
    SiteResponse: SiteResponseSchema,
    SiteResult: SiteResultSchema,
    SiteType: SiteTypeSchema,
    SiteTypeLayer: SiteTypeLayerSchema,
    SiteTypeResponse: SiteTypeResponseSchema,
    Sites: SitesSchema,
  })
  .get('/v:version/areas', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.Areas_GetParams,
    response: { 200: 'AreaResponse', 400: t.Void(), 500: t.Void() },
    detail: { tags: ['Areas'], summary: 'Returns list of areas', operationId: 'Areas_Get' },
  })
  .get('/v:version/areas/:area_Ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.getVByVersionAreasByArea_IdsParams,
    response: { 200: 'AreaResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Areas'],
      summary: 'Returns details of selected area',
      operationId: 'getVByVersionAreasByArea_Ids',
    },
  })
  .get('/v:version/quality/daily', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.Quality_GetDailyDataQualityForSiteParams,
    query: VVersionModel.Quality_GetDailyDataQualityForSiteQuery,
    response: { 200: 'DailyQualityResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Quality'],
      summary: 'Get Site DailyQuality',
      operationId: 'Quality_GetDailyDataQualityForSite',
    },
  })
  .get('/v:version/quality/overall', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.Quality_GetOverallDataQualityForSitesParams,
    query: VVersionModel.Quality_GetOverallDataQualityForSitesQuery,
    response: { 200: 'OverallQualityResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Quality'],
      summary: 'Get Site OverallQuality',
      operationId: 'Quality_GetOverallDataQualityForSites',
    },
  })
  .get('/v:version/reports/:report_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.Reports_IndexParams,
    query: VVersionModel.Reports_IndexQuery,
    response: { 200: 'Object', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Gets the daily report.',
      description: "Get's the report.",
      operationId: 'Reports_Index',
    },
  })
  .get('/v:version/reports/:report_type/to/:end_date/:report_type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.getVByVersionReportsByReport_typeToByEnd_dateByReport_typeParams,
    query: VVersionModel.getVByVersionReportsByReport_typeToByEnd_dateByReport_typeQuery,
    response: { 200: 'Object', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Reports'],
      summary: 'Gets the daily report.',
      description: "Get's the report.",
      operationId: 'getVByVersionReportsByReport_typeToByEnd_dateByReport_type',
    },
  })
  .get('/v:version/sites', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.Sites_IndexParams,
    response: { 200: 'SiteResponse', 400: t.Void(), 500: t.Void() },
    detail: { tags: ['Sites'], summary: 'Get a list of sites', operationId: 'Sites_Index' },
  })
  .get('/v:version/sites/:site_Ids', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.getVByVersionSitesBySite_IdsParams,
    response: { 200: 'SiteResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Sites'],
      summary: 'Get selected sites',
      operationId: 'getVByVersionSitesBySite_Ids',
    },
  })
  .get('/v:version/sitetypes', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.SiteTypes_IndexParams,
    response: { 200: 'SiteTypeResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: ['SiteTypes'],
      summary: 'Return list of site types',
      operationId: 'SiteTypes_Index',
    },
  })
  .get('/v:version/sitetypes/:siteType_Id/sites', ({ params }) => { throw new Error('Not implemented') }, {
    params: VVersionModel.SiteTypes_GetSitesForPublicFacingAPIParams,
    response: { 200: 'SiteTypeLayer', 400: t.Void(), 404: t.Void(), 500: t.Void() },
    detail: {
      tags: ['SiteTypes'],
      summary: 'Returns the layer metadata for the LayerId specified.',
      operationId: 'SiteTypes_GetSitesForPublicFacingAPI',
    },
  })
