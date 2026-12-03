import { Elysia } from 'elysia'
import { fundsConfirmationConsents } from './modules/fundsConfirmationConsents'
import { fundsConfirmations } from './modules/fundsConfirmations'

export const app = new Elysia().use(fundsConfirmationConsents).use(fundsConfirmations)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
