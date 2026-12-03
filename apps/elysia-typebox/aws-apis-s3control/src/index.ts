import { Elysia } from 'elysia'
import { v20180820 } from './modules/v20180820'

export const app = new Elysia().use(v20180820)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
