import { Elysia } from 'elysia'
import { annotationLayer } from './modules/annotationLayer'
import { asyncEvent } from './modules/asyncEvent'
import { cachekey } from './modules/cachekey'
import { chart } from './modules/chart'
import { cssTemplate } from './modules/cssTemplate'
import { dashboard } from './modules/dashboard'
import { database } from './modules/database'
import { dataset } from './modules/dataset'
import { log } from './modules/log'
import { menu } from './modules/menu'
import { openapi } from './modules/openapi'
import { query } from './modules/query'
import { report } from './modules/report'
import { savedQuery } from './modules/savedQuery'
import { security } from './modules/security'

export const app = new Elysia()
  .use(annotationLayer)
  .use(asyncEvent)
  .use(cachekey)
  .use(chart)
  .use(cssTemplate)
  .use(dashboard)
  .use(database)
  .use(dataset)
  .use(log)
  .use(menu)
  .use(openapi)
  .use(query)
  .use(report)
  .use(savedQuery)
  .use(security)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
