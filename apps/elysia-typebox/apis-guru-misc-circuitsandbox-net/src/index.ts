import { Elysia } from 'elysia'
import { conversations } from './modules/conversations'
import { rtc } from './modules/rtc'
import { spaces } from './modules/spaces'
import { telephony } from './modules/telephony'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(conversations)
  .use(rtc)
  .use(spaces)
  .use(telephony)
  .use(users)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
