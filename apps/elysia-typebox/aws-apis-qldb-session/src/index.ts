import { Elysia } from 'elysia'
import { xAmzTargetQldbsessionSendcommand } from './modules/xAmzTargetQldbsessionSendcommand'

export const app = new Elysia().use(xAmzTargetQldbsessionSendcommand)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
