import { Elysia } from 'elysia'
import { reportdefinition } from './modules/reportdefinition'
import { importapplicationusage } from './modules/importapplicationusage'

export const app = new Elysia().use(reportdefinition).use(importapplicationusage)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
