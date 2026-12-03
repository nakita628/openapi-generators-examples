import { Elysia } from 'elysia'
import { queryV1Querybackendservice } from './modules/queryV1Querybackendservice'
import { queryV1Queryfrontendservice } from './modules/queryV1Queryfrontendservice'

export const app = new Elysia().use(queryV1Querybackendservice).use(queryV1Queryfrontendservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
