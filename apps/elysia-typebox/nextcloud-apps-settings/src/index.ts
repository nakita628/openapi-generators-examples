import { Elysia } from 'elysia'
import { indexPhp } from './modules/indexPhp'
import { ocs } from './modules/ocs'

export const app = new Elysia().use(indexPhp).use(ocs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
