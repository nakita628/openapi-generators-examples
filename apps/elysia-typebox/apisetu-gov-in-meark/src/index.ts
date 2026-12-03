import { Elysia } from 'elysia'
import { adcrd } from './modules/adcrd'

export const app = new Elysia().use(adcrd)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
