import { Elysia } from 'elysia'
import { bots } from './modules/bots'
import { intents } from './modules/intents'
import { slottypes } from './modules/slottypes'
import { builtins } from './modules/builtins'
import { exports } from './modules/exports'
import { imports } from './modules/imports'
import { migrations } from './modules/migrations'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(bots)
  .use(intents)
  .use(slottypes)
  .use(builtins)
  .use(exports)
  .use(imports)
  .use(migrations)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
