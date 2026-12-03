import { Elysia } from 'elysia'
import { createsavingsplan } from './modules/createsavingsplan'
import { deletequeuedsavingsplan } from './modules/deletequeuedsavingsplan'
import { describesavingsplanrates } from './modules/describesavingsplanrates'
import { describesavingsplans } from './modules/describesavingsplans'
import { describesavingsplansofferingrates } from './modules/describesavingsplansofferingrates'
import { describesavingsplansofferings } from './modules/describesavingsplansofferings'
import { listtagsforresource } from './modules/listtagsforresource'
import { tagresource } from './modules/tagresource'
import { untagresource } from './modules/untagresource'

export const app = new Elysia()
  .use(createsavingsplan)
  .use(deletequeuedsavingsplan)
  .use(describesavingsplanrates)
  .use(describesavingsplans)
  .use(describesavingsplansofferingrates)
  .use(describesavingsplansofferings)
  .use(listtagsforresource)
  .use(tagresource)
  .use(untagresource)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
