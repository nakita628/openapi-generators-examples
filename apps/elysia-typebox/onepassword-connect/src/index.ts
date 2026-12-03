import { Elysia } from 'elysia'
import { activity } from './modules/activity'
import { vaults } from './modules/vaults'
import { heartbeat } from './modules/heartbeat'
import { health } from './modules/health'
import { metrics } from './modules/metrics'

export const app = new Elysia().use(activity).use(vaults).use(heartbeat).use(health).use(metrics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
