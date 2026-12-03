import { Elysia } from 'elysia'
import { deployments } from './modules/deployments'

export const app = new Elysia().use(deployments)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
