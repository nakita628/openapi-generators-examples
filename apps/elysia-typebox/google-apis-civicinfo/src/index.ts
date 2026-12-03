import { Elysia } from 'elysia'
import { civicinfo } from './modules/civicinfo'

export const app = new Elysia().use(civicinfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
