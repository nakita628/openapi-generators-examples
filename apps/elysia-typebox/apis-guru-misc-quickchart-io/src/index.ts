import { Elysia } from 'elysia'
import { chart } from './modules/chart'
import { qr } from './modules/qr'

export const app = new Elysia().use(chart).use(qr)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
