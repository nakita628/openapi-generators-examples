import { Elysia } from 'elysia'
import { wellKnown } from './modules/wellKnown'
import { decisions } from './modules/decisions'
import { health } from './modules/health'
import { rules } from './modules/rules'
import { version } from './modules/version'

export const app = new Elysia().use(wellKnown).use(decisions).use(health).use(rules).use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
