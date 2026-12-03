import { Elysia } from 'elysia'
import { asset } from './modules/asset'
import { catalogue } from './modules/catalogue'
import { channel } from './modules/channel'
import { contributor } from './modules/contributor'
import { feature } from './modules/feature'
import { featureType } from './modules/featureType'
import { platform } from './modules/platform'
import { schedule } from './modules/schedule'

export const app = new Elysia()
  .use(asset)
  .use(catalogue)
  .use(channel)
  .use(contributor)
  .use(feature)
  .use(featureType)
  .use(platform)
  .use(schedule)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
