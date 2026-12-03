import { Elysia } from 'elysia'
import { hscer } from './modules/hscer'
import { hsmgr } from './modules/hsmgr'
import { sscer } from './modules/sscer'

export const app = new Elysia().use(hscer).use(hsmgr).use(sscer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
