import { Elysia } from 'elysia'
import { healthz } from './modules/healthz'
import { metrics } from './modules/metrics'
import { system } from './modules/system'
import { asyncFunction } from './modules/asyncFunction'
import { functionModule } from './modules/function'

export const app = new Elysia()
  .use(healthz)
  .use(metrics)
  .use(system)
  .use(asyncFunction)
  .use(functionModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
