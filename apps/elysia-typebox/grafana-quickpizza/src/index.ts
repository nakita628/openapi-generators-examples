import { Elysia } from 'elysia'
import { api } from './modules/api'
import { ready } from './modules/ready'
import { healthz } from './modules/healthz'
import { metrics } from './modules/metrics'

export const app = new Elysia().use(api).use(ready).use(healthz).use(metrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
