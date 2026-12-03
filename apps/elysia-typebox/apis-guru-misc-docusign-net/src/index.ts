import { Elysia } from 'elysia'
import { serviceInformation } from './modules/serviceInformation'
import { v21 } from './modules/v21'

export const app = new Elysia().use(serviceInformation).use(v21)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
