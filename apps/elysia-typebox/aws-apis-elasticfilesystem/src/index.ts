import { Elysia } from 'elysia'
import { _20150201 } from './modules/20150201'

export const app = new Elysia().use(_20150201)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
