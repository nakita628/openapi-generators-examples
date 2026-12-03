import { initTRPC } from '@trpc/server'
import { queryRouter } from './query'
import { queryRangeRouter } from './query-range'
import { queryCostRouter } from './query-cost'
import { queryRangeCostRouter } from './query-range-cost'
import { queryExemplarsRouter } from './query-exemplars'
import { formatQueryRouter } from './format-query'
import { parseQueryRouter } from './parse-query'
import { labelsRouter } from './labels'
import { labelRouter } from './label'
import { searchRouter } from './search'
import { seriesRouter } from './series'
import { metadataRouter } from './metadata'
import { scrapePoolsRouter } from './scrape-pools'
import { targetsRouter } from './targets'
import { rulesRouter } from './rules'
import { alertsRouter } from './alerts'
import { alertmanagersRouter } from './alertmanagers'
import { statusRouter } from './status'
import { adminRouter } from './admin'
import { readRouter } from './read'
import { writeRouter } from './write'
import { otlpRouter } from './otlp'
import { notificationsRouter } from './notifications'
import { featuresRouter } from './features'

const t = initTRPC.create()

export const appRouter = t.router({
  query: queryRouter,
  queryRange: queryRangeRouter,
  queryCost: queryCostRouter,
  queryRangeCost: queryRangeCostRouter,
  queryExemplars: queryExemplarsRouter,
  formatQuery: formatQueryRouter,
  parseQuery: parseQueryRouter,
  labels: labelsRouter,
  label: labelRouter,
  search: searchRouter,
  series: seriesRouter,
  metadata: metadataRouter,
  scrapePools: scrapePoolsRouter,
  targets: targetsRouter,
  rules: rulesRouter,
  alerts: alertsRouter,
  alertmanagers: alertmanagersRouter,
  status: statusRouter,
  admin: adminRouter,
  read: readRouter,
  write: writeRouter,
  otlp: otlpRouter,
  notifications: notificationsRouter,
  features: featuresRouter,
})
