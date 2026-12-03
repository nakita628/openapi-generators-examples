import { Elysia } from 'elysia'
import { wellKnown } from './modules/wellKnown'
import { admin } from './modules/admin'
import { health } from './modules/health'
import { schemas } from './modules/schemas'
import { selfService } from './modules/selfService'
import { sessions } from './modules/sessions'
import { version } from './modules/version'

export const app = new Elysia()
  .use(wellKnown)
  .use(admin)
  .use(health)
  .use(schemas)
  .use(selfService)
  .use(sessions)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
