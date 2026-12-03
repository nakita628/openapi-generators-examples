import { Elysia } from 'elysia'
import { root } from './modules/root'
import { notifications } from './modules/notifications'
import { update } from './modules/update'
import { status } from './modules/status'
import { settings } from './modules/settings'
import { topics } from './modules/topics'

export const app = new Elysia()
  .use(root)
  .use(notifications)
  .use(update)
  .use(status)
  .use(settings)
  .use(topics)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
