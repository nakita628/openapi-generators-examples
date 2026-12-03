import { Elysia } from 'elysia'
import { consumers } from './modules/consumers'
import { topics } from './modules/topics'
import { admin } from './modules/admin'
import { healthy } from './modules/healthy'
import { ready } from './modules/ready'
import { openapi } from './modules/openapi'
import { metrics } from './modules/metrics'
import { root } from './modules/root'

export const app = new Elysia()
  .use(consumers)
  .use(topics)
  .use(admin)
  .use(healthy)
  .use(ready)
  .use(openapi)
  .use(metrics)
  .use(root)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
