import { Elysia } from 'elysia'
import { anything } from './modules/anything'
import { topLevelObject } from './modules/topLevelObject'
import { multischema } from './modules/multischema'

export const app = new Elysia().use(anything).use(topLevelObject).use(multischema)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
