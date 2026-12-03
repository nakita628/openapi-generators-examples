import { Elysia } from 'elysia'
import { clitoken } from './modules/clitoken'
import { environments } from './modules/environments'
import { webtoken } from './modules/webtoken'
import { tags } from './modules/tags'
import { metrics } from './modules/metrics'

export const app = new Elysia().use(clitoken).use(environments).use(webtoken).use(tags).use(metrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
