import { Elysia } from 'elysia'
import { getcurrencyrate } from './modules/getcurrencyrate'

export const app = new Elysia().use(getcurrencyrate)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
