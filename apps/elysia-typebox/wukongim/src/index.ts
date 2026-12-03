import { Elysia } from 'elysia'
import { health } from './modules/health'
import { migrate } from './modules/migrate'
import { docs } from './modules/docs'
import { route } from './modules/route'
import { user } from './modules/user'
import { conn } from './modules/conn'
import { channel } from './modules/channel'
import { tmpchannel } from './modules/tmpchannel'
import { message } from './modules/message'
import { messages } from './modules/messages'
import { conversations } from './modules/conversations'
import { conversation } from './modules/conversation'
import { connz } from './modules/connz'
import { varz } from './modules/varz'
import { tag } from './modules/tag'
import { tags } from './modules/tags'
import { manager } from './modules/manager'

export const app = new Elysia()
  .use(health)
  .use(migrate)
  .use(docs)
  .use(route)
  .use(user)
  .use(conn)
  .use(channel)
  .use(tmpchannel)
  .use(message)
  .use(messages)
  .use(conversations)
  .use(conversation)
  .use(connz)
  .use(varz)
  .use(tag)
  .use(tags)
  .use(manager)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
