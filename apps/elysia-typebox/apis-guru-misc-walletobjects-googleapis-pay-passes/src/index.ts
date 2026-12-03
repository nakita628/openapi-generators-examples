import { Elysia } from 'elysia'
import { walletobjects } from './modules/walletobjects'

export const app = new Elysia().use(walletobjects)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
