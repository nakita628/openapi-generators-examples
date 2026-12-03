import { Elysia } from 'elysia'
import { businessUnits } from './modules/businessUnits'

export const app = new Elysia().use(businessUnits)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
