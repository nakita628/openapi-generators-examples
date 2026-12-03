import { Elysia } from 'elysia'
import {
  AttachmentSchema,
  SubscriptionSchema,
  XmppFederationSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    Attachment: AttachmentSchema,
    Subscription: SubscriptionSchema,
    XmppFederation: XmppFederationSchema,
  })
  .post('/api/v1/channels.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsCreateHeaders,
    body: ApiModel.postApiV1ChannelsCreateBody,
    response: {
      200: ApiModel.postApiV1ChannelsCreateResponse200,
      401: ApiModel.postApiV1ChannelsCreateResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Create Channel',
      description:
        'Create a public channel. Optionally, include specified users. The channel creator is included as a member by default. Permission required: `create-c`.\nChannel naming has restraints following the regex filter `[0-9a-zA-Z-_.]+` by default. See <a href="https://docs.rocket.chat/docs/general#utf8" target="_blank">UTF8 Settings</a> to modify regex filter for channel names. Channel names must not allow for any whitespaces.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 6.4.1   | Added `excludeSelf` param |\n| 0.13.0  | Added                     |',
      operationId: 'post-api-v1-channels.create',
    },
  })
  .post('/api/v1/channels.addAll', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsAddAllHeaders,
    body: ApiModel.postApiV1ChannelsAddAllBody,
    response: {
      200: ApiModel.postApiV1ChannelsAddAllResponse200,
      401: ApiModel.postApiV1ChannelsAddAllResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add all Users to a Channel',
      description:
        "Adds all users in the workspace to a public room. Permission required: `add-all-to-room`.\nThe maximum number of users you can add at once depends on your workspace's REST API settings. To access this setting, go to **Manage** > **Workspace** > **Settings** > **General** > **REST API** > **User Limit for Adding All Users to Channel**.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|0.55.0   | Added `activeUsersOnly` param |\n|0.48.0   | Renamed to `channels.addAll` from `channel.addAll`|",
      operationId: 'post-api-v1-channels.addAll',
    },
  })
  .post('/api/v1/channels.addLeader', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsAddLeaderHeaders,
    body: ApiModel.postApiV1ChannelsAddLeaderBody,
    response: {
      200: ApiModel.postApiV1ChannelsAddLeaderResponse200,
      400: ApiModel.postApiV1ChannelsAddLeaderResponse400,
      401: ApiModel.postApiV1ChannelsAddLeaderResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add Channel Leader',
      description:
        "Assign the role of `leader` to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-leader`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0   | Added                    |",
      operationId: 'post-api-v1-channels.addLeader',
    },
  })
  .post('/api/v1/channels.addModerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsAddModeratorHeaders,
    body: ApiModel.postApiV1ChannelsAddModeratorBody,
    response: {
      200: ApiModel.postApiV1ChannelsAddModeratorResponse200,
      400: ApiModel.postApiV1ChannelsAddModeratorResponse400,
      401: ApiModel.postApiV1ChannelsAddModeratorResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add Channel Moderator',
      description:
        "Assign the `moderator` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4  | Added                     |",
      operationId: 'post-api-v1-channels.addModerator',
    },
  })
  .post('/api/v1/channels.addOwner', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsAddOwnerHeaders,
    body: ApiModel.postApiV1ChannelsAddOwnerBody,
    response: {
      200: ApiModel.postApiV1ChannelsAddOwnerResponse200,
      400: ApiModel.postApiV1ChannelsAddOwnerResponse400,
      401: ApiModel.postApiV1ChannelsAddOwnerResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add Channel Owner',
      description:
        "Assign the `owner` role to a channel member. See <a href='https://docs.rocket.chat/docs/room-roles' target='_blank'>Room Roles</a> for details about the roles.\n\nPermission required:  `set-owner`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.4   | Added                    |",
      operationId: 'post-api-v1-channels.addOwner',
    },
  })
  .get('/api/v1/channels.anonymousread', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsAnonymousreadQuery,
    response: {
      200: ApiModel.getApiV1ChannelsAnonymousreadResponse200,
      400: ApiModel.getApiV1ChannelsAnonymousreadResponse400,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Read Channel Messages Anonymously',
      description:
        'Fetch the messages in a public channel to an anonymous user. You must enable `Accounts_AllowAnonymousRead` <a href="https://docs.rocket.chat/docs/accounts" target="_blank">setting</a> in the workspace.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.2.0   | Added                     |',
      operationId: 'get-api-v1-channels.anonymousread',
    },
  })
  .post('/api/v1/channels.archive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsArchiveHeaders,
    body: ApiModel.postApiV1ChannelsArchiveBody,
    response: {
      200: ApiModel.postApiV1ChannelsArchiveResponse200,
      400: ApiModel.postApiV1ChannelsArchiveResponse400,
      401: ApiModel.postApiV1ChannelsArchiveResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Archive Channel',
      description:
        'Archive a channel. Permission required: `archive-room`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                    |',
      operationId: 'post-api-v1-channels.archive',
    },
  })
  .post('/api/v1/channels.close', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsCloseHeaders,
    body: ApiModel.postApiV1ChannelsCloseBody,
    response: {
      200: ApiModel.postApiV1ChannelsCloseResponse200,
      400: ApiModel.postApiV1ChannelsCloseResponse400,
      401: ApiModel.postApiV1ChannelsCloseResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Close Channel',
      description:
        "Remove a channel from the user's list of channels in the workspace sidebar. You can access it again from the **Directory**.\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |",
      operationId: 'post-api-v1-channels.close',
    },
  })
  .get('/api/v1/channels.counters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsCountersQuery,
    headers: ApiModel.getApiV1ChannelsCountersHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsCountersResponse200,
      401: ApiModel.getApiV1ChannelsCountersResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Counters',
      description:
        'Gets channel counter for the authenticated user.\n\nPermission required: `view-room-administration`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.65.0  | Added                     |',
      operationId: 'get-api-v1-channels.counters',
    },
  })
  .post('/api/v1/channels.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsDeleteHeaders,
    body: ApiModel.postApiV1ChannelsDeleteBody,
    response: {
      200: ApiModel.postApiV1ChannelsDeleteResponse200,
      401: ApiModel.postApiV1ChannelsDeleteResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Delete Channel',
      description:
        'Delete a channel. Any of the permssions are required:\n* `delete-c`: Delete a public channel.\n* `delete-team-channel`: Delete a channel part of a team. You also need the `delete-c` permission.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.71.0  | Removed `channel` property|\n| 0.49.0  | Added                     |',
      operationId: 'post-api-v1-channels.delete',
    },
  })
  .get('/api/v1/channels.files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsFilesQuery,
    headers: ApiModel.getApiV1ChannelsFilesHeaders,
    response: { 200: ApiModel.getApiV1ChannelsFilesResponse200 },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Files',
      description:
        'Retrieves all the media files from a channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0 | Change userId to user object in response                    |\n| 0.59.0  | Added                  |',
      operationId: 'get-api-v1-channels.files',
    },
  })
  .get('/api/v1/channels.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsHistoryQuery,
    headers: ApiModel.getApiV1ChannelsHistoryHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsHistoryResponse200,
      401: ApiModel.getApiV1ChannelsHistoryResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel History',
      description:
        'Retrieves the history of a channel. You must be a member of the channel or have the `preview-c-room` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.75.0 | Added offset property      |\n| 0.47.0  | Added                     |',
      operationId: 'get-api-v1-channels.history',
    },
  })
  .get('/api/v1/channels.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsInfoQuery,
    headers: ApiModel.getApiV1ChannelsInfoHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsInfoResponse200,
      401: ApiModel.getApiV1ChannelsInfoResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Information',
      description:
        'Retrieves the information about the channel. This does not include archived channels. You must be a member of the channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
      operationId: 'get-api-v1-channels.info',
    },
  })
  .post('/api/v1/channels.invite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsInviteHeaders,
    body: ApiModel.postApiV1ChannelsInviteBody,
    response: {
      200: ApiModel.postApiV1ChannelsInviteResponse200,
      400: ApiModel.postApiV1ChannelsInviteResponse400,
      401: ApiModel.postApiV1ChannelsInviteResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add Users to Channel',
      description:
        'Add a user or bulk users to a channel.\n\nFor a user to invite other users, they must match at least one of the following premises:\n- The user is a member of the channel and has the `add-user-to-joined-room` (Add user to any joined channel) permission.\n- The user has the `add-user-to-any-c-room` (Add user to any public channel) permission.\n\nYou can identify the channel by `roomId` or `roomName`, and the users either by ID (`userId`, `userIds`) or by username (`username`, `user`, `usernames`). You cannot mix IDs and usernames in the same request.\n\nUsers that do not exist are skipped and the valid users are invited. If none of the users you provide exist, the request fails with `invalid-user-invite-list`. Users who are already members of the channel are ignored, and the request still succeeds.\n\n### Changelog\n\n| Version | Description               |\n| ------- | ------------------------- |\n| 9.0.0   | Added the `userIds` and `usernames` parameters to invite multiple users in one request. |\n| 0.48.0  | Added                  |',
      operationId: 'post-api-v1-channels.invite',
    },
  })
  .post('/api/v1/channels.join', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsJoinHeaders,
    body: ApiModel.postApiV1ChannelsJoinBody,
    response: {
      200: ApiModel.postApiV1ChannelsJoinResponse200,
      401: ApiModel.postApiV1ChannelsJoinResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Join a Channel',
      description:
        'Join a public channel.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.49.0  | Added                  |',
      operationId: 'post-api-v1-channels.join',
    },
  })
  .post('/api/v1/channels.kick', ({ body }) => { throw new Error('Not implemented') }, {
    body: ApiModel.postApiV1ChannelsKickBody,
    response: {
      200: ApiModel.postApiV1ChannelsKickResponse200,
      401: ApiModel.postApiV1ChannelsKickResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Remove User from Channel',
      description:
        'Remove a user from the channel.\n\nPermissions required:\n* `remove-user`: To remove a user from any room.\n* `kick-user-from-any-c-room`: To remove a user from a public channel. You also need the `remove-user` permission.\n\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                     |',
      operationId: 'post-api-v1-channels.kick',
    },
  })
  .post('/api/v1/channels.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsLeaveHeaders,
    body: ApiModel.postApiV1ChannelsLeaveBody,
    response: {
      200: ApiModel.postApiV1ChannelsLeaveResponse200,
      401: ApiModel.postApiV1ChannelsLeaveResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Leave  Channel',
      description:
        'Leave a public channel. Permission required: `leave-c`\n### Changelog\n| Version | Description               |\n| ------- | ------------------------- |\n| 0.48.0  | Added                  |',
      operationId: 'post-api-v1-channels.leave',
    },
  })
  .get('/api/v1/channels.list.joined', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsListJoinedQuery,
    headers: ApiModel.getApiV1ChannelsListJoinedHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsListJoinedResponse200,
      401: ApiModel.getApiV1ChannelsListJoinedResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get List of Joined Channels',
      description:
        'Lists all the channels the authenticated user has joined. \n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-channels.list.joined',
    },
  })
  .get('/api/v1/channels.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsListQuery,
    headers: ApiModel.getApiV1ChannelsListHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsListResponse200,
      401: ApiModel.getApiV1ChannelsListResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel List',
      description:
        'Lists all the channels in the workspace. Any of the following permissions are required:\n* `view-c-room`\n* `view-joined-room`\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.48.0  | Added                                        |',
      operationId: 'get-api-v1-channels.list',
    },
  })
  .get('/api/v1/channels.members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsMembersQuery,
    headers: ApiModel.getApiV1ChannelsMembersHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsMembersResponse200,
      401: ApiModel.getApiV1ChannelsMembersResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Members of a Channel',
      description:
        'Lists all channel users. The list of elements a user can use to sort the list is limited. The current sortable element is: `username`.\n\nIf the channel is a broadcast channel, you need the `view-broadcast-member-list` permission.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.59.0  | Added                                        |',
      operationId: 'get-api-v1-channels.members',
    },
  })
  .get('/api/v1/channels.messages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsMessagesQuery,
    headers: ApiModel.getApiV1ChannelsMessagesHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsMessagesResponse200,
      401: ApiModel.getApiV1ChannelsMessagesResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Messages',
      description:
        "Lists all the channel's messages. Permissions required: `view-c-room`, `view-joined-room`\n\n### Changelog\n\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|        \n| 0.59.0  | Added                                        |",
      operationId: 'get-api-v1-channels.messages',
    },
  })
  .get('/api/v1/channels.moderators', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsModeratorsQuery,
    headers: ApiModel.getApiV1ChannelsModeratorsHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsModeratorsResponse200,
      401: ApiModel.getApiV1ChannelsModeratorsResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Moderators',
      description:
        '\nList all the moderators in a channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0 | Added        |',
      operationId: 'get-api-v1-channels.moderators',
    },
  })
  .get('/api/v1/channels.online', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsOnlineQuery,
    headers: ApiModel.getApiV1ChannelsOnlineHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsOnlineResponse200,
      401: ApiModel.getApiV1ChannelsOnlineResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'List Online Users in a Channel',
      description:
        'List all online users in a particular channel. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required.       |\n|0.52.0   | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |',
      operationId: 'get-api-v1-channels.online',
    },
  })
  .post('/api/v1/channels.open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsOpenHeaders,
    body: ApiModel.postApiV1ChannelsOpenBody,
    response: {
      200: ApiModel.postApiV1ChannelsOpenResponse200,
      401: ApiModel.postApiV1ChannelsOpenResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Add Channel to User List',
      description:
        "Add a channel back to the user's list of channels in the workspace's sidebar.\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n|0.48.0   | Added       |",
      operationId: 'post-api-v1-channels.open',
    },
  })
  .post('/api/v1/channels.removeLeader', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsRemoveLeaderHeaders,
    body: ApiModel.postApiV1ChannelsRemoveLeaderBody,
    response: {
      200: ApiModel.postApiV1ChannelsRemoveLeaderResponse200,
      400: ApiModel.postApiV1ChannelsRemoveLeaderResponse400,
      401: ApiModel.postApiV1ChannelsRemoveLeaderResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Remove Channel  Leader',
      description:
        'Remove the `leader` role from a user in a channel. \n\nPermission required: `set-leader` .\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.75.0  | Added       |\n',
      operationId: 'post-api-v1-channels.removeLeader',
    },
  })
  .post('/api/v1/channels.removeModerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsRemoveModeratorHeaders,
    body: ApiModel.postApiV1ChannelsRemoveModeratorBody,
    response: {
      200: ApiModel.postApiV1ChannelsRemoveModeratorResponse200,
      400: ApiModel.postApiV1ChannelsRemoveModeratorResponse400,
      401: ApiModel.postApiV1ChannelsRemoveModeratorResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Remove Channel Moderator',
      description:
        'Remove the `moderator` role from a user in a channel.\n\nPermission required: `set-moderator`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
      operationId: 'post-api-v1-channels.removeModerator',
    },
  })
  .post('/api/v1/channels.removeOwner', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsRemoveOwnerHeaders,
    body: ApiModel.postApiV1ChannelsRemoveOwnerBody,
    response: {
      200: ApiModel.postApiV1ChannelsRemoveOwnerResponse200,
      401: ApiModel.postApiV1ChannelsRemoveOwnerResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Remove Channel Owner',
      description:
        'Remove the `owner` role from a user in a channel. \n\nPermission required:`set-owner`.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.49.4  | Added       |\n',
      operationId: 'post-api-v1-channels.removeOwner',
    },
  })
  .post('/api/v1/channels.rename', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.posApiV1ChannelsRenameHeaders,
    body: ApiModel.posApiV1ChannelsRenameBody,
    response: {
      200: ApiModel.posApiV1ChannelsRenameResponse200,
      400: ApiModel.posApiV1ChannelsRenameResponse400,
      401: ApiModel.posApiV1ChannelsRenameResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Rename a Channel',
      description:
        'Change the name of a channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        | ',
      operationId: 'pos-api-v1-channels.rename',
    },
  })
  .get('/api/v1/channels.roles', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsRolesQuery,
    response: {
      200: ApiModel.getApiV1ChannelsRolesResponse200,
      401: ApiModel.getApiV1ChannelsRolesResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Roles',
      description:
        "Lists all user's roles in the channel.\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.65.0  | Added        |",
      operationId: 'get-api-v1-channels.roles',
    },
  })
  .post('/api/v1/channels.setAnnouncement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetAnnouncementHeaders,
    body: ApiModel.postApiV1ChannelsSetAnnouncementBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetAnnouncementResponse200,
      401: ApiModel.postApiV1ChannelsSetAnnouncementResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Announcement',
      description:
        'Set an announcement for the channel. Permission required: `edit-room`\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |',
      operationId: 'post-api-v1-channels.setAnnouncement',
    },
  })
  .post('/api/v1/channels.setCustomFields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetCustomFieldsHeaders,
    body: ApiModel.postApiV1ChannelsSetCustomFieldsBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetCustomFieldsResponse200,
      401: ApiModel.postApiV1ChannelsSetCustomFieldsResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Custom Fields',
      description:
        "Sets the custom fields for a channel. Permission required: `edit-room`.\n\nSee the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Configure Custom Fields for Users</a> document for configuration information.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.62.0  | Added        |",
      operationId: 'post-api-v1-channels.setCustomFields',
    },
  })
  .post('/api/v1/channels.setDefault', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetDefaultHeaders,
    body: ApiModel.postApiV1ChannelsSetDefaultBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetDefaultResponse200,
      401: ApiModel.postApiV1ChannelsSetDefaultResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Default Channel',
      description:
        'Set whether the channel is a default channel or not. All new users will automatically join this channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.66.0  | Added        |',
      operationId: 'post-api-v1-channels.setDefault',
    },
  })
  .post('/api/v1/channels.setDescription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetDescriptionHeaders,
    body: ApiModel.postApiV1ChannelsSetDescriptionBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetDescriptionResponse200,
      401: ApiModel.postApiV1ChannelsSetDescriptionResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Description',
      description:
        'Set the description for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.4  | Added        |',
      operationId: 'post-api-v1-channels.setDescription',
    },
  })
  .post('/api/v1/channels.setJoinCode', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetJoinCodeHeaders,
    body: ApiModel.postApiV1ChannelsSetJoinCodeBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetJoinCodeResponse200,
      401: ApiModel.postApiV1ChannelsSetJoinCodeResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Join Code',
      description:
        'Set the code required to join the channel. If it is set, users must use the join code to successfully join the channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
      operationId: 'post-api-v1-channels.setJoinCode',
    },
  })
  .post('/api/v1/channels.setPurpose', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetPurposeHeaders,
    body: ApiModel.postApiV1ChannelsSetPurposeBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetPurposeResponse200,
      401: ApiModel.postApiV1ChannelsSetPurposeResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Purpose',
      description:
        'Set the purpose or description of the channel.\nIt is the same as Set Channel Description. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0  | Added        |',
      operationId: 'post-api-v1-channels.setPurpose',
    },
  })
  .post('/api/v1/channels.setReadOnly', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetReadOnlyHeaders,
    body: ApiModel.postApiV1ChannelsSetReadOnlyBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetReadOnlyResponse200,
      401: ApiModel.postApiV1ChannelsSetReadOnlyResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel ReadOnly',
      description:
        'Set a channel to be read-only or not. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.49.0  | Added        |',
      operationId: 'post-api-v1-channels.setReadOnly',
    },
  })
  .post('/api/v1/channels.setTopic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetTopicHeaders,
    body: ApiModel.postApiV1ChannelsSetTopicBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetTopicResponse200,
      401: ApiModel.postApiV1ChannelsSetTopicResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Topic',
      description:
        'Set the topic for a channel. Permission required: `edit-room`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.13.0  | Added        |',
      operationId: 'post-api-v1-channels.setTopic',
    },
  })
  .post('/api/v1/channels.setType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsSetTypeHeaders,
    body: ApiModel.postApiV1ChannelsSetTypeBody,
    response: {
      200: ApiModel.postApiV1ChannelsSetTypeResponse200,
      400: ApiModel.postApiV1ChannelsSetTypeResponse400,
      401: ApiModel.postApiV1ChannelsSetTypeResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Set Channel Type',
      description:
        'Set the channel type. The channel type can be either `c` (public) or `p` (private). The following permissions are required:\n* `create-c`: To change a private group to a public channel.\n* `create-p`: To change a public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the room has ABAC attributes, all ABAC attributes on the room are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear room ABAC attributes. |\n| 0.49.0  | Added       |',
      operationId: 'post-api-v1-channels.setType',
    },
  })
  .post('/api/v1/channels.unarchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsUnarchiveHeaders,
    body: ApiModel.postApiV1ChannelsUnarchiveBody,
    response: {
      200: ApiModel.postApiV1ChannelsUnarchiveResponse200,
      401: ApiModel.postApiV1ChannelsUnarchiveResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Unarchive a Channel',
      description:
        'Unarchive a channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.48.0   | Added       |',
      operationId: 'post-api-v1-channels.unarchive',
    },
  })
  .get('/api/v1/channels.getAllUserMentionsByChannel', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsGetAllUserMentionsByChannelQuery,
    headers: ApiModel.getApiV1ChannelsGetAllUserMentionsByChannelHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsGetAllUserMentionsByChannelResponse200,
      401: ApiModel.getApiV1ChannelsGetAllUserMentionsByChannelResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get User Mentions in a Channel',
      description:
        'Get all the mentions of the authenticated user in a channel.\n\n### Changelog\n| Version | Description|\n| ------- | -----------|\n|9.0.0   | Removed the `query` parameter.       |\n|0.63.0  | Added       |',
      operationId: 'get-api-v1-channels.getAllUserMentionsByChannel',
    },
  })
  .get('/api/v1/channels.getIntegrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1ChannelsGetIntegrationsQuery,
    headers: ApiModel.getApiV1ChannelsGetIntegrationsHeaders,
    response: {
      200: ApiModel.getApiV1ChannelsGetIntegrationsResponse200,
      401: ApiModel.getApiV1ChannelsGetIntegrationsResponse401,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Get Channel Integrations',
      description:
        "Retrieves the integrations that the channel has.\nThe endpoint requires at least one of the following integration permissions: \n- `manage-incoming-integrations`\n- `manage-own-incoming-integrations`\n- `manage-outgoing-integrations`\n- `manage-own-outgoing-integrations`. \n\nIt will return the integrations based on the user's permission. \n\n### Changelog\n| Version | Description                                     |\n| ------- | -------------------------------------------------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.1.0   | Separate permissions in `incoming` and `outgoing`. |\n| 0.49.0  | Added                                              |",
      operationId: 'get-api-v1-channels.getIntegrations',
    },
  })
  .post('/api/v1/channels.convertToTeam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1ChannelsConvertToTeamHeaders,
    body: ApiModel.postApiV1ChannelsConvertToTeamBody,
    response: {
      200: ApiModel.postApiV1ChannelsConvertToTeamResponse200,
      401: ApiModel.postApiV1ChannelsConvertToTeamResponse401,
      403: ApiModel.postApiV1ChannelsConvertToTeamResponse403,
    },
    detail: {
      tags: ['Channels'],
      summary: 'Convert Channel to Team',
      description:
        'Convert a channel to a team.\n\nPermissions required: `create-team`, `edit-room`. Both permissions are checked against the target channel, whether you identify it by `channelId` or `channelName`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Enforced room permission checks regardless of whether the channel is identified by ID or name. |\n| 3.13.0  | Added |',
      operationId: 'post-api-v1-channels.convertToTeam',
    },
  })
  .post('/api/v1/rooms.saveNotification', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsSaveNotificationHeaders,
    body: ApiModel.postApiV1RoomsSaveNotificationBody,
    response: {
      200: ApiModel.postApiV1RoomsSaveNotificationResponse200,
      401: ApiModel.postApiV1RoomsSaveNotificationResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Set Room Notifications',
      description:
        "Set the <a href='https://docs.rocket.chat/docs/room-actions#manage-room-notifications' target='_blank'>notification settings</a> of a specific room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|0.63.0  | Added        |",
      operationId: 'post-api-v1-rooms.saveNotification',
    },
  })
  .post('/api/v1/rooms.saveDraft', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsSaveDraftHeaders,
    body: ApiModel.postApiV1RoomsSaveDraftBody,
    response: {
      200: ApiModel.postApiV1RoomsSaveDraftResponse200,
      400: ApiModel.postApiV1RoomsSaveDraftResponse400,
      401: ApiModel.postApiV1RoomsSaveDraftResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Save Room Draft',
      description:
        "Save or clear the authenticated user's message draft for a room or an existing thread. The user must have a subscription to the room.\n\nTo save a room draft, omit `tmid`. To save a thread draft, provide the ID of the thread's main message in `tmid`. Send an empty `draft` to clear the corresponding room or thread draft. The draft cannot exceed the workspace's `Message_MaxAllowedSize` setting.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added the optional `tmid` parameter to save thread drafts |\n| 8.5.0   | Added |",
      operationId: 'post-api-v1-rooms.saveDraft',
    },
  })
  .get('/api/v1/rooms.adminRooms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAdminRoomsQuery,
    headers: ApiModel.getApiV1RoomsAdminRoomsHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAdminRoomsResponse200,
      401: ApiModel.getApiV1RoomsAdminRoomsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get All Room Admins',
      description:
        'Retrieves all rooms and admin information.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description  |\n| ------- |--------------|\n| 8.7.0  | Restored `customFields` in the response |\n| 2.4.0  | Added         |',
      operationId: 'get-api-v1-rooms.adminRooms',
    },
  })
  .post('/api/v1/rooms.cleanHistory', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1RoomsCleanHistoryHeaders,
    body: ApiModel.getApiV1RoomsCleanHistoryBody,
    response: {
      200: ApiModel.getApiV1RoomsCleanHistoryResponse200,
      401: ApiModel.getApiV1RoomsCleanHistoryResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Clear Room History',
      description:
        "Cleans up a room by removing messages from the provided time range. For details, see the <a href='https://docs.rocket.chat/docs/room-actions#prune-messages-from-a-room' target='_blank'>Prune messages from a room</a> section.\n\nPermission required: `clean-channel-history`\n\n### Changelog\n| Version | Description            |\n| ------- | ---------------------- |\n| 9.1.0   | Added the `ignoreDiscussionOrigin` parameter. |\n| 0.67.0  | Added fields `limit`, `excludePinned`, `filesOnly` and `users` |\n| 0.64.0  | Added                  |",
      operationId: 'get-api-v1-rooms.cleanHistory',
    },
  })
  .get('/api/v1/rooms.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsHistoryQuery,
    headers: ApiModel.getApiV1RoomsHistoryHeaders,
    response: {
      200: ApiModel.getApiV1RoomsHistoryResponse200,
      400: ApiModel.getApiV1RoomsHistoryResponse400,
      401: ApiModel.getApiV1RoomsHistoryResponse401,
      403: ApiModel.getApiV1RoomsHistoryResponse403,
      404: ApiModel.getApiV1RoomsHistoryResponse404,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room History',
      description:
        'Returns the message history of a room of any type, with cursor-based pagination. Hidden system messages are excluded.\n\nWhen the **Allow Anonymous Read** (`Accounts_AllowAnonymousRead`) setting is enabled, public channels can be read without authentication.\n\nThis endpoint replaces the `loadHistory`, `loadNextMessages`, and `loadSurroundingMessages` Realtime API methods, which were removed in 9.0.0.\n\nPermission required: `preview-c-room` (only to read a public channel you have not joined)\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Added       |',
      operationId: 'get-api-v1-rooms.history',
    },
  })
  .get('/api/v1/rooms.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsInfoQuery,
    headers: ApiModel.getApiV1RoomsInfoHeaders,
    response: {
      200: ApiModel.getApiV1RoomsInfoResponse200,
      400: ApiModel.getApiV1RoomsInfoResponse400,
      401: ApiModel.getApiV1RoomsInfoResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room Information',
      description:
        'Retrieves the information about the room.\n\nUsers with the `view-room-administration` permission can also retrieve public and private rooms they are not a member of, except private rooms managed by ABAC. Users without this permission who request a private room they are not a member of receive a `400` error with `not-allowed`.\n\nThe endpoint ignores the removed `fields` and `query` parameters and returns the full room object.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Removed the `fields` parameter. Users with `view-room-administration` can read rooms they are not a member of, except ABAC-managed rooms. |\n| 9.0.0   | Added the `classificationBanner` and `abacRequiredAttributes` response fields. |\n|0.72.0   | Added       |',
      operationId: 'get-api-v1-rooms.info',
    },
  })
  .get('/api/v1/rooms.getDiscussions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsGetDiscussionsQuery,
    headers: ApiModel.getApiV1RoomsGetDiscussionsHeaders,
    response: {
      200: ApiModel.getApiV1RoomsGetDiscussionsResponse200,
      401: ApiModel.getApiV1RoomsGetDiscussionsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room Discussions',
      description:
        "Get all <a href='https://docs.rocket.chat/docs/discussions' target='_blank'>discussions</a> of a room. \n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 1.0.0   | Added         |",
      operationId: 'get-api-v1-rooms.getDiscussions',
    },
  })
  .get('/api/v1/rooms.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsGetQuery,
    headers: ApiModel.getApiV1RoomsGetHeaders,
    response: {
      200: ApiModel.getApiV1RoomsGetResponse200,
      401: ApiModel.getApiV1RoomsGetResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Rooms',
      description:
        'Get all opened rooms (all joined public & private channels and all DMs) of the authenticated user.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
      operationId: 'get-api-v1-rooms.get',
    },
  })
  .post('/api/v1/rooms.join', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsJoinHeaders,
    body: ApiModel.postApiV1RoomsJoinBody,
    response: {
      200: ApiModel.postApiV1RoomsJoinResponse200,
      400: ApiModel.postApiV1RoomsJoinResponse400,
      401: ApiModel.postApiV1RoomsJoinResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Join a Room',
      description:
        "Join a room of any type, including public channels, private groups, and discussions. Unlike the <a href='https://developer.rocket.chat/apidocs/join-a-channel' target='_blank'>channels.join</a> endpoint, which only joins public channels, this endpoint applies to all kinds of rooms. \n\n### Changelog\n| Version      | Description |\n| ------------ | ----------- |\n| 8.6.0   | Added       |",
      operationId: 'post-api-v1-rooms.join',
    },
  })
  .post('/api/v1/rooms.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsLeaveHeaders,
    body: ApiModel.postApiV1RoomsLeaveBody,
    response: {
      200: ApiModel.postApiV1RoomsLeaveResponse200,
      401: ApiModel.postApiV1RoomsLeaveResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Leave Room',
      description:
        'Leave a room. The following permissions are required:\n* `leave-c`: To leave a public room.\n* `leave-p`: To leave private room.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.72.0  | Added         |',
      operationId: 'post-api-v1-rooms.leave',
    },
  })
  .post('/api/v1/rooms.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1RoomsDeleteHeaders,
    body: ApiModel.getApiV1RoomsDeleteBody,
    response: {
      200: ApiModel.getApiV1RoomsDeleteResponse200,
      400: ApiModel.getApiV1RoomsDeleteResponse400,
      401: ApiModel.getApiV1RoomsDeleteResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Delete Room',
      description:
        "Delete a room from the workspace. The following permissions are required:\n* `delete-c`: To delete a public room.\n* `delete-d`: To delete direct messages.\n* `delete-p`: To delete private rooms.\n* `delete-team`: To delete a team.\n* `delete-team-channel`: To delete a channel within a team, also requires the `delete-c` permission.\n* `delete-team-group`: To delete a private channel within a team, also requires the `delete-p` permission.\n\n> You can't use this endpoint to delete a team's main room. Use [Delete a Team endpoint](https://developer.rocket.chat/apidocs/delete-a-team) instead.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 5.4.0   | Added         |",
      operationId: 'get-api-v1-rooms.delete',
    },
  })
  .post('/api/v1/rooms.favorite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsFavoriteHeaders,
    body: ApiModel.postApiV1RoomsFavoriteBody,
    response: {
      200: ApiModel.postApiV1RoomsFavoriteResponse200,
      401: ApiModel.postApiV1RoomsFavoriteResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Favorite/Unfavourite a Room',
      description:
        'Mark/Unmark a room as favourite.\n\n### Changelog\n| Version | Description   |\n| ------- | --------------|\n| 0.64.0   | Added        |',
      operationId: 'post-api-v1-rooms.favorite',
    },
  })
  .get('/api/v1/rooms.autocomplete.availableForTeams', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAutocompleteAvailableForTeamsQuery,
    headers: ApiModel.getApiV1RoomsAutocompleteAvailableForTeamsHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAutocompleteAvailableForTeamsResponse200,
      401: ApiModel.getApiV1RoomsAutocompleteAvailableForTeamsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Team',
      description: 'Autocompletes room name available for conversion to team.',
      operationId: 'get-api-v1-rooms.autocomplete.availableForTeams',
    },
  })
  .get('/api/v1/rooms.autocomplete.channelAndPrivate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateQuery,
    headers: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateResponse200,
      400: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateResponse400,
      401: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name for Private and Public Rooms',
      description:
        'List the public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/discussions" target="_blank">discussions</a>, <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to.',
      operationId: 'get-api-v1-rooms.autocomplete.channelAndPrivate',
    },
  })
  .get('/api/v1/rooms.autocomplete.adminRooms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAutocompleteAdminRoomsQuery,
    headers: ApiModel.getApiV1RoomsAutocompleteAdminRoomsHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAutocompleteAdminRoomsResponse200,
      400: ApiModel.getApiV1RoomsAutocompleteAdminRoomsResponse400,
      401: ApiModel.getApiV1RoomsAutocompleteAdminRoomsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Admin Autocomplete Room Name for Private and Public Rooms',
      description:
        'List public and private rooms whose names match a given string, excluding <a href="https://docs.rocket.chat/docs/direct-messages" target="_blank">DMs</a>, and <a href="https://docs.rocket.chat/docs/omnichannel" target="_blank">omnichannel rooms</a>. This endpoint is valuable when performing search operations. Only workspace administrators can use it. Any one of the following permissions are required:\n* `view-room-administration`\n* `can-audit`',
      operationId: 'get-api-v1-rooms.autocomplete.adminRooms',
    },
  })
  .get('/api/v1/rooms.adminRooms.getRoom', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAdminRoomsGetRoomQuery,
    headers: ApiModel.getApiV1RoomsAdminRoomsGetRoomHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAdminRoomsGetRoomResponse200,
      401: ApiModel.getApiV1RoomsAdminRoomsGetRoomResponse401,
      403: ApiModel.getApiV1RoomsAdminRoomsGetRoomResponse403,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Admin of Room',
      description:
        'Retrieves the admin of a room.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description     |\n| ------- | --------------- |\n| 8.7.0   | Restored `customFields` in the response |\n| 2.4.0   | Added           |',
      operationId: 'get-api-v1-rooms.adminRooms.getRoom',
    },
  })
  .post('/api/v1/rooms.saveRoomSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsSaveRoomSettingsHeaders,
    body: ApiModel.postApiV1RoomsSaveRoomSettingsBody,
    response: {
      200: ApiModel.postApiV1RoomsSaveRoomSettingsResponse200,
      400: ApiModel.postApiV1RoomsSaveRoomSettingsResponse400,
      401: ApiModel.postApiV1RoomsSaveRoomSettingsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Save Room Settings',
      description:
        'Updates the settings of an existing room.\n\nFor ABAC-managed rooms, the following guardrails apply:\n\n- Changing `roomAnnouncement`, `roomTopic`, or `roomDescription` is rejected with `error-action-not-allowed`.\n- Setting `default: true` on an ABAC-managed room is rejected with `error-action-not-allowed`.\n- Changing `roomType` from `p` to `c` is rejected with `error-action-not-allowed`. The same guard applies to private rooms in ABAC-managed private teams.\n- When `roomType` changes to `c` (public) and conversion is allowed, existing room ABAC attributes are cleared as part of the conversion.\n\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ------------|\n| 8.5.0   | Added ABAC guardrails: announcement, topic, description, default flag, and conversion to public are blocked on ABAC-managed rooms. |\n| 3.13.0  | Added       |',
      operationId: 'post-api-v1-rooms.saveRoomSettings',
    },
  })
  .get('/api/v1/rooms.nameExists', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsNameExistsQuery,
    headers: ApiModel.getApiV1RoomsNameExistsHeaders,
    response: {
      200: ApiModel.getApiV1RoomsNameExistsResponse200,
      400: ApiModel.getApiV1RoomsNameExistsResponse400,
      401: ApiModel.getApiV1RoomsNameExistsResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Check if Room Name Exists',
      description: 'Check if the room name exists',
      operationId: 'get-api-v1-rooms.nameExists',
    },
  })
  .post('/api/v1/rooms.changeArchivationState', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsAutocompleteChannelAndPrivateHeaders,
    body: ApiModel.postApiV1RoomsAutocompleteChannelAndPrivateBody,
    response: {
      200: ApiModel.postApiV1RoomsAutocompleteChannelAndPrivateResponse200,
      400: ApiModel.postApiV1RoomsAutocompleteChannelAndPrivateResponse400,
      401: ApiModel.postApiV1RoomsAutocompleteChannelAndPrivateResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Change Room Archive State',
      description:
        'Archive or unarchive a room. Permissions required:\n* `archive-room`: To archive a room.\n* `unarchive-room`: To unarchive a room.\n\n### Changelog\n| Version | Description      |\n| ------- | ---------------- |\n| 3.3.0  | Added             |',
      operationId: 'post-api-v1-rooms.autocomplete.channelAndPrivate',
    },
  })
  .post('/api/v1/rooms.export', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsExportHeaders,
    body: ApiModel.postApiV1RoomsExportBody,
    response: {
      200: ApiModel.postApiV1RoomsExportResponse200,
      400: ApiModel.postApiV1RoomsExportResponse400,
      401: ApiModel.postApiV1RoomsExportResponse401,
      403: ApiModel.postApiV1RoomsExportResponse403,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Export Room',
      description:
        'Export room messages to a file or email. When exporting to a file, the ZIP file is stored in the `/tmp` directory on the Rocket.Chat server, and its details are recorded in the `rocketchat_user_data_files` collection in MongoDB.\n\nPermission required: `mail-messages`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 3.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.export',
    },
  })
  .post('/api/v1/rooms.muteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsMuteUserHeaders,
    body: ApiModel.postApiV1RoomsMuteUserBody,
    response: {
      200: ApiModel.postApiV1RoomsMuteUserResponse200,
      400: ApiModel.postApiV1RoomsMuteUserResponse400,
      401: ApiModel.postApiV1RoomsMuteUserResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Mute User in Room',
      description:
        'Mute a particular user in a room. Permission required: `mute-user`. The room becomes read-only for the muted user. They can still view messages but cannot send any until unmuted.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.muteUser',
    },
  })
  .post('/api/v1/rooms.unmuteUser', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsUnmuteUserHeaders,
    body: ApiModel.postApiV1RoomsUnmuteUserBody,
    response: {
      200: ApiModel.postApiV1RoomsUnmuteUserResponse200,
      400: ApiModel.postApiV1RoomsUnmuteUserResponse400,
      401: ApiModel.postApiV1RoomsUnmuteUserResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Unmute User in Room',
      description:
        'Unmute a particular user in a room. Permission required: `mute-user`\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 6.8.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.unmuteUser',
    },
  })
  .post('/api/v1/rooms.createDiscussion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsCreateDiscussionHeaders,
    body: ApiModel.postApiV1RoomsCreateDiscussionBody,
    response: {
      200: ApiModel.postApiV1RoomsCreateDiscussionResponse200,
      400: ApiModel.postApiV1RoomsCreateDiscussionResponse400,
      401: ApiModel.postApiV1RoomsCreateDiscussionResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Create Discussion',
      description:
        'Creates a new discussion for the room. It requires at least one of the following permissions: `start-discussion` OR `start-discussion-other-user`, AND must be with the following setting enabled: `Discussion_enabled`.\nThe caller must be a member of the parent room. Apps are exempt from this check.\n\nWhen **Force end-to-end encryption on private rooms** is enabled, you cannot create a discussion under an unencrypted private room. Make the parent room public or enable encryption on it before creating the discussion.\n\n### Changelog\n| Version | Description                                                                                   |\n| ------- | --------------------------------------------------------------------------------------------- |\n| 9.0.0   | Requires the caller to be a member of the parent room. Apps are exempt.                       |\n| 8.8.0   | Added forced encryption checks for private-room discussions.                                      |\n| 1.0.0   | Added                                                                                         |',
      operationId: 'post-api-v1-rooms.createDiscussion',
    },
  })
  .get('/api/v1/rooms.images', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsImagesQuery,
    headers: ApiModel.getApiV1RoomsImagesHeaders,
    response: {
      200: ApiModel.getApiV1RoomsImagesResponse200,
      400: ApiModel.getApiV1RoomsImagesResponse400,
      401: ApiModel.getApiV1RoomsImagesResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room Images',
      description: 'Retrieves the images of a room that you are a member of.',
      operationId: 'get-api-v1-rooms.images',
    },
  })
  .get('/api/v1/audit/rooms.members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AuditRoomsMembersQuery,
    headers: ApiModel.getApiV1AuditRoomsMembersHeaders,
    response: {
      200: ApiModel.getApiV1AuditRoomsMembersResponse200,
      400: ApiModel.getApiV1AuditRoomsMembersResponse400,
      401: ApiModel.getApiV1AuditRoomsMembersResponse401,
      403: ApiModel.getApiV1AuditRoomsMembersResponse403,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Audit and Get Room Members',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/premium.svg" alt="Premium tag" style="display: block; margin: auto;"></div>\n\nAudit any public or private room and view the room members. You don\'t need to be a member of the room.\n\nPermission required: `view-members-list-all-rooms`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 6.12.0   | Added       |',
      operationId: 'get-api-v1-audit-rooms.members',
    },
  })
  .get('/api/v1/rooms.membersOrderedByRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsMembersOrderedByRoleQuery,
    headers: ApiModel.getApiV1RoomsMembersOrderedByRoleHeaders,
    response: {
      200: ApiModel.getApiV1RoomsMembersOrderedByRoleResponse200,
      400: ApiModel.getApiV1RoomsMembersOrderedByRoleResponse400,
      401: ApiModel.getApiV1RoomsMembersOrderedByRoleResponse401,
      403: ApiModel.getApiV1RoomsMembersOrderedByRoleResponse403,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room Members Ordered by Role',
      description:
        'Get room members ordered by their roles. This endpoint sorts the members according to their role in the room in the order `Owners` > `Moderators` > all other members. This can be reversed using the query paramter `sort={"rolePriority":-1}`. You need not be a member of the room.\n\nIf the room is a broadcast room, you need the `view-broadcast-member-list` permission to view the room members.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.3.0   | Added       |',
      operationId: 'get-api-v1-rooms.membersOrderedByRole',
    },
  })
  .post('/api/v1/teams.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsCreateHeaders,
    body: ApiModel.postApiV1TeamsCreateBody,
    response: {
      200: ApiModel.postApiV1TeamsCreateResponse200,
      400: ApiModel.postApiV1TeamsCreateResponse400,
      401: ApiModel.postApiV1TeamsCreateResponse401,
      403: ApiModel.postApiV1TeamsCreateResponse403,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Create a New Team',
      description:
        "Create a new public or private team in the workspace.\n\nPermission required: `create-team`. When you create a team from an existing room by passing `room.id`, you also need the `edit-room` permission for that room. To create an ABAC-managed private team with `abacAttributes`, you also need the `create-abac-managed-room` permission.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private teams must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\nCreating a team from an existing room with `room.id` removes that room's ABAC attributes and records the removal in the ABAC audit log. If the room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Creating a team from an existing room removes the room's ABAC attributes. |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field. |\n| 8.7.0   | Enforced room permission checks when creating a team from an existing room. |\n| 3.13.0  | Added |",
      operationId: 'post-api-v1-teams.create',
    },
  })
  .get('/api/v1/teams.listAll', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsListAllQuery,
    headers: ApiModel.getApiV1TeamsListAllHeaders,
    response: {
      200: ApiModel.getApiV1TeamsListAllResponse200,
      401: ApiModel.getApiV1TeamsListAllResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get List of All Teams',
      description:
        'Lists all the teams and their information.\n\nPermission required: `view-all-teams`',
      operationId: 'get-api-v1-teams.listAll',
    },
  })
  .get('/api/v1/teams.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsListQuery,
    headers: ApiModel.getApiV1TeamsListHeaders,
    response: {
      200: ApiModel.getApiV1TeamsListResponse200,
      401: ApiModel.getApiV1TeamsListResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get List of Teams',
      description:
        'Lists the public and private teams the request sender is part of.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |',
      operationId: 'get-api-v1-teams.list',
    },
  })
  .get('/api/v1/teams.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsInfoQuery,
    headers: ApiModel.getApiV1TeamsInfoHeaders,
    response: {
      200: ApiModel.getApiV1TeamsInfoResponse200,
      401: ApiModel.getApiV1TeamsInfoResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Get Team Info',
      description:
        "Gets a team's information. If the team is not public, the request sender must be a member of the team, or must have the `view-all-teams` permission.",
      operationId: 'get-api-v1-teams.info',
    },
  })
  .post('/api/v1/teams.update', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsUpdateHeaders,
    body: ApiModel.postApiV1TeamsUpdateBody,
    response: {
      200: ApiModel.postApiV1TeamsUpdateResponse200,
      400: ApiModel.postApiV1TeamsUpdateResponse400,
      401: ApiModel.postApiV1TeamsUpdateResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update a Team',
      description:
        "Updates an existing team (name and type). \n\nPermission required: `edit-team`\n\nWhile ABAC is enabled, an ABAC-managed private team cannot be made public. The request fails with `error-action-not-allowed` and no change is applied, including a name change sent in the same request. While ABAC is disabled, making the team public removes the team room's ABAC attributes. In that case, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Refused making an ABAC-managed team public while ABAC is enabled, with `error-action-not-allowed`. Making a team public while ABAC is disabled removes its ABAC attributes. |",
      operationId: 'post-api-v1-teams.update',
    },
  })
  .post('/api/v1/teams.addMembers', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsAddMembersHeaders,
    body: ApiModel.postApiV1TeamsAddMembersBody,
    response: {
      200: ApiModel.postApiV1TeamsAddMembersResponse200,
      400: ApiModel.postApiV1TeamsAddMembersResponse400,
      401: ApiModel.postApiV1TeamsAddMembersResponse401,
      403: ApiModel.postApiV1TeamsAddMembersResponse403,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add Members to the Team',
      description:
        'Add members to a team.\n\nPermissions required: `add-team-member` or `edit-team-member`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- | \n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |',
      operationId: 'post-api-v1-teams.addMembers',
    },
  })
  .post('/api/v1/teams.updateMember', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsUpdateMembersHeaders,
    body: ApiModel.postApiV1TeamsUpdateMembersBody,
    response: {
      200: ApiModel.postApiV1TeamsUpdateMembersResponse200,
      400: ApiModel.postApiV1TeamsUpdateMembersResponse400,
      401: ApiModel.postApiV1TeamsUpdateMembersResponse401,
      403: ApiModel.postApiV1TeamsUpdateMembersResponse403,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update Team Member Info',
      description:
        "Updates a team member's roles. \n\nPermission required: `edit-team-member`\n\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Assigning roles now requires the matching permission: `set-owner`, `set-moderator` or `set-leader` for those roles, and `access-permissions` for any other role except `member`. |",
      operationId: 'post-api-v1-teams.updateMembers',
    },
  })
  .get('/api/v1/teams.members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsMembersQuery,
    headers: ApiModel.getApiV1TeamsMembersHeaders,
    response: {
      200: ApiModel.getApiV1TeamsMembersResponse200,
      401: ApiModel.getApiV1TeamsMembersResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List Team Members',
      description: 'List all members of a team. Permission required: `view-all-teams`',
      operationId: 'get-api-v1-teams.members',
    },
  })
  .post('/api/v1/teams.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsLeaveHeaders,
    body: ApiModel.postApiV1TeamsLeaveBody,
    response: {
      200: ApiModel.postApiV1TeamsLeaveResponse200,
      401: ApiModel.postApiV1TeamsLeaveResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Leave a Team',
      description: 'Leave a team',
      operationId: 'post-api-v1-teams.leave',
    },
  })
  .post('/api/v1/teams.removeMember', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsRemoveMemberHeaders,
    body: ApiModel.postApiV1TeamsRemoveMemberBody,
    response: {
      200: ApiModel.postApiV1TeamsRemoveMemberResponse200,
      401: ApiModel.postApiV1TeamsRemoveMemberResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove Member from Team',
      description: 'Removes a member from a team. \n\nPermission required: `edit-team-member`',
      operationId: 'post-api-v1-teams.removeMember',
    },
  })
  .post('/api/v1/teams.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsDeleteHeaders,
    body: ApiModel.postApiV1TeamsDeleteBody,
    response: {
      200: ApiModel.postApiV1TeamsDeleteResponse200,
      401: ApiModel.postApiV1TeamsDeleteResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Delete a Team',
      description:
        "Removes a team. \n\nPermission required: `delete-team`\n\nThe deletion completes even if the team's main room no longer exists, for example after an interrupted deletion. In that case, the main room is skipped, the team is removed, and the team name becomes available again. You can retry an interrupted deletion with this endpoint.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.9.0   | Succeeds when the main room is missing. |\n| 3.13.0  | Added |",
      operationId: 'post-api-v1-teams.delete',
    },
  })
  .get('/api/v1/teams.autocomplete', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsAutocompleteQuery,
    headers: ApiModel.getApiV1TeamsAutocompleteHeaders,
    response: {
      200: ApiModel.getApiV1TeamsAutocompleteResponse200,
      401: ApiModel.getApiV1TeamsAutocompleteResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Autocomplete Team',
      description: 'List the teams whose names match a given pattern.',
      operationId: 'get-api-v1-teams.autocomplete',
    },
  })
  .post('/api/v1/teams.convertToChannel', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsConvertToChannelHeaders,
    body: ApiModel.postApiV1TeamsConvertToChannelBody,
    response: {
      200: ApiModel.postApiV1TeamsConvertToChannelResponse200,
      400: ApiModel.postApiV1TeamsConvertToChannelResponse400,
      401: ApiModel.postApiV1TeamsConvertToChannelResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Convert Team to Channel',
      description:
        "Convert a team to a channel. Permission required: `convert-team`\n\nThe team's main room loses its ABAC attributes in this operation. The removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If the team room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in the team room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nRooms that leave the team keep their attributes.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Converting a team to a channel removes the team room's ABAC attributes. |",
      operationId: 'post-api-v1-teams.convertToChannel',
    },
  })
  .post('/api/v1/teams.addRooms', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsAddRoomsHeaders,
    body: ApiModel.postApiV1TeamsAddRoomsBody,
    response: {
      200: ApiModel.postApiV1TeamsAddRoomsResponse200,
      400: ApiModel.postApiV1TeamsAddRoomsResponse400,
      401: ApiModel.postApiV1TeamsAddRoomsResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Add Rooms to a Team',
      description:
        'Add existing rooms to a team.\n\nPermission required: `move-room-to-team`\n\nRooms moved into the team lose their ABAC attributes. Each removal is recorded in the ABAC audit log as an `abac.object.attributes.removed` event for the room, with `reason` `api` and `change` `all-deleted`. If a room has attributes, you also need the `abac-management` and `manage-abac-admin-rooms` permissions or `edit-room-abac-attributes` in that room. Otherwise the request fails with `error-abac-not-authorized-to-modify-room` before anything changes.\nIf you are not a member of a private room in `rooms`, the request fails with `invalid-room` and no room is moved, even with administrator permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Moving a room into a team removes its ABAC attributes. |',
      operationId: 'post-api-v1-teams.addRooms',
    },
  })
  .post('/api/v1/teams.removeRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsRemoveRoomHeaders,
    body: ApiModel.postApiV1TeamsRemoveRoomBody,
    response: {
      200: ApiModel.postApiV1TeamsRemoveRoomResponse200,
      401: ApiModel.postApiV1TeamsRemoveRoomResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Remove Room from the Team',
      description:
        'Removes a room from a team. \n\nPermissions required: `remove-team-channel`, `view-all-team-channels`',
      operationId: 'post-api-v1-teams.removeRoom',
    },
  })
  .post('/api/v1/teams.updateRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1TeamsUpdateRoomHeaders,
    body: ApiModel.postApiV1TeamsUpdateRoomBody,
    response: {
      200: ApiModel.postApiV1TeamsUpdateRoomResponse200,
      401: ApiModel.postApiV1TeamsUpdateRoomResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'Update Room in a Team',
      description:
        'Updates a room from a team. \n\nPermissions required: `edit-team-channel`, `view-all-team-channels`',
      operationId: 'post-api-v1-teams.updateRoom',
    },
  })
  .get('/api/v1/teams.listRooms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsListRoomsQuery,
    headers: ApiModel.getApiV1TeamsListRoomsHeaders,
    response: {
      200: ApiModel.getApiV1TeamsListRoomsResponse200,
      401: ApiModel.getApiV1TeamsListRoomsResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List Rooms of a Team',
      description:
        'List all rooms in a team. Permissions required: `view-all-teams`, `view-all-team-channels`',
      operationId: 'get-api-v1-teams.listRooms',
    },
  })
  .get('/api/v1/teams.listRoomsOfUser', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsListRoomsOfUserQuery,
    headers: ApiModel.getApiV1TeamsListRoomsOfUserHeaders,
    response: {
      200: ApiModel.getApiV1TeamsListRoomsOfUserResponse200,
      401: ApiModel.getApiV1TeamsListRoomsOfUserResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List User Rooms of a Team',
      description:
        "Lists only the team's rooms that a particular user has joined.\n\nPermissions required: `view-all-teams`, `view-all-team-channels`",
      operationId: 'get-api-v1-teams.listRoomsOfUser',
    },
  })
  .get('/api/v1/teams.listChildren', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1TeamsListChildrenQuery,
    headers: ApiModel.getApiV1TeamsListChildrenHeaders,
    response: {
      200: ApiModel.getApiV1TeamsListChildrenResponse200,
      400: ApiModel.getApiV1TeamsListChildrenResponse400,
      401: ApiModel.getApiV1TeamsListChildrenResponse401,
    },
    detail: {
      tags: ['Teams'],
      summary: 'List Rooms and Discussions of a Team',
      description:
        "Lists a particular team's public rooms, discussions, and the rooms (public/private) a user is part of from the team's main room.\nCurrently, this endpoint returns the discussions from the parent team rooms only; discussions from sub-channels are not returned.",
      operationId: 'get-api-v1-teams.listChildren',
    },
  })
  .get('/api/v1/groups.online', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsOnlineQuery,
    headers: ApiModel.getApiV1GroupsOnlineHeaders,
    response: {
      200: ApiModel.getApiV1GroupsOnlineResponse200,
      400: ApiModel.getApiV1GroupsOnlineResponse400,
      401: ApiModel.getApiV1GroupsOnlineResponse401,
      403: ApiModel.getApiV1GroupsOnlineResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Online Users',
      description:
        'Lists all online users of a particular group (private channel). You will not be able to view the users if you are not a member of this private channel, unless you have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Made the `_id` parameter required. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 0.52.0  | Added       |\n|7.0.0   | Replaced `query` parameter with `_id` parameter       |        ',
      operationId: 'get-api-v1-groups.online',
    },
  })
  .get('/api/v1/groups.getIntegrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsGetIntegrationsQuery,
    headers: ApiModel.getApiV1GroupsGetIntegrationsHeaders,
    response: {
      200: ApiModel.getApiV1GroupsGetIntegrationsResponse200,
      400: ApiModel.getApiV1GroupsGetIntegrationsResponse400,
      401: ApiModel.getApiV1GroupsGetIntegrationsResponse401,
      403: ApiModel.getApiV1GroupsGetIntegrationsResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Integrations',
      description:
        "Retrieves the integrations that the group/channel has. At least one of the following integration permissions is required:\n* `manage-incoming-integrations`\n* `manage-own-incoming-integrations`\n* `manage-outgoing-integrations`\n* `manage-own-outgoing-integrations`\n\nIt will return the integrations based on the user's permission. \n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters. Returns `403` with `errorType: error-forbidden` instead of `400` when refused.       |\n| 1.1.0  | Separate permissions in incoming and outgoing. |\n| 0.49.0 | Added                                          |",
      operationId: 'get-api-v1-groups.getIntegrations',
    },
  })
  .post('/api/v1/groups.addAll', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsAddAllHeaders,
    body: ApiModel.postApiV1GroupsAddAllBody,
    response: {
      200: ApiModel.postApiV1GroupsAddAllResponse200,
      400: ApiModel.postApiV1GroupsAddAllResponse400,
      401: ApiModel.postApiV1GroupsAddAllResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add All Users to Group',
      description:
        'Add all workspace users to the private channel. You can do this if you are a member of the private channel or have admin permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.55.0  | Added       |',
      operationId: 'post-api-v1-groups.addAll',
    },
  })
  .post('/api/v1/groups.addLeader', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsAddLeaderHeaders,
    body: ApiModel.postApiV1GroupsAddLeaderBody,
    response: {
      200: ApiModel.postApiV1GroupsAddLeaderResponse200,
      400: ApiModel.postApiV1GroupsAddLeaderResponse400,
      401: ApiModel.postApiV1GroupsAddLeaderResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add Group Leader',
      description:
        "Assign the `leader` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required:  `set-leader` \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added.      |",
      operationId: 'post-api-v1-groups.addLeader',
    },
  })
  .post('/api/v1/groups.addModerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsAddModeratorHeaders,
    body: ApiModel.postApiV1GroupsAddModeratorBody,
    response: {
      200: ApiModel.postApiV1GroupsAddModeratorResponse200,
      400: ApiModel.postApiV1GroupsAddModeratorResponse400,
      401: ApiModel.postApiV1GroupsAddModeratorResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add Group Moderator',
      description:
        "Assign the `moderator` role to a user in a private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\nPermission required: `set-moderator`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
      operationId: 'post-api-v1-groups.addModerator',
    },
  })
  .post('/api/v1/groups.addOwner', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsAddOwnerHeaders,
    body: ApiModel.postApiV1GroupsAddOwnerBody,
    response: {
      200: ApiModel.postApiV1GroupsAddOwnerResponse200,
      400: ApiModel.postApiV1GroupsAddOwnerResponse400,
      401: ApiModel.postApiV1GroupsAddOwnerResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add Group Owner',
      description:
        "Assign `owner` role for a user in the current private channel. Learn more about roles from the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles in Rocket.Chat</a> document.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added.      |",
      operationId: 'post-api-v1-groups.addOwner',
    },
  })
  .post('/api/v1/groups.archive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsArchiveHeaders,
    body: ApiModel.postApiV1GroupsArchiveBody,
    response: {
      200: ApiModel.postApiV1GroupsArchiveResponse200,
      401: ApiModel.postApiV1GroupsArchiveResponse401,
      403: ApiModel.postApiV1GroupsArchiveResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Archive a Group',
      description:
        'Archive a private channel. You need the `archive-room` permission.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.archive',
    },
  })
  .post('/api/v1/groups.close', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsCloseHeaders,
    body: ApiModel.postApiV1GroupsCloseBody,
    response: {
      200: ApiModel.postApiV1GroupsCloseResponse200,
      400: ApiModel.postApiV1GroupsCloseResponse400,
      401: ApiModel.postApiV1GroupsCloseResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Close Group',
      description:
        "Hides the private channel from the list of channels in the workspace sidebar, only if you're part of the group. It will reappear when someone sends a new message. You can search for hidden channels using the workspace **Directory**.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
      operationId: 'post-api-v1-groups.close',
    },
  })
  .get('/api/v1/groups.counters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsCountersQuery,
    headers: ApiModel.getApiV1GroupsCountersHeaders,
    response: {
      200: ApiModel.getApiV1GroupsCountersResponse200,
      400: ApiModel.getApiV1GroupsCountersResponse400,
      401: ApiModel.getApiV1GroupsCountersResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Counters',
      description:
        'Get the private channel information for the authenticated user. \n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
      operationId: 'get-api-v1-groups.counters',
    },
  })
  .post('/api/v1/groups.create', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsCreateHeaders,
    body: ApiModel.postApiV1GroupsCreateBody,
    response: {
      200: ApiModel.postApiV1GroupsCreateResponse200,
      400: ApiModel.postApiV1GroupsCreateResponse400,
      401: ApiModel.postApiV1GroupsCreateResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Create Group',
      description:
        "Create a new private channel, optionally including specified users. Refer to the <a href='https://docs.rocket.chat/docs/channels' target='_blank'>Channels</a> documents for information on the available room options.\n\nThe following permissions are required:\n* `create-p`: This permission is required to create a private channel.\n* `create-team-group`: This permission is required if you want to create a private channel from an existing team.\n* `create-abac-managed-room`: This permission is required if you send `abacAttributes`.\n\nWhile **Enforce ABAC across all workspace rooms** is on, new private channels must be ABAC-managed and carry every attribute listed in **Attributes required in all ABAC rooms**.\n\n### Changelog\n| Version | Description                                                                                 |\n| ------- | ------------------------------------------------------------------------------------------- |\n| 9.0.0   | Added the `extraData.xmppFederated` parameter.                                              |\n| 9.0.0   | Added the `abacAttributes` parameter and the `skippedMembers` response field.               |\n| 8.8.0   | Added support for enforcing end-to-end encryption when creating private rooms.             |\n| 6.4.1   | Added `excludeSelf` param                                                                   |\n| 0.35.0  | Added                                                                                       |",
      operationId: 'post-api-v1-groups.create',
    },
  })
  .post('/api/v1/groups.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsDeleteHeaders,
    body: ApiModel.postApiV1GroupsDeleteBody,
    response: {
      200: ApiModel.postApiV1GroupsDeleteResponse200,
      401: ApiModel.postApiV1GroupsDeleteResponse401,
      403: ApiModel.postApiV1GroupsDeleteResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Delete Group',
      description:
        'Delete a private room.\n\nThe following permissions are required: \n* `delete-p`: To delete a private channel.\n* `delete-team-group`: To delete a private channel that is part of a team.\n\n### Changelog\n| Version | Description              |\n| ------- | ------------------------ |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.71.0  | Removed `group` property |\n| 0.49.0  | Added                    |',
      operationId: 'post-api-v1-groups.delete',
    },
  })
  .get('/api/v1/groups.history', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsHistoryQuery,
    headers: ApiModel.getApiV1GroupsHistoryHeaders,
    response: {
      200: ApiModel.getApiV1GroupsHistoryResponse200,
      400: ApiModel.getApiV1GroupsHistoryResponse400,
      401: ApiModel.getApiV1GroupsHistoryResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group History',
      description:
        'Retrieves the messages from a private channel you belong to.\n\n### Changelog\n| Version | Description             |\n| ------- | ----------------------- |\n| 0.75.0  | Added `offset` property |\n| 0.48.0  | Added                   |',
      operationId: 'get-api-v1-groups.history',
    },
  })
  .get('/api/v1/groups.info', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsInfoQuery,
    headers: ApiModel.getApiV1GroupsInfoHeaders,
    response: {
      200: ApiModel.getApiV1GroupsInfoResponse200,
      400: ApiModel.getApiV1GroupsInfoResponse400,
      401: ApiModel.getApiV1GroupsInfoResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Information',
      description:
        'Retrieves the information about a private channel you belong to.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'get-api-v1-groups.info',
    },
  })
  .post('/api/v1/groups.invite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsInviteHeaders,
    body: ApiModel.postApiV1GroupsInviteBody,
    response: {
      200: ApiModel.postApiV1GroupsInviteResponse200,
      400: ApiModel.postApiV1GroupsInviteResponse400,
      401: ApiModel.postApiV1GroupsInviteResponse401,
      403: ApiModel.postApiV1GroupsInviteResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Invite Users to Group',
      description:
        'Invite one user or bulk users to a private channel. Any of the following permissions are required:\n* `add-user-to-joined-room`: This permission is required if you want to add users to the channel that you have joined.\n* `add-user-to-any-p-room`: This permission is required to add users to any private channel.\n\nYou can identify the group by `roomId` or `roomName`, and the user(s) by `userId`, `username`, `userIds`, or `usernames`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.invite',
    },
  })
  .post('/api/v1/groups.kick', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsKickHeaders,
    body: ApiModel.postApiV1GroupsKickBody,
    response: {
      200: ApiModel.postApiV1GroupsKickResponse200,
      401: ApiModel.postApiV1GroupsKickResponse401,
      403: ApiModel.postApiV1GroupsKickResponse403,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove User from Group',
      description:
        'Remove a user from the private group/channel. Permission required: `kick-user-from-any-p-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Returns `403` with `errorType: error-forbidden` instead of `400` when the request is refused.       |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.kick',
    },
  })
  .post('/api/v1/groups.leave', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postGroupsLeaveHeaders,
    body: ApiModel.postGroupsLeaveBody,
    response: {
      200: ApiModel.postGroupsLeaveResponse200,
      400: ApiModel.postGroupsLeaveResponse400,
      401: ApiModel.postGroupsLeaveResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Leave Group',
      description:
        'Leave a private channel. Leave a private channel. If a group owner is leaving, they must set another owner before leaving the group. Permission required: `leave-p`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-groups.leave',
    },
  })
  .get('/api/v1/groups.listAll', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsListAllQuery,
    headers: ApiModel.getApiV1GroupsListAllHeaders,
    response: {
      200: ApiModel.getApiV1GroupsListAllResponse200,
      401: ApiModel.getApiV1GroupsListAllResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get List of User Groups',
      description:
        "Lists all the private groups/channels of the workspace.\n\nPermission required: `view-room-administration`\n\n### Changelog\n| Version | Description                    |\n| ------- | ------------------------------ |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.62.0  | Add 'query' parameter support. |\n| 0.59.0  | Added                          |",
      operationId: 'get-api-v1-groups.listAll',
    },
  })
  .get('/api/v1/groups.list', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsListQuery,
    headers: ApiModel.getApiV1GroupsListHeaders,
    response: {
      200: ApiModel.getApiV1GroupsListResponse200,
      401: ApiModel.getApiV1GroupsListResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Groups',
      description:
        'Lists all the private channels you are a member of.\n\n### Changelog\n| Version | Description                                  |\n| ------- | -------------------------------------------- |\n| 0.67.0  | Removed `query` parameter support.           |\n| 0.62.0  | Add `query` parameter support.               |\n| 0.49.0  | Count and offset query parameters supported. |\n| 0.33.0  | Added                                        |',
      operationId: 'get-api-v1-groups.list',
    },
  })
  .get('/api/v1/groups.members', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsMembersQuery,
    headers: ApiModel.getApiV1GroupsMembersHeaders,
    response: {
      200: ApiModel.getApiV1GroupsMembersResponse200,
      400: ApiModel.getApiV1GroupsMembersResponse400,
      401: ApiModel.getApiV1GroupsMembersResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'List Group Members',
      description:
        'Lists the members of a private group. \n\nPermission required if the room is broadcast.: `view-broadcast-member-list`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.59.0  | Added       |',
      operationId: 'get-api-v1-groups.members',
    },
  })
  .get('/api/v1/groups.messages', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsMessagesQuery,
    headers: ApiModel.getApiV1GroupsMessagesHeaders,
    response: {
      200: ApiModel.getApiV1GroupsMessagesResponse200,
      400: ApiModel.getApiV1GroupsMessagesResponse400,
      401: ApiModel.getApiV1GroupsMessagesResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Messages',
      description:
        'Lists all the messages in a private channel. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 7.0.0  | Added `mentionIds`, `starredIds`, `pinned` query parameters.|\n| 0.59.0  | Added       |',
      operationId: 'get-api-v1-groups.messages',
    },
  })
  .get('/api/v1/groups.moderators', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsModeratorsQuery,
    headers: ApiModel.getApiV1GroupsModeratorsHeaders,
    response: {
      200: ApiModel.getApiV1GroupsModeratorsResponse200,
      400: ApiModel.getApiV1GroupsModeratorsResponse400,
      401: ApiModel.getApiV1GroupsModeratorsResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Moderators',
      description:
        'Lists the moderators of a private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
      operationId: 'get-api-v1-groups.moderators',
    },
  })
  .post('/api/v1/groups.open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsOpenHeaders,
    body: ApiModel.postApiV1GroupsOpenBody,
    response: {
      200: ApiModel.postApiV1GroupsOpenResponse200,
      400: ApiModel.postApiV1GroupsOpenResponse400,
      401: ApiModel.postApiV1GroupsOpenResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Add Group to List',
      description:
        "Use this endpoint to add the private group/channel back to the list of rooms in the workspace sidebar, if you have used the <a href='https://developer.rocket.chat/apidocs/close-group' target='_blank'>groups.close</a> endpoint to remove the channel from the sidebar.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |",
      operationId: 'post-api-v1-groups.open',
    },
  })
  .post('/api/v1/groups.removeLeader', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsRemoveLeaderHeaders,
    body: ApiModel.postApiV1GroupsRemoveLeaderBody,
    response: {
      200: ApiModel.postApiV1GroupsRemoveLeaderResponse200,
      400: ApiModel.postApiV1GroupsRemoveLeaderResponse400,
      401: ApiModel.postApiV1GroupsRemoveLeaderResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove Group Leader',
      description:
        'Remove the `leader` role from a user in a private channel. \n\nPermission required: `set-leader`\n\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.58.0  | Added       |',
      operationId: 'post-api-v1-groups.removeLeader',
    },
  })
  .post('/api/v1/groups.removeModerator', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsRemoveModeratorHeaders,
    body: ApiModel.postApiV1GroupsRemoveModeratorBody,
    response: {
      200: ApiModel.postApiV1GroupsRemoveModeratorResponse200,
      400: ApiModel.postApiV1GroupsRemoveModeratorResponse400,
      401: ApiModel.postApiV1GroupsRemoveModeratorResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove Group Moderator',
      description:
        'Remove the `moderator` role from a user in a private channel. \n\nPermission required: `set-moderator`\n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |',
      operationId: 'post-api-v1-groups.removeModerator',
    },
  })
  .post('/api/v1/groups.removeOwner', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsRemoveOwnerHeaders,
    body: ApiModel.postApiV1GroupsRemoveOwnerBody,
    response: {
      200: ApiModel.postApiV1GroupsRemoveOwnerResponse200,
      400: ApiModel.postApiV1GroupsRemoveOwnerResponse400,
      401: ApiModel.postApiV1GroupsRemoveOwnerResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Remove Group Owner',
      description:
        'Remove the `owner` role from a user in a private channel. \n\nPermission required: `set-owner` \n\n### Changelog\n\n| Version | Description |\n| ------- | ----------- |\n| 0.49.4  | Added       |\n',
      operationId: 'post-api-v1-groups.removeOwner',
    },
  })
  .post('/api/v1/groups.rename', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsRenameHeaders,
    body: ApiModel.postApiV1GroupsRenameBody,
    response: {
      200: ApiModel.postApiV1GroupsRenameResponse200,
      400: ApiModel.postApiV1GroupsRenameResponse400,
      401: ApiModel.postApiV1GroupsRenameResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Rename Group',
      description:
        'Rename a private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.rename',
    },
  })
  .post('/api/v1/groups.setAnnouncement', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetAnnouncementHeaders,
    body: ApiModel.postApiV1GroupsSetAnnouncementBody,
    response: {
      200: ApiModel.postApiV1GroupsSetAnnouncementResponse200,
      401: ApiModel.postApiV1GroupsSetAnnouncementResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Announcement',
      description:
        'Set the private channel announcement. Announcements are displayed at the top of the rooms, under the header.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.70.0  | Added       |',
      operationId: 'post-api-v1-groups.setAnnouncement',
    },
  })
  .post('/api/v1/groups.setCustomFields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetCustomFieldsHeaders,
    body: ApiModel.postApiV1GroupsSetCustomFieldsBody,
    response: {
      200: ApiModel.postApiV1GroupsSetCustomFieldsResponse200,
      400: ApiModel.postApiV1GroupsSetCustomFieldsResponse400,
      401: ApiModel.postApiV1GroupsSetCustomFieldsResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Custom Fields',
      description:
        'Set custom fields for the private channel. These custom fields are not displayed on the workspace UI.\nPermission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.62.0  | Added       |',
      operationId: 'post-api-v1-groups.setCustomFields',
    },
  })
  .post('/api/v1/groups.setDescription', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetDescriptionHeaders,
    body: ApiModel.postApiV1GroupsSetDescriptionBody,
    response: {
      200: ApiModel.postApiV1GroupsSetDescriptionResponse200,
      400: ApiModel.postApiV1GroupsSetDescriptionResponse400,
      401: ApiModel.postApiV1GroupsSetDescriptionResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Description',
      description:
        'Set the description for the private channel. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setDescription',
    },
  })
  .post('/api/v1/groups.setPurpose', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetPurposeHeaders,
    body: ApiModel.postApiV1GroupsSetPurposeBody,
    response: {
      200: ApiModel.postApiV1GroupsSetPurposeResponse200,
      401: ApiModel.postApiV1GroupsSetPurposeResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Purpose',
      description:
        '(Obsolete) Sets the description for the group/channel (the same as `groups.setDescription`).\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setPurpose',
    },
  })
  .post('/api/v1/groups.setReadOnly', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetReadOnlyHeaders,
    body: ApiModel.postApiV1GroupsSetReadOnlyBody,
    response: {
      200: ApiModel.postApiV1GroupsSetReadOnlyResponse200,
      400: ApiModel.postApiV1GroupsSetReadOnlyResponse400,
      401: ApiModel.postApiV1GroupsSetReadOnlyResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group as Read Only',
      description:
        "Set or unset a private channel as <a href='https://docs.rocket.chat/docs/channels#readonly-channels' target='_blank'>read-only</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.49.0  | Added       |",
      operationId: 'post-api-v1-groups.setReadOnly',
    },
  })
  .post('/api/v1/groups.setTopic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetTopicHeaders,
    body: ApiModel.postApiV1GroupsSetTopicBody,
    response: {
      200: ApiModel.postApiV1GroupsSetTopicResponse200,
      400: ApiModel.postApiV1GroupsSetTopicResponse400,
      401: ApiModel.postApiV1GroupsSetTopicResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Topic',
      description:
        'Sets the topic for the private channel. The topic is displayed next to the room name in the header. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.setTopic',
    },
  })
  .post('/api/v1/groups.setType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetTypeHeaders,
    body: ApiModel.postApiV1GroupsSetTypeBody,
    response: {
      200: ApiModel.postApiV1GroupsSetTypeResponse200,
      400: ApiModel.postApiV1GroupsSetTypeResponse400,
      401: ApiModel.postApiV1GroupsSetTypeResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group Type',
      description:
        "Set the room type. The group type can be either `c` (public) or `p` (private). Any of the following permissions are required:\n* `create-c`: This permission is required if you are changing a private channel to a public channel.\n* `create-p`: This permission is required if you are changing a public channel to a private room.\n* `create-team-channel`: This permission is required if you are changing a team's private channel to a public channel.\n* `create-team-group`: This permission is required if you are changing a team's public channel to a private room.\n\nFor ABAC-managed private rooms, changing the type from `p` to `c` is rejected with `error-action-not-allowed`.\nWhen the type changes to `c` (public) and the group has ABAC attributes, all ABAC attributes on the group are cleared as part of the conversion.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.5.0   | Added ABAC behavior for `p` -> `c`: ABAC-managed private rooms are rejected, and successful conversions to public clear group ABAC attributes. |\n| 0.49.0  | Added       |",
      operationId: 'post-api-v1-groups.setType',
    },
  })
  .post('/api/v1/groups.unarchive', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsUnarchiveHeaders,
    body: ApiModel.postApiV1GroupsUnarchiveBody,
    response: {
      200: ApiModel.postApiV1GroupsUnarchiveResponse200,
      400: ApiModel.postApiV1GroupsUnarchiveResponse400,
      401: ApiModel.postApiV1GroupsUnarchiveResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Unarchive Group',
      description:
        'Unarchive a private channel. Permission required: `unarchive-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.48.0  | Added       |',
      operationId: 'post-api-v1-groups.unarchive',
    },
  })
  .get('/api/v1/groups.files', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsFilesQuery,
    headers: ApiModel.getApiV1GroupsFilesHeaders,
    response: {
      200: ApiModel.getApiV1GroupsFilesResponse200,
      400: ApiModel.getApiV1GroupsFilesResponse400,
      401: ApiModel.getApiV1GroupsFilesResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Get Group Files',
      description:
        'Get all media files shared in a private channel.  \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `fields` and `query` parameters.       |\n| 0.64.0  | Change userId to user object in response       |\n| 0.59.0  | Added                                          |',
      operationId: 'get-api-v1-groups.files',
    },
  })
  .post('/api/v1/groups.setEncrypted', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsSetEncryptedHeaders,
    body: ApiModel.postApiV1GroupsSetEncryptedBody,
    response: {
      200: ApiModel.postApiV1GroupsSetEncryptedResponse200,
      400: ApiModel.postApiV1GroupsSetEncryptedResponse400,
      401: ApiModel.postApiV1GroupsSetEncryptedResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Set Group as Encrypted',
      description:
        "Set a private channel as encrypted. Learn about <a href='https://docs.rocket.chat/v1/docs/end-to-end-encryption-user-guide' target='_blank'>end-to-end encryption here</a>. Permission required: `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |",
      operationId: 'post-api-v1-groups.setEncrypted',
    },
  })
  .post('/api/v1/groups.convertToTeam', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1GroupsConvertToTeamHeaders,
    body: ApiModel.postApiV1GroupsConvertToTeamBody,
    response: {
      200: ApiModel.postApiV1GroupsConvertToTeamResponse200,
      400: ApiModel.postApiV1GroupsConvertToTeamResponse400,
      401: ApiModel.postApiV1GroupsConvertToTeamResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'Convert a Group to Team',
      description:
        'Convert a private channel to a team. Permissions required: `create-team`, `edit-room`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 3.13.0  | Added       |',
      operationId: 'post-api-v1-groups.convertToTeam',
    },
  })
  .get('/api/v1/groups.roles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1GroupsRolesQuery,
    headers: ApiModel.getApiV1GroupsRolesHeaders,
    response: {
      200: ApiModel.getApiV1GroupsRolesResponse200,
      400: ApiModel.getApiV1GroupsRolesResponse400,
      401: ApiModel.getApiV1GroupsRolesResponse401,
    },
    detail: {
      tags: ['Groups'],
      summary: 'List Group Roles',
      description:
        'List all the roles of users in the private channel.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 0.65.0  | Added       |',
      operationId: 'get-api-v1-groups.roles',
    },
  })
  .get('/api/v1/directory', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1DirectoryQuery,
    headers: ApiModel.getApiV1DirectoryHeaders,
    response: {
      200: ApiModel.getApiV1DirectoryResponse200,
      401: ApiModel.getApiV1DirectoryResponse401,
    },
    detail: {
      tags: ['Directory'],
      summary: 'Directory',
      description:
        'Search workspace directory for users, channels and teams. \n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n|9.0.0   | Removed the `query` parameter.       |\n| 8.9.0   | Changed the rate limit to 100 requests every 100 seconds per client IP addres. |\n| 7.0.0   | Added `type`, `workspace` and `text` query parameters |\n| 1.0.0   | Added workspace query param |\n| 0.65.0  | Added Pagination fields: count, total, offset |\n| 0.64.0  | Added |',
      operationId: 'get-api-v1-directory',
    },
  })
  .post('/api/v1/rooms.open', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsOpenHeaders,
    body: ApiModel.postApiV1RoomsOpenBody,
    response: {
      200: ApiModel.postApiV1RoomsOpenResponse200,
      400: ApiModel.postApiV1RoomsOpenResponse400,
      401: ApiModel.postApiV1RoomsOpenResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Open a Room',
      description:
        'Marks a room as "open" for the user, i.e. removes it from the\nuser\'s list of hidden rooms and puts it back in the sidebar.',
      operationId: 'post-api-v1-rooms.open',
    },
  })
  .post('/api/v1/rooms.hide', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1RoomsHideHeaders,
    body: ApiModel.postApiV1RoomsHideBody,
    response: {
      200: ApiModel.postApiV1RoomsHideResponse200,
      400: ApiModel.postApiV1RoomsHideResponse400,
      401: ApiModel.postApiV1RoomsHideResponse401,
      403: ApiModel.postApiV1RoomsHideResponse403,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Hide Room',
      description:
        'Hide rooms without restrictions based on type. You can only hide a room if you have access to it.\n\n### Changelog\n\n| Version | Description                          |\n| ------- | ------------------------------------ |\n|9.0.0   | Returns `403` instead of `401` when the caller is not authorized.       |\n| 7.4.0   | Added                                |\n',
      operationId: 'post-api-v1-rooms.hide',
    },
  })
  .post('/api/v1/findOrCreateInvite', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1FindOrCreateInviteHeaders,
    body: ApiModel.postApiV1FindOrCreateInviteBody,
    response: {
      200: ApiModel.postApiV1FindOrCreateInviteResponse200,
      401: ApiModel.postApiV1FindOrCreateInviteResponse401,
    },
    detail: {
      tags: ['Room Invites'],
      summary: 'Find or Create Invite',
      description:
        'Creates or return an existing invite with the specified parameters. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
      operationId: 'post-api-v1-findOrCreateInvite',
    },
  })
  .get('/api/v1/rooms.roles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsRolesQuery,
    headers: ApiModel.getApiV1RoomsRolesHeaders,
    response: {
      200: ApiModel.getApiV1RoomsRolesResponse200,
      400: ApiModel.getApiV1RoomsRolesResponse400,
      401: ApiModel.getApiV1RoomsRolesResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Get Room Roles',
      description:
        "Get the list of roles in a specific room. This endpoint returns users with the `Owner`, `Leader`, and `Moderator` room roles. You can refer to the <a href='https://docs.rocket.chat/docs/roles-in-rocketchat' target='_blank'>Roles user guide</a> for more details on roles in Rocket.Chat.\n\n### Changelog\n| Version | Description                          |\n| ------- | ------------------------------------ |\n| 7.10.0   | Added                               |",
      operationId: 'get-api-v1-rooms.roles',
    },
  })
  .get('/api/v1/rooms.isMember', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsIsMemberQuery,
    headers: ApiModel.getApiV1RoomsIsMemberHeaders,
    response: {
      200: ApiModel.getApiV1RoomsIsMemberResponse200,
      400: ApiModel.getApiV1RoomsIsMemberResponse400,
      401: ApiModel.getApiV1RoomsIsMemberResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Check Room Member',
      description:
        'Use this endpoint to check whether or not a user is a member of a specific room. If the user is not a member of the room, an error response (`error-user-not-found`) is returned. You can only get the results for the rooms that you are a member of. Otherwise, you get a forbidden error response.',
      operationId: 'get-api-v1-rooms.isMember',
    },
  })
  .get('/api/v1/rooms.autocomplete.channelAndPrivate.withPagination', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationQuery,
    headers: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationHeaders,
    response: {
      200: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse200,
      400: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse400,
      401: ApiModel.getApiV1RoomsAutocompleteChannelAndPrivateWithPaginationResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Autocomplete Room Name With Pagination',
      description:
        'List the public and private rooms whose names match a given string, excluding discussions, DMs, and omnichannel rooms. The endpoint is valuable when performing search operations. It returns only rooms that the user belongs to. This endpoint includes pagination query parameters.',
      operationId: 'get-api-v1-rooms.autocomplete.channelAndPrivate.withPagination',
    },
  })
  .post('/api/v1/rooms.media/:rid', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1RoomsMediaParams,
    headers: ApiModel.postApiV1RoomsMediaHeaders,
    body: ApiModel.postApiV1RoomsMediaBody,
    response: { 200: ApiModel.postApiV1RoomsMediaResponse200 },
    detail: {
      tags: ['Rooms'],
      summary: 'Upload Media Files to a Room',
      description:
        "Only users who have access to send messages in a room can upload files there. \n\nYou can't upload any file that exceeds the configured [Maximum File Upload Size](https://docs.rocket.chat/docs/file-upload#general-file-upload-settings1).\n\nTo upload media files to a room, follow these steps:\n 1. Call this endpoint first. This endpoint uploads the file to the database and returns a file object with the file ID and URL data. Save the file ID, you will need this to send the file in the next step.\n 2. To send the file to a room, use the <a href='https://developer.rocket.chat/apidocs/check-uploaded-file' target='_blank'>Send Uploaded File to a Room</a> endpoint.\n\n The upload is temporary and expires 24 hours after this call. If you don't confirm it within that window, it is discarded and never appears in the room. ",
      operationId: 'post-api-v1-rooms.media',
    },
  })
  .post('/api/v1/rooms.mediaConfirm/:rid/:fileId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.postApiV1RoomsMediaConfirmRidFileIdParams,
    headers: ApiModel.postApiV1RoomsMediaConfirmRidFileIdHeaders,
    body: ApiModel.postApiV1RoomsMediaConfirmRidFileIdBody,
    response: {
      200: ApiModel.postApiV1RoomsMediaConfirmRidFileIdResponse200,
      400: ApiModel.postApiV1RoomsMediaConfirmRidFileIdResponse400,
      401: ApiModel.postApiV1RoomsMediaConfirmRidFileIdResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Send Uploaded File to a Room',
      description:
        "Use this endpoint to send an uploaded file to a room. You can use this endpoint only after calling the <a href='https://developer.rocket.chat/apidocs/upload-media-files-to-a-room' target='_blank'>Upload Media Files to a Room</a> endpoint and getting the file ID.\n\nCall it within 24 hours of the upload, using the same user account and room that uploaded the file. Otherwise, the request fails with `invalid-file`.",
      operationId: 'post-api-v1-rooms.mediaConfirm-rid-fileId',
    },
  })
  .post('/api/v1/uploads.delete', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1UploadsDeleteHeaders,
    body: ApiModel.postApiV1UploadsDeleteBody,
    response: {
      200: ApiModel.postApiV1UploadsDeleteResponse200,
      400: ApiModel.postApiV1UploadsDeleteResponse400,
      401: ApiModel.postApiV1UploadsDeleteResponse401,
    },
    detail: {
      tags: ['Rooms'],
      summary: 'Delete Uploaded File',
      description:
        "Delete a specific file uploaded to a room. The response includes the list of files that were successfully removed. It may include additional files such as image thumbnails. \n\nUsers can delete messages only in the following cases:\n * The **Allow Message Deleting** setting is enabled in the workspace's **<a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a>** settings.\n * If the `Block Message Deleting After (n) Minutes` message setting has a non-zero value, the `bypass-time-limit-edit-and-delete` permission is required to delete messages after the defined time limit.\n * In read-only rooms, the `post-readonly` permission is required to delete messages.\n * The `delete-own-message` permission is required to delete users' own messages.\n * The `delete-message` permission is required for users to delete messages from other users.\n \n ### Changelog\n | Version | Description |\n | ------- | ----------- |\n | 8.2.0   | Added       |",
      operationId: 'post-api-v1-uploads.delete',
    },
  })
  .get('/api/v1/listInvites', () => { throw new Error('Not implemented') }, {
    response: {
      200: ApiModel.getApiV1ListInvitesResponse200,
      401: ApiModel.getApiV1ListInvitesResponse401,
    },
    detail: {
      tags: ['Room Invites'],
      summary: 'List Invites',
      description:
        'Lists all of the invites on the workspace. \n\n<a href="https://docs.rocket.chat/docs/permissions" target="_blank">Permission</a> required: `create-invite-links`',
      operationId: 'get-api-v1-listInvites',
    },
  })
  .delete('/api/v1/removeInvite/:_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.deleteApiV1RemoveInviteIdParams,
    headers: ApiModel.deleteApiV1RemoveInviteIdHeaders,
    response: {
      200: ApiModel.deleteApiV1RemoveInviteIdResponse200,
      400: ApiModel.deleteApiV1RemoveInviteIdResponse400,
      401: ApiModel.deleteApiV1RemoveInviteIdResponse401,
    },
    detail: {
      tags: ['Room Invites'],
      summary: 'Delete Invite by ID',
      description:
        "Deletes an invite from the workspace.\r\n\r\n<a href='https://docs.rocket.chat/docs/permissions' target='_blank'>Permission</a> required: `create-invite-links`",
      operationId: 'delete-api-v1-removeInvite-_id',
    },
  })
  .post('/api/v1/useInviteToken', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postUseInviteTokenHeaders,
    body: ApiModel.postUseInviteTokenBody,
    response: {
      200: ApiModel.postUseInviteTokenResponse200,
      400: ApiModel.postUseInviteTokenResponse400,
      401: ApiModel.postUseInviteTokenResponse401,
    },
    detail: {
      tags: ['Room Invites'],
      summary: 'Use Invite Token',
      description:
        'Uses an invite token to join a channel or room.\n\nThis endpoint also checks whether the user is banned from the target room before\nallowing them to use the invite link. A banned user must be unbanned first\nbefore they can join via an invite token.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.4.0   | Added ban check — banned users can no longer join via invite token |',
      operationId: 'post-useInviteToken',
    },
  })
  .post('/api/v1/abac/rooms/:rid/attributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postAbacRoomsRidAttributesHeaders,
    body: ApiModel.postAbacRoomsRidAttributesBody,
    response: {
      200: ApiModel.postAbacRoomsRidAttributesResponse200,
      400: ApiModel.postAbacRoomsRidAttributesResponse400,
      401: ApiModel.postAbacRoomsRidAttributesResponse401,
      403: ApiModel.postAbacRoomsRidAttributesResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Replace room ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Replaces the full ABAC attribute set for a room.\n- Sets the complete set of ABAC attributes on the specified room by providing an attributes object that maps attribute keys to arrays of allowed values; any previously assigned attributes not included in the request are removed. Send an empty `attributes` object to remove every attribute from the room.\n- Requires the ABAC license and the global setting `ABAC_Enabled` to be turned on.\n- Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in the room. Administrators and room owners have `edit-room-abac-attributes` by default.\n- Users who edit through `edit-room-abac-attributes` have extra limits. With the local Policy Decision Point and **Restrict room creators and editors to attributes they hold** on (the default), they can only add values they hold. While **Enforce ABAC across all workspace rooms** is on and attributes are required, they cannot remove a required attribute or every attribute. These errors use the ABAC error contract: the key is in both `error` and `errorType`, and `details` lists the refused values or keys. ABAC administrators are not subject to these limits.\n- With **Restrict room creators and editors to attributes they hold** off, a room owner can add a value they do not hold. The owner then loses access to the room along with every other member who does not hold it.\n- Room members without `edit-room-abac-attributes` and users who are not room members receive a `403` error.\n- The change applies as soon as the request succeeds. Members who do not hold every value listed for each key are removed from the room, including the caller. To see who would lose access before saving, call `POST /api/v1/abac/rooms.evaluateMembership` with the room ID and the proposed attributes.\n- Errors outside the ABAC error contract, such as `error-abac-not-enabled`, `error-invalid-attribute-values` and `error-attribute-definition-not-found`, return only `error`, without `errorType`.\n- Adding attributes to a federated room or a discussion is refused for every user.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `edit-room-abac-attributes` room permission as an alternative to the ABAC administration permissions. An empty `attributes` object now clears the room. Federated rooms and discussions are refused. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'post-abac-rooms-rid-attributes',
    },
  })
  .delete('/api/v1/abac/rooms/:rid/attributes', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteAbacRoomsRidAttributesHeaders,
    response: {
      200: ApiModel.deleteAbacRoomsRidAttributesResponse200,
      400: ApiModel.deleteAbacRoomsRidAttributesResponse400,
      401: ApiModel.deleteAbacRoomsRidAttributesResponse401,
      403: ApiModel.deleteAbacRoomsRidAttributesResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Delete all ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Clears all ABAC attributes from a room.\n- Removes every ABAC attribute key and value currently assigned to the specified room, leaving it with no ABAC attributes configured.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions. This call does not require the global setting `ABAC_Enabled` to be on, so attributes can be cleared after disabling ABAC.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'delete-abac-rooms-rid-attributes',
    },
  })
  .put('/api/v1/abac/rooms/:rid/attributes/:key', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.putAbacRoomsRidAttributesKeyHeaders,
    body: ApiModel.putAbacRoomsRidAttributesKeyBody,
    response: {
      200: ApiModel.putAbacRoomsRidAttributesKeyResponse200,
      400: ApiModel.putAbacRoomsRidAttributesKeyResponse400,
      401: ApiModel.putAbacRoomsRidAttributesKeyResponse401,
      403: ApiModel.putAbacRoomsRidAttributesKeyResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Set room ABAC attribute values',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Sets the values of a single ABAC attribute on a room.\n- Replaces the existing values for the given attribute key on the specified room with the provided values array (or creates the attribute if it does not yet exist), enforcing the global attribute definition and ABAC validation rules. Other keys on the room are not changed.\n- Members who do not hold every value of the key are removed from the room as soon as the values are saved.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`. An empty `values` array returns `error-invalid-params`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'put-abac-rooms-rid-attributes-key',
    },
  })
  .post('/api/v1/abac/rooms/:rid/attributes/:key', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postAbacRoomsRidAttributesKeyHeaders,
    body: ApiModel.postAbacRoomsRidAttributesKeyBody,
    response: {
      200: ApiModel.postAbacRoomsRidAttributesKeyResponse200,
      400: ApiModel.postAbacRoomsRidAttributesKeyResponse400,
      401: ApiModel.postAbacRoomsRidAttributesKeyResponse401,
      403: ApiModel.postAbacRoomsRidAttributesKeyResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Add ABAC attribute key to room',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Adds a single ABAC attribute key to a room.\n- Creates a new ABAC attribute on the specified room for the given key, assigning it the provided values array; fails if the room already has this key or if the key/values are not allowed by the global attribute definition.\n- Members who do not hold the attribute are removed from the room as soon as the attribute is added, including the room owner and the administrator who made the call.\n- Default rooms and team default rooms can carry attributes. New users and team members are only added automatically to the attributed rooms they qualify for.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-rooms` permissions, and the global setting `ABAC_Enabled` to be turned on.\n- The `edit-room-abac-attributes` room permission does not grant access to this endpoint. Room owners who hold only that permission receive a `403` error. They can change a room\'s attributes with `POST /api/v1/abac/rooms/:rid/attributes`.\n- Errors such as `error-duplicate-attribute-key`, `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType` or `details`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Federated rooms and discussions are refused with `error-abac-federated-room-attributes` and `error-abac-discussion-room-attributes`. |\n| 9.0.0   | Default rooms can carry ABAC attributes. Removed the `error-cannot-convert-default-room-to-abac` error. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'post-abac-rooms-rid-attributes-key',
    },
  })
  .delete('/api/v1/abac/rooms/:rid/attributes/:key', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteAbacRoomsRidAttributesKeyHeaders,
    response: {
      200: ApiModel.deleteAbacRoomsRidAttributesKeyResponse200,
      400: ApiModel.deleteAbacRoomsRidAttributesKeyResponse400,
      401: ApiModel.deleteAbacRoomsRidAttributesKeyResponse401,
      403: ApiModel.deleteAbacRoomsRidAttributesKeyResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Delete room ABAC attribute key',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Removes a single ABAC attribute key from a room.\n- Deletes the specified attribute key and all its values from the room\'s ABAC configuration, leaving other attributes unchanged.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'delete-abac-rooms-rid-attributes-key',
    },
  })
  .get('/api/v1/abac/attributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAbacAttributesQuery,
    headers: ApiModel.getAbacAttributesHeaders,
    response: {
      200: ApiModel.getAbacAttributesResponse200,
      400: ApiModel.getAbacAttributesResponse400,
      401: ApiModel.getAbacAttributesResponse401,
      403: ApiModel.getAbacAttributesResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'List ABAC attribute definitions',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists all ABAC attribute definitions.\n- Returns a paginated list of attribute definitions (key and allowed values).\n- Supports optional filtering by attribute key or value, and pagination via offset and count query parameters.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'get-abac-attributes',
    },
  })
  .post('/api/v1/abac/attributes', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postAbacAttributesHeaders,
    body: ApiModel.postAbacAttributesBody,
    response: {
      200: ApiModel.postAbacAttributesResponse200,
      400: ApiModel.postAbacAttributesResponse400,
      401: ApiModel.postAbacAttributesResponse401,
      403: ApiModel.postAbacAttributesResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Create ABAC attribute definition',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Creates a new ABAC attribute definition.\n- Registers a global ABAC attribute by specifying its key and the list of allowed values, making it available for use on rooms and users.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'post-abac-attributes',
    },
  })
  .post('/api/v1/abac/users/sync', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postAbacUsersSyncHeaders,
    body: ApiModel.postAbacUsersSyncBody,
    response: {
      200: ApiModel.postAbacUsersSyncResponse200,
      400: ApiModel.postAbacUsersSyncResponse400,
      401: ApiModel.postAbacUsersSyncResponse401,
      403: ApiModel.postAbacUsersSyncResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Sync users ABAC attributes from LDAP',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Syncs ABAC attributes for specified users from LDAP.\n- Refreshes user ABAC attributes by reading current data from LDAP and applying the configured LDAP → ABAC attribute mapping.\n- Users can be identified by usernames, ids, emails, or ldapIds.\n- Requires the LDAP Enterprise and ABAC licenses, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'post-abac-users-sync',
    },
  })
  .get('/api/v1/abac/attributes/:_id', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAbacAttributesIdHeaders,
    response: {
      200: ApiModel.getAbacAttributesIdResponse200,
      400: ApiModel.getAbacAttributesIdResponse400,
      401: ApiModel.getAbacAttributesIdResponse401,
      403: ApiModel.getAbacAttributesIdResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Get ABAC attribute definition by ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Retrieves a single ABAC attribute definition by ID.\n- Returns the attribute key and its allowed values for the definition identified by `_id`.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'get-abac-attributes-:_id',
    },
  })
  .put('/api/v1/abac/attributes/:_id', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.putAbacAttributesIdHeaders,
    body: ApiModel.putAbacAttributesIdBody,
    response: {
      200: ApiModel.putAbacAttributesIdResponse200,
      400: ApiModel.putAbacAttributesIdResponse400,
      401: ApiModel.putAbacAttributesIdResponse401,
      403: ApiModel.putAbacAttributesIdResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Update ABAC attribute definition',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Updates an existing ABAC attribute definition.\n- Modifies the attribute identified by `_id`, allowing you to rename its key, change its list of allowed values, or both, subject to in-use and validation checks.\n- Requires the ABAC license, the `abac-management` and `manage-abac-admin-room-attributes` permissions, and the global setting `ABAC_Enabled` to be turned on.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'put-abac-attributes-:_id',
    },
  })
  .delete('/api/v1/abac/attributes/:_id', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.deleteAbacAttributesIdHeaders,
    response: {
      200: ApiModel.deleteAbacAttributesIdResponse200,
      400: ApiModel.deleteAbacAttributesIdResponse400,
      401: ApiModel.deleteAbacAttributesIdResponse401,
      403: ApiModel.deleteAbacAttributesIdResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Delete ABAC attribute definition by ID',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Deletes an ABAC attribute definition by ID.\n- Removes the attribute definition identified by `_id`. The delete fails if the attribute is currently in use, for example assigned to any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'delete-abac-attributes-:_id',
    },
  })
  .get('/api/v1/abac/attributes/:key/is-in-use', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAbacAttributesKeyIsInUseHeaders,
    response: {
      200: ApiModel.getAbacAttributesKeyIsInUseResponse200,
      401: ApiModel.getAbacAttributesKeyIsInUseResponse401,
      403: ApiModel.getAbacAttributesKeyIsInUseResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Check if ABAC attribute is in use',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Checks whether an ABAC attribute definition is currently used by any room.\n- Requires the `abac-management` and `manage-abac-admin-room-attributes` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-room-attributes` granular permission requirement. |',
      operationId: 'get-abac-attributes-:key-is-in-use',
    },
  })
  .get('/api/v1/abac/attributes.listKeys', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getApiV1AbacAttributesListKeysHeaders,
    response: {
      200: ApiModel.getApiV1AbacAttributesListKeysResponse200,
      401: ApiModel.getApiV1AbacAttributesListKeysResponse401,
      403: ApiModel.getApiV1AbacAttributesListKeysResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'List ABAC Attribute Keys',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the attribute keys in the active attribute store, sorted alphabetically. Use the returned keys as the values of the **Attributes required in all ABAC rooms** setting (`ABAC_Required_Attributes`), which applies while **Enforce ABAC across all workspace rooms** is on.\n\nEach item has a `key` and a `label`. Both hold the attribute key.\n\nPermission required: `manage-abac-admin-settings`\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'get-api-v1-abac-attributes.listKeys',
    },
  })
  .get('/api/v1/abac/attributes.listAssignable', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1AbacAttributesListAssignableQuery,
    headers: ApiModel.getApiV1AbacAttributesListAssignableHeaders,
    response: {
      200: ApiModel.getApiV1AbacAttributesListAssignableResponse200,
      400: ApiModel.getApiV1AbacAttributesListAssignableResponse400,
      401: ApiModel.getApiV1AbacAttributesListAssignableResponse401,
      403: ApiModel.getApiV1AbacAttributesListAssignableResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'List Assignable ABAC Attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nLists the ABAC attributes and values the caller can assign, sorted by key. ABAC must be enabled.\n\n* Without `rid`, the list covers a new ABAC-managed private room or team. Permission required: `create-abac-managed-room`.\n* With `rid`, the list covers the attributes of that existing room. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room.\n\nWith the local attribute store, the list contains every attribute definition. When **Restrict room creators and editors to attributes they hold** is on, it is limited to the values the caller holds plus, with `rid`, the values the room already has. ABAC administrators editing an existing room and users with `bypass-abac-store-validation` are not limited. With an external attribute store such as Virtru, the list contains the caller\'s entitlements.\n\n`requiredKeys` lists the attribute keys every ABAC room must carry while **Enforce ABAC across all workspace rooms** is on. It is empty otherwise.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'get-api-v1-abac-attributes.listAssignable',
    },
  })
  .get('/api/v1/abac/rooms', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAbacRoomsQuery,
    headers: ApiModel.getAbacRoomsHeaders,
    response: {
      200: ApiModel.getAbacRoomsResponse200,
      400: ApiModel.getAbacRoomsResponse400,
      401: ApiModel.getAbacRoomsResponse401,
      403: ApiModel.getAbacRoomsResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'List rooms with ABAC attributes',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists rooms with ABAC attributes.\n- Returns a paginated list of rooms that have ABAC attributes configured, with optional filtering by room name, attribute key, or attribute value using the `filter` and `filterType` query parameters.\n- Requires the `abac-management` and `manage-abac-admin-rooms` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-rooms` granular permission requirement. |',
      operationId: 'get-abac-rooms',
    },
  })
  .post('/api/v1/abac/rooms.evaluateMembership', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1AbacRoomsEvaluateMembershipHeaders,
    body: ApiModel.postApiV1AbacRoomsEvaluateMembershipBody,
    response: {
      200: ApiModel.postApiV1AbacRoomsEvaluateMembershipResponse200,
      400: ApiModel.postApiV1AbacRoomsEvaluateMembershipResponse400,
      401: ApiModel.postApiV1AbacRoomsEvaluateMembershipResponse401,
      403: ApiModel.postApiV1AbacRoomsEvaluateMembershipResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Evaluate ABAC Room Membership',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nPreviews which users would be admitted to a private room with the given ABAC attributes, without saving anything. ABAC must be enabled. The request body takes one of two forms:\n\n* **New room**: send `members` and `attributes` (and optionally `excludeSelf`) to preview who would be added when creating an ABAC-managed private room or team. The response sorts the named users into `compliant`, `nonCompliant` and `inconclusive`, and returns the caller\'s own verdict in `creator`. If the caller does not meet the attributes and `excludeSelf` is not `true`, the request fails with `error-abac-creator-not-admitted`. Permission required: `create-abac-managed-room`. The named users, plus the caller unless `excludeSelf` is `true`, cannot exceed the **API_User_Limit** setting.\n* **Existing room**: send `rid` and the proposed `attributes` to preview which current members keep or lose access if the room\'s attributes change. Results are paginated with the `after` cursor and can be narrowed with `filter` and `group`. Each member has a `verdict`. On the first page, `editor` holds the caller\'s own verdict when the caller is a member. Permissions required: `abac-management` and `manage-abac-admin-rooms`, or `edit-room-abac-attributes` in that room. Room members without that permission and users who are not room members receive a `403` error.\n\nA member is `compliant` only if they hold every value listed for each key. The existing room form does not accept `count` or `offset` in the body (`error-invalid-params`), and ignores them as query parameters.\n\nSuccessful new room previews are recorded in the ABAC audit log as an `abac.membership.evaluated` event. Existing room previews and failed requests are not recorded. The endpoint is rate limited to 20 requests every 10 seconds, except for users with the `abac-management` and `manage-abac-admin-rooms` permissions.\n\nABAC errors such as `error-abac-not-enabled` use the ABAC error contract: the key is returned in both `error` and `errorType`, and `details` names the attribute or cause at fault when there is one. `error-room-not-found` and `error-invalid-attribute-values` return only `error`, without `errorType`.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added |',
      operationId: 'post-api-v1-abac-rooms.evaluateMembership',
    },
  })
  .get('/api/v1/abac/audit', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getAbacAuditQuery,
    headers: ApiModel.getAbacAuditHeaders,
    response: {
      200: ApiModel.getAbacAuditResponse200,
      400: ApiModel.getAbacAuditResponse400,
      401: ApiModel.getAbacAuditResponse401,
      403: ApiModel.getAbacAuditResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'List ABAC audit events',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\n- Lists ABAC audit events.\n- Returns a paginated audit log of ABAC-related actions (attribute changes, room attribute changes/removals, ABAC actions, and membership previews), filterable by time range (`start`, `end`) and optional `actor`, with optional sorting.\n- Membership previews are recorded only for successful new room previews from `POST /api/v1/abac/rooms.evaluateMembership`. Existing room previews and failed requests are not recorded.\n- Requires the ABAC and Auditing licenses, the `abac-management` and `view-abac-admin-audit` permissions.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 9.0.0   | Added the `abac.membership.evaluated` event, recorded by `POST /api/v1/abac/rooms.evaluateMembership`. |\n| 8.0.0   | Added |\n| 8.5.0   | Added the `view-abac-admin-audit` granular permission requirement. |',
      operationId: 'get-abac-audit',
    },
  })
  .get('/api/v1/abac/pdp/health', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.getAbacPdpHealthHeaders,
    response: {
      200: ApiModel.getAbacPdpHealthResponse200,
      400: ApiModel.getAbacPdpHealthResponse400,
      401: ApiModel.getAbacPdpHealthResponse401,
      403: ApiModel.getAbacPdpHealthResponse403,
    },
    detail: {
      tags: ['ABAC'],
      summary: 'Get PDP Health Status',
      description:
        '<div style="text-align: center; margin: 1rem 0 1rem 0;"><img src="https://raw.githubusercontent.com/RocketChat/Rocket.Chat-Open-API/main/images/Defense.svg" alt="Defense" style="display: block; margin: auto"></div>\n\nChecks the health and availability of the configured Policy Decision Point (PDP)\nfor Attribute-Based Access Control (ABAC).\n\nThis endpoint is used by administrators to verify that the external PDP service\nis operational and properly configured. It includes rate limiting to prevent abuse.\n\nPermissions required: `abac-management` and `manage-abac-admin-settings`.\n\n### Changelog\n| Version | Description |\n|---------|--------|\n| 8.0.0   | Added |\n| 8.5.0   | Added the `manage-abac-admin-settings` granular permission requirement. |\n| 8.4.0   | Added endpoint to check external PDP health status |',
      operationId: 'get-abac-pdp-health',
    },
  })
  .get('/api/v1/subscriptions.get', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SubscriptionsGetQuery,
    headers: ApiModel.getApiV1SubscriptionsGetHeaders,
    response: {
      200: ApiModel.getApiV1SubscriptionsGetResponse200,
      401: ApiModel.getApiV1SubscriptionsGetResponse401,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get All Subscriptions',
      description:
        "Get the room notification subscription details and the latest updates. Note that the unread counter value depends on your settings in the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.60.0            | Added       |",
      operationId: 'get-api-v1-subscriptions.get',
    },
  })
  .get('/api/v1/subscriptions.getOne', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiV1SubscriptionsGetOneQuery,
    headers: ApiModel.getApiV1SubscriptionsGetOneHeaders,
    response: {
      200: ApiModel.getApiV1SubscriptionsGetOneResponse200,
      400: ApiModel.getApiV1SubscriptionsGetOneResponse400,
      401: ApiModel.getApiV1SubscriptionsGetOneResponse401,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Get Subscription Room',
      description:
        "Get the notification subscription details for a specific room. Note that the unread counter value depends on your settings at the **Manage** > **Workspace** > <a href='https://docs.rocket.chat/docs/general' target='_blank'>**General**</a> section.\n\n### Changelog\n| Version      | Description | \n| ---------------- | ------------|\n|8.8.0             | Added the `threadDrafts` field |\n|0.63.0            | Added       |",
      operationId: 'get-api-v1-subscriptions.getOne',
    },
  })
  .post('/api/v1/subscriptions.read', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SubscriptionsReadHeaders,
    body: ApiModel.postApiV1SubscriptionsReadBody,
    response: {
      200: ApiModel.postApiV1SubscriptionsReadResponse200,
      400: ApiModel.postApiV1SubscriptionsReadResponse400,
      401: ApiModel.postApiV1SubscriptionsReadResponse401,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Mark Channel as Read',
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.11.0            | `roomId` can be used as argument instead of `rid`.       |\n|0.61.0            | Added       |',
      operationId: 'post-api-v1-subscriptions.read',
    },
  })
  .post('/api/v1/subscriptions.unread', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.postApiV1SubscriptionsUnreadHeaders,
    body: ApiModel.postApiV1SubscriptionsUnreadBody,
    response: {
      200: ApiModel.postApiV1SubscriptionsUnreadResponse200,
      400: ApiModel.postApiV1SubscriptionsUnreadResponse400,
      401: ApiModel.postApiV1SubscriptionsUnreadResponse401,
    },
    detail: {
      tags: ['Subscriptions'],
      summary: 'Mark Channel as Unread',
      description:
        'Mark messages as unread by room ID or from a message. \n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.65.0            | Added       |',
      operationId: 'post-api-v1-subscriptions.unread',
    },
  })
