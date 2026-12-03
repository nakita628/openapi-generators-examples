import { initTRPC } from '@trpc/server'
import { metricsRouter } from './metrics'
import { healthzRouter } from './healthz'
import { jsonRouter } from './json'
import { apiRouter } from './api'
import { openapiYamlRouter } from './openapi-yaml'
import { openapiJsonRouter } from './openapi-json'
import { checkRouter } from './check'
import { rootRouter } from './root'

const t = initTRPC.create()

export const appRouter = t.router({
  metrics: metricsRouter,
  healthz: healthzRouter,
  json: jsonRouter,
  api: apiRouter,
  openapiYaml: openapiYamlRouter,
  openapiJson: openapiJsonRouter,
  check: checkRouter,
  root: rootRouter,
})
