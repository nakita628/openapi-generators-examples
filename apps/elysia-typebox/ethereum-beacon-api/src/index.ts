import { Elysia } from 'elysia'
import { eth } from './modules/eth'

export const app = new Elysia().use(eth)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
