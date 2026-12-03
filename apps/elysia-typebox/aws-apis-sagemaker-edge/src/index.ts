import { Elysia } from 'elysia'
import { getdeployments } from './modules/getdeployments'
import { getdeviceregistration } from './modules/getdeviceregistration'
import { sendheartbeat } from './modules/sendheartbeat'

export const app = new Elysia().use(getdeployments).use(getdeviceregistration).use(sendheartbeat)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
