import { Elysia } from 'elysia'
import { adminAppsApprove } from './modules/adminAppsApprove'
import { adminAppsApprovedList } from './modules/adminAppsApprovedList'
import { adminAppsRequestsList } from './modules/adminAppsRequestsList'
import { adminAppsRestrict } from './modules/adminAppsRestrict'
import { adminAppsRestrictedList } from './modules/adminAppsRestrictedList'
import { adminConversationsArchive } from './modules/adminConversationsArchive'
import { adminConversationsConverttoprivate } from './modules/adminConversationsConverttoprivate'
import { adminConversationsCreate } from './modules/adminConversationsCreate'
import { adminConversationsDelete } from './modules/adminConversationsDelete'
import { adminConversationsDisconnectshared } from './modules/adminConversationsDisconnectshared'
import { adminConversationsEkmListoriginalconnectedchannelinfo } from './modules/adminConversationsEkmListoriginalconnectedchannelinfo'
import { adminConversationsGetconversationprefs } from './modules/adminConversationsGetconversationprefs'
import { adminConversationsGetteams } from './modules/adminConversationsGetteams'
import { adminConversationsInvite } from './modules/adminConversationsInvite'
import { adminConversationsRename } from './modules/adminConversationsRename'
import { adminConversationsRestrictaccessAddgroup } from './modules/adminConversationsRestrictaccessAddgroup'
import { adminConversationsRestrictaccessListgroups } from './modules/adminConversationsRestrictaccessListgroups'
import { adminConversationsRestrictaccessRemovegroup } from './modules/adminConversationsRestrictaccessRemovegroup'
import { adminConversationsSearch } from './modules/adminConversationsSearch'
import { adminConversationsSetconversationprefs } from './modules/adminConversationsSetconversationprefs'
import { adminConversationsSetteams } from './modules/adminConversationsSetteams'
import { adminConversationsUnarchive } from './modules/adminConversationsUnarchive'
import { adminEmojiAdd } from './modules/adminEmojiAdd'
import { adminEmojiAddalias } from './modules/adminEmojiAddalias'
import { adminEmojiList } from './modules/adminEmojiList'
import { adminEmojiRemove } from './modules/adminEmojiRemove'
import { adminEmojiRename } from './modules/adminEmojiRename'
import { adminInviterequestsApprove } from './modules/adminInviterequestsApprove'
import { adminInviterequestsApprovedList } from './modules/adminInviterequestsApprovedList'
import { adminInviterequestsDeniedList } from './modules/adminInviterequestsDeniedList'
import { adminInviterequestsDeny } from './modules/adminInviterequestsDeny'
import { adminInviterequestsList } from './modules/adminInviterequestsList'
import { adminTeamsAdminsList } from './modules/adminTeamsAdminsList'
import { adminTeamsCreate } from './modules/adminTeamsCreate'
import { adminTeamsList } from './modules/adminTeamsList'
import { adminTeamsOwnersList } from './modules/adminTeamsOwnersList'
import { adminTeamsSettingsInfo } from './modules/adminTeamsSettingsInfo'
import { adminTeamsSettingsSetdefaultchannels } from './modules/adminTeamsSettingsSetdefaultchannels'
import { adminTeamsSettingsSetdescription } from './modules/adminTeamsSettingsSetdescription'
import { adminTeamsSettingsSetdiscoverability } from './modules/adminTeamsSettingsSetdiscoverability'
import { adminTeamsSettingsSeticon } from './modules/adminTeamsSettingsSeticon'
import { adminTeamsSettingsSetname } from './modules/adminTeamsSettingsSetname'
import { adminUsergroupsAddchannels } from './modules/adminUsergroupsAddchannels'
import { adminUsergroupsAddteams } from './modules/adminUsergroupsAddteams'
import { adminUsergroupsListchannels } from './modules/adminUsergroupsListchannels'
import { adminUsergroupsRemovechannels } from './modules/adminUsergroupsRemovechannels'
import { adminUsersAssign } from './modules/adminUsersAssign'
import { adminUsersInvite } from './modules/adminUsersInvite'
import { adminUsersList } from './modules/adminUsersList'
import { adminUsersRemove } from './modules/adminUsersRemove'
import { adminUsersSessionInvalidate } from './modules/adminUsersSessionInvalidate'
import { adminUsersSessionReset } from './modules/adminUsersSessionReset'
import { adminUsersSetadmin } from './modules/adminUsersSetadmin'
import { adminUsersSetexpiration } from './modules/adminUsersSetexpiration'
import { adminUsersSetowner } from './modules/adminUsersSetowner'
import { adminUsersSetregular } from './modules/adminUsersSetregular'
import { apiTest } from './modules/apiTest'
import { appsEventAuthorizationsList } from './modules/appsEventAuthorizationsList'
import { appsPermissionsInfo } from './modules/appsPermissionsInfo'
import { appsPermissionsRequest } from './modules/appsPermissionsRequest'
import { appsPermissionsResourcesList } from './modules/appsPermissionsResourcesList'
import { appsPermissionsScopesList } from './modules/appsPermissionsScopesList'
import { appsPermissionsUsersList } from './modules/appsPermissionsUsersList'
import { appsPermissionsUsersRequest } from './modules/appsPermissionsUsersRequest'
import { appsUninstall } from './modules/appsUninstall'
import { authRevoke } from './modules/authRevoke'
import { authTest } from './modules/authTest'
import { botsInfo } from './modules/botsInfo'
import { callsAdd } from './modules/callsAdd'
import { callsEnd } from './modules/callsEnd'
import { callsInfo } from './modules/callsInfo'
import { callsParticipantsAdd } from './modules/callsParticipantsAdd'
import { callsParticipantsRemove } from './modules/callsParticipantsRemove'
import { callsUpdate } from './modules/callsUpdate'
import { chatDelete } from './modules/chatDelete'
import { chatDeletescheduledmessage } from './modules/chatDeletescheduledmessage'
import { chatGetpermalink } from './modules/chatGetpermalink'
import { chatMemessage } from './modules/chatMemessage'
import { chatPostephemeral } from './modules/chatPostephemeral'
import { chatPostmessage } from './modules/chatPostmessage'
import { chatSchedulemessage } from './modules/chatSchedulemessage'
import { chatScheduledmessagesList } from './modules/chatScheduledmessagesList'
import { chatUnfurl } from './modules/chatUnfurl'
import { chatUpdate } from './modules/chatUpdate'
import { conversationsArchive } from './modules/conversationsArchive'
import { conversationsClose } from './modules/conversationsClose'
import { conversationsCreate } from './modules/conversationsCreate'
import { conversationsHistory } from './modules/conversationsHistory'
import { conversationsInfo } from './modules/conversationsInfo'
import { conversationsInvite } from './modules/conversationsInvite'
import { conversationsJoin } from './modules/conversationsJoin'
import { conversationsKick } from './modules/conversationsKick'
import { conversationsLeave } from './modules/conversationsLeave'
import { conversationsList } from './modules/conversationsList'
import { conversationsMark } from './modules/conversationsMark'
import { conversationsMembers } from './modules/conversationsMembers'
import { conversationsOpen } from './modules/conversationsOpen'
import { conversationsRename } from './modules/conversationsRename'
import { conversationsReplies } from './modules/conversationsReplies'
import { conversationsSetpurpose } from './modules/conversationsSetpurpose'
import { conversationsSettopic } from './modules/conversationsSettopic'
import { conversationsUnarchive } from './modules/conversationsUnarchive'
import { dialogOpen } from './modules/dialogOpen'
import { dndEnddnd } from './modules/dndEnddnd'
import { dndEndsnooze } from './modules/dndEndsnooze'
import { dndInfo } from './modules/dndInfo'
import { dndSetsnooze } from './modules/dndSetsnooze'
import { dndTeaminfo } from './modules/dndTeaminfo'
import { emojiList } from './modules/emojiList'
import { filesCommentsDelete } from './modules/filesCommentsDelete'
import { filesDelete } from './modules/filesDelete'
import { filesInfo } from './modules/filesInfo'
import { filesList } from './modules/filesList'
import { filesRemoteAdd } from './modules/filesRemoteAdd'
import { filesRemoteInfo } from './modules/filesRemoteInfo'
import { filesRemoteList } from './modules/filesRemoteList'
import { filesRemoteRemove } from './modules/filesRemoteRemove'
import { filesRemoteShare } from './modules/filesRemoteShare'
import { filesRemoteUpdate } from './modules/filesRemoteUpdate'
import { filesRevokepublicurl } from './modules/filesRevokepublicurl'
import { filesSharedpublicurl } from './modules/filesSharedpublicurl'
import { filesUpload } from './modules/filesUpload'
import { migrationExchange } from './modules/migrationExchange'
import { oauthAccess } from './modules/oauthAccess'
import { oauthToken } from './modules/oauthToken'
import { oauthV2Access } from './modules/oauthV2Access'
import { pinsAdd } from './modules/pinsAdd'
import { pinsList } from './modules/pinsList'
import { pinsRemove } from './modules/pinsRemove'
import { reactionsAdd } from './modules/reactionsAdd'
import { reactionsGet } from './modules/reactionsGet'
import { reactionsList } from './modules/reactionsList'
import { reactionsRemove } from './modules/reactionsRemove'
import { remindersAdd } from './modules/remindersAdd'
import { remindersComplete } from './modules/remindersComplete'
import { remindersDelete } from './modules/remindersDelete'
import { remindersInfo } from './modules/remindersInfo'
import { remindersList } from './modules/remindersList'
import { rtmConnect } from './modules/rtmConnect'
import { searchMessages } from './modules/searchMessages'
import { starsAdd } from './modules/starsAdd'
import { starsList } from './modules/starsList'
import { starsRemove } from './modules/starsRemove'
import { teamAccesslogs } from './modules/teamAccesslogs'
import { teamBillableinfo } from './modules/teamBillableinfo'
import { teamInfo } from './modules/teamInfo'
import { teamIntegrationlogs } from './modules/teamIntegrationlogs'
import { teamProfileGet } from './modules/teamProfileGet'
import { usergroupsCreate } from './modules/usergroupsCreate'
import { usergroupsDisable } from './modules/usergroupsDisable'
import { usergroupsEnable } from './modules/usergroupsEnable'
import { usergroupsList } from './modules/usergroupsList'
import { usergroupsUpdate } from './modules/usergroupsUpdate'
import { usergroupsUsersList } from './modules/usergroupsUsersList'
import { usergroupsUsersUpdate } from './modules/usergroupsUsersUpdate'
import { usersConversations } from './modules/usersConversations'
import { usersDeletephoto } from './modules/usersDeletephoto'
import { usersGetpresence } from './modules/usersGetpresence'
import { usersIdentity } from './modules/usersIdentity'
import { usersInfo } from './modules/usersInfo'
import { usersList } from './modules/usersList'
import { usersLookupbyemail } from './modules/usersLookupbyemail'
import { usersProfileGet } from './modules/usersProfileGet'
import { usersProfileSet } from './modules/usersProfileSet'
import { usersSetactive } from './modules/usersSetactive'
import { usersSetphoto } from './modules/usersSetphoto'
import { usersSetpresence } from './modules/usersSetpresence'
import { viewsOpen } from './modules/viewsOpen'
import { viewsPublish } from './modules/viewsPublish'
import { viewsPush } from './modules/viewsPush'
import { viewsUpdate } from './modules/viewsUpdate'
import { workflowsStepcompleted } from './modules/workflowsStepcompleted'
import { workflowsStepfailed } from './modules/workflowsStepfailed'
import { workflowsUpdatestep } from './modules/workflowsUpdatestep'

export const app = new Elysia()
  .use(adminAppsApprove)
  .use(adminAppsApprovedList)
  .use(adminAppsRequestsList)
  .use(adminAppsRestrict)
  .use(adminAppsRestrictedList)
  .use(adminConversationsArchive)
  .use(adminConversationsConverttoprivate)
  .use(adminConversationsCreate)
  .use(adminConversationsDelete)
  .use(adminConversationsDisconnectshared)
  .use(adminConversationsEkmListoriginalconnectedchannelinfo)
  .use(adminConversationsGetconversationprefs)
  .use(adminConversationsGetteams)
  .use(adminConversationsInvite)
  .use(adminConversationsRename)
  .use(adminConversationsRestrictaccessAddgroup)
  .use(adminConversationsRestrictaccessListgroups)
  .use(adminConversationsRestrictaccessRemovegroup)
  .use(adminConversationsSearch)
  .use(adminConversationsSetconversationprefs)
  .use(adminConversationsSetteams)
  .use(adminConversationsUnarchive)
  .use(adminEmojiAdd)
  .use(adminEmojiAddalias)
  .use(adminEmojiList)
  .use(adminEmojiRemove)
  .use(adminEmojiRename)
  .use(adminInviterequestsApprove)
  .use(adminInviterequestsApprovedList)
  .use(adminInviterequestsDeniedList)
  .use(adminInviterequestsDeny)
  .use(adminInviterequestsList)
  .use(adminTeamsAdminsList)
  .use(adminTeamsCreate)
  .use(adminTeamsList)
  .use(adminTeamsOwnersList)
  .use(adminTeamsSettingsInfo)
  .use(adminTeamsSettingsSetdefaultchannels)
  .use(adminTeamsSettingsSetdescription)
  .use(adminTeamsSettingsSetdiscoverability)
  .use(adminTeamsSettingsSeticon)
  .use(adminTeamsSettingsSetname)
  .use(adminUsergroupsAddchannels)
  .use(adminUsergroupsAddteams)
  .use(adminUsergroupsListchannels)
  .use(adminUsergroupsRemovechannels)
  .use(adminUsersAssign)
  .use(adminUsersInvite)
  .use(adminUsersList)
  .use(adminUsersRemove)
  .use(adminUsersSessionInvalidate)
  .use(adminUsersSessionReset)
  .use(adminUsersSetadmin)
  .use(adminUsersSetexpiration)
  .use(adminUsersSetowner)
  .use(adminUsersSetregular)
  .use(apiTest)
  .use(appsEventAuthorizationsList)
  .use(appsPermissionsInfo)
  .use(appsPermissionsRequest)
  .use(appsPermissionsResourcesList)
  .use(appsPermissionsScopesList)
  .use(appsPermissionsUsersList)
  .use(appsPermissionsUsersRequest)
  .use(appsUninstall)
  .use(authRevoke)
  .use(authTest)
  .use(botsInfo)
  .use(callsAdd)
  .use(callsEnd)
  .use(callsInfo)
  .use(callsParticipantsAdd)
  .use(callsParticipantsRemove)
  .use(callsUpdate)
  .use(chatDelete)
  .use(chatDeletescheduledmessage)
  .use(chatGetpermalink)
  .use(chatMemessage)
  .use(chatPostephemeral)
  .use(chatPostmessage)
  .use(chatSchedulemessage)
  .use(chatScheduledmessagesList)
  .use(chatUnfurl)
  .use(chatUpdate)
  .use(conversationsArchive)
  .use(conversationsClose)
  .use(conversationsCreate)
  .use(conversationsHistory)
  .use(conversationsInfo)
  .use(conversationsInvite)
  .use(conversationsJoin)
  .use(conversationsKick)
  .use(conversationsLeave)
  .use(conversationsList)
  .use(conversationsMark)
  .use(conversationsMembers)
  .use(conversationsOpen)
  .use(conversationsRename)
  .use(conversationsReplies)
  .use(conversationsSetpurpose)
  .use(conversationsSettopic)
  .use(conversationsUnarchive)
  .use(dialogOpen)
  .use(dndEnddnd)
  .use(dndEndsnooze)
  .use(dndInfo)
  .use(dndSetsnooze)
  .use(dndTeaminfo)
  .use(emojiList)
  .use(filesCommentsDelete)
  .use(filesDelete)
  .use(filesInfo)
  .use(filesList)
  .use(filesRemoteAdd)
  .use(filesRemoteInfo)
  .use(filesRemoteList)
  .use(filesRemoteRemove)
  .use(filesRemoteShare)
  .use(filesRemoteUpdate)
  .use(filesRevokepublicurl)
  .use(filesSharedpublicurl)
  .use(filesUpload)
  .use(migrationExchange)
  .use(oauthAccess)
  .use(oauthToken)
  .use(oauthV2Access)
  .use(pinsAdd)
  .use(pinsList)
  .use(pinsRemove)
  .use(reactionsAdd)
  .use(reactionsGet)
  .use(reactionsList)
  .use(reactionsRemove)
  .use(remindersAdd)
  .use(remindersComplete)
  .use(remindersDelete)
  .use(remindersInfo)
  .use(remindersList)
  .use(rtmConnect)
  .use(searchMessages)
  .use(starsAdd)
  .use(starsList)
  .use(starsRemove)
  .use(teamAccesslogs)
  .use(teamBillableinfo)
  .use(teamInfo)
  .use(teamIntegrationlogs)
  .use(teamProfileGet)
  .use(usergroupsCreate)
  .use(usergroupsDisable)
  .use(usergroupsEnable)
  .use(usergroupsList)
  .use(usergroupsUpdate)
  .use(usergroupsUsersList)
  .use(usergroupsUsersUpdate)
  .use(usersConversations)
  .use(usersDeletephoto)
  .use(usersGetpresence)
  .use(usersIdentity)
  .use(usersInfo)
  .use(usersList)
  .use(usersLookupbyemail)
  .use(usersProfileGet)
  .use(usersProfileSet)
  .use(usersSetactive)
  .use(usersSetphoto)
  .use(usersSetpresence)
  .use(viewsOpen)
  .use(viewsPublish)
  .use(viewsPush)
  .use(viewsUpdate)
  .use(workflowsStepcompleted)
  .use(workflowsStepfailed)
  .use(workflowsUpdatestep)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
