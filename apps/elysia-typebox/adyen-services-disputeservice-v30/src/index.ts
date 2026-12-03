import { Elysia } from 'elysia'
import { acceptdispute } from './modules/acceptdispute'
import { defenddispute } from './modules/defenddispute'
import { deletedisputedefensedocument } from './modules/deletedisputedefensedocument'
import { retrieveapplicabledefensereasons } from './modules/retrieveapplicabledefensereasons'
import { supplydefensedocument } from './modules/supplydefensedocument'

export const app = new Elysia()
  .use(acceptdispute)
  .use(defenddispute)
  .use(deletedisputedefensedocument)
  .use(retrieveapplicabledefensereasons)
  .use(supplydefensedocument)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
