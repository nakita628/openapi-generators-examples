import { Elysia } from 'elysia'
import { query } from './modules/query'
import { queryRange } from './modules/queryRange'
import { queryCost } from './modules/queryCost'
import { queryRangeCost } from './modules/queryRangeCost'
import { queryExemplars } from './modules/queryExemplars'
import { formatQuery } from './modules/formatQuery'
import { parseQuery } from './modules/parseQuery'
import { labels } from './modules/labels'
import { label } from './modules/label'
import { search } from './modules/search'
import { series } from './modules/series'
import { metadata } from './modules/metadata'
import { scrapePools } from './modules/scrapePools'
import { targets } from './modules/targets'
import { rules } from './modules/rules'
import { alerts } from './modules/alerts'
import { alertmanagers } from './modules/alertmanagers'
import { status } from './modules/status'
import { admin } from './modules/admin'
import { read } from './modules/read'
import { write } from './modules/write'
import { otlp } from './modules/otlp'
import { notifications } from './modules/notifications'
import { features } from './modules/features'

export const app = new Elysia()
  .use(query)
  .use(queryRange)
  .use(queryCost)
  .use(queryRangeCost)
  .use(queryExemplars)
  .use(formatQuery)
  .use(parseQuery)
  .use(labels)
  .use(label)
  .use(search)
  .use(series)
  .use(metadata)
  .use(scrapePools)
  .use(targets)
  .use(rules)
  .use(alerts)
  .use(alertmanagers)
  .use(status)
  .use(admin)
  .use(read)
  .use(write)
  .use(otlp)
  .use(notifications)
  .use(features)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
