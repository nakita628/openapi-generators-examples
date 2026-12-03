import { Elysia } from 'elysia'
import { packagingGroups } from './modules/packagingGroups'
import { assets } from './modules/assets'
import { packagingConfigurations } from './modules/packagingConfigurations'
import { tags } from './modules/tags'

export const app = new Elysia()
  .use(packagingGroups)
  .use(assets)
  .use(packagingConfigurations)
  .use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
