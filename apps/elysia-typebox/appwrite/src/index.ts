import { Elysia } from 'elysia'
import { account } from './modules/account'
import { avatars } from './modules/avatars'
import { databases } from './modules/databases'
import { functions } from './modules/functions'
import { graphql } from './modules/graphql'
import { health } from './modules/health'
import { locale } from './modules/locale'
import { messaging } from './modules/messaging'
import { sites } from './modules/sites'
import { storage } from './modules/storage'
import { teams } from './modules/teams'
import { tokens } from './modules/tokens'
import { users } from './modules/users'

export const app = new Elysia()
  .use(account)
  .use(avatars)
  .use(databases)
  .use(functions)
  .use(graphql)
  .use(health)
  .use(locale)
  .use(messaging)
  .use(sites)
  .use(storage)
  .use(teams)
  .use(tokens)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
