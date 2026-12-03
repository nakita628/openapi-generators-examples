import { Elysia } from 'elysia'
import { resourcesJson } from './modules/resourcesJson'
import { resources } from './modules/resources'

export const app = new Elysia().use(resourcesJson).use(resources)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
