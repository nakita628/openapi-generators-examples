import { Elysia } from 'elysia'
import { domesticVrpConsents } from './modules/domesticVrpConsents'
import { domesticVrps } from './modules/domesticVrps'

export const app = new Elysia().use(domesticVrpConsents).use(domesticVrps)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
