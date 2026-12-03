import { t, type UnwrapSchema } from 'elysia'
import { PortfolioModelSchema } from '../../components/schemas'

export const ReportModel = {
  getReportPerformanceSkuRationalizationByPlanningLevelIdParams: t.Object({
    planningLevelId: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  getReportPerformanceSkuRationalizationByPlanningLevelIdHeaders: t.Object({
    token: t.Optional(t.String()),
  }),
  getReportPerformanceSkuRationalizationByPlanningLevelIdResponse200: t.Array(PortfolioModelSchema),
  getReportPerformanceByPlanningLevelIdParams: t.Object({ planningLevelId: t.String() }),
  getReportPerformanceByPlanningLevelIdHeaders: t.Object({ token: t.Optional(t.String()) }),
  getReportPlanningLevelOrganizationHeaders: t.Object({ token: t.Optional(t.String()) }),
  getReportPlanningLevelUserHeaders: t.Object({ token: t.Optional(t.String()) }),
  getReportUserHeaders: t.Object({ token: t.Optional(t.String()) }),
} as const

export type ReportModel = { [k in keyof typeof ReportModel]: UnwrapSchema<(typeof ReportModel)[k]> }
