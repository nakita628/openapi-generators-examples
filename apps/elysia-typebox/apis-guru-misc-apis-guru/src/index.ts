import { Elysia } from 'elysia'
import { listJson } from './modules/listJson'
import { metricsJson } from './modules/metricsJson'
import { providersJson } from './modules/providersJson'
import { servicesJson } from './modules/servicesJson'

export const app = new Elysia().use(listJson).use(metricsJson).use(providersJson).use(servicesJson)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
