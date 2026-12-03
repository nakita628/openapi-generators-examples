import { Elysia } from 'elysia'
import { vaults } from './modules/vaults'
import { policies } from './modules/policies'
import { provisionedCapacity } from './modules/provisionedCapacity'

export const app = new Elysia().use(vaults).use(policies).use(provisionedCapacity)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
