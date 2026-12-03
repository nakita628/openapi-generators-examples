import { Elysia } from 'elysia'
import { api } from './modules/api'
import { oauth } from './modules/oauth'
import { spaces } from './modules/spaces'
import { datasets } from './modules/datasets'
import { resolve } from './modules/resolve'
import { askAccess } from './modules/askAccess'
import { userAccessReport } from './modules/userAccessReport'
import { buckets } from './modules/buckets'
import { containers } from './modules/containers'

export const app = new Elysia()
  .use(api)
  .use(oauth)
  .use(spaces)
  .use(datasets)
  .use(resolve)
  .use(askAccess)
  .use(userAccessReport)
  .use(buckets)
  .use(containers)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
