import { Elysia } from 'elysia'
import { wellKnown } from './modules/wellKnown'
import { admin } from './modules/admin'
import { credentials } from './modules/credentials'
import { health } from './modules/health'
import { oauth2 } from './modules/oauth2'
import { userinfo } from './modules/userinfo'
import { version } from './modules/version'

export const app = new Elysia()
  .use(wellKnown)
  .use(admin)
  .use(credentials)
  .use(health)
  .use(oauth2)
  .use(userinfo)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
