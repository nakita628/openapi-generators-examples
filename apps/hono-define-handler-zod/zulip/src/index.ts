import { Hono } from 'hono'
import {
  attachmentsHandler,
  botStorageHandler,
  botsHandler,
  callsHandler,
  channelFoldersHandler,
  channelsHandler,
  defaultStreamsHandler,
  devFetchApiKeyHandler,
  devListUsersHandler,
  draftsHandler,
  eventsHandler,
  exportHandler,
  fetchApiKeyHandler,
  getStreamIdHandler,
  invitesHandler,
  jwtHandler,
  markAllAsReadHandler,
  markStreamAsReadHandler,
  markTopicAsReadHandler,
  messagesHandler,
  mobilePushHandler,
  navigationViewsHandler,
  realTimeHandler,
  realmHandler,
  registerHandler,
  registerClientDeviceHandler,
  remindersHandler,
  remotesHandler,
  removeClientDeviceHandler,
  restErrorHandlingHandler,
  savedSnippetsHandler,
  scheduledMessagesHandler,
  serverSettingsHandler,
  settingsHandler,
  streamsHandler,
  thumbnailHandler,
  typingHandler,
  userGroupsHandler,
  userTopicsHandler,
  userUploadsHandler,
  usersHandler,
  zulipOutgoingWebhookHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', attachmentsHandler)
  .route('/', botStorageHandler)
  .route('/', botsHandler)
  .route('/', callsHandler)
  .route('/', channelFoldersHandler)
  .route('/', channelsHandler)
  .route('/', defaultStreamsHandler)
  .route('/', devFetchApiKeyHandler)
  .route('/', devListUsersHandler)
  .route('/', draftsHandler)
  .route('/', eventsHandler)
  .route('/', exportHandler)
  .route('/', fetchApiKeyHandler)
  .route('/', getStreamIdHandler)
  .route('/', invitesHandler)
  .route('/', jwtHandler)
  .route('/', markAllAsReadHandler)
  .route('/', markStreamAsReadHandler)
  .route('/', markTopicAsReadHandler)
  .route('/', messagesHandler)
  .route('/', mobilePushHandler)
  .route('/', navigationViewsHandler)
  .route('/', realTimeHandler)
  .route('/', realmHandler)
  .route('/', registerHandler)
  .route('/', registerClientDeviceHandler)
  .route('/', remindersHandler)
  .route('/', remotesHandler)
  .route('/', removeClientDeviceHandler)
  .route('/', restErrorHandlingHandler)
  .route('/', savedSnippetsHandler)
  .route('/', scheduledMessagesHandler)
  .route('/', serverSettingsHandler)
  .route('/', settingsHandler)
  .route('/', streamsHandler)
  .route('/', thumbnailHandler)
  .route('/', typingHandler)
  .route('/', userGroupsHandler)
  .route('/', userTopicsHandler)
  .route('/', userUploadsHandler)
  .route('/', usersHandler)
  .route('/', zulipOutgoingWebhookHandler)

export default app
