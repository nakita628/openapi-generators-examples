import { Elysia } from 'elysia'
import { apis } from './modules/apis'
import { collections } from './modules/collections'
import { environments } from './modules/environments'
import { importModule } from './modules/import'
import { me } from './modules/me'
import { mocks } from './modules/mocks'
import { monitors } from './modules/monitors'
import { webhooks } from './modules/webhooks'
import { workspaces } from './modules/workspaces'

export const app = new Elysia()
  .use(apis)
  .use(collections)
  .use(environments)
  .use(importModule)
  .use(me)
  .use(mocks)
  .use(monitors)
  .use(webhooks)
  .use(workspaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
