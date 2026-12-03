import { Hono } from 'hono'
import {
  getApiAiEmbeddingIndexStatusHandler,
  getApiAiProviderTypesHandler,
  getApiAiProvidersProviderIdModelsHandler,
  postApiAiSuggestTagsHandler,
  postApiAiTranscribeHandler,
  getApiAttachmentsHandler,
  postApiAttachmentsHandler,
  getApiAttachmentsAttachmentHandler,
  deleteApiAttachmentsAttachmentHandler,
  patchApiAttachmentsAttachmentHandler,
  postApiAttachmentsBatchDeleteHandler,
  postApiAttachmentsUploadHandler,
  getApiAuthMeHandler,
  postApiAuthRefreshHandler,
  postApiAuthSigninHandler,
  postApiAuthSignoutHandler,
  getApiIdentityProvidersHandler,
  postApiIdentityProvidersHandler,
  getApiIdentityProvidersIdentityProviderHandler,
  deleteApiIdentityProvidersIdentityProviderHandler,
  patchApiIdentityProvidersIdentityProviderHandler,
  getApiInstanceConfigurationHandler,
  getApiInstanceProfileHandler,
  postApiInstanceSettingsNotificationTestEmailHandler,
  postApiInstanceSettingsBatchGetHandler,
  getApiInstanceStatsHandler,
  getApiInstanceInstanceHandler,
  patchApiInstanceInstanceHandler,
  getApiMemosHandler,
  postApiMemosHandler,
  getApiMemosLinkMetadataHandler,
  postApiMemosLinkMetadataBatchGetHandler,
  getApiMemosMemoHandler,
  deleteApiMemosMemoHandler,
  patchApiMemosMemoHandler,
  getApiMemosMemoAttachmentsHandler,
  patchApiMemosMemoAttachmentsHandler,
  getApiMemosMemoReactionsHandler,
  postApiMemosMemoReactionsHandler,
  deleteApiMemosMemoReactionsReactionHandler,
  getApiMemosMemoRelationsHandler,
  patchApiMemosMemoRelationsHandler,
  getApiMemosMemoSharesHandler,
  postApiMemosMemoSharesHandler,
  deleteApiMemosMemoSharesShareHandler,
  getApiMemosSemanticSearchHandler,
  getApiSharesShareTokenMemoHandler,
  getApiSpacesHandler,
  postApiSpacesHandler,
  getApiSpacesSpaceHandler,
  deleteApiSpacesSpaceHandler,
  patchApiSpacesSpaceHandler,
  getApiSpacesSpaceInvitationsHandler,
  postApiSpacesSpaceInvitationsHandler,
  getApiSpacesSpaceInvitationsInvitationHandler,
  deleteApiSpacesSpaceInvitationsInvitationHandler,
  postApiSpacesSpaceInvitationsInvitationAcceptHandler,
  postApiSpacesSpaceInvitationsInvitationDeclineHandler,
  getApiSpacesSpaceMembersHandler,
  getApiSpacesSpaceMembersMemberHandler,
  deleteApiSpacesSpaceMembersMemberHandler,
  patchApiSpacesSpaceMembersMemberHandler,
  getApiUsersHandler,
  postApiUsersHandler,
  getApiUsersUserHandler,
  deleteApiUsersUserHandler,
  patchApiUsersUserHandler,
  getApiUsersUserLinkedIdentitiesHandler,
  postApiUsersUserLinkedIdentitiesHandler,
  getApiUsersUserLinkedIdentitiesLinkedIdentityHandler,
  deleteApiUsersUserLinkedIdentitiesLinkedIdentityHandler,
  getApiUsersUserNotificationsHandler,
  deleteApiUsersUserNotificationsNotificationHandler,
  patchApiUsersUserNotificationsNotificationHandler,
  getApiUsersUserPersonalAccessTokensHandler,
  postApiUsersUserPersonalAccessTokensHandler,
  deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenHandler,
  getApiUsersUserSettingsHandler,
  getApiUsersUserSettingsSettingHandler,
  patchApiUsersUserSettingsSettingHandler,
  getApiUsersUserSpaceInvitationsHandler,
  getApiUsersUserStatsHandler,
  getApiUsersUserUsageHandler,
  getApiUsersUserViewsHandler,
  postApiUsersUserViewsHandler,
  getApiUsersUserViewsViewHandler,
  deleteApiUsersUserViewsViewHandler,
  patchApiUsersUserViewsViewHandler,
  postApiUsersUserViewsReorderHandler,
  getApiUsersUserWebhooksHandler,
  postApiUsersUserWebhooksHandler,
  deleteApiUsersUserWebhooksWebhookHandler,
  patchApiUsersUserWebhooksWebhookHandler,
  getApiUsersUserWebhooksWebhookGetSigningSecretHandler,
  getApiUsersUserGetStatsHandler,
  postApiUsersUserImportMemosHandler,
  postApiUsersBatchGetHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/ai/embeddingIndexStatus',
    getApiAiEmbeddingIndexStatusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ai/providerTypes',
    getApiAiProviderTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ai/providers/:providerId/models',
    getApiAiProvidersProviderIdModelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ai:suggestTags',
    postApiAiSuggestTagsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/ai:transcribe',
    postApiAiTranscribeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/attachments',
    getApiAttachmentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/attachments',
    postApiAttachmentsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/attachments/:attachment',
    getApiAttachmentsAttachmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/attachments/:attachment',
    deleteApiAttachmentsAttachmentHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/attachments/:attachment',
    patchApiAttachmentsAttachmentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/attachments:batchDelete',
    postApiAttachmentsBatchDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/attachments:upload',
    postApiAttachmentsUploadHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/auth/me',
    getApiAuthMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/refresh',
    postApiAuthRefreshHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/signin',
    postApiAuthSigninHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/auth/signout',
    postApiAuthSignoutHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-providers',
    getApiIdentityProvidersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/identity-providers',
    postApiIdentityProvidersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/identity-providers/:identity-provider',
    getApiIdentityProvidersIdentityProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/identity-providers/:identity-provider',
    deleteApiIdentityProvidersIdentityProviderHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/identity-providers/:identity-provider',
    patchApiIdentityProvidersIdentityProviderHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/instance/configuration',
    getApiInstanceConfigurationHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/instance/profile',
    getApiInstanceProfileHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/instance/settings/notification:testEmail',
    postApiInstanceSettingsNotificationTestEmailHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/instance/settings:batchGet',
    postApiInstanceSettingsBatchGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/instance/stats',
    getApiInstanceStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/instance/:instance/*',
    getApiInstanceInstanceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/instance/:instance/*',
    patchApiInstanceInstanceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos',
    getApiMemosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/memos',
    postApiMemosHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/-/linkMetadata',
    getApiMemosLinkMetadataHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/memos/-/linkMetadata:batchGet',
    postApiMemosLinkMetadataBatchGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/:memo',
    getApiMemosMemoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/memos/:memo',
    deleteApiMemosMemoHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/memos/:memo',
    patchApiMemosMemoHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/:memo/attachments',
    getApiMemosMemoAttachmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/memos/:memo/attachments',
    patchApiMemosMemoAttachmentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/:memo/reactions',
    getApiMemosMemoReactionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/memos/:memo/reactions',
    postApiMemosMemoReactionsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/memos/:memo/reactions/:reaction',
    deleteApiMemosMemoReactionsReactionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/:memo/relations',
    getApiMemosMemoRelationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/memos/:memo/relations',
    patchApiMemosMemoRelationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos/:memo/shares',
    getApiMemosMemoSharesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/memos/:memo/shares',
    postApiMemosMemoSharesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/memos/:memo/shares/:share',
    deleteApiMemosMemoSharesShareHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/memos:semanticSearch',
    getApiMemosSemanticSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/shares/:shareToken/memo',
    getApiSharesShareTokenMemoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces',
    getApiSpacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces',
    postApiSpacesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:space',
    getApiSpacesSpaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:space',
    deleteApiSpacesSpaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/spaces/:space',
    patchApiSpacesSpaceHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:space/invitations',
    getApiSpacesSpaceInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:space/invitations',
    postApiSpacesSpaceInvitationsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:space/invitations/:invitation',
    getApiSpacesSpaceInvitationsInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:space/invitations/:invitation',
    deleteApiSpacesSpaceInvitationsInvitationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:accept',
    postApiSpacesSpaceInvitationsInvitationAcceptHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/spaces/:space/invitations/:invitation:decline',
    postApiSpacesSpaceInvitationsInvitationDeclineHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:space/members',
    getApiSpacesSpaceMembersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spaces/:space/members/:member',
    getApiSpacesSpaceMembersMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/spaces/:space/members/:member',
    deleteApiSpacesSpaceMembersMemberHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/spaces/:space/members/:member',
    patchApiSpacesSpaceMembersMemberHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users',
    getApiUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users',
    postApiUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user',
    getApiUsersUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user',
    deleteApiUsersUserHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:user',
    patchApiUsersUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/linkedIdentities',
    getApiUsersUserLinkedIdentitiesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user/linkedIdentities',
    postApiUsersUserLinkedIdentitiesHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    getApiUsersUserLinkedIdentitiesLinkedIdentityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user/linkedIdentities/:linkedIdentity',
    deleteApiUsersUserLinkedIdentitiesLinkedIdentityHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/notifications',
    getApiUsersUserNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user/notifications/:notification',
    deleteApiUsersUserNotificationsNotificationHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:user/notifications/:notification',
    patchApiUsersUserNotificationsNotificationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/personalAccessTokens',
    getApiUsersUserPersonalAccessTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user/personalAccessTokens',
    postApiUsersUserPersonalAccessTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user/personalAccessTokens/:personalAccessToken',
    deleteApiUsersUserPersonalAccessTokensPersonalAccessTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/settings',
    getApiUsersUserSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/settings/:setting',
    getApiUsersUserSettingsSettingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:user/settings/:setting',
    patchApiUsersUserSettingsSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/spaceInvitations',
    getApiUsersUserSpaceInvitationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/stats',
    getApiUsersUserStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/usage',
    getApiUsersUserUsageHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/views',
    getApiUsersUserViewsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user/views',
    postApiUsersUserViewsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/views/:view',
    getApiUsersUserViewsViewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user/views/:view',
    deleteApiUsersUserViewsViewHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:user/views/:view',
    patchApiUsersUserViewsViewHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user/views:reorder',
    postApiUsersUserViewsReorderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/webhooks',
    getApiUsersUserWebhooksHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user/webhooks',
    postApiUsersUserWebhooksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/users/:user/webhooks/:webhook',
    deleteApiUsersUserWebhooksWebhookHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/api/users/:user/webhooks/:webhook',
    patchApiUsersUserWebhooksWebhookHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user/webhooks/:webhook:getSigningSecret',
    getApiUsersUserWebhooksWebhookGetSigningSecretHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/users/:user:getStats',
    getApiUsersUserGetStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users/:user:importMemos',
    postApiUsersUserImportMemosHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/users:batchGet',
    postApiUsersBatchGetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
