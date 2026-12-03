import { Elysia } from 'elysia'
import { accountInfo } from './modules/accountInfo'

export const app = new Elysia().use(accountInfo)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
