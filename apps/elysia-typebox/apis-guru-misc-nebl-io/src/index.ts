import { Elysia } from 'elysia'
import { root } from './modules/root'
import { ins } from './modules/ins'
import { ntp1 } from './modules/ntp1'
import { testnet } from './modules/testnet'

export const app = new Elysia().use(root).use(ins).use(ntp1).use(testnet)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
