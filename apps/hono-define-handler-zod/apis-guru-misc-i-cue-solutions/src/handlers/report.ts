import { Hono } from 'hono'
import {
  getReportPerformanceSkuRationalizationPlanningLevelIdHandler,
  getReportPerformancePlanningLevelIdHandler,
  getReportPlanningLevelOrganizationHandler,
  getReportPlanningLevelUserHandler,
  getReportUserHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/report/performance/sku-rationalization/:planningLevelId',
    getReportPerformanceSkuRationalizationPlanningLevelIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/report/performance/:planningLevelId',
    getReportPerformancePlanningLevelIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/planning-level/organization',
    getReportPlanningLevelOrganizationHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/planning-level/user',
    getReportPlanningLevelUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/user',
    getReportUserHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
