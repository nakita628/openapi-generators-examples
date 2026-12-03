import { Hono } from 'hono'
import {
  accessRequestsApproveHandler,
  accessRequestsCreateHandler,
  accessRequestsDismissHandler,
  accessRequestsInfoHandler,
  apiKeysCreateHandler,
  apiKeysDeleteHandler,
  apiKeysListHandler,
  attachmentsCreateHandler,
  attachmentsCreateFromUrlHandler,
  attachmentsDeleteHandler,
  attachmentsListHandler,
  attachmentsRedirectHandler,
  authConfigHandler,
  authDeleteHandler,
  authInfoHandler,
  collectionsAddGroupHandler,
  collectionsAddUserHandler,
  collectionsArchiveHandler,
  collectionsCreateHandler,
  collectionsDeleteHandler,
  collectionsDocumentsHandler,
  collectionsDuplicateHandler,
  collectionsExportHandler,
  collectionsExportAllHandler,
  collectionsGroupMembershipsHandler,
  collectionsImportHandler,
  collectionsInfoHandler,
  collectionsListHandler,
  collectionsMembershipsHandler,
  collectionsMoveHandler,
  collectionsRemoveGroupHandler,
  collectionsRemoveUserHandler,
  collectionsRestoreHandler,
  collectionsUpdateHandler,
  commentsAddReactionHandler,
  commentsCreateHandler,
  commentsDeleteHandler,
  commentsInfoHandler,
  commentsListHandler,
  commentsRemoveReactionHandler,
  commentsResolveHandler,
  commentsUnresolveHandler,
  commentsUpdateHandler,
  dataAttributesCreateHandler,
  dataAttributesDeleteHandler,
  dataAttributesInfoHandler,
  dataAttributesListHandler,
  dataAttributesUpdateHandler,
  documentsAddGroupHandler,
  documentsAddUserHandler,
  documentsAnswerQuestionHandler,
  documentsArchiveHandler,
  documentsArchivedHandler,
  documentsCreateHandler,
  documentsDeleteHandler,
  documentsDeletedHandler,
  documentsDocumentsHandler,
  documentsDraftsHandler,
  documentsDuplicateHandler,
  documentsEmptyTrashHandler,
  documentsExportHandler,
  documentsGroupMembershipsHandler,
  documentsImportHandler,
  documentsInfoHandler,
  documentsInsightsHandler,
  documentsListHandler,
  documentsMembershipsHandler,
  documentsMoveHandler,
  documentsRemoveGroupHandler,
  documentsRemoveUserHandler,
  documentsRestoreHandler,
  documentsSearchHandler,
  documentsSearchTitlesHandler,
  documentsTemplatizeHandler,
  documentsUnpublishHandler,
  documentsUpdateHandler,
  documentsUsersHandler,
  documentsViewedHandler,
  eventsListHandler,
  fileOperationsDeleteHandler,
  fileOperationsInfoHandler,
  fileOperationsListHandler,
  fileOperationsRedirectHandler,
  groupMembershipsListHandler,
  groupsAddUserHandler,
  groupsCreateHandler,
  groupsDeleteHandler,
  groupsInfoHandler,
  groupsListHandler,
  groupsMembershipsHandler,
  groupsRemoveUserHandler,
  groupsUpdateHandler,
  groupsUpdateUserHandler,
  notificationsListHandler,
  notificationsUpdateHandler,
  notificationsUpdateAllHandler,
  oauthAuthenticationsDeleteHandler,
  oauthAuthenticationsListHandler,
  oauthClientsCreateHandler,
  oauthClientsDeleteHandler,
  oauthClientsInfoHandler,
  oauthClientsListHandler,
  oauthClientsRotateSecretHandler,
  oauthClientsUpdateHandler,
  pinsCreateHandler,
  pinsDeleteHandler,
  pinsInfoHandler,
  pinsListHandler,
  pinsUpdateHandler,
  reactionsListHandler,
  revisionsDeleteHandler,
  revisionsExportHandler,
  revisionsInfoHandler,
  revisionsListHandler,
  revisionsUpdateHandler,
  sharesCreateHandler,
  sharesInfoHandler,
  sharesListHandler,
  sharesRevokeHandler,
  sharesUpdateHandler,
  starsCreateHandler,
  starsDeleteHandler,
  starsListHandler,
  starsUpdateHandler,
  subscriptionsCreateHandler,
  subscriptionsDeleteHandler,
  subscriptionsInfoHandler,
  subscriptionsListHandler,
  templatesCreateHandler,
  templatesDeleteHandler,
  templatesDuplicateHandler,
  templatesInfoHandler,
  templatesListHandler,
  templatesRestoreHandler,
  templatesUpdateHandler,
  userMembershipsListHandler,
  userMembershipsUpdateHandler,
  usersActivateHandler,
  usersDeleteHandler,
  usersInfoHandler,
  usersInviteHandler,
  usersListHandler,
  usersNotificationsSubscribeHandler,
  usersNotificationsUnsubscribeHandler,
  usersResendInviteHandler,
  usersSuspendHandler,
  usersUpdateHandler,
  usersUpdateRoleHandler,
  viewsListHandler,
  webhookSubscriptionsCreateHandler,
  webhookSubscriptionsDeleteHandler,
  webhookSubscriptionsListHandler,
  webhookSubscriptionsUpdateHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', accessRequestsApproveHandler)
  .route('/', accessRequestsCreateHandler)
  .route('/', accessRequestsDismissHandler)
  .route('/', accessRequestsInfoHandler)
  .route('/', apiKeysCreateHandler)
  .route('/', apiKeysDeleteHandler)
  .route('/', apiKeysListHandler)
  .route('/', attachmentsCreateHandler)
  .route('/', attachmentsCreateFromUrlHandler)
  .route('/', attachmentsDeleteHandler)
  .route('/', attachmentsListHandler)
  .route('/', attachmentsRedirectHandler)
  .route('/', authConfigHandler)
  .route('/', authDeleteHandler)
  .route('/', authInfoHandler)
  .route('/', collectionsAddGroupHandler)
  .route('/', collectionsAddUserHandler)
  .route('/', collectionsArchiveHandler)
  .route('/', collectionsCreateHandler)
  .route('/', collectionsDeleteHandler)
  .route('/', collectionsDocumentsHandler)
  .route('/', collectionsDuplicateHandler)
  .route('/', collectionsExportHandler)
  .route('/', collectionsExportAllHandler)
  .route('/', collectionsGroupMembershipsHandler)
  .route('/', collectionsImportHandler)
  .route('/', collectionsInfoHandler)
  .route('/', collectionsListHandler)
  .route('/', collectionsMembershipsHandler)
  .route('/', collectionsMoveHandler)
  .route('/', collectionsRemoveGroupHandler)
  .route('/', collectionsRemoveUserHandler)
  .route('/', collectionsRestoreHandler)
  .route('/', collectionsUpdateHandler)
  .route('/', commentsAddReactionHandler)
  .route('/', commentsCreateHandler)
  .route('/', commentsDeleteHandler)
  .route('/', commentsInfoHandler)
  .route('/', commentsListHandler)
  .route('/', commentsRemoveReactionHandler)
  .route('/', commentsResolveHandler)
  .route('/', commentsUnresolveHandler)
  .route('/', commentsUpdateHandler)
  .route('/', dataAttributesCreateHandler)
  .route('/', dataAttributesDeleteHandler)
  .route('/', dataAttributesInfoHandler)
  .route('/', dataAttributesListHandler)
  .route('/', dataAttributesUpdateHandler)
  .route('/', documentsAddGroupHandler)
  .route('/', documentsAddUserHandler)
  .route('/', documentsAnswerQuestionHandler)
  .route('/', documentsArchiveHandler)
  .route('/', documentsArchivedHandler)
  .route('/', documentsCreateHandler)
  .route('/', documentsDeleteHandler)
  .route('/', documentsDeletedHandler)
  .route('/', documentsDocumentsHandler)
  .route('/', documentsDraftsHandler)
  .route('/', documentsDuplicateHandler)
  .route('/', documentsEmptyTrashHandler)
  .route('/', documentsExportHandler)
  .route('/', documentsGroupMembershipsHandler)
  .route('/', documentsImportHandler)
  .route('/', documentsInfoHandler)
  .route('/', documentsInsightsHandler)
  .route('/', documentsListHandler)
  .route('/', documentsMembershipsHandler)
  .route('/', documentsMoveHandler)
  .route('/', documentsRemoveGroupHandler)
  .route('/', documentsRemoveUserHandler)
  .route('/', documentsRestoreHandler)
  .route('/', documentsSearchHandler)
  .route('/', documentsSearchTitlesHandler)
  .route('/', documentsTemplatizeHandler)
  .route('/', documentsUnpublishHandler)
  .route('/', documentsUpdateHandler)
  .route('/', documentsUsersHandler)
  .route('/', documentsViewedHandler)
  .route('/', eventsListHandler)
  .route('/', fileOperationsDeleteHandler)
  .route('/', fileOperationsInfoHandler)
  .route('/', fileOperationsListHandler)
  .route('/', fileOperationsRedirectHandler)
  .route('/', groupMembershipsListHandler)
  .route('/', groupsAddUserHandler)
  .route('/', groupsCreateHandler)
  .route('/', groupsDeleteHandler)
  .route('/', groupsInfoHandler)
  .route('/', groupsListHandler)
  .route('/', groupsMembershipsHandler)
  .route('/', groupsRemoveUserHandler)
  .route('/', groupsUpdateHandler)
  .route('/', groupsUpdateUserHandler)
  .route('/', notificationsListHandler)
  .route('/', notificationsUpdateHandler)
  .route('/', notificationsUpdateAllHandler)
  .route('/', oauthAuthenticationsDeleteHandler)
  .route('/', oauthAuthenticationsListHandler)
  .route('/', oauthClientsCreateHandler)
  .route('/', oauthClientsDeleteHandler)
  .route('/', oauthClientsInfoHandler)
  .route('/', oauthClientsListHandler)
  .route('/', oauthClientsRotateSecretHandler)
  .route('/', oauthClientsUpdateHandler)
  .route('/', pinsCreateHandler)
  .route('/', pinsDeleteHandler)
  .route('/', pinsInfoHandler)
  .route('/', pinsListHandler)
  .route('/', pinsUpdateHandler)
  .route('/', reactionsListHandler)
  .route('/', revisionsDeleteHandler)
  .route('/', revisionsExportHandler)
  .route('/', revisionsInfoHandler)
  .route('/', revisionsListHandler)
  .route('/', revisionsUpdateHandler)
  .route('/', sharesCreateHandler)
  .route('/', sharesInfoHandler)
  .route('/', sharesListHandler)
  .route('/', sharesRevokeHandler)
  .route('/', sharesUpdateHandler)
  .route('/', starsCreateHandler)
  .route('/', starsDeleteHandler)
  .route('/', starsListHandler)
  .route('/', starsUpdateHandler)
  .route('/', subscriptionsCreateHandler)
  .route('/', subscriptionsDeleteHandler)
  .route('/', subscriptionsInfoHandler)
  .route('/', subscriptionsListHandler)
  .route('/', templatesCreateHandler)
  .route('/', templatesDeleteHandler)
  .route('/', templatesDuplicateHandler)
  .route('/', templatesInfoHandler)
  .route('/', templatesListHandler)
  .route('/', templatesRestoreHandler)
  .route('/', templatesUpdateHandler)
  .route('/', userMembershipsListHandler)
  .route('/', userMembershipsUpdateHandler)
  .route('/', usersActivateHandler)
  .route('/', usersDeleteHandler)
  .route('/', usersInfoHandler)
  .route('/', usersInviteHandler)
  .route('/', usersListHandler)
  .route('/', usersNotificationsSubscribeHandler)
  .route('/', usersNotificationsUnsubscribeHandler)
  .route('/', usersResendInviteHandler)
  .route('/', usersSuspendHandler)
  .route('/', usersUpdateHandler)
  .route('/', usersUpdateRoleHandler)
  .route('/', viewsListHandler)
  .route('/', webhookSubscriptionsCreateHandler)
  .route('/', webhookSubscriptionsDeleteHandler)
  .route('/', webhookSubscriptionsListHandler)
  .route('/', webhookSubscriptionsUpdateHandler)

export default app
