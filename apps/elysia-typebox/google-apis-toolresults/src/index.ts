import { Elysia } from 'elysia'
import { toolresults } from './modules/toolresults'

export const app = new Elysia().use(toolresults)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
