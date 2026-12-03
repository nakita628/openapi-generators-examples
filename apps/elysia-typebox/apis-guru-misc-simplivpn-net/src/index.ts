import { Elysia } from 'elysia'
import { disableUser } from './modules/disableUser'
import { enableUser } from './modules/enableUser'
import { login } from './modules/login'
import { register } from './modules/register'
import { serverSummaries } from './modules/serverSummaries'
import { servers } from './modules/servers'
import { usernameAvailable } from './modules/usernameAvailable'

export const app = new Elysia()
  .use(disableUser)
  .use(enableUser)
  .use(login)
  .use(register)
  .use(serverSummaries)
  .use(servers)
  .use(usernameAvailable)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
