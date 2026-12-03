import { Elysia } from 'elysia'
import { fetchApiKey } from './modules/fetchApiKey'
import { jwt } from './modules/jwt'
import { devFetchApiKey } from './modules/devFetchApiKey'
import { devListUsers } from './modules/devListUsers'
import { events } from './modules/events'
import { getStreamId } from './modules/getStreamId'
import { markAllAsRead } from './modules/markAllAsRead'
import { markStreamAsRead } from './modules/markStreamAsRead'
import { markTopicAsRead } from './modules/markTopicAsRead'
import { attachments } from './modules/attachments'
import { botStorage } from './modules/botStorage'
import { drafts } from './modules/drafts'
import { navigationViews } from './modules/navigationViews'
import { savedSnippets } from './modules/savedSnippets'
import { reminders } from './modules/reminders'
import { scheduledMessages } from './modules/scheduledMessages'
import { defaultStreams } from './modules/defaultStreams'
import { messages } from './modules/messages'
import { userUploads } from './modules/userUploads'
import { thumbnail } from './modules/thumbnail'
import { users } from './modules/users'
import { mobilePush } from './modules/mobilePush'
import { remotes } from './modules/remotes'
import { registerClientDevice } from './modules/registerClientDevice'
import { removeClientDevice } from './modules/removeClientDevice'
import { userTopics } from './modules/userTopics'
import { realm } from './modules/realm'
import { exportModule } from './modules/export'
import { invites } from './modules/invites'
import { register } from './modules/register'
import { serverSettings } from './modules/serverSettings'
import { settings } from './modules/settings'
import { streams } from './modules/streams'
import { typing } from './modules/typing'
import { channels } from './modules/channels'
import { userGroups } from './modules/userGroups'
import { channelFolders } from './modules/channelFolders'
import { bots } from './modules/bots'
import { realTime } from './modules/realTime'
import { restErrorHandling } from './modules/restErrorHandling'
import { zulipOutgoingWebhook } from './modules/zulipOutgoingWebhook'
import { calls } from './modules/calls'

export const app = new Elysia()
  .use(fetchApiKey)
  .use(jwt)
  .use(devFetchApiKey)
  .use(devListUsers)
  .use(events)
  .use(getStreamId)
  .use(markAllAsRead)
  .use(markStreamAsRead)
  .use(markTopicAsRead)
  .use(attachments)
  .use(botStorage)
  .use(drafts)
  .use(navigationViews)
  .use(savedSnippets)
  .use(reminders)
  .use(scheduledMessages)
  .use(defaultStreams)
  .use(messages)
  .use(userUploads)
  .use(thumbnail)
  .use(users)
  .use(mobilePush)
  .use(remotes)
  .use(registerClientDevice)
  .use(removeClientDevice)
  .use(userTopics)
  .use(realm)
  .use(exportModule)
  .use(invites)
  .use(register)
  .use(serverSettings)
  .use(settings)
  .use(streams)
  .use(typing)
  .use(channels)
  .use(userGroups)
  .use(channelFolders)
  .use(bots)
  .use(realTime)
  .use(restErrorHandling)
  .use(zulipOutgoingWebhook)
  .use(calls)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
