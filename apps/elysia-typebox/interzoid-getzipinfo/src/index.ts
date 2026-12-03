import { Elysia } from 'elysia'
import { getzipcodeinfo } from './modules/getzipcodeinfo'

export const app = new Elysia().use(getzipcodeinfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
