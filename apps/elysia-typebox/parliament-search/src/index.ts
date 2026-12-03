import { Elysia } from 'elysia'
import { description } from './modules/description'
import { query } from './modules/query'
import { queryExtension } from './modules/queryExtension'

export const app = new Elysia().use(description).use(query).use(queryExtension)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
