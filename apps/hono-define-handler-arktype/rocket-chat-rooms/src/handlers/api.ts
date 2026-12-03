import { Hono } from 'hono'
import {
  postApiV1ChannelsCreateHandler,
  postApiV1ChannelsAddAllHandler,
  postApiV1ChannelsAddLeaderHandler,
  postApiV1ChannelsAddModeratorHandler,
  postApiV1ChannelsAddOwnerHandler,
  getApiV1ChannelsAnonymousreadHandler,
  postApiV1ChannelsArchiveHandler,
  postApiV1ChannelsCloseHandler,
  getApiV1ChannelsCountersHandler,
  postApiV1ChannelsDeleteHandler,
  getApiV1ChannelsFilesHandler,
  getApiV1ChannelsHistoryHandler,
  getApiV1ChannelsInfoHandler,
  postApiV1ChannelsInviteHandler,
  postApiV1ChannelsJoinHandler,
  postApiV1ChannelsKickHandler,
  postApiV1ChannelsLeaveHandler,
  getApiV1ChannelsListJoinedHandler,
  getApiV1ChannelsListHandler,
  getApiV1ChannelsMembersHandler,
  getApiV1ChannelsMessagesHandler,
  getApiV1ChannelsModeratorsHandler,
  getApiV1ChannelsOnlineHandler,
  postApiV1ChannelsOpenHandler,
  postApiV1ChannelsRemoveLeaderHandler,
  postApiV1ChannelsRemoveModeratorHandler,
  postApiV1ChannelsRemoveOwnerHandler,
  postApiV1ChannelsRenameHandler,
  getApiV1ChannelsRolesHandler,
  postApiV1ChannelsSetAnnouncementHandler,
  postApiV1ChannelsSetCustomFieldsHandler,
  postApiV1ChannelsSetDefaultHandler,
  postApiV1ChannelsSetDescriptionHandler,
  postApiV1ChannelsSetJoinCodeHandler,
  postApiV1ChannelsSetPurposeHandler,
  postApiV1ChannelsSetReadOnlyHandler,
  postApiV1ChannelsSetTopicHandler,
  postApiV1ChannelsSetTypeHandler,
  postApiV1ChannelsUnarchiveHandler,
  getApiV1ChannelsGetAllUserMentionsByChannelHandler,
  getApiV1ChannelsGetIntegrationsHandler,
  postApiV1ChannelsConvertToTeamHandler,
  postApiV1RoomsSaveNotificationHandler,
  postApiV1RoomsSaveDraftHandler,
  getApiV1RoomsAdminRoomsHandler,
  postApiV1RoomsCleanHistoryHandler,
  getApiV1RoomsHistoryHandler,
  getApiV1RoomsInfoHandler,
  getApiV1RoomsGetDiscussionsHandler,
  getApiV1RoomsGetHandler,
  postApiV1RoomsJoinHandler,
  postApiV1RoomsLeaveHandler,
  postApiV1RoomsDeleteHandler,
  postApiV1RoomsFavoriteHandler,
  getApiV1RoomsAutocompleteAvailableForTeamsHandler,
  getApiV1RoomsAutocompleteChannelAndPrivateHandler,
  getApiV1RoomsAutocompleteAdminRoomsHandler,
  getApiV1RoomsAdminRoomsGetRoomHandler,
  postApiV1RoomsSaveRoomSettingsHandler,
  getApiV1RoomsNameExistsHandler,
  postApiV1RoomsChangeArchivationStateHandler,
  postApiV1RoomsExportHandler,
  postApiV1RoomsMuteUserHandler,
  postApiV1RoomsUnmuteUserHandler,
  postApiV1RoomsCreateDiscussionHandler,
  getApiV1RoomsImagesHandler,
  getApiV1AuditRoomsMembersHandler,
  getApiV1RoomsMembersOrderedByRoleHandler,
  postApiV1TeamsCreateHandler,
  getApiV1TeamsListAllHandler,
  getApiV1TeamsListHandler,
  getApiV1TeamsInfoHandler,
  postApiV1TeamsUpdateHandler,
  postApiV1TeamsAddMembersHandler,
  postApiV1TeamsUpdateMemberHandler,
  getApiV1TeamsMembersHandler,
  postApiV1TeamsLeaveHandler,
  postApiV1TeamsRemoveMemberHandler,
  postApiV1TeamsDeleteHandler,
  getApiV1TeamsAutocompleteHandler,
  postApiV1TeamsConvertToChannelHandler,
  postApiV1TeamsAddRoomsHandler,
  postApiV1TeamsRemoveRoomHandler,
  postApiV1TeamsUpdateRoomHandler,
  getApiV1TeamsListRoomsHandler,
  getApiV1TeamsListRoomsOfUserHandler,
  getApiV1TeamsListChildrenHandler,
  getApiV1GroupsOnlineHandler,
  getApiV1GroupsGetIntegrationsHandler,
  postApiV1GroupsAddAllHandler,
  postApiV1GroupsAddLeaderHandler,
  postApiV1GroupsAddModeratorHandler,
  postApiV1GroupsAddOwnerHandler,
  postApiV1GroupsArchiveHandler,
  postApiV1GroupsCloseHandler,
  getApiV1GroupsCountersHandler,
  postApiV1GroupsCreateHandler,
  postApiV1GroupsDeleteHandler,
  getApiV1GroupsHistoryHandler,
  getApiV1GroupsInfoHandler,
  postApiV1GroupsInviteHandler,
  postApiV1GroupsKickHandler,
  postApiV1GroupsLeaveHandler,
  getApiV1GroupsListAllHandler,
  getApiV1GroupsListHandler,
  getApiV1GroupsMembersHandler,
  getApiV1GroupsMessagesHandler,
  getApiV1GroupsModeratorsHandler,
  postApiV1GroupsOpenHandler,
  postApiV1GroupsRemoveLeaderHandler,
  postApiV1GroupsRemoveModeratorHandler,
  postApiV1GroupsRemoveOwnerHandler,
  postApiV1GroupsRenameHandler,
  postApiV1GroupsSetAnnouncementHandler,
  postApiV1GroupsSetCustomFieldsHandler,
  postApiV1GroupsSetDescriptionHandler,
  postApiV1GroupsSetPurposeHandler,
  postApiV1GroupsSetReadOnlyHandler,
  postApiV1GroupsSetTopicHandler,
  postApiV1GroupsSetTypeHandler,
  postApiV1GroupsUnarchiveHandler,
  getApiV1GroupsFilesHandler,
  postApiV1GroupsSetEncryptedHandler,
  postApiV1GroupsConvertToTeamHandler,
  getApiV1GroupsRolesHandler,
  getApiV1DirectoryHandler,
  postApiV1RoomsOpenHandler,
  postApiV1RoomsHideHandler,
  postApiV1FindOrCreateInviteHandler,
  getApiV1RoomsRolesHandler,
  getApiV1RoomsIsMemberHandler,
  getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHandler,
  postApiV1RoomsMediaRidHandler,
  postApiV1RoomsMediaConfirmRidFileIdHandler,
  postApiV1UploadsDeleteHandler,
  getApiV1ListInvitesHandler,
  deleteApiV1RemoveInviteIdHandler,
  postApiV1UseInviteTokenHandler,
  postApiV1AbacRoomsRidAttributesHandler,
  deleteApiV1AbacRoomsRidAttributesHandler,
  putApiV1AbacRoomsRidAttributesKeyHandler,
  postApiV1AbacRoomsRidAttributesKeyHandler,
  deleteApiV1AbacRoomsRidAttributesKeyHandler,
  getApiV1AbacAttributesHandler,
  postApiV1AbacAttributesHandler,
  postApiV1AbacUsersSyncHandler,
  getApiV1AbacAttributesIdHandler,
  putApiV1AbacAttributesIdHandler,
  deleteApiV1AbacAttributesIdHandler,
  getApiV1AbacAttributesKeyIsInUseHandler,
  getApiV1AbacAttributesListKeysHandler,
  getApiV1AbacAttributesListAssignableHandler,
  getApiV1AbacRoomsHandler,
  postApiV1AbacRoomsEvaluateMembershipHandler,
  getApiV1AbacAuditHandler,
  getApiV1AbacPdpHealthHandler,
  getApiV1SubscriptionsGetHandler,
  getApiV1SubscriptionsGetOneHandler,
  postApiV1SubscriptionsReadHandler,
  postApiV1SubscriptionsUnreadHandler,
} from '../routes'

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    postApiV1ChannelsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.addAll',
    postApiV1ChannelsAddAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.addLeader',
    postApiV1ChannelsAddLeaderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.addModerator',
    postApiV1ChannelsAddModeratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.addOwner',
    postApiV1ChannelsAddOwnerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.anonymousread',
    getApiV1ChannelsAnonymousreadHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.archive',
    postApiV1ChannelsArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.close',
    postApiV1ChannelsCloseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.counters',
    getApiV1ChannelsCountersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.delete',
    postApiV1ChannelsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.files',
    getApiV1ChannelsFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.history',
    getApiV1ChannelsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.info',
    getApiV1ChannelsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.invite',
    postApiV1ChannelsInviteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.join',
    postApiV1ChannelsJoinHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.kick',
    postApiV1ChannelsKickHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.leave',
    postApiV1ChannelsLeaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.list.joined',
    getApiV1ChannelsListJoinedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.list',
    getApiV1ChannelsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.members',
    getApiV1ChannelsMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.messages',
    getApiV1ChannelsMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.moderators',
    getApiV1ChannelsModeratorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.online',
    getApiV1ChannelsOnlineHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.open',
    postApiV1ChannelsOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.removeLeader',
    postApiV1ChannelsRemoveLeaderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.removeModerator',
    postApiV1ChannelsRemoveModeratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.removeOwner',
    postApiV1ChannelsRemoveOwnerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.rename',
    postApiV1ChannelsRenameHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.roles',
    getApiV1ChannelsRolesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    postApiV1ChannelsSetAnnouncementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setCustomFields',
    postApiV1ChannelsSetCustomFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setDefault',
    postApiV1ChannelsSetDefaultHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setDescription',
    postApiV1ChannelsSetDescriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setJoinCode',
    postApiV1ChannelsSetJoinCodeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setPurpose',
    postApiV1ChannelsSetPurposeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setReadOnly',
    postApiV1ChannelsSetReadOnlyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setTopic',
    postApiV1ChannelsSetTopicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.setType',
    postApiV1ChannelsSetTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.unarchive',
    postApiV1ChannelsUnarchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    getApiV1ChannelsGetAllUserMentionsByChannelHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/channels.getIntegrations',
    getApiV1ChannelsGetIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/channels.convertToTeam',
    postApiV1ChannelsConvertToTeamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.saveNotification',
    postApiV1RoomsSaveNotificationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.saveDraft',
    postApiV1RoomsSaveDraftHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.adminRooms',
    getApiV1RoomsAdminRoomsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    postApiV1RoomsCleanHistoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.history',
    getApiV1RoomsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.info',
    getApiV1RoomsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    getApiV1RoomsGetDiscussionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.get',
    getApiV1RoomsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.join',
    postApiV1RoomsJoinHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.leave',
    postApiV1RoomsLeaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.delete',
    postApiV1RoomsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.favorite',
    postApiV1RoomsFavoriteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    getApiV1RoomsAutocompleteAvailableForTeamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    getApiV1RoomsAutocompleteChannelAndPrivateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    getApiV1RoomsAutocompleteAdminRoomsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    getApiV1RoomsAdminRoomsGetRoomHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    postApiV1RoomsSaveRoomSettingsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.nameExists',
    getApiV1RoomsNameExistsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    postApiV1RoomsChangeArchivationStateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.export',
    postApiV1RoomsExportHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.muteUser',
    postApiV1RoomsMuteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    postApiV1RoomsUnmuteUserHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    postApiV1RoomsCreateDiscussionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.images',
    getApiV1RoomsImagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/audit/rooms.members',
    getApiV1AuditRoomsMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    getApiV1RoomsMembersOrderedByRoleHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.create',
    postApiV1TeamsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.listAll',
    getApiV1TeamsListAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.list',
    getApiV1TeamsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.info',
    getApiV1TeamsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.update',
    postApiV1TeamsUpdateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.addMembers',
    postApiV1TeamsAddMembersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.updateMember',
    postApiV1TeamsUpdateMemberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.members',
    getApiV1TeamsMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.leave',
    postApiV1TeamsLeaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.removeMember',
    postApiV1TeamsRemoveMemberHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.delete',
    postApiV1TeamsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.autocomplete',
    getApiV1TeamsAutocompleteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.convertToChannel',
    postApiV1TeamsConvertToChannelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.addRooms',
    postApiV1TeamsAddRoomsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.removeRoom',
    postApiV1TeamsRemoveRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/teams.updateRoom',
    postApiV1TeamsUpdateRoomHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.listRooms',
    getApiV1TeamsListRoomsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    getApiV1TeamsListRoomsOfUserHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/teams.listChildren',
    getApiV1TeamsListChildrenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.online',
    getApiV1GroupsOnlineHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.getIntegrations',
    getApiV1GroupsGetIntegrationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.addAll',
    postApiV1GroupsAddAllHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.addLeader',
    postApiV1GroupsAddLeaderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.addModerator',
    postApiV1GroupsAddModeratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.addOwner',
    postApiV1GroupsAddOwnerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.archive',
    postApiV1GroupsArchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.close',
    postApiV1GroupsCloseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.counters',
    getApiV1GroupsCountersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.create',
    postApiV1GroupsCreateHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.delete',
    postApiV1GroupsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.history',
    getApiV1GroupsHistoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.info',
    getApiV1GroupsInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.invite',
    postApiV1GroupsInviteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.kick',
    postApiV1GroupsKickHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.leave',
    postApiV1GroupsLeaveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.listAll',
    getApiV1GroupsListAllHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.list',
    getApiV1GroupsListHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.members',
    getApiV1GroupsMembersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.messages',
    getApiV1GroupsMessagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.moderators',
    getApiV1GroupsModeratorsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.open',
    postApiV1GroupsOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.removeLeader',
    postApiV1GroupsRemoveLeaderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.removeModerator',
    postApiV1GroupsRemoveModeratorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.removeOwner',
    postApiV1GroupsRemoveOwnerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.rename',
    postApiV1GroupsRenameHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setAnnouncement',
    postApiV1GroupsSetAnnouncementHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setCustomFields',
    postApiV1GroupsSetCustomFieldsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setDescription',
    postApiV1GroupsSetDescriptionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setPurpose',
    postApiV1GroupsSetPurposeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setReadOnly',
    postApiV1GroupsSetReadOnlyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setTopic',
    postApiV1GroupsSetTopicHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setType',
    postApiV1GroupsSetTypeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.unarchive',
    postApiV1GroupsUnarchiveHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.files',
    getApiV1GroupsFilesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.setEncrypted',
    postApiV1GroupsSetEncryptedHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/groups.convertToTeam',
    postApiV1GroupsConvertToTeamHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/groups.roles',
    getApiV1GroupsRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/directory',
    getApiV1DirectoryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.open',
    postApiV1RoomsOpenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.hide',
    postApiV1RoomsHideHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/findOrCreateInvite',
    postApiV1FindOrCreateInviteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.roles',
    getApiV1RoomsRolesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.isMember',
    getApiV1RoomsIsMemberHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHandler(
      async (c, { query, header }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/api/v1/rooms.media/:rid',
    postApiV1RoomsMediaRidHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    postApiV1RoomsMediaConfirmRidFileIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/uploads.delete',
    postApiV1UploadsDeleteHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/listInvites',
    getApiV1ListInvitesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/removeInvite/:_id',
    deleteApiV1RemoveInviteIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/useInviteToken',
    postApiV1UseInviteTokenHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    postApiV1AbacRoomsRidAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    deleteApiV1AbacRoomsRidAttributesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    putApiV1AbacRoomsRidAttributesKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    postApiV1AbacRoomsRidAttributesKeyHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    deleteApiV1AbacRoomsRidAttributesKeyHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/attributes',
    getApiV1AbacAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abac/attributes',
    postApiV1AbacAttributesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abac/users/sync',
    postApiV1AbacUsersSyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    getApiV1AbacAttributesIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    putApiV1AbacAttributesIdHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    deleteApiV1AbacAttributesIdHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    getApiV1AbacAttributesKeyIsInUseHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    getApiV1AbacAttributesListKeysHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    getApiV1AbacAttributesListAssignableHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/rooms',
    getApiV1AbacRoomsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    postApiV1AbacRoomsEvaluateMembershipHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/audit',
    getApiV1AbacAuditHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/abac/pdp/health',
    getApiV1AbacPdpHealthHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions.get',
    getApiV1SubscriptionsGetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/subscriptions.getOne',
    getApiV1SubscriptionsGetOneHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions.read',
    postApiV1SubscriptionsReadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/subscriptions.unread',
    postApiV1SubscriptionsUnreadHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
