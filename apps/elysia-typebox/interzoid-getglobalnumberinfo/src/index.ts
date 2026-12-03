import { Elysia } from 'elysia'
import { getglobalnumberinfo } from './modules/getglobalnumberinfo'

export const app = new Elysia().use(getglobalnumberinfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
