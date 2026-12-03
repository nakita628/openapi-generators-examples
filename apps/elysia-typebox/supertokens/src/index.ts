import { Elysia } from 'elysia'
import { appidAppid } from './modules/appidAppid'
import { recipe } from './modules/recipe'
import { config } from './modules/config'

export const app = new Elysia().use(appidAppid).use(recipe).use(config)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
