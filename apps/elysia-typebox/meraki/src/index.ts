import { Elysia } from 'elysia'
import { administered } from './modules/administered'
import { devices } from './modules/devices'
import { networks } from './modules/networks'
import { organizations } from './modules/organizations'

export const app = new Elysia().use(administered).use(devices).use(networks).use(organizations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
