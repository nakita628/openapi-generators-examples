import { t, type UnwrapSchema } from 'elysia'

export const VVersionModel = {
  Areas_GetParams: t.Object({ version: t.String() }),
  getVByVersionAreasByArea_IdsParams: t.Object({ area_Ids: t.String(), version: t.String() }),
  Quality_GetDailyDataQualityForSiteParams: t.Object({ version: t.String() }),
  Quality_GetDailyDataQualityForSiteQuery: t.Object({
    siteId: t.String(),
    start_date: t.String(),
    end_date: t.String(),
  }),
  Quality_GetOverallDataQualityForSitesParams: t.Object({ version: t.String() }),
  Quality_GetOverallDataQualityForSitesQuery: t.Object({
    sites: t.String(),
    start_date: t.String(),
    end_date: t.String(),
  }),
  Reports_IndexParams: t.Object({ report_type: t.String(), version: t.String() }),
  Reports_IndexQuery: t.Object({
    sites: t.String(),
    start_date: t.String(),
    end_date: t.String(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page_size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reportSubTypeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  getVByVersionReportsByReport_typeToByEnd_dateByReport_typeParams: t.Object({
    report_type: t.String(),
    end_date: t.String(),
    version: t.String(),
  }),
  getVByVersionReportsByReport_typeToByEnd_dateByReport_typeQuery: t.Object({
    sites: t.String(),
    page: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    page_size: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    reportSubTypeId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  Sites_IndexParams: t.Object({ version: t.String() }),
  getVByVersionSitesBySite_IdsParams: t.Object({ site_Ids: t.String(), version: t.String() }),
  SiteTypes_IndexParams: t.Object({ version: t.String() }),
  SiteTypes_GetSitesForPublicFacingAPIParams: t.Object({
    siteType_Id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    version: t.String(),
  }),
} as const

export type VVersionModel = {
  [k in keyof typeof VVersionModel]: UnwrapSchema<(typeof VVersionModel)[k]>
}
