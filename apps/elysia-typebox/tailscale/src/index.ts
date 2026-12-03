import { Elysia } from 'elysia'
import { tailnet } from './modules/tailnet'
import { device } from './modules/device'
import { userInvites } from './modules/userInvites'
import { deviceInvites } from './modules/deviceInvites'
import { posture } from './modules/posture'
import { users } from './modules/users'
import { webhooks } from './modules/webhooks'
import { organizations } from './modules/organizations'

export const app = new Elysia()
  .use(tailnet)
  .use(device)
  .use(userInvites)
  .use(deviceInvites)
  .use(posture)
  .use(users)
  .use(webhooks)
  .use(organizations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
