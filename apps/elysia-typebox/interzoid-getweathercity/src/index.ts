import { Elysia } from 'elysia'
import { getweather } from './modules/getweather'

export const app = new Elysia().use(getweather)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
