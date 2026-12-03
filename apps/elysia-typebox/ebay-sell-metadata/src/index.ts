import { Elysia } from 'elysia'
import { country } from './modules/country'
import { marketplace } from './modules/marketplace'

export const app = new Elysia().use(country).use(marketplace)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
