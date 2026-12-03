import { Hono } from 'hono'
import {
  postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumberHandler,
  postAccountsAccountIdOperationAssociateSigninDelegateGroupsHandler,
  postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateHandler,
  postAccountsAccountIdUsersOperationSuspendHandler,
  postAccountsAccountIdUsersOperationUnsuspendHandler,
  getAccountsAccountIdUsersHandler,
  postAccountsAccountIdUsersHandler,
  getAccountsHandler,
  postAccountsHandler,
  getAccountsAccountIdBotsHandler,
  postAccountsAccountIdBotsHandler,
  getAccountsAccountIdRoomsHandler,
  postAccountsAccountIdRoomsHandler,
  getAccountsAccountIdRoomsRoomIdMembershipsHandler,
  postAccountsAccountIdRoomsRoomIdMembershipsHandler,
  postAccountsAccountIdUsersOperationCreateHandler,
  getAccountsAccountIdHandler,
  postAccountsAccountIdHandler,
  deleteAccountsAccountIdHandler,
  getAccountsAccountIdBotsBotIdEventsConfigurationHandler,
  putAccountsAccountIdBotsBotIdEventsConfigurationHandler,
  deleteAccountsAccountIdBotsBotIdEventsConfigurationHandler,
  getAccountsAccountIdRoomsRoomIdHandler,
  postAccountsAccountIdRoomsRoomIdHandler,
  deleteAccountsAccountIdRoomsRoomIdHandler,
  postAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler,
  deleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler,
  postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumberHandler,
  postAccountsAccountIdOperationDisassociateSigninDelegateGroupsHandler,
  getAccountsAccountIdSettingsHandler,
  putAccountsAccountIdSettingsHandler,
  getAccountsAccountIdBotsBotIdHandler,
  postAccountsAccountIdBotsBotIdHandler,
  getAccountsAccountIdRetentionSettingsHandler,
  putAccountsAccountIdRetentionSettingsHandler,
  getAccountsAccountIdUsersUserIdHandler,
  postAccountsAccountIdUsersUserIdHandler,
  getAccountsAccountIdUsersUserIdSettingsHandler,
  putAccountsAccountIdUsersUserIdSettingsHandler,
  postAccountsAccountIdUsersOperationAddHandler,
  postAccountsAccountIdUsersUserIdOperationLogoutHandler,
  postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedactHandler,
  postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedactHandler,
  postAccountsAccountIdBotsBotIdOperationRegenerateSecurityTokenHandler,
  postAccountsAccountIdUsersUserIdOperationResetPersonalPinHandler,
} from '../routes'

export const accountsHandler = new Hono()
  .post(
    '/accounts/:accountId/users/:userId#operation=associate-phone-number',
    postAccountsAccountIdUsersUserIdOperationAssociatePhoneNumberHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId#operation=associate-signin-delegate-groups',
    postAccountsAccountIdOperationAssociateSigninDelegateGroupsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships#operation=batch-create',
    postAccountsAccountIdRoomsRoomIdMembershipsOperationBatchCreateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/users#operation=suspend',
    postAccountsAccountIdUsersOperationSuspendHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/users#operation=unsuspend',
    postAccountsAccountIdUsersOperationUnsuspendHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/users',
    getAccountsAccountIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/users',
    postAccountsAccountIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts',
    getAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts',
    postAccountsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/bots',
    getAccountsAccountIdBotsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/bots',
    postAccountsAccountIdBotsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/rooms',
    getAccountsAccountIdRoomsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/rooms',
    postAccountsAccountIdRoomsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/rooms/:roomId/memberships',
    getAccountsAccountIdRoomsRoomIdMembershipsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships',
    postAccountsAccountIdRoomsRoomIdMembershipsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/users#operation=create',
    postAccountsAccountIdUsersOperationCreateHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId',
    getAccountsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId',
    postAccountsAccountIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId',
    deleteAccountsAccountIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/bots/:botId/events-configuration',
    getAccountsAccountIdBotsBotIdEventsConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/bots/:botId/events-configuration',
    putAccountsAccountIdBotsBotIdEventsConfigurationHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:accountId/bots/:botId/events-configuration',
    deleteAccountsAccountIdBotsBotIdEventsConfigurationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/rooms/:roomId',
    getAccountsAccountIdRoomsRoomIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/rooms/:roomId',
    postAccountsAccountIdRoomsRoomIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId',
    deleteAccountsAccountIdRoomsRoomIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    postAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/accounts/:accountId/rooms/:roomId/memberships/:memberId',
    deleteAccountsAccountIdRoomsRoomIdMembershipsMemberIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=disassociate-phone-number',
    postAccountsAccountIdUsersUserIdOperationDisassociatePhoneNumberHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId#operation=disassociate-signin-delegate-groups',
    postAccountsAccountIdOperationDisassociateSigninDelegateGroupsHandler(
      async (c, { param, query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/accounts/:accountId/settings',
    getAccountsAccountIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/settings',
    putAccountsAccountIdSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/bots/:botId',
    getAccountsAccountIdBotsBotIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/bots/:botId',
    postAccountsAccountIdBotsBotIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/retention-settings',
    getAccountsAccountIdRetentionSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/retention-settings',
    putAccountsAccountIdRetentionSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/users/:userId',
    getAccountsAccountIdUsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/users/:userId',
    postAccountsAccountIdUsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounts/:accountId/users/:userId/settings',
    getAccountsAccountIdUsersUserIdSettingsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/accounts/:accountId/users/:userId/settings',
    putAccountsAccountIdUsersUserIdSettingsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/users#operation=add',
    postAccountsAccountIdUsersOperationAddHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=logout',
    postAccountsAccountIdUsersUserIdOperationLogoutHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/conversations/:conversationId/messages/:messageId#operation=redact',
    postAccountsAccountIdConversationsConversationIdMessagesMessageIdOperationRedactHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/rooms/:roomId/messages/:messageId#operation=redact',
    postAccountsAccountIdRoomsRoomIdMessagesMessageIdOperationRedactHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/bots/:botId#operation=regenerate-security-token',
    postAccountsAccountIdBotsBotIdOperationRegenerateSecurityTokenHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/accounts/:accountId/users/:userId#operation=reset-personal-pin',
    postAccountsAccountIdUsersUserIdOperationResetPersonalPinHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
