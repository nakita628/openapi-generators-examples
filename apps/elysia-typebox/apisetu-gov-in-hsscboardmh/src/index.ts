import { Elysia } from 'elysia'
import { hpcer } from './modules/hpcer'
import { hscer } from './modules/hscer'
import { spcer } from './modules/spcer'
import { sscer } from './modules/sscer'

export const app = new Elysia().use(hpcer).use(hscer).use(spcer).use(sscer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
