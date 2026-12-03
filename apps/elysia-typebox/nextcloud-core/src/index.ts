import { Elysia } from 'elysia'
import { ocs } from './modules/ocs'
import { indexPhp } from './modules/indexPhp'
import { statusPhp } from './modules/statusPhp'

export const app = new Elysia().use(ocs).use(indexPhp).use(statusPhp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
