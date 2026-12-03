import { Elysia } from 'elysia'
import { deploymentmanager } from './modules/deploymentmanager'

export const app = new Elysia().use(deploymentmanager)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
