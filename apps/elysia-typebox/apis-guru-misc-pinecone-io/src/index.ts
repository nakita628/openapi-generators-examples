import { Elysia } from 'elysia'
import { collections } from './modules/collections'
import { describeIndexStats } from './modules/describeIndexStats'
import { indexes } from './modules/indexes'
import { query } from './modules/query'
import { vectors } from './modules/vectors'

export const app = new Elysia()
  .use(collections)
  .use(describeIndexStats)
  .use(indexes)
  .use(query)
  .use(vectors)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
