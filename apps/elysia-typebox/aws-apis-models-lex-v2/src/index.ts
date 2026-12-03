import { Elysia } from 'elysia'
import { bots } from './modules/bots'
import { exports } from './modules/exports'
import { policy } from './modules/policy'
import { createuploadurl } from './modules/createuploadurl'
import { imports } from './modules/imports'
import { builtins } from './modules/builtins'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(bots)
  .use(exports)
  .use(policy)
  .use(createuploadurl)
  .use(imports)
  .use(builtins)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
