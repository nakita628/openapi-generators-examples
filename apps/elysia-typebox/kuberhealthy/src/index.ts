import { Elysia } from 'elysia'
import { metrics } from './modules/metrics'
import { healthz } from './modules/healthz'
import { json } from './modules/json'
import { api } from './modules/api'
import { openapiYaml } from './modules/openapiYaml'
import { openapiJson } from './modules/openapiJson'
import { check } from './modules/check'
import { root } from './modules/root'

export const app = new Elysia()
  .use(metrics)
  .use(healthz)
  .use(json)
  .use(api)
  .use(openapiYaml)
  .use(openapiJson)
  .use(check)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
