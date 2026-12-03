import { Elysia } from 'elysia'
import { app as appModule } from './modules/app'
import { blocklists } from './modules/blocklists'
import { calls } from './modules/calls'
import { campaigns } from './modules/campaigns'
import { channels } from './modules/channels'
import { channeltypes } from './modules/channeltypes'
import { checkPush } from './modules/checkPush'
import { checkSqs } from './modules/checkSqs'
import { commands } from './modules/commands'
import { connect } from './modules/connect'
import { devices } from './modules/devices'
import { exportModule } from './modules/export'
import { exportChannels } from './modules/exportChannels'
import { guest } from './modules/guest'
import { importUrls } from './modules/importUrls'
import { imports } from './modules/imports'
import { longpoll } from './modules/longpoll'
import { members } from './modules/members'
import { messages } from './modules/messages'
import { moderation } from './modules/moderation'
import { og } from './modules/og'
import { permissions } from './modules/permissions'
import { pushProviders } from './modules/pushProviders'
import { queryBannedUsers } from './modules/queryBannedUsers'
import { rateLimits } from './modules/rateLimits'
import { recipients } from './modules/recipients'
import { roles } from './modules/roles'
import { search } from './modules/search'
import { segments } from './modules/segments'
import { sync } from './modules/sync'
import { tasks } from './modules/tasks'
import { users } from './modules/users'

export const app = new Elysia()
  .use(appModule)
  .use(blocklists)
  .use(calls)
  .use(campaigns)
  .use(channels)
  .use(channeltypes)
  .use(checkPush)
  .use(checkSqs)
  .use(commands)
  .use(connect)
  .use(devices)
  .use(exportModule)
  .use(exportChannels)
  .use(guest)
  .use(importUrls)
  .use(imports)
  .use(longpoll)
  .use(members)
  .use(messages)
  .use(moderation)
  .use(og)
  .use(permissions)
  .use(pushProviders)
  .use(queryBannedUsers)
  .use(rateLimits)
  .use(recipients)
  .use(roles)
  .use(search)
  .use(segments)
  .use(sync)
  .use(tasks)
  .use(users)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
