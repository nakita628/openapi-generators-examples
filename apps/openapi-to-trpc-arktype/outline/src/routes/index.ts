import { initTRPC } from '@trpc/server'
import { accessRequestsCreateRouter } from './access-requests-create'
import { accessRequestsInfoRouter } from './access-requests-info'
import { accessRequestsApproveRouter } from './access-requests-approve'
import { accessRequestsDismissRouter } from './access-requests-dismiss'
import { apiKeysCreateRouter } from './api-keys-create'
import { apiKeysListRouter } from './api-keys-list'
import { apiKeysDeleteRouter } from './api-keys-delete'
import { attachmentsCreateRouter } from './attachments-create'
import { attachmentsRedirectRouter } from './attachments-redirect'
import { attachmentsDeleteRouter } from './attachments-delete'
import { attachmentsListRouter } from './attachments-list'
import { attachmentsCreateFromUrlRouter } from './attachments-create-from-url'
import { authInfoRouter } from './auth-info'
import { authConfigRouter } from './auth-config'
import { authDeleteRouter } from './auth-delete'
import { collectionsInfoRouter } from './collections-info'
import { collectionsDocumentsRouter } from './collections-documents'
import { collectionsListRouter } from './collections-list'
import { collectionsCreateRouter } from './collections-create'
import { collectionsDuplicateRouter } from './collections-duplicate'
import { collectionsUpdateRouter } from './collections-update'
import { collectionsAddUserRouter } from './collections-add-user'
import { collectionsRemoveUserRouter } from './collections-remove-user'
import { collectionsMembershipsRouter } from './collections-memberships'
import { collectionsAddGroupRouter } from './collections-add-group'
import { collectionsRemoveGroupRouter } from './collections-remove-group'
import { collectionsGroupMembershipsRouter } from './collections-group-memberships'
import { collectionsDeleteRouter } from './collections-delete'
import { collectionsExportRouter } from './collections-export'
import { collectionsExportAllRouter } from './collections-export-all'
import { collectionsArchiveRouter } from './collections-archive'
import { collectionsRestoreRouter } from './collections-restore'
import { collectionsMoveRouter } from './collections-move'
import { collectionsImportRouter } from './collections-import'
import { commentsCreateRouter } from './comments-create'
import { commentsInfoRouter } from './comments-info'
import { commentsUpdateRouter } from './comments-update'
import { commentsDeleteRouter } from './comments-delete'
import { commentsListRouter } from './comments-list'
import { commentsResolveRouter } from './comments-resolve'
import { commentsUnresolveRouter } from './comments-unresolve'
import { commentsAddReactionRouter } from './comments-add-reaction'
import { commentsRemoveReactionRouter } from './comments-remove-reaction'
import { dataAttributesInfoRouter } from './data-attributes-info'
import { dataAttributesListRouter } from './data-attributes-list'
import { dataAttributesCreateRouter } from './data-attributes-create'
import { dataAttributesUpdateRouter } from './data-attributes-update'
import { dataAttributesDeleteRouter } from './data-attributes-delete'
import { documentsInfoRouter } from './documents-info'
import { documentsInsightsRouter } from './documents-insights'
import { documentsImportRouter } from './documents-import'
import { documentsExportRouter } from './documents-export'
import { documentsListRouter } from './documents-list'
import { documentsDocumentsRouter } from './documents-documents'
import { documentsDraftsRouter } from './documents-drafts'
import { documentsViewedRouter } from './documents-viewed'
import { documentsAnswerQuestionRouter } from './documents-answer-question'
import { documentsSearchTitlesRouter } from './documents-search-titles'
import { documentsSearchRouter } from './documents-search'
import { documentsCreateRouter } from './documents-create'
import { documentsUpdateRouter } from './documents-update'
import { documentsTemplatizeRouter } from './documents-templatize'
import { documentsUnpublishRouter } from './documents-unpublish'
import { documentsMoveRouter } from './documents-move'
import { documentsArchiveRouter } from './documents-archive'
import { documentsRestoreRouter } from './documents-restore'
import { documentsDeleteRouter } from './documents-delete'
import { documentsUsersRouter } from './documents-users'
import { documentsMembershipsRouter } from './documents-memberships'
import { documentsAddUserRouter } from './documents-add-user'
import { documentsRemoveUserRouter } from './documents-remove-user'
import { documentsArchivedRouter } from './documents-archived'
import { documentsDeletedRouter } from './documents-deleted'
import { documentsDuplicateRouter } from './documents-duplicate'
import { documentsAddGroupRouter } from './documents-add-group'
import { documentsRemoveGroupRouter } from './documents-remove-group'
import { documentsGroupMembershipsRouter } from './documents-group-memberships'
import { documentsEmptyTrashRouter } from './documents-empty-trash'
import { eventsListRouter } from './events-list'
import { fileOperationsInfoRouter } from './file-operations-info'
import { fileOperationsDeleteRouter } from './file-operations-delete'
import { fileOperationsRedirectRouter } from './file-operations-redirect'
import { fileOperationsListRouter } from './file-operations-list'
import { groupMembershipsListRouter } from './group-memberships-list'
import { groupsInfoRouter } from './groups-info'
import { groupsListRouter } from './groups-list'
import { groupsCreateRouter } from './groups-create'
import { groupsUpdateRouter } from './groups-update'
import { groupsDeleteRouter } from './groups-delete'
import { groupsMembershipsRouter } from './groups-memberships'
import { groupsAddUserRouter } from './groups-add-user'
import { groupsRemoveUserRouter } from './groups-remove-user'
import { groupsUpdateUserRouter } from './groups-update-user'
import { notificationsListRouter } from './notifications-list'
import { notificationsUpdateRouter } from './notifications-update'
import { notificationsUpdateAllRouter } from './notifications-update-all'
import { oauthAuthenticationsListRouter } from './oauth-authentications-list'
import { oauthAuthenticationsDeleteRouter } from './oauth-authentications-delete'
import { oauthClientsInfoRouter } from './oauth-clients-info'
import { oauthClientsListRouter } from './oauth-clients-list'
import { oauthClientsCreateRouter } from './oauth-clients-create'
import { oauthClientsUpdateRouter } from './oauth-clients-update'
import { oauthClientsRotateSecretRouter } from './oauth-clients-rotate-secret'
import { oauthClientsDeleteRouter } from './oauth-clients-delete'
import { pinsCreateRouter } from './pins-create'
import { pinsInfoRouter } from './pins-info'
import { pinsListRouter } from './pins-list'
import { pinsUpdateRouter } from './pins-update'
import { pinsDeleteRouter } from './pins-delete'
import { reactionsListRouter } from './reactions-list'
import { revisionsInfoRouter } from './revisions-info'
import { revisionsListRouter } from './revisions-list'
import { revisionsUpdateRouter } from './revisions-update'
import { revisionsDeleteRouter } from './revisions-delete'
import { revisionsExportRouter } from './revisions-export'
import { sharesInfoRouter } from './shares-info'
import { sharesListRouter } from './shares-list'
import { sharesCreateRouter } from './shares-create'
import { sharesUpdateRouter } from './shares-update'
import { sharesRevokeRouter } from './shares-revoke'
import { starsCreateRouter } from './stars-create'
import { starsListRouter } from './stars-list'
import { starsUpdateRouter } from './stars-update'
import { starsDeleteRouter } from './stars-delete'
import { subscriptionsListRouter } from './subscriptions-list'
import { subscriptionsInfoRouter } from './subscriptions-info'
import { subscriptionsCreateRouter } from './subscriptions-create'
import { subscriptionsDeleteRouter } from './subscriptions-delete'
import { templatesCreateRouter } from './templates-create'
import { templatesListRouter } from './templates-list'
import { templatesInfoRouter } from './templates-info'
import { templatesUpdateRouter } from './templates-update'
import { templatesDeleteRouter } from './templates-delete'
import { templatesRestoreRouter } from './templates-restore'
import { templatesDuplicateRouter } from './templates-duplicate'
import { userMembershipsListRouter } from './user-memberships-list'
import { userMembershipsUpdateRouter } from './user-memberships-update'
import { usersInviteRouter } from './users-invite'
import { usersInfoRouter } from './users-info'
import { usersListRouter } from './users-list'
import { usersUpdateRouter } from './users-update'
import { usersUpdateRoleRouter } from './users-update-role'
import { usersSuspendRouter } from './users-suspend'
import { usersActivateRouter } from './users-activate'
import { usersDeleteRouter } from './users-delete'
import { usersResendInviteRouter } from './users-resend-invite'
import { usersNotificationsSubscribeRouter } from './users-notifications-subscribe'
import { usersNotificationsUnsubscribeRouter } from './users-notifications-unsubscribe'
import { viewsListRouter } from './views-list'
import { webhookSubscriptionsListRouter } from './webhook-subscriptions-list'
import { webhookSubscriptionsCreateRouter } from './webhook-subscriptions-create'
import { webhookSubscriptionsUpdateRouter } from './webhook-subscriptions-update'
import { webhookSubscriptionsDeleteRouter } from './webhook-subscriptions-delete'

const t = initTRPC.create()

export const appRouter = t.router({
  accessRequestsCreate: accessRequestsCreateRouter,
  accessRequestsInfo: accessRequestsInfoRouter,
  accessRequestsApprove: accessRequestsApproveRouter,
  accessRequestsDismiss: accessRequestsDismissRouter,
  apiKeysCreate: apiKeysCreateRouter,
  apiKeysList: apiKeysListRouter,
  apiKeysDelete: apiKeysDeleteRouter,
  attachmentsCreate: attachmentsCreateRouter,
  attachmentsRedirect: attachmentsRedirectRouter,
  attachmentsDelete: attachmentsDeleteRouter,
  attachmentsList: attachmentsListRouter,
  attachmentsCreateFromUrl: attachmentsCreateFromUrlRouter,
  authInfo: authInfoRouter,
  authConfig: authConfigRouter,
  authDelete: authDeleteRouter,
  collectionsInfo: collectionsInfoRouter,
  collectionsDocuments: collectionsDocumentsRouter,
  collectionsList: collectionsListRouter,
  collectionsCreate: collectionsCreateRouter,
  collectionsDuplicate: collectionsDuplicateRouter,
  collectionsUpdate: collectionsUpdateRouter,
  collectionsAddUser: collectionsAddUserRouter,
  collectionsRemoveUser: collectionsRemoveUserRouter,
  collectionsMemberships: collectionsMembershipsRouter,
  collectionsAddGroup: collectionsAddGroupRouter,
  collectionsRemoveGroup: collectionsRemoveGroupRouter,
  collectionsGroupMemberships: collectionsGroupMembershipsRouter,
  collectionsDelete: collectionsDeleteRouter,
  collectionsExport: collectionsExportRouter,
  collectionsExportAll: collectionsExportAllRouter,
  collectionsArchive: collectionsArchiveRouter,
  collectionsRestore: collectionsRestoreRouter,
  collectionsMove: collectionsMoveRouter,
  collectionsImport: collectionsImportRouter,
  commentsCreate: commentsCreateRouter,
  commentsInfo: commentsInfoRouter,
  commentsUpdate: commentsUpdateRouter,
  commentsDelete: commentsDeleteRouter,
  commentsList: commentsListRouter,
  commentsResolve: commentsResolveRouter,
  commentsUnresolve: commentsUnresolveRouter,
  commentsAddReaction: commentsAddReactionRouter,
  commentsRemoveReaction: commentsRemoveReactionRouter,
  dataAttributesInfo: dataAttributesInfoRouter,
  dataAttributesList: dataAttributesListRouter,
  dataAttributesCreate: dataAttributesCreateRouter,
  dataAttributesUpdate: dataAttributesUpdateRouter,
  dataAttributesDelete: dataAttributesDeleteRouter,
  documentsInfo: documentsInfoRouter,
  documentsInsights: documentsInsightsRouter,
  documentsImport: documentsImportRouter,
  documentsExport: documentsExportRouter,
  documentsList: documentsListRouter,
  documentsDocuments: documentsDocumentsRouter,
  documentsDrafts: documentsDraftsRouter,
  documentsViewed: documentsViewedRouter,
  documentsAnswerQuestion: documentsAnswerQuestionRouter,
  documentsSearchTitles: documentsSearchTitlesRouter,
  documentsSearch: documentsSearchRouter,
  documentsCreate: documentsCreateRouter,
  documentsUpdate: documentsUpdateRouter,
  documentsTemplatize: documentsTemplatizeRouter,
  documentsUnpublish: documentsUnpublishRouter,
  documentsMove: documentsMoveRouter,
  documentsArchive: documentsArchiveRouter,
  documentsRestore: documentsRestoreRouter,
  documentsDelete: documentsDeleteRouter,
  documentsUsers: documentsUsersRouter,
  documentsMemberships: documentsMembershipsRouter,
  documentsAddUser: documentsAddUserRouter,
  documentsRemoveUser: documentsRemoveUserRouter,
  documentsArchived: documentsArchivedRouter,
  documentsDeleted: documentsDeletedRouter,
  documentsDuplicate: documentsDuplicateRouter,
  documentsAddGroup: documentsAddGroupRouter,
  documentsRemoveGroup: documentsRemoveGroupRouter,
  documentsGroupMemberships: documentsGroupMembershipsRouter,
  documentsEmptyTrash: documentsEmptyTrashRouter,
  eventsList: eventsListRouter,
  fileOperationsInfo: fileOperationsInfoRouter,
  fileOperationsDelete: fileOperationsDeleteRouter,
  fileOperationsRedirect: fileOperationsRedirectRouter,
  fileOperationsList: fileOperationsListRouter,
  groupMembershipsList: groupMembershipsListRouter,
  groupsInfo: groupsInfoRouter,
  groupsList: groupsListRouter,
  groupsCreate: groupsCreateRouter,
  groupsUpdate: groupsUpdateRouter,
  groupsDelete: groupsDeleteRouter,
  groupsMemberships: groupsMembershipsRouter,
  groupsAddUser: groupsAddUserRouter,
  groupsRemoveUser: groupsRemoveUserRouter,
  groupsUpdateUser: groupsUpdateUserRouter,
  notificationsList: notificationsListRouter,
  notificationsUpdate: notificationsUpdateRouter,
  notificationsUpdateAll: notificationsUpdateAllRouter,
  oauthAuthenticationsList: oauthAuthenticationsListRouter,
  oauthAuthenticationsDelete: oauthAuthenticationsDeleteRouter,
  oauthClientsInfo: oauthClientsInfoRouter,
  oauthClientsList: oauthClientsListRouter,
  oauthClientsCreate: oauthClientsCreateRouter,
  oauthClientsUpdate: oauthClientsUpdateRouter,
  oauthClientsRotateSecret: oauthClientsRotateSecretRouter,
  oauthClientsDelete: oauthClientsDeleteRouter,
  pinsCreate: pinsCreateRouter,
  pinsInfo: pinsInfoRouter,
  pinsList: pinsListRouter,
  pinsUpdate: pinsUpdateRouter,
  pinsDelete: pinsDeleteRouter,
  reactionsList: reactionsListRouter,
  revisionsInfo: revisionsInfoRouter,
  revisionsList: revisionsListRouter,
  revisionsUpdate: revisionsUpdateRouter,
  revisionsDelete: revisionsDeleteRouter,
  revisionsExport: revisionsExportRouter,
  sharesInfo: sharesInfoRouter,
  sharesList: sharesListRouter,
  sharesCreate: sharesCreateRouter,
  sharesUpdate: sharesUpdateRouter,
  sharesRevoke: sharesRevokeRouter,
  starsCreate: starsCreateRouter,
  starsList: starsListRouter,
  starsUpdate: starsUpdateRouter,
  starsDelete: starsDeleteRouter,
  subscriptionsList: subscriptionsListRouter,
  subscriptionsInfo: subscriptionsInfoRouter,
  subscriptionsCreate: subscriptionsCreateRouter,
  subscriptionsDelete: subscriptionsDeleteRouter,
  templatesCreate: templatesCreateRouter,
  templatesList: templatesListRouter,
  templatesInfo: templatesInfoRouter,
  templatesUpdate: templatesUpdateRouter,
  templatesDelete: templatesDeleteRouter,
  templatesRestore: templatesRestoreRouter,
  templatesDuplicate: templatesDuplicateRouter,
  userMembershipsList: userMembershipsListRouter,
  userMembershipsUpdate: userMembershipsUpdateRouter,
  usersInvite: usersInviteRouter,
  usersInfo: usersInfoRouter,
  usersList: usersListRouter,
  usersUpdate: usersUpdateRouter,
  usersUpdateRole: usersUpdateRoleRouter,
  usersSuspend: usersSuspendRouter,
  usersActivate: usersActivateRouter,
  usersDelete: usersDeleteRouter,
  usersResendInvite: usersResendInviteRouter,
  usersNotificationsSubscribe: usersNotificationsSubscribeRouter,
  usersNotificationsUnsubscribe: usersNotificationsUnsubscribeRouter,
  viewsList: viewsListRouter,
  webhookSubscriptionsList: webhookSubscriptionsListRouter,
  webhookSubscriptionsCreate: webhookSubscriptionsCreateRouter,
  webhookSubscriptionsUpdate: webhookSubscriptionsUpdateRouter,
  webhookSubscriptionsDelete: webhookSubscriptionsDeleteRouter,
})
