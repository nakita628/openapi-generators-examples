import { Elysia } from 'elysia'
import { user } from './modules/user'
import { workspaces } from './modules/workspaces'
import { activities } from './modules/activities'
import { activityTypes } from './modules/activityTypes'
import { members } from './modules/members'
import { organizations } from './modules/organizations'
import { reports } from './modules/reports'
import { webhooks } from './modules/webhooks'

export const app = new Elysia()
  .use(user)
  .use(workspaces)
  .use(activities)
  .use(activityTypes)
  .use(members)
  .use(organizations)
  .use(reports)
  .use(webhooks)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
