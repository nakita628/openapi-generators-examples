import { Elysia } from 'elysia'
import { box } from './modules/box'
import { businessGroups } from './modules/businessGroups'
import { hub } from './modules/hub'
import { menus } from './modules/menus'
import { profile } from './modules/profile'
import { registration } from './modules/registration'
import { session } from './modules/session'
import { spaces } from './modules/spaces'

export const app = new Elysia()
  .use(box)
  .use(businessGroups)
  .use(hub)
  .use(menus)
  .use(profile)
  .use(registration)
  .use(session)
  .use(spaces)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
