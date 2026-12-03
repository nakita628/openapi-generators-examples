import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AreaResponseSchema,
  DailyQualityResponseSchema,
  ObjectSchema,
  OverallQualityResponseSchema,
  SiteResponseSchema,
  SiteTypeLayerSchema,
  SiteTypeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const vVersionRouter = t.router({
  getVVersionAreas: t.procedure
    .input(type({ version: 'string' }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionAreasAreaIds: t.procedure
    .input(type({ area_Ids: 'string', version: 'string' }))
    .output(AreaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityDaily: t.procedure
    .input(type({ siteId: 'string', start_date: 'string', end_date: 'string', version: 'string' }))
    .output(DailyQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionQualityOverall: t.procedure
    .input(type({ sites: 'string', start_date: 'string', end_date: 'string', version: 'string' }))
    .output(OverallQualityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsReportType: t.procedure
    .input(
      type({
        report_type: 'string',
        sites: 'string',
        start_date: 'string',
        end_date: 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        page_size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reportSubTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        version: 'string',
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionReportsStartDateToEndDateReportType: t.procedure
    .input(
      type({
        report_type: 'string',
        sites: 'string',
        start_date: 'string',
        end_date: 'string',
        page: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        page_size: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'reportSubTypeId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        version: 'string',
      }),
    )
    .output(ObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSites: t.procedure
    .input(type({ version: 'string' }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitesSiteIds: t.procedure
    .input(type({ site_Ids: 'string', version: 'string' }))
    .output(SiteResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypes: t.procedure
    .input(type({ version: 'string' }))
    .output(SiteTypeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVVersionSitetypesSiteTypeIdSites: t.procedure
    .input(
      type({
        siteType_Id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        version: 'string',
      }),
    )
    .output(SiteTypeLayerSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
