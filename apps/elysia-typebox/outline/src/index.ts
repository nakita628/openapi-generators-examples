import { Elysia } from 'elysia'
import { accessrequestsCreate } from './modules/accessrequestsCreate'
import { accessrequestsInfo } from './modules/accessrequestsInfo'
import { accessrequestsApprove } from './modules/accessrequestsApprove'
import { accessrequestsDismiss } from './modules/accessrequestsDismiss'
import { apikeysCreate } from './modules/apikeysCreate'
import { apikeysList } from './modules/apikeysList'
import { apikeysDelete } from './modules/apikeysDelete'
import { attachmentsCreate } from './modules/attachmentsCreate'
import { attachmentsRedirect } from './modules/attachmentsRedirect'
import { attachmentsDelete } from './modules/attachmentsDelete'
import { attachmentsList } from './modules/attachmentsList'
import { attachmentsCreatefromurl } from './modules/attachmentsCreatefromurl'
import { authInfo } from './modules/authInfo'
import { authConfig } from './modules/authConfig'
import { authDelete } from './modules/authDelete'
import { collectionsInfo } from './modules/collectionsInfo'
import { collectionsDocuments } from './modules/collectionsDocuments'
import { collectionsList } from './modules/collectionsList'
import { collectionsCreate } from './modules/collectionsCreate'
import { collectionsDuplicate } from './modules/collectionsDuplicate'
import { collectionsUpdate } from './modules/collectionsUpdate'
import { collectionsAddUser } from './modules/collectionsAddUser'
import { collectionsRemoveUser } from './modules/collectionsRemoveUser'
import { collectionsMemberships } from './modules/collectionsMemberships'
import { collectionsAddGroup } from './modules/collectionsAddGroup'
import { collectionsRemoveGroup } from './modules/collectionsRemoveGroup'
import { collectionsGroupMemberships } from './modules/collectionsGroupMemberships'
import { collectionsDelete } from './modules/collectionsDelete'
import { collectionsExport } from './modules/collectionsExport'
import { collectionsExportAll } from './modules/collectionsExportAll'
import { collectionsArchive } from './modules/collectionsArchive'
import { collectionsRestore } from './modules/collectionsRestore'
import { collectionsMove } from './modules/collectionsMove'
import { collectionsImport } from './modules/collectionsImport'
import { commentsCreate } from './modules/commentsCreate'
import { commentsInfo } from './modules/commentsInfo'
import { commentsUpdate } from './modules/commentsUpdate'
import { commentsDelete } from './modules/commentsDelete'
import { commentsList } from './modules/commentsList'
import { commentsResolve } from './modules/commentsResolve'
import { commentsUnresolve } from './modules/commentsUnresolve'
import { commentsAddReaction } from './modules/commentsAddReaction'
import { commentsRemoveReaction } from './modules/commentsRemoveReaction'
import { dataattributesInfo } from './modules/dataattributesInfo'
import { dataattributesList } from './modules/dataattributesList'
import { dataattributesCreate } from './modules/dataattributesCreate'
import { dataattributesUpdate } from './modules/dataattributesUpdate'
import { dataattributesDelete } from './modules/dataattributesDelete'
import { documentsInfo } from './modules/documentsInfo'
import { documentsInsights } from './modules/documentsInsights'
import { documentsImport } from './modules/documentsImport'
import { documentsExport } from './modules/documentsExport'
import { documentsList } from './modules/documentsList'
import { documentsDocuments } from './modules/documentsDocuments'
import { documentsDrafts } from './modules/documentsDrafts'
import { documentsViewed } from './modules/documentsViewed'
import { documentsAnswerquestion } from './modules/documentsAnswerquestion'
import { documentsSearchTitles } from './modules/documentsSearchTitles'
import { documentsSearch } from './modules/documentsSearch'
import { documentsCreate } from './modules/documentsCreate'
import { documentsUpdate } from './modules/documentsUpdate'
import { documentsTemplatize } from './modules/documentsTemplatize'
import { documentsUnpublish } from './modules/documentsUnpublish'
import { documentsMove } from './modules/documentsMove'
import { documentsArchive } from './modules/documentsArchive'
import { documentsRestore } from './modules/documentsRestore'
import { documentsDelete } from './modules/documentsDelete'
import { documentsUsers } from './modules/documentsUsers'
import { documentsMemberships } from './modules/documentsMemberships'
import { documentsAddUser } from './modules/documentsAddUser'
import { documentsRemoveUser } from './modules/documentsRemoveUser'
import { documentsArchived } from './modules/documentsArchived'
import { documentsDeleted } from './modules/documentsDeleted'
import { documentsDuplicate } from './modules/documentsDuplicate'
import { documentsAddGroup } from './modules/documentsAddGroup'
import { documentsRemoveGroup } from './modules/documentsRemoveGroup'
import { documentsGroupMemberships } from './modules/documentsGroupMemberships'
import { documentsEmptyTrash } from './modules/documentsEmptyTrash'
import { eventsList } from './modules/eventsList'
import { fileoperationsInfo } from './modules/fileoperationsInfo'
import { fileoperationsDelete } from './modules/fileoperationsDelete'
import { fileoperationsRedirect } from './modules/fileoperationsRedirect'
import { fileoperationsList } from './modules/fileoperationsList'
import { groupmembershipsList } from './modules/groupmembershipsList'
import { groupsInfo } from './modules/groupsInfo'
import { groupsList } from './modules/groupsList'
import { groupsCreate } from './modules/groupsCreate'
import { groupsUpdate } from './modules/groupsUpdate'
import { groupsDelete } from './modules/groupsDelete'
import { groupsMemberships } from './modules/groupsMemberships'
import { groupsAddUser } from './modules/groupsAddUser'
import { groupsRemoveUser } from './modules/groupsRemoveUser'
import { groupsUpdateUser } from './modules/groupsUpdateUser'
import { notificationsList } from './modules/notificationsList'
import { notificationsUpdate } from './modules/notificationsUpdate'
import { notificationsUpdateAll } from './modules/notificationsUpdateAll'
import { oauthauthenticationsList } from './modules/oauthauthenticationsList'
import { oauthauthenticationsDelete } from './modules/oauthauthenticationsDelete'
import { oauthclientsInfo } from './modules/oauthclientsInfo'
import { oauthclientsList } from './modules/oauthclientsList'
import { oauthclientsCreate } from './modules/oauthclientsCreate'
import { oauthclientsUpdate } from './modules/oauthclientsUpdate'
import { oauthclientsRotateSecret } from './modules/oauthclientsRotateSecret'
import { oauthclientsDelete } from './modules/oauthclientsDelete'
import { pinsCreate } from './modules/pinsCreate'
import { pinsInfo } from './modules/pinsInfo'
import { pinsList } from './modules/pinsList'
import { pinsUpdate } from './modules/pinsUpdate'
import { pinsDelete } from './modules/pinsDelete'
import { reactionsList } from './modules/reactionsList'
import { revisionsInfo } from './modules/revisionsInfo'
import { revisionsList } from './modules/revisionsList'
import { revisionsUpdate } from './modules/revisionsUpdate'
import { revisionsDelete } from './modules/revisionsDelete'
import { revisionsExport } from './modules/revisionsExport'
import { sharesInfo } from './modules/sharesInfo'
import { sharesList } from './modules/sharesList'
import { sharesCreate } from './modules/sharesCreate'
import { sharesUpdate } from './modules/sharesUpdate'
import { sharesRevoke } from './modules/sharesRevoke'
import { starsCreate } from './modules/starsCreate'
import { starsList } from './modules/starsList'
import { starsUpdate } from './modules/starsUpdate'
import { starsDelete } from './modules/starsDelete'
import { subscriptionsList } from './modules/subscriptionsList'
import { subscriptionsInfo } from './modules/subscriptionsInfo'
import { subscriptionsCreate } from './modules/subscriptionsCreate'
import { subscriptionsDelete } from './modules/subscriptionsDelete'
import { templatesCreate } from './modules/templatesCreate'
import { templatesList } from './modules/templatesList'
import { templatesInfo } from './modules/templatesInfo'
import { templatesUpdate } from './modules/templatesUpdate'
import { templatesDelete } from './modules/templatesDelete'
import { templatesRestore } from './modules/templatesRestore'
import { templatesDuplicate } from './modules/templatesDuplicate'
import { usermembershipsList } from './modules/usermembershipsList'
import { usermembershipsUpdate } from './modules/usermembershipsUpdate'
import { usersInvite } from './modules/usersInvite'
import { usersInfo } from './modules/usersInfo'
import { usersList } from './modules/usersList'
import { usersUpdate } from './modules/usersUpdate'
import { usersUpdateRole } from './modules/usersUpdateRole'
import { usersSuspend } from './modules/usersSuspend'
import { usersActivate } from './modules/usersActivate'
import { usersDelete } from './modules/usersDelete'
import { usersResendinvite } from './modules/usersResendinvite'
import { usersNotificationssubscribe } from './modules/usersNotificationssubscribe'
import { usersNotificationsunsubscribe } from './modules/usersNotificationsunsubscribe'
import { viewsList } from './modules/viewsList'
import { webhooksubscriptionsList } from './modules/webhooksubscriptionsList'
import { webhooksubscriptionsCreate } from './modules/webhooksubscriptionsCreate'
import { webhooksubscriptionsUpdate } from './modules/webhooksubscriptionsUpdate'
import { webhooksubscriptionsDelete } from './modules/webhooksubscriptionsDelete'

export const app = new Elysia()
  .use(accessrequestsCreate)
  .use(accessrequestsInfo)
  .use(accessrequestsApprove)
  .use(accessrequestsDismiss)
  .use(apikeysCreate)
  .use(apikeysList)
  .use(apikeysDelete)
  .use(attachmentsCreate)
  .use(attachmentsRedirect)
  .use(attachmentsDelete)
  .use(attachmentsList)
  .use(attachmentsCreatefromurl)
  .use(authInfo)
  .use(authConfig)
  .use(authDelete)
  .use(collectionsInfo)
  .use(collectionsDocuments)
  .use(collectionsList)
  .use(collectionsCreate)
  .use(collectionsDuplicate)
  .use(collectionsUpdate)
  .use(collectionsAddUser)
  .use(collectionsRemoveUser)
  .use(collectionsMemberships)
  .use(collectionsAddGroup)
  .use(collectionsRemoveGroup)
  .use(collectionsGroupMemberships)
  .use(collectionsDelete)
  .use(collectionsExport)
  .use(collectionsExportAll)
  .use(collectionsArchive)
  .use(collectionsRestore)
  .use(collectionsMove)
  .use(collectionsImport)
  .use(commentsCreate)
  .use(commentsInfo)
  .use(commentsUpdate)
  .use(commentsDelete)
  .use(commentsList)
  .use(commentsResolve)
  .use(commentsUnresolve)
  .use(commentsAddReaction)
  .use(commentsRemoveReaction)
  .use(dataattributesInfo)
  .use(dataattributesList)
  .use(dataattributesCreate)
  .use(dataattributesUpdate)
  .use(dataattributesDelete)
  .use(documentsInfo)
  .use(documentsInsights)
  .use(documentsImport)
  .use(documentsExport)
  .use(documentsList)
  .use(documentsDocuments)
  .use(documentsDrafts)
  .use(documentsViewed)
  .use(documentsAnswerquestion)
  .use(documentsSearchTitles)
  .use(documentsSearch)
  .use(documentsCreate)
  .use(documentsUpdate)
  .use(documentsTemplatize)
  .use(documentsUnpublish)
  .use(documentsMove)
  .use(documentsArchive)
  .use(documentsRestore)
  .use(documentsDelete)
  .use(documentsUsers)
  .use(documentsMemberships)
  .use(documentsAddUser)
  .use(documentsRemoveUser)
  .use(documentsArchived)
  .use(documentsDeleted)
  .use(documentsDuplicate)
  .use(documentsAddGroup)
  .use(documentsRemoveGroup)
  .use(documentsGroupMemberships)
  .use(documentsEmptyTrash)
  .use(eventsList)
  .use(fileoperationsInfo)
  .use(fileoperationsDelete)
  .use(fileoperationsRedirect)
  .use(fileoperationsList)
  .use(groupmembershipsList)
  .use(groupsInfo)
  .use(groupsList)
  .use(groupsCreate)
  .use(groupsUpdate)
  .use(groupsDelete)
  .use(groupsMemberships)
  .use(groupsAddUser)
  .use(groupsRemoveUser)
  .use(groupsUpdateUser)
  .use(notificationsList)
  .use(notificationsUpdate)
  .use(notificationsUpdateAll)
  .use(oauthauthenticationsList)
  .use(oauthauthenticationsDelete)
  .use(oauthclientsInfo)
  .use(oauthclientsList)
  .use(oauthclientsCreate)
  .use(oauthclientsUpdate)
  .use(oauthclientsRotateSecret)
  .use(oauthclientsDelete)
  .use(pinsCreate)
  .use(pinsInfo)
  .use(pinsList)
  .use(pinsUpdate)
  .use(pinsDelete)
  .use(reactionsList)
  .use(revisionsInfo)
  .use(revisionsList)
  .use(revisionsUpdate)
  .use(revisionsDelete)
  .use(revisionsExport)
  .use(sharesInfo)
  .use(sharesList)
  .use(sharesCreate)
  .use(sharesUpdate)
  .use(sharesRevoke)
  .use(starsCreate)
  .use(starsList)
  .use(starsUpdate)
  .use(starsDelete)
  .use(subscriptionsList)
  .use(subscriptionsInfo)
  .use(subscriptionsCreate)
  .use(subscriptionsDelete)
  .use(templatesCreate)
  .use(templatesList)
  .use(templatesInfo)
  .use(templatesUpdate)
  .use(templatesDelete)
  .use(templatesRestore)
  .use(templatesDuplicate)
  .use(usermembershipsList)
  .use(usermembershipsUpdate)
  .use(usersInvite)
  .use(usersInfo)
  .use(usersList)
  .use(usersUpdate)
  .use(usersUpdateRole)
  .use(usersSuspend)
  .use(usersActivate)
  .use(usersDelete)
  .use(usersResendinvite)
  .use(usersNotificationssubscribe)
  .use(usersNotificationsunsubscribe)
  .use(viewsList)
  .use(webhooksubscriptionsList)
  .use(webhooksubscriptionsCreate)
  .use(webhooksubscriptionsUpdate)
  .use(webhooksubscriptionsDelete)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
