import { Elysia } from 'elysia'
import { admin } from './modules/admin'
import { gitignore } from './modules/gitignore'
import { label } from './modules/label'
import { licenses } from './modules/licenses'
import { markdown } from './modules/markdown'
import { markup } from './modules/markup'
import { notifications } from './modules/notifications'
import { org } from './modules/org'
import { orgs } from './modules/orgs'
import { packages } from './modules/packages'
import { repos } from './modules/repos'
import { repositories } from './modules/repositories'
import { search } from './modules/search'
import { settings } from './modules/settings'
import { signingKeyGpg } from './modules/signingKeyGpg'
import { signingKeyPub } from './modules/signingKeyPub'
import { teams } from './modules/teams'
import { token } from './modules/token'
import { topics } from './modules/topics'
import { user } from './modules/user'
import { users } from './modules/users'
import { version } from './modules/version'

export const app = new Elysia()
  .use(admin)
  .use(gitignore)
  .use(label)
  .use(licenses)
  .use(markdown)
  .use(markup)
  .use(notifications)
  .use(org)
  .use(orgs)
  .use(packages)
  .use(repos)
  .use(repositories)
  .use(search)
  .use(settings)
  .use(signingKeyGpg)
  .use(signingKeyPub)
  .use(teams)
  .use(token)
  .use(topics)
  .use(user)
  .use(users)
  .use(version)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
