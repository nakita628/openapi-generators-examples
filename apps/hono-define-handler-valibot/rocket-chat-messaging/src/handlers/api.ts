import { Hono } from 'hono'
import {
  postApiV1ChatDeleteHandler,
  postApiV1ChatReactHandler,
  postApiV1ChatUpdateHandler,
  postApiV1ChatReportMessageHandler,
  postApiV1ChatFollowMessageHandler,
  postApiV1ChatUnfollowMessageHandler,
  getApiV1ChatGetMessageHandler,
  getApiV1ChatGetThreadsListHandler,
  getApiV1ChatGetDeletedMessagesHandler,
  getApiV1ChatGetDiscussionsHandler,
  getApiV1ChatGetMentionedMessagesHandler,
  getApiV1ChatGetMessageReadReceiptsHandler,
  getApiV1ChatGetPinnedMessagesHandler,
  postApiV1ChatGetMessagesHandler,
  getApiV1ChatGetStarredMessagesHandler,
  getApiV1ChatGetThreadMessagesHandler,
  postApiV1ChatReadThreadHandler,
  getApiV1ChatIgnoreUserHandler,
  postApiV1ChatPinMessageHandler,
  postApiV1ChatUnPinMessageHandler,
  postApiV1ChatPostMessageHandler,
  getApiV1ChatSearchHandler,
  postApiV1ChatSendMessageHandler,
  postApiV1ChatStarMessageHandler,
  postApiV1ChatUnStarMessageHandler,
  getApiV1ChatSyncThreadsListHandler,
  getApiV1ChatSyncThreadMessagesHandler,
  getApiV1ChatSyncMessagesHandler,
  getApiV1ChatGetURLPreviewHandler,
  postApiV1ImBlockUserHandler,
  postApiV1DmCloseHandler,
  getApiV1DmCountersHandler,
  postApiV1DmCreateHandler,
  postApiV1DmDeleteHandler,
  getApiV1DmFilesHandler,
  getApiV1DmHistoryHandler,
  getApiV1DmListEveryoneHandler,
  getApiV1DmListHandler,
  getApiV1DmMembersHandler,
  getApiV1DmMessagesHandler,
  getApiV1DmMessagesOthersHandler,
  postApiV1DmOpenHandler,
  postApiV1DmSetTopicHandler,
  getApiV1AutotranslateGetProviderUiMetadataHandler,
  getApiV1AutotranslateGetSupportedLanguagesHandler,
  postApiV1AutotranslateSaveSettingsHandler,
  postApiV1AutotranslateTranslateMessageHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/chat.delete',
    postApiV1ChatDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.react',
    postApiV1ChatReactHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.update',
    postApiV1ChatUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.reportMessage',
    postApiV1ChatReportMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.followMessage',
    postApiV1ChatFollowMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.unfollowMessage',
    postApiV1ChatUnfollowMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getMessage',
    getApiV1ChatGetMessageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getThreadsList',
    getApiV1ChatGetThreadsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getDeletedMessages',
    getApiV1ChatGetDeletedMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getDiscussions',
    getApiV1ChatGetDiscussionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getMentionedMessages',
    getApiV1ChatGetMentionedMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getMessageReadReceipts',
    getApiV1ChatGetMessageReadReceiptsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getPinnedMessages',
    getApiV1ChatGetPinnedMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.getMessages',
    postApiV1ChatGetMessagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getStarredMessages',
    getApiV1ChatGetStarredMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getThreadMessages',
    getApiV1ChatGetThreadMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.readThread',
    postApiV1ChatReadThreadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.ignoreUser',
    getApiV1ChatIgnoreUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.pinMessage',
    postApiV1ChatPinMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.unPinMessage',
    postApiV1ChatUnPinMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.postMessage',
    postApiV1ChatPostMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.search',
    getApiV1ChatSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.sendMessage',
    postApiV1ChatSendMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.starMessage',
    postApiV1ChatStarMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/chat.unStarMessage',
    postApiV1ChatUnStarMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.syncThreadsList',
    getApiV1ChatSyncThreadsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.syncThreadMessages',
    getApiV1ChatSyncThreadMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.syncMessages',
    getApiV1ChatSyncMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/chat.getURLPreview',
    getApiV1ChatGetURLPreviewHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/im.blockUser',
    postApiV1ImBlockUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dm.close',
    postApiV1DmCloseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.counters',
    getApiV1DmCountersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dm.create',
    postApiV1DmCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dm.delete',
    postApiV1DmDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.files',
    getApiV1DmFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.history',
    getApiV1DmHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.list.everyone',
    getApiV1DmListEveryoneHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.list',
    getApiV1DmListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.members',
    getApiV1DmMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.messages',
    getApiV1DmMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/dm.messages.others',
    getApiV1DmMessagesOthersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dm.open',
    postApiV1DmOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/dm.setTopic',
    postApiV1DmSetTopicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/autotranslate.getProviderUiMetadata',
    getApiV1AutotranslateGetProviderUiMetadataHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/autotranslate.getSupportedLanguages',
    getApiV1AutotranslateGetSupportedLanguagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/autotranslate.saveSettings',
    postApiV1AutotranslateSaveSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/autotranslate.translateMessage',
    postApiV1AutotranslateTranslateMessageHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
