import { Elysia } from 'elysia'
import { hris } from './modules/hris'

export const app = new Elysia().use(hris)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
