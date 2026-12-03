import { Elysia } from 'elysia'
import { pmjay } from './modules/pmjay'

export const app = new Elysia().use(pmjay)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
