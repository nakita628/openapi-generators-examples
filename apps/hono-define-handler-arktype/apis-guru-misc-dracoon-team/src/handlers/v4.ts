import { Hono } from 'hono'
import {
  postV4AuthLoginHandler,
  getV4AuthOpenidLoginHandler,
  postV4AuthOpenidLoginHandler,
  getV4AuthPingHandler,
  postV4AuthRecoverUsernameHandler,
  postV4AuthResetPasswordHandler,
  getV4AuthResetPasswordTokenHandler,
  putV4AuthResetPasswordTokenHandler,
  getV4ConfigInfoDefaultsHandler,
  getV4ConfigInfoGeneralHandler,
  getV4ConfigInfoInfrastructureHandler,
  getV4ConfigInfoNotificationsChannelsHandler,
  getV4ConfigInfoPoliciesAlgorithmsHandler,
  getV4ConfigInfoPoliciesClassificationsHandler,
  getV4ConfigInfoPoliciesGuestUsersHandler,
  getV4ConfigInfoPoliciesPasswordsHandler,
  getV4ConfigInfoProductPackagesHandler,
  getV4ConfigInfoProductPackagesCurrentHandler,
  getV4ConfigInfoS3TagsHandler,
  getV4ConfigSettingsHandler,
  putV4ConfigSettingsHandler,
  getV4DownloadsAvatarUserIdUuidHandler,
  getV4DownloadsZipTokenHandler,
  getV4DownloadsTokenHandler,
  headV4DownloadsTokenHandler,
  getV4EventlogAuditsNodeInfoHandler,
  getV4EventlogAuditsNodesHandler,
  getV4EventlogEventsHandler,
  getV4EventlogOperationsHandler,
  getV4GroupsHandler,
  postV4GroupsHandler,
  getV4GroupsGroupIdHandler,
  putV4GroupsGroupIdHandler,
  deleteV4GroupsGroupIdHandler,
  getV4GroupsGroupIdLastAdminRoomsHandler,
  getV4GroupsGroupIdRolesHandler,
  getV4GroupsGroupIdRoomsHandler,
  getV4GroupsGroupIdUsersHandler,
  postV4GroupsGroupIdUsersHandler,
  deleteV4GroupsGroupIdUsersHandler,
  getV4InternalTenantSubscriptionPlanHandler,
  putV4InternalTenantSubscriptionPlanHandler,
  getV4NodesHandler,
  deleteV4NodesHandler,
  putV4NodesCommentsCommentIdHandler,
  deleteV4NodesCommentsCommentIdHandler,
  deleteV4NodesDeletedNodesHandler,
  postV4NodesDeletedNodesActionsRestoreHandler,
  getV4NodesDeletedNodesDeletedNodeIdHandler,
  putV4NodesFavoritesHandler,
  putV4NodesFilesHandler,
  postV4NodesFilesKeysHandler,
  postV4NodesFilesUploadsHandler,
  getV4NodesFilesUploadsUploadIdHandler,
  putV4NodesFilesUploadsUploadIdHandler,
  postV4NodesFilesUploadsUploadIdHandler,
  deleteV4NodesFilesUploadsUploadIdHandler,
  putV4NodesFilesUploadsUploadIdS3Handler,
  postV4NodesFilesUploadsUploadIdS3UrlsHandler,
  getV4NodesFilesVersionsReferenceIdHandler,
  putV4NodesFilesFileIdHandler,
  getV4NodesFilesFileIdDataRoomFileKeyHandler,
  getV4NodesFilesFileIdDataSpaceFileKeyHandler,
  postV4NodesFilesFileIdDownloadsHandler,
  getV4NodesFilesFileIdUserFileKeyHandler,
  postV4NodesFoldersHandler,
  putV4NodesFoldersFolderIdHandler,
  getV4NodesMissingFileKeysHandler,
  postV4NodesRoomsHandler,
  getV4NodesRoomsPendingHandler,
  putV4NodesRoomsPendingHandler,
  putV4NodesRoomsRoomIdHandler,
  putV4NodesRoomsRoomIdConfigHandler,
  putV4NodesRoomsRoomIdEncryptHandler,
  getV4NodesRoomsRoomIdEventsHandler,
  getV4NodesRoomsRoomIdGroupsHandler,
  putV4NodesRoomsRoomIdGroupsHandler,
  deleteV4NodesRoomsRoomIdGroupsHandler,
  putV4NodesRoomsRoomIdGuestUsersHandler,
  getV4NodesRoomsRoomIdKeypairHandler,
  postV4NodesRoomsRoomIdKeypairHandler,
  deleteV4NodesRoomsRoomIdKeypairHandler,
  getV4NodesRoomsRoomIdKeypairsHandler,
  postV4NodesRoomsRoomIdKeypairsHandler,
  getV4NodesRoomsRoomIdPoliciesHandler,
  putV4NodesRoomsRoomIdPoliciesHandler,
  getV4NodesRoomsRoomIdS3TagsHandler,
  postV4NodesRoomsRoomIdS3TagsHandler,
  getV4NodesRoomsRoomIdUsersHandler,
  putV4NodesRoomsRoomIdUsersHandler,
  deleteV4NodesRoomsRoomIdUsersHandler,
  getV4NodesRoomsRoomIdWebhooksHandler,
  putV4NodesRoomsRoomIdWebhooksHandler,
  getV4NodesSearchHandler,
  postV4NodesZipHandler,
  postV4NodesZipDownloadHandler,
  getV4NodesNodeIdHandler,
  deleteV4NodesNodeIdHandler,
  getV4NodesNodeIdCommentsHandler,
  postV4NodesNodeIdCommentsHandler,
  postV4NodesNodeIdCopyToHandler,
  getV4NodesNodeIdDeletedNodesHandler,
  deleteV4NodesNodeIdDeletedNodesHandler,
  getV4NodesNodeIdDeletedNodesVersionsHandler,
  postV4NodesNodeIdFavoriteHandler,
  deleteV4NodesNodeIdFavoriteHandler,
  postV4NodesNodeIdMoveToHandler,
  getV4NodesNodeIdParentsHandler,
  getV4ProvisioningCustomersHandler,
  postV4ProvisioningCustomersHandler,
  getV4ProvisioningCustomersCustomerIdHandler,
  putV4ProvisioningCustomersCustomerIdHandler,
  deleteV4ProvisioningCustomersCustomerIdHandler,
  getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler,
  putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler,
  postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler,
  deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler,
  getV4ProvisioningCustomersCustomerIdUsersHandler,
  getV4ProvisioningWebhooksHandler,
  postV4ProvisioningWebhooksHandler,
  getV4ProvisioningWebhooksEventTypesHandler,
  getV4ProvisioningWebhooksWebhookIdHandler,
  putV4ProvisioningWebhooksWebhookIdHandler,
  deleteV4ProvisioningWebhooksWebhookIdHandler,
  postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler,
  getV4PublicSharesDownloadsAccessKeyHandler,
  postV4PublicSharesDownloadsAccessKeyHandler,
  headV4PublicSharesDownloadsAccessKeyHandler,
  getV4PublicSharesDownloadsAccessKeyTokenHandler,
  headV4PublicSharesDownloadsAccessKeyTokenHandler,
  getV4PublicSharesUploadsAccessKeyHandler,
  postV4PublicSharesUploadsAccessKeyHandler,
  getV4PublicSharesUploadsAccessKeyUploadIdHandler,
  putV4PublicSharesUploadsAccessKeyUploadIdHandler,
  postV4PublicSharesUploadsAccessKeyUploadIdHandler,
  deleteV4PublicSharesUploadsAccessKeyUploadIdHandler,
  putV4PublicSharesUploadsAccessKeyUploadIdS3Handler,
  postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler,
  getV4PublicSoftwareThirdPartyDependenciesHandler,
  getV4PublicSoftwareVersionHandler,
  getV4PublicSystemInfoHandler,
  getV4PublicSystemInfoAuthAdHandler,
  getV4PublicSystemInfoAuthOpenidHandler,
  getV4PublicTimeHandler,
  getV4ResourcesUserNotificationsScopesHandler,
  getV4ResourcesUsersUserIdAvatarUuidHandler,
  getV4RolesHandler,
  getV4RolesRoleIdGroupsHandler,
  postV4RolesRoleIdGroupsHandler,
  deleteV4RolesRoleIdGroupsHandler,
  getV4RolesRoleIdUsersHandler,
  postV4RolesRoleIdUsersHandler,
  deleteV4RolesRoleIdUsersHandler,
  getV4SettingsHandler,
  putV4SettingsHandler,
  getV4SettingsKeypairHandler,
  postV4SettingsKeypairHandler,
  deleteV4SettingsKeypairHandler,
  getV4SettingsKeypairsHandler,
  postV4SettingsKeypairsHandler,
  getV4SettingsNotificationsChannelsHandler,
  putV4SettingsNotificationsChannelsHandler,
  getV4SettingsWebhooksHandler,
  postV4SettingsWebhooksHandler,
  getV4SettingsWebhooksEventTypesHandler,
  getV4SettingsWebhooksWebhookIdHandler,
  putV4SettingsWebhooksWebhookIdHandler,
  deleteV4SettingsWebhooksWebhookIdHandler,
  postV4SettingsWebhooksWebhookIdResetLifetimeHandler,
  getV4SharesDownloadsHandler,
  putV4SharesDownloadsHandler,
  postV4SharesDownloadsHandler,
  deleteV4SharesDownloadsHandler,
  getV4SharesDownloadsShareIdHandler,
  putV4SharesDownloadsShareIdHandler,
  deleteV4SharesDownloadsShareIdHandler,
  postV4SharesDownloadsShareIdEmailHandler,
  getV4SharesDownloadsShareIdQrHandler,
  getV4SharesUploadsHandler,
  putV4SharesUploadsHandler,
  postV4SharesUploadsHandler,
  deleteV4SharesUploadsHandler,
  getV4SharesUploadsShareIdHandler,
  putV4SharesUploadsShareIdHandler,
  deleteV4SharesUploadsShareIdHandler,
  postV4SharesUploadsShareIdEmailHandler,
  getV4SharesUploadsShareIdQrHandler,
  postV4SystemConfigActionsTestAdHandler,
  postV4SystemConfigActionsTestRadiusHandler,
  getV4SystemConfigAuthAdsHandler,
  postV4SystemConfigAuthAdsHandler,
  getV4SystemConfigAuthAdsAdIdHandler,
  putV4SystemConfigAuthAdsAdIdHandler,
  deleteV4SystemConfigAuthAdsAdIdHandler,
  getV4SystemConfigAuthOpenidIdpsHandler,
  postV4SystemConfigAuthOpenidIdpsHandler,
  getV4SystemConfigAuthOpenidIdpsIdpIdHandler,
  putV4SystemConfigAuthOpenidIdpsIdpIdHandler,
  deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler,
  getV4SystemConfigAuthRadiusHandler,
  putV4SystemConfigAuthRadiusHandler,
  postV4SystemConfigAuthRadiusHandler,
  deleteV4SystemConfigAuthRadiusHandler,
  getV4SystemConfigOauthClientsHandler,
  postV4SystemConfigOauthClientsHandler,
  getV4SystemConfigOauthClientsClientIdHandler,
  putV4SystemConfigOauthClientsClientIdHandler,
  deleteV4SystemConfigOauthClientsClientIdHandler,
  getV4SystemConfigPoliciesClassificationsHandler,
  putV4SystemConfigPoliciesClassificationsHandler,
  getV4SystemConfigPoliciesGuestUsersHandler,
  putV4SystemConfigPoliciesGuestUsersHandler,
  getV4SystemConfigPoliciesMfaHandler,
  putV4SystemConfigPoliciesMfaHandler,
  getV4SystemConfigPoliciesPasswordsHandler,
  putV4SystemConfigPoliciesPasswordsHandler,
  postV4SystemConfigPoliciesPasswordsEnforceChangeHandler,
  getV4SystemConfigPoliciesPasswordsPasswordTypeHandler,
  getV4SystemConfigSettingsAuthHandler,
  putV4SystemConfigSettingsAuthHandler,
  getV4SystemConfigSettingsDefaultsHandler,
  putV4SystemConfigSettingsDefaultsHandler,
  getV4SystemConfigSettingsEventlogHandler,
  putV4SystemConfigSettingsEventlogHandler,
  getV4SystemConfigSettingsGeneralHandler,
  putV4SystemConfigSettingsGeneralHandler,
  getV4SystemConfigSettingsInfrastructureHandler,
  getV4SystemConfigSettingsSyslogHandler,
  putV4SystemConfigSettingsSyslogHandler,
  getV4SystemConfigStorageS3Handler,
  putV4SystemConfigStorageS3Handler,
  postV4SystemConfigStorageS3Handler,
  getV4SystemConfigStorageS3TagsHandler,
  postV4SystemConfigStorageS3TagsHandler,
  getV4SystemConfigStorageS3TagsIdHandler,
  deleteV4SystemConfigStorageS3TagsIdHandler,
  putV4UploadsTokenHandler,
  postV4UploadsTokenHandler,
  deleteV4UploadsTokenHandler,
  getV4UserAccountHandler,
  putV4UserAccountHandler,
  getV4UserAccountAvatarHandler,
  postV4UserAccountAvatarHandler,
  deleteV4UserAccountAvatarHandler,
  getV4UserAccountCustomerHandler,
  putV4UserAccountCustomerHandler,
  getV4UserAccountCustomerKeypairHandler,
  getV4UserAccountKeypairHandler,
  postV4UserAccountKeypairHandler,
  deleteV4UserAccountKeypairHandler,
  getV4UserAccountKeypairsHandler,
  postV4UserAccountKeypairsHandler,
  getV4UserAccountMfaHandler,
  deleteV4UserAccountMfaHandler,
  getV4UserAccountMfaTotpHandler,
  postV4UserAccountMfaTotpHandler,
  deleteV4UserAccountMfaTotpIdHandler,
  putV4UserAccountPasswordHandler,
  postV4UserLogoutHandler,
  getV4UserNotificationsConfigHandler,
  putV4UserNotificationsConfigIdHandler,
  getV4UserOauthApprovalsHandler,
  deleteV4UserOauthApprovalsClientIdHandler,
  getV4UserOauthAuthorizationsHandler,
  deleteV4UserOauthAuthorizationsClientIdHandler,
  deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler,
  getV4UserPingHandler,
  getV4UserProfileAttributesHandler,
  putV4UserProfileAttributesHandler,
  postV4UserProfileAttributesHandler,
  deleteV4UserProfileAttributesKeyHandler,
  getV4UserSubscriptionsDownloadSharesHandler,
  putV4UserSubscriptionsDownloadSharesHandler,
  postV4UserSubscriptionsDownloadSharesShareIdHandler,
  deleteV4UserSubscriptionsDownloadSharesShareIdHandler,
  getV4UserSubscriptionsNodesHandler,
  putV4UserSubscriptionsNodesHandler,
  postV4UserSubscriptionsNodesNodeIdHandler,
  deleteV4UserSubscriptionsNodesNodeIdHandler,
  getV4UserSubscriptionsUploadSharesHandler,
  putV4UserSubscriptionsUploadSharesHandler,
  postV4UserSubscriptionsUploadSharesShareIdHandler,
  deleteV4UserSubscriptionsUploadSharesShareIdHandler,
  getV4UsersHandler,
  postV4UsersHandler,
  getV4UsersUserIdHandler,
  putV4UsersUserIdHandler,
  deleteV4UsersUserIdHandler,
  getV4UsersUserIdGroupsHandler,
  getV4UsersUserIdLastAdminRoomsHandler,
  postV4UsersUserIdMfaEmergencyCodeHandler,
  getV4UsersUserIdRolesHandler,
  getV4UsersUserIdRoomsHandler,
  getV4UsersUserIdUserAttributesHandler,
  putV4UsersUserIdUserAttributesHandler,
  postV4UsersUserIdUserAttributesHandler,
  deleteV4UsersUserIdUserAttributesKeyHandler,
} from '../routes'

export const v4Handler = new Hono()
  .post(
    '/v4/auth/login',
    postV4AuthLoginHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/auth/openid/login',
    getV4AuthOpenidLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/auth/openid/login',
    postV4AuthOpenidLoginHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/auth/ping',
    getV4AuthPingHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/auth/recover_username',
    postV4AuthRecoverUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/auth/reset_password',
    postV4AuthResetPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/auth/reset_password/:token',
    getV4AuthResetPasswordTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/auth/reset_password/:token',
    putV4AuthResetPasswordTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/defaults',
    getV4ConfigInfoDefaultsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/general',
    getV4ConfigInfoGeneralHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/infrastructure',
    getV4ConfigInfoInfrastructureHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/notifications/channels',
    getV4ConfigInfoNotificationsChannelsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/policies/algorithms',
    getV4ConfigInfoPoliciesAlgorithmsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/policies/classifications',
    getV4ConfigInfoPoliciesClassificationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/policies/guest_users',
    getV4ConfigInfoPoliciesGuestUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/policies/passwords',
    getV4ConfigInfoPoliciesPasswordsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/product_packages',
    getV4ConfigInfoProductPackagesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/product_packages/current',
    getV4ConfigInfoProductPackagesCurrentHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/info/s3_tags',
    getV4ConfigInfoS3TagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/config/settings',
    getV4ConfigSettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/config/settings',
    putV4ConfigSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/downloads/avatar/:user_id/:uuid',
    getV4DownloadsAvatarUserIdUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/downloads/zip/:token',
    getV4DownloadsZipTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/downloads/:token',
    getV4DownloadsTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v4/downloads/:token',
    headV4DownloadsTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/eventlog/audits/node_info',
    getV4EventlogAuditsNodeInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/eventlog/audits/nodes',
    getV4EventlogAuditsNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/eventlog/events',
    getV4EventlogEventsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/eventlog/operations',
    getV4EventlogOperationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups',
    getV4GroupsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/groups',
    postV4GroupsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups/:group_id',
    getV4GroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/groups/:group_id',
    putV4GroupsGroupIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/groups/:group_id',
    deleteV4GroupsGroupIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups/:group_id/last_admin_rooms',
    getV4GroupsGroupIdLastAdminRoomsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups/:group_id/roles',
    getV4GroupsGroupIdRolesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups/:group_id/rooms',
    getV4GroupsGroupIdRoomsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/groups/:group_id/users',
    getV4GroupsGroupIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/groups/:group_id/users',
    postV4GroupsGroupIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/groups/:group_id/users',
    deleteV4GroupsGroupIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/internal/tenant/subscription_plan',
    getV4InternalTenantSubscriptionPlanHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/internal/tenant/subscription_plan',
    putV4InternalTenantSubscriptionPlanHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes',
    getV4NodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes',
    deleteV4NodesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/comments/:comment_id',
    putV4NodesCommentsCommentIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/comments/:comment_id',
    deleteV4NodesCommentsCommentIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/deleted_nodes',
    deleteV4NodesDeletedNodesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/deleted_nodes/actions/restore',
    postV4NodesDeletedNodesActionsRestoreHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/deleted_nodes/:deleted_node_id',
    getV4NodesDeletedNodesDeletedNodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/favorites',
    putV4NodesFavoritesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/files',
    putV4NodesFilesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/files/keys',
    postV4NodesFilesKeysHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/files/uploads',
    postV4NodesFilesUploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/files/uploads/:upload_id',
    getV4NodesFilesUploadsUploadIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id',
    putV4NodesFilesUploadsUploadIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id',
    postV4NodesFilesUploadsUploadIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/files/uploads/:upload_id',
    deleteV4NodesFilesUploadsUploadIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/files/uploads/:upload_id/s3',
    putV4NodesFilesUploadsUploadIdS3Handler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/files/uploads/:upload_id/s3_urls',
    postV4NodesFilesUploadsUploadIdS3UrlsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/files/versions/:reference_id',
    getV4NodesFilesVersionsReferenceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/files/:file_id',
    putV4NodesFilesFileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/files/:file_id/data_room_file_key',
    getV4NodesFilesFileIdDataRoomFileKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/files/:file_id/data_space_file_key',
    getV4NodesFilesFileIdDataSpaceFileKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/files/:file_id/downloads',
    postV4NodesFilesFileIdDownloadsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/files/:file_id/user_file_key',
    getV4NodesFilesFileIdUserFileKeyHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/folders',
    postV4NodesFoldersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/folders/:folder_id',
    putV4NodesFoldersFolderIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/missingFileKeys',
    getV4NodesMissingFileKeysHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/rooms',
    postV4NodesRoomsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/pending',
    getV4NodesRoomsPendingHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/pending',
    putV4NodesRoomsPendingHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id',
    putV4NodesRoomsRoomIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/config',
    putV4NodesRoomsRoomIdConfigHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/encrypt',
    putV4NodesRoomsRoomIdEncryptHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/events',
    getV4NodesRoomsRoomIdEventsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/groups',
    getV4NodesRoomsRoomIdGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/groups',
    putV4NodesRoomsRoomIdGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/rooms/:room_id/groups',
    deleteV4NodesRoomsRoomIdGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/guest_users',
    putV4NodesRoomsRoomIdGuestUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypair',
    getV4NodesRoomsRoomIdKeypairHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypair',
    postV4NodesRoomsRoomIdKeypairHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/rooms/:room_id/keypair',
    deleteV4NodesRoomsRoomIdKeypairHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/keypairs',
    getV4NodesRoomsRoomIdKeypairsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/rooms/:room_id/keypairs',
    postV4NodesRoomsRoomIdKeypairsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/policies',
    getV4NodesRoomsRoomIdPoliciesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/policies',
    putV4NodesRoomsRoomIdPoliciesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/s3_tags',
    getV4NodesRoomsRoomIdS3TagsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/rooms/:room_id/s3_tags',
    postV4NodesRoomsRoomIdS3TagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/users',
    getV4NodesRoomsRoomIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/users',
    putV4NodesRoomsRoomIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/rooms/:room_id/users',
    deleteV4NodesRoomsRoomIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/rooms/:room_id/webhooks',
    getV4NodesRoomsRoomIdWebhooksHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/nodes/rooms/:room_id/webhooks',
    putV4NodesRoomsRoomIdWebhooksHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/search',
    getV4NodesSearchHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/zip',
    postV4NodesZipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/zip/download',
    postV4NodesZipDownloadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/:node_id',
    getV4NodesNodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/:node_id',
    deleteV4NodesNodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/:node_id/comments',
    getV4NodesNodeIdCommentsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/:node_id/comments',
    postV4NodesNodeIdCommentsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/:node_id/copy_to',
    postV4NodesNodeIdCopyToHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes',
    getV4NodesNodeIdDeletedNodesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/:node_id/deleted_nodes',
    deleteV4NodesNodeIdDeletedNodesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/:node_id/deleted_nodes/versions',
    getV4NodesNodeIdDeletedNodesVersionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/:node_id/favorite',
    postV4NodesNodeIdFavoriteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/nodes/:node_id/favorite',
    deleteV4NodesNodeIdFavoriteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/nodes/:node_id/move_to',
    postV4NodesNodeIdMoveToHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/nodes/:node_id/parents',
    getV4NodesNodeIdParentsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/customers',
    getV4ProvisioningCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/provisioning/customers',
    postV4ProvisioningCustomersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/customers/:customer_id',
    getV4ProvisioningCustomersCustomerIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/provisioning/customers/:customer_id',
    putV4ProvisioningCustomersCustomerIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/provisioning/customers/:customer_id',
    deleteV4ProvisioningCustomersCustomerIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    getV4ProvisioningCustomersCustomerIdCustomerAttributesHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    putV4ProvisioningCustomersCustomerIdCustomerAttributesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/v4/provisioning/customers/:customer_id/customerAttributes',
    postV4ProvisioningCustomersCustomerIdCustomerAttributesHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/v4/provisioning/customers/:customer_id/customerAttributes/:key',
    deleteV4ProvisioningCustomersCustomerIdCustomerAttributesKeyHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/provisioning/customers/:customer_id/users',
    getV4ProvisioningCustomersCustomerIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/webhooks',
    getV4ProvisioningWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/provisioning/webhooks',
    postV4ProvisioningWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/webhooks/event_types',
    getV4ProvisioningWebhooksEventTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/provisioning/webhooks/:webhook_id',
    getV4ProvisioningWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/provisioning/webhooks/:webhook_id',
    putV4ProvisioningWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/provisioning/webhooks/:webhook_id',
    deleteV4ProvisioningWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/provisioning/webhooks/:webhook_id/reset_lifetime',
    postV4ProvisioningWebhooksWebhookIdResetLifetimeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/shares/downloads/:access_key',
    getV4PublicSharesDownloadsAccessKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/public/shares/downloads/:access_key',
    postV4PublicSharesDownloadsAccessKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key',
    headV4PublicSharesDownloadsAccessKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/shares/downloads/:access_key/:token',
    getV4PublicSharesDownloadsAccessKeyTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/v4/public/shares/downloads/:access_key/:token',
    headV4PublicSharesDownloadsAccessKeyTokenHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/shares/uploads/:access_key',
    getV4PublicSharesUploadsAccessKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/public/shares/uploads/:access_key',
    postV4PublicSharesUploadsAccessKeyHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    getV4PublicSharesUploadsAccessKeyUploadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    putV4PublicSharesUploadsAccessKeyUploadIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    postV4PublicSharesUploadsAccessKeyUploadIdHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/public/shares/uploads/:access_key/:upload_id',
    deleteV4PublicSharesUploadsAccessKeyUploadIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3',
    putV4PublicSharesUploadsAccessKeyUploadIdS3Handler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/public/shares/uploads/:access_key/:upload_id/s3_urls',
    postV4PublicSharesUploadsAccessKeyUploadIdS3UrlsHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/public/software/third_party_dependencies',
    getV4PublicSoftwareThirdPartyDependenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/software/version',
    getV4PublicSoftwareVersionHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/system/info',
    getV4PublicSystemInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/system/info/auth/ad',
    getV4PublicSystemInfoAuthAdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/system/info/auth/openid',
    getV4PublicSystemInfoAuthOpenidHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/public/time',
    getV4PublicTimeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/resources/user/notifications/scopes',
    getV4ResourcesUserNotificationsScopesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/resources/users/:user_id/avatar/:uuid',
    getV4ResourcesUsersUserIdAvatarUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/roles',
    getV4RolesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/roles/:role_id/groups',
    getV4RolesRoleIdGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/roles/:role_id/groups',
    postV4RolesRoleIdGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/roles/:role_id/groups',
    deleteV4RolesRoleIdGroupsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/roles/:role_id/users',
    getV4RolesRoleIdUsersHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/roles/:role_id/users',
    postV4RolesRoleIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/roles/:role_id/users',
    deleteV4RolesRoleIdUsersHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings',
    getV4SettingsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/settings',
    putV4SettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/keypair',
    getV4SettingsKeypairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/settings/keypair',
    postV4SettingsKeypairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/settings/keypair',
    deleteV4SettingsKeypairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/keypairs',
    getV4SettingsKeypairsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/settings/keypairs',
    postV4SettingsKeypairsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/notifications/channels',
    getV4SettingsNotificationsChannelsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/settings/notifications/channels',
    putV4SettingsNotificationsChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/webhooks',
    getV4SettingsWebhooksHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/settings/webhooks',
    postV4SettingsWebhooksHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/webhooks/event_types',
    getV4SettingsWebhooksEventTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/settings/webhooks/:webhook_id',
    getV4SettingsWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/settings/webhooks/:webhook_id',
    putV4SettingsWebhooksWebhookIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/settings/webhooks/:webhook_id',
    deleteV4SettingsWebhooksWebhookIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/settings/webhooks/:webhook_id/reset_lifetime',
    postV4SettingsWebhooksWebhookIdResetLifetimeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/downloads',
    getV4SharesDownloadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/shares/downloads',
    putV4SharesDownloadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/shares/downloads',
    postV4SharesDownloadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/shares/downloads',
    deleteV4SharesDownloadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/downloads/:share_id',
    getV4SharesDownloadsShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/shares/downloads/:share_id',
    putV4SharesDownloadsShareIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/shares/downloads/:share_id',
    deleteV4SharesDownloadsShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/shares/downloads/:share_id/email',
    postV4SharesDownloadsShareIdEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/downloads/:share_id/qr',
    getV4SharesDownloadsShareIdQrHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/uploads',
    getV4SharesUploadsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/shares/uploads',
    putV4SharesUploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/shares/uploads',
    postV4SharesUploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/shares/uploads',
    deleteV4SharesUploadsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/uploads/:share_id',
    getV4SharesUploadsShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/shares/uploads/:share_id',
    putV4SharesUploadsShareIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/shares/uploads/:share_id',
    deleteV4SharesUploadsShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/shares/uploads/:share_id/email',
    postV4SharesUploadsShareIdEmailHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/shares/uploads/:share_id/qr',
    getV4SharesUploadsShareIdQrHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/actions/test/ad',
    postV4SystemConfigActionsTestAdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/actions/test/radius',
    postV4SystemConfigActionsTestRadiusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/auth/ads',
    getV4SystemConfigAuthAdsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/auth/ads',
    postV4SystemConfigAuthAdsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/auth/ads/:ad_id',
    getV4SystemConfigAuthAdsAdIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/auth/ads/:ad_id',
    putV4SystemConfigAuthAdsAdIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/system/config/auth/ads/:ad_id',
    deleteV4SystemConfigAuthAdsAdIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/auth/openid/idps',
    getV4SystemConfigAuthOpenidIdpsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/auth/openid/idps',
    postV4SystemConfigAuthOpenidIdpsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/auth/openid/idps/:idp_id',
    getV4SystemConfigAuthOpenidIdpsIdpIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/auth/openid/idps/:idp_id',
    putV4SystemConfigAuthOpenidIdpsIdpIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/system/config/auth/openid/idps/:idp_id',
    deleteV4SystemConfigAuthOpenidIdpsIdpIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/auth/radius',
    getV4SystemConfigAuthRadiusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/auth/radius',
    putV4SystemConfigAuthRadiusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/auth/radius',
    postV4SystemConfigAuthRadiusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/system/config/auth/radius',
    deleteV4SystemConfigAuthRadiusHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/oauth/clients',
    getV4SystemConfigOauthClientsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/oauth/clients',
    postV4SystemConfigOauthClientsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/oauth/clients/:client_id',
    getV4SystemConfigOauthClientsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/oauth/clients/:client_id',
    putV4SystemConfigOauthClientsClientIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/system/config/oauth/clients/:client_id',
    deleteV4SystemConfigOauthClientsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/policies/classifications',
    getV4SystemConfigPoliciesClassificationsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/policies/classifications',
    putV4SystemConfigPoliciesClassificationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/policies/guest_users',
    getV4SystemConfigPoliciesGuestUsersHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/policies/guest_users',
    putV4SystemConfigPoliciesGuestUsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/policies/mfa',
    getV4SystemConfigPoliciesMfaHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/policies/mfa',
    putV4SystemConfigPoliciesMfaHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/policies/passwords',
    getV4SystemConfigPoliciesPasswordsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/policies/passwords',
    putV4SystemConfigPoliciesPasswordsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/policies/passwords/enforce_change',
    postV4SystemConfigPoliciesPasswordsEnforceChangeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/policies/passwords/:password_type',
    getV4SystemConfigPoliciesPasswordsPasswordTypeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/auth',
    getV4SystemConfigSettingsAuthHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/settings/auth',
    putV4SystemConfigSettingsAuthHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/defaults',
    getV4SystemConfigSettingsDefaultsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/settings/defaults',
    putV4SystemConfigSettingsDefaultsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/eventlog',
    getV4SystemConfigSettingsEventlogHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/settings/eventlog',
    putV4SystemConfigSettingsEventlogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/general',
    getV4SystemConfigSettingsGeneralHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/settings/general',
    putV4SystemConfigSettingsGeneralHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/infrastructure',
    getV4SystemConfigSettingsInfrastructureHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/settings/syslog',
    getV4SystemConfigSettingsSyslogHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/settings/syslog',
    putV4SystemConfigSettingsSyslogHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/storage/s3',
    getV4SystemConfigStorageS3Handler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/system/config/storage/s3',
    putV4SystemConfigStorageS3Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/storage/s3',
    postV4SystemConfigStorageS3Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/storage/s3/tags',
    getV4SystemConfigStorageS3TagsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/system/config/storage/s3/tags',
    postV4SystemConfigStorageS3TagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/system/config/storage/s3/tags/:id',
    getV4SystemConfigStorageS3TagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/system/config/storage/s3/tags/:id',
    deleteV4SystemConfigStorageS3TagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/uploads/:token',
    putV4UploadsTokenHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/uploads/:token',
    postV4UploadsTokenHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/uploads/:token',
    deleteV4UploadsTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account',
    getV4UserAccountHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/account',
    putV4UserAccountHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/avatar',
    getV4UserAccountAvatarHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/account/avatar',
    postV4UserAccountAvatarHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/account/avatar',
    deleteV4UserAccountAvatarHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/customer',
    getV4UserAccountCustomerHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/account/customer',
    putV4UserAccountCustomerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/customer/keypair',
    getV4UserAccountCustomerKeypairHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/keypair',
    getV4UserAccountKeypairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/account/keypair',
    postV4UserAccountKeypairHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/account/keypair',
    deleteV4UserAccountKeypairHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/keypairs',
    getV4UserAccountKeypairsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/account/keypairs',
    postV4UserAccountKeypairsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/mfa',
    getV4UserAccountMfaHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/account/mfa',
    deleteV4UserAccountMfaHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/account/mfa/totp',
    getV4UserAccountMfaTotpHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/account/mfa/totp',
    postV4UserAccountMfaTotpHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/account/mfa/totp/:id',
    deleteV4UserAccountMfaTotpIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/account/password',
    putV4UserAccountPasswordHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/logout',
    postV4UserLogoutHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/notifications/config',
    getV4UserNotificationsConfigHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/notifications/config/:id',
    putV4UserNotificationsConfigIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/oauth/approvals',
    getV4UserOauthApprovalsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/oauth/approvals/:client_id',
    deleteV4UserOauthApprovalsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/oauth/authorizations',
    getV4UserOauthAuthorizationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id',
    deleteV4UserOauthAuthorizationsClientIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/oauth/authorizations/:client_id/:authorization_id',
    deleteV4UserOauthAuthorizationsClientIdAuthorizationIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v4/user/ping',
    getV4UserPingHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/profileAttributes',
    getV4UserProfileAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/profileAttributes',
    putV4UserProfileAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/profileAttributes',
    postV4UserProfileAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/profileAttributes/:key',
    deleteV4UserProfileAttributesKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/subscriptions/download_shares',
    getV4UserSubscriptionsDownloadSharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/subscriptions/download_shares',
    putV4UserSubscriptionsDownloadSharesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/subscriptions/download_shares/:share_id',
    postV4UserSubscriptionsDownloadSharesShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/subscriptions/download_shares/:share_id',
    deleteV4UserSubscriptionsDownloadSharesShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/subscriptions/nodes',
    getV4UserSubscriptionsNodesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/subscriptions/nodes',
    putV4UserSubscriptionsNodesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/subscriptions/nodes/:node_id',
    postV4UserSubscriptionsNodesNodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/subscriptions/nodes/:node_id',
    deleteV4UserSubscriptionsNodesNodeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/user/subscriptions/upload_shares',
    getV4UserSubscriptionsUploadSharesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/user/subscriptions/upload_shares',
    putV4UserSubscriptionsUploadSharesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/user/subscriptions/upload_shares/:share_id',
    postV4UserSubscriptionsUploadSharesShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/user/subscriptions/upload_shares/:share_id',
    deleteV4UserSubscriptionsUploadSharesShareIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users',
    getV4UsersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/users',
    postV4UsersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id',
    getV4UsersUserIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/users/:user_id',
    putV4UsersUserIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/users/:user_id',
    deleteV4UsersUserIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id/groups',
    getV4UsersUserIdGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id/last_admin_rooms',
    getV4UsersUserIdLastAdminRoomsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/users/:user_id/mfa/emergency_code',
    postV4UsersUserIdMfaEmergencyCodeHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id/roles',
    getV4UsersUserIdRolesHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id/rooms',
    getV4UsersUserIdRoomsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v4/users/:user_id/userAttributes',
    getV4UsersUserIdUserAttributesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v4/users/:user_id/userAttributes',
    putV4UsersUserIdUserAttributesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v4/users/:user_id/userAttributes',
    postV4UsersUserIdUserAttributesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v4/users/:user_id/userAttributes/:key',
    deleteV4UsersUserIdUserAttributesKeyHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
