import { Elysia } from 'elysia'
import { health } from './modules/health'
import { config } from './modules/config'
import { lang } from './modules/lang'
import { dashboard } from './modules/dashboard'
import { settings } from './modules/settings'
import { admin } from './modules/admin'
import { logs } from './modules/logs'
import { subscribers } from './modules/subscribers'
import { bounces } from './modules/bounces'
import { lists } from './modules/lists'
import { importModule } from './modules/import'
import { campaigns } from './modules/campaigns'
import { media } from './modules/media'
import { templates } from './modules/templates'
import { tx } from './modules/tx'
import { maintenance } from './modules/maintenance'
import { publicModule } from './modules/public'

export const app = new Elysia()
  .use(health)
  .use(config)
  .use(lang)
  .use(dashboard)
  .use(settings)
  .use(admin)
  .use(logs)
  .use(subscribers)
  .use(bounces)
  .use(lists)
  .use(importModule)
  .use(campaigns)
  .use(media)
  .use(templates)
  .use(tx)
  .use(maintenance)
  .use(publicModule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
