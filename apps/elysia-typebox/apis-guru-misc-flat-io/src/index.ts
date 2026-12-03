import { Elysia } from 'elysia'
import { classes } from './modules/classes'
import { collections } from './modules/collections'
import { groups } from './modules/groups'
import { me } from './modules/me'
import { organizations } from './modules/organizations'
import { scores } from './modules/scores'
import { users } from './modules/users'

export const app = new Elysia()
  .use(classes)
  .use(collections)
  .use(groups)
  .use(me)
  .use(organizations)
  .use(scores)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
