import { Elysia } from 'elysia'
import { serviceInfo } from './modules/serviceInfo'
import { runs } from './modules/runs'

export const app = new Elysia().use(serviceInfo).use(runs)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
