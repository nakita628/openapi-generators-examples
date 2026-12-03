import { Elysia } from 'elysia'
import { issueTracking } from './modules/issueTracking'

export const app = new Elysia().use(issueTracking)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
