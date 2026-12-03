import { Elysia } from 'elysia'
import { egm2008 } from './modules/egm2008'

export const app = new Elysia().use(egm2008)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
