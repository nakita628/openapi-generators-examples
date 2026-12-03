import { Elysia } from 'elysia'
import { activity } from './modules/activity'
import { health } from './modules/health'
import { heartbeat } from './modules/heartbeat'
import { metrics } from './modules/metrics'
import { vaults } from './modules/vaults'

export const app = new Elysia().use(activity).use(health).use(heartbeat).use(metrics).use(vaults)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
