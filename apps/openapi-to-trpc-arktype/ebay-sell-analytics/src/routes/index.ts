import { initTRPC } from '@trpc/server'
import { customerServiceMetricRouter } from './customer-service-metric'
import { sellerStandardsProfileRouter } from './seller-standards-profile'
import { trafficReportRouter } from './traffic-report'

const t = initTRPC.create()

export const appRouter = t.router({
  customerServiceMetric: customerServiceMetricRouter,
  sellerStandardsProfile: sellerStandardsProfileRouter,
  trafficReport: trafficReportRouter,
})
