import { Elysia } from 'elysia'
import { balanceoverview } from './modules/balanceoverview'
import { balancetransfers } from './modules/balancetransfers'

export const app = new Elysia().use(balanceoverview).use(balancetransfers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
