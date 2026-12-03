import { Elysia } from 'elysia'
import { convert } from './modules/convert'
import { fetch } from './modules/fetch'
import { parse } from './modules/parse'
import { serp } from './modules/serp'

export const app = new Elysia().use(convert).use(fetch).use(parse).use(serp)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
