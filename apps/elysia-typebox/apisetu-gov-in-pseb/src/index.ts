import { Elysia } from 'elysia'
import { cemst } from './modules/cemst'
import { cfmst } from './modules/cfmst'
import { hscer } from './modules/hscer'
import { micer } from './modules/micer'
import { sscer } from './modules/sscer'

export const app = new Elysia().use(cemst).use(cfmst).use(hscer).use(micer).use(sscer)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
