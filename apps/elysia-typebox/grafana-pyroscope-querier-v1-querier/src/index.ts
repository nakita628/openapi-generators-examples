import { Elysia } from 'elysia'
import { querierV1Querierservice } from './modules/querierV1Querierservice'

export const app = new Elysia().use(querierV1Querierservice)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
