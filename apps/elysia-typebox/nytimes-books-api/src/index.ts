import { Elysia } from 'elysia'
import { listsFormat } from './modules/listsFormat'
import { lists } from './modules/lists'
import { reviewsFormat } from './modules/reviewsFormat'

export const app = new Elysia().use(listsFormat).use(lists).use(reviewsFormat)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
