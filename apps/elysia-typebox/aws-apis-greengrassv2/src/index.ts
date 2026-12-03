import { Elysia } from 'elysia'
import { greengrass } from './modules/greengrass'
import { tags } from './modules/tags'

export const app = new Elysia().use(greengrass).use(tags)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
