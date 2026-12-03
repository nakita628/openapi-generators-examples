import { Elysia } from 'elysia'
import { taxRates } from './modules/taxRates'

export const app = new Elysia().use(taxRates)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
