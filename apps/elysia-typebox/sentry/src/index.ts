import { Elysia } from 'elysia'
import { root } from './modules/root'
import { organizations } from './modules/organizations'
import { projects } from './modules/projects'
import { seer } from './modules/seer'
import { sentryAppInstallations } from './modules/sentryAppInstallations'
import { sentryApps } from './modules/sentryApps'
import { teams } from './modules/teams'
import { users } from './modules/users'

export const app = new Elysia()
  .use(root)
  .use(organizations)
  .use(projects)
  .use(seer)
  .use(sentryAppInstallations)
  .use(sentryApps)
  .use(teams)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
