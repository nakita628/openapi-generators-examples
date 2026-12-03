import { Elysia } from 'elysia'
import { status } from './modules/status'
import { emoji } from './modules/emoji'
import { chat } from './modules/chat'
import { config } from './modules/config'
import { yp } from './modules/yp'
import { socialplatforms } from './modules/socialplatforms'
import { video } from './modules/video'
import { ping } from './modules/ping'
import { remotefollow } from './modules/remotefollow'
import { followers } from './modules/followers'
import { metrics } from './modules/metrics'
import { notifications } from './modules/notifications'
import { admin } from './modules/admin'
import { federation } from './modules/federation'
import { integrations } from './modules/integrations'
import { moderation } from './modules/moderation'
import { auth } from './modules/auth'

export const app = new Elysia()
  .use(status)
  .use(emoji)
  .use(chat)
  .use(config)
  .use(yp)
  .use(socialplatforms)
  .use(video)
  .use(ping)
  .use(remotefollow)
  .use(followers)
  .use(metrics)
  .use(notifications)
  .use(admin)
  .use(federation)
  .use(integrations)
  .use(moderation)
  .use(auth)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
