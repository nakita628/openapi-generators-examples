import { Elysia } from 'elysia'
import { v1 } from './modules/v1'
import { auth } from './modules/auth'
import { oauth2 } from './modules/oauth2'
import { agents } from './modules/agents'
import { arizePhoenixVersion } from './modules/arizePhoenixVersion'
import { healthz } from './modules/healthz'
import { readyz } from './modules/readyz'

export const app = new Elysia()
  .use(v1)
  .use(auth)
  .use(oauth2)
  .use(agents)
  .use(arizePhoenixVersion)
  .use(healthz)
  .use(readyz)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
