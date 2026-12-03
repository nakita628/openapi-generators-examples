import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the channel.'),
        'members?': type('string[]').describe(
          'An array of the users to be added to the channel when it is created.',
        ),
        'readOnly?': type('boolean').describe(
          'Set if the channel is read only or not. It is `false` by default.',
        ),
        'excludeSelf?': type('boolean').describe(
          'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
        ),
        'customFields?': type({}).describe(
          "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
        ),
        'extraData?': type({
          'broadcast?': type('boolean').describe('Whether the channel should be a broadcast room.'),
          'encrypted?': type('boolean').describe('Whether the channel should be encrypted.'),
          'teamId?': type('string').describe(
            'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
          ),
          'topic?': type('string').describe('The topic of the channel.'),
          'federated?': type('boolean').describe(
            'Whether the channel should be federated (Matrix federation).',
          ),
          '+': 'reject',
        }).describe(
          "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addAll',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's ID."),
        'activeUsersOnly?': type('boolean').describe(
          'Add only active users. It is `false` by default.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addLeader',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The ID of the user to be made leader.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addModerator',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The user ID that you want to set as the moderator.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addOwner',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        userId: type('string').describe('The user ID that you want to set as the channel owner.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.anonymousread',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.archive',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ roomId: type('string').describe('The channel ID that you want to archive.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.close',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID that you want to close from your list.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.counters',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe(
          'Enter the room ID. This parameter is required if no `roomName` is provided.',
        ),
        'roomName?': type('string').describe(
          'Enter the room name. This parameter is required if no `roomId` is provided.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.files',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'typeGroup?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.history',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'latest?': 'string',
        'oldest?': 'string',
        'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'showThreadMessages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.info',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.invite',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe(
          "The channel's ID. This parameter is required if no `roomName` is provided.",
        ),
        'roomName?': type('string').describe(
          "The channel's name. This parameter is required if no `roomId` is provided.",
        ),
        'userId?': type('string').describe(
          'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
        ),
        'userIds?': type('string[]').describe(
          'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
        ),
        'username?': type('string').describe(
          'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
        ),
        'user?': type('string').describe(
          'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
        ),
        'usernames?': type('string[]').describe(
          'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.join',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        'joinCode?': type('string').describe(
          "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.kick',
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe('The id of the user to be removed.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.leave',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ 'roomId?': type('string').describe('The channel ID that you want to leave.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list.joined',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.members',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.messages',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mentionIds?': 'string',
        'starredIds?': 'string',
        'pinned?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.moderators',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.online',
    sValidator('query', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.open',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ roomId: type('string').describe("The channel's ID.") })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeLeader',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeModerator',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeOwner',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        userId: type('string').describe("The user's id"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.rename',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's ID."),
        name: type('string').describe(
          'The new name of the channel. It can not be the same as the current name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.roles',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        announcement: type('string').describe('The announcement to set for the channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setCustomFields',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
        ),
        customFields: type({ 'organization?': 'string' }).describe(
          'The custom fields to set for the channel.',
        ),
        organization: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDefault',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        default: type('boolean').describe('Boolean of whether the room is default or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDescription',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        description: type('string').describe('The description to set for the channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setJoinCode',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's ID."),
        joinCode: type('string').describe(
          'The join code that will be required for any user to join this channel.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setPurpose',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        purpose: type('string').describe('The description to set for the channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setReadOnly',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The channel ID.'),
        readOnly: type('boolean').describe('Boolean of whether the room is read-only or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setTopic',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's ID."),
        topic: type('string').describe("The channel's topic"),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setType',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
        ),
        type: type('string').describe(
          "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.unarchive',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ 'roomId?': type('string').describe('The channel ID that you want to unarchive.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getIntegrations',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.convertToTeam',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type('unknown | unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveNotification',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The channel's id"),
        notifications: type({
          'desktopNotifications?': type('string').describe(
            'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
          ),
          'disableNotifications?': type('string').describe(
            "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
          ),
          'emailNotifications?': type('string').describe(
            'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
          ),
          'audioNotificationValue?': type('string').describe(
            'The value for audio notification sound.',
          ),
          'desktopNotificationDuration?': type('string').describe(
            'The value for desktop notification duration.',
          ),
          'audioNotifications?': type('string').describe(
            'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          ),
          'unreadAlert?': type('string').describe(
            'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          ),
          'hideUnreadStatus?': type('string').describe(
            'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
          ),
          'mobilePushNotifications?': type('string').describe(
            'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
          ),
        }).describe('The object that contains the following parameters.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveDraft',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe('The room ID.'),
        draft: type('string').describe('The draft text. Send an empty string to clear the draft.'),
        'tmid?': type('string')
          .and(/^[^.$]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .describe(
            "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
          ),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms',
    sValidator(
      'query',
      type({
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room ID.'),
        latest: type('string').describe('The end of time range of messages.'),
        oldest: type('string').describe('The start of the time range of messages.'),
        'inclusive?': type('boolean').describe(
          'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
        ),
        'excludePinned?': type('boolean').describe(
          'Whether pinned messages should be deleted. By default, the value is false.',
        ),
        'filesOnly?': type('boolean').describe(
          'Whether to only delete files and keep messages intact. By default, the value is false.',
        ),
        'users?': type('string[]').describe(
          'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
        ),
        'limit?': type('number.integer').describe(
          'The amount of messages to prune. By default, the value is 0 (all).',
        ),
        'ignoreDiscussion?': type('boolean').describe(
          "If true, discussions aren't pruned. By default, the value is false.",
        ),
        'ignoreDiscussionOrigin?': type('boolean').describe(
          'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
        ),
        'ignoreThreads?': type('boolean').describe(
          "If true, threads aren't pruned. By default, the value is false.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.history',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'count?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'previous?': 'string',
        'next?': 'string',
        'aroundId?': 'string',
        'lastSeen?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'showThreadMessages?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.info',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    sValidator(
      'query',
      type({
        'roomName?': 'string',
        'roomId?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.get',
    sValidator('query', type({ 'updatedSince?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.join',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(
        type({
          roomId: type('string').describe(
            'The ID of the room to join. Provide either `roomId` or `roomName`.',
          ),
          'joinCode?': type('string').describe(
            "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
          ),
          '+': 'reject',
        }),
      ).or(
        type({
          roomName: type('string').describe(
            'The name of the room to join. Provide either `roomId` or `roomName`.',
          ),
          'joinCode?': type('string').describe(
            "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
          ),
          '+': 'reject',
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.leave',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ 'roomId?': type('string').describe('The room ID that you want to leave.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ roomId: type('string').describe('The room ID that you want to delete.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.favorite',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
        ),
        favorite: type('boolean').describe('A boolean to mark the room as favourite or not.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    sValidator('query', type({ name: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    sValidator('query', type({ selector: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    sValidator('query', type({ selector: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    sValidator('query', type({ rid: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room ID.'),
        'roomName?': type('string').describe('The name of the room.'),
        'roomDescription?': type('string').describe('The description of the room.'),
        'roomAvatar?': type('string').describe('The base64 image.'),
        'featured?': type('boolean').describe('Whether the room is featured or not.'),
        'roomTopic?': type('string').describe('The topic of the room.'),
        'roomAnnouncement?': type('string').describe('The announcement of the room.'),
        'roomCustomFields?': type({}).describe('An object of the custom fields of the room.'),
        'roomType?': type('string').describe(
          'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
        ),
        'readOnly?': type('boolean').describe('Whether the room is read-only or not.'),
        'reactWhenReadOnly?': type('boolean').describe(
          'Whether users can react when the room is read-only.',
        ),
        'systemMessages?': type('string[]').describe('The system messages that the room supports.'),
        'default?': type('boolean').describe('Whether the room is the default room or not.'),
        'joinCode?': type('string').describe('The join code of the room.'),
        'streamingOptions?': type({}).describe('The streaming options of the room.'),
        'retentionEnabled?': type('boolean').describe(
          'Whether retention is enabled for the room or not.',
        ),
        'retentionMaxAge?': type('string').describe(
          'The maximum age (in days) of messages to be retained in the room.',
        ),
        'retentionExcludePinned?': type('boolean').describe(
          'Whether to exclude pinned messages from retention or not.',
        ),
        'retentionFilesOnly?': type('boolean').describe(
          'Whether to retain only files in the room or not.',
        ),
        'retentionIgnoreThreads?': type('boolean').describe(
          'Whether to ignore threads when retaining messages or not.',
        ),
        'retentionOverrideGlobal?': type('boolean').describe(
          'Whether to override the global retention settings for the room or not.',
        ),
        'encrypted?': type('boolean').describe('Whether the room is encrypted or not.'),
        'favorite?': type({}).describe(
          'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
        ),
        'sidepanel?': type({
          'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
        }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.nameExists',
    sValidator('query', type({ roomName: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room Id.'),
        action: type('string').describe('It can either be archive or otherwise unarchived.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.export',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room ID.'),
        type: type('string').describe(
          'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
        ),
        'dateFrom?': type('string').describe(
          'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
        ),
        'dateTo?': type('string').describe(
          'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
        ),
        'format?': type('string').describe(
          'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
        ),
        'toUsers?': type('string[]').describe(
          'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
        ),
        'toEmails?': type('string[]').describe(
          'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
        ),
        'messages?': type('string[]').describe(
          'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
        ),
        'subject?': type('string').describe(
          'The subject of the email. It is required if `type` is `email`. ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.muteUser',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
        ),
        roomId: type('string').describe('The room ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        userId: type('string').describe(
          'The user that you want to unmute. Alternatively, use the `username` parameter.',
        ),
        roomId: type('string').describe('The room ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        prid: type('string').describe('Parent room ID of the discussion.'),
        t_name: type('string').describe('Discussion name.'),
        'users?': type('string[]').describe(
          'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
        ),
        'pmid?': type('string').describe(
          'Parent message ID (if the discussion comes from a message).',
        ),
        'reply?': type('string').describe('The reply of the discussion.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.images',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'startingFromId?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit/rooms.members',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'filter?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'roomName?': 'string',
        'filter?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The team name.'),
        type: type('0 | 1').describe(
          'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
        ),
        'members?': type('string[]').describe(
          'The user IDs to add to the team when it is created.',
        ),
        'room?': type({
          'id?': type('string').describe(
            "The ID of an existing room to use as the team's main room.",
          ),
          'readOnly?': 'boolean',
        }),
        'sidepanel?': type({
          'items?': type('string[]').describe('The options are `discussions` and `channels`.'),
        }).describe("List the team's channels or discussions to be displayed in the sidepanel."),
        'owner?': type('string').describe('Set the owner of the team.'),
        'abacAttributes?': type({ '[string]': 'string[]' }).describe(
          'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listAll',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.list',
    sValidator(
      'query',
      type({
        'sort?': 'unknown',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.info',
    sValidator('query', type({ 'teamId?': 'string', 'teamName?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.update',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe('The team ID.'),
        data: type({ 'name?': 'string', 'type?': 'number.integer' }).describe(
          'The new team name and type (0 - public, 1 - private).',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addMembers',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        members: type(
          type({
            'userId?': 'string',
            'roles?': type('string[]').describe(
              "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
            ),
          }),
        )
          .array()
          .describe('The users (IDs and roles) to add to the team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateMember',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        member: type({
          'userId?': type('string').describe('Enter the user ID.'),
          'roles?': type('unknown[]').describe(
            "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
          ),
        }).describe('The users (IDs and roles) to add or update in the team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.members',
    sValidator(
      'query',
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        'name?': 'string',
        'username?': 'string',
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.leave',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        rooms: type('string[]').describe('The team room IDs to remove the user from.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeMember',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        userId: type('string').describe('The user ID to remove from the team.'),
        'rooms?': type('string[]').describe(
          'The rooms (IDs) from which the user should be removed.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'teamName?': type('string').describe(
          'Enter the team name. This parameter is required if `teamId` is not provided.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID. This parameter is required if `teamName` is not provided.',
        ),
        'roomsToRemove?': type('string[]').describe('The room IDs to delete along with the team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.autocomplete',
    sValidator('query', type({ name: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.convertToChannel',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe('The team ID that you want to convert to a channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addRooms',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        teamId: type('string').describe(
          "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        ),
        rooms: type('string[]').describe('The IDs of the rooms to be added to the team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeRoom',
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    sValidator(
      'json',
      type({
        'teamName?': type('string').describe(
          'Enter the team name. This parameter is required if `teamId` is not provided.',
        ),
        'teamId?': type('string').describe(
          'Enter the team ID. This parameter is required if `teamName` is not provided.',
        ),
        'roomId?': type('string').describe('The room ID to be removed from the team.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateRoom',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The room ID that you want to update.'),
        isDefault: type('boolean').describe('Sets the room as auto-join (true) or not (false).'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRooms',
    sValidator(
      'query',
      type({
        'teamId?': 'string',
        'teamName?': 'string',
        'type?': 'string',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    sValidator(
      'query',
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        userId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listChildren',
    sValidator(
      'query',
      type({
        'teamName?': 'string',
        'teamId?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'filter?': 'string',
        'type?': 'string',
        'roomId?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.online',
    sValidator('query', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.getIntegrations',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addAll',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        'activeUsersOnly?': type('boolean').describe('Add only active users to the room.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addLeader',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The groups's (private channel) ID."),
        userId: type('string').describe("The user's ID."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addModerator',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("The groups's (private channel) ID."),
        userId: type('string').describe("The user's ID."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addOwner',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe("Enter the group's (private channel) ID."),
        userId: type('string').describe("Enter the user's ID."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.archive',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.close',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe(
          "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.counters',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string', 'userId?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.create',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        name: type('string').describe('The name of the new private group.'),
        'readOnly?': type('boolean').describe(
          'Set if the private channel is read-only or not. The default value is false.',
        ),
        'members?': type('string[]').describe(
          'The users to add to the private channel when it is created.',
        ),
        'excludeSelf?': type('boolean').describe(
          'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
        ),
        'customFields?': type({}).describe(
          'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
        ),
        'abacAttributes?': type({ '[string]': 'string[]' }).describe(
          'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
        ),
        'extraData?': type({
          'broadcast?': type('boolean').describe(
            'Whether the group should be a broadcast group. False by default.',
          ),
          'encrypted?': type('boolean').describe(
            'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
          ),
          'teamId?': type('string').describe(
            'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
          ),
          'xmppFederated?': type('boolean').describe(
            "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
          ),
        }).describe(
          'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe(
          "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        'roomName?': type('string').describe(
          'Enter the room name. This parameter is required if no `roomId` is provided.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.history',
    sValidator(
      'query',
      type({
        roomId: 'string',
        'latest?': 'string',
        'oldest?': 'string',
        'inclusive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'unreads?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.info',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    sValidator('header', type({ 'x-user-id': 'string', 'x-auth-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.invite',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'roomId?': type('string').describe(
          "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        'roomName?': type('string').describe(
          'The group name. This parameter is required if no `roomId` is provided.',
        ),
        'userId?': type('string').describe(
          'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
        ),
        'username?': type('string').describe(
          'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
        ),
        'userIds?': type('string[]').describe(
          'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
        ),
        'usernames?': type('string[]').describe(
          'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.kick',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          'Enter the private room ID from which you want to remove the user.',
        ),
        userId: type('string').describe('Enter the user ID that you want to remove.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.leave',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ 'roomId?': type('string').describe('The group ID that you want to leave.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.listAll',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.list',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.members',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'filter?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.messages',
    sValidator(
      'query',
      type({
        'roomId?': 'string',
        'roomName?': 'string',
        'sort?': 'unknown',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'mentionIds?': 'string',
        'starredIds?': 'string',
        'pinned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.moderators',
    sValidator('query', type({ 'roomId?': 'string', 'roomName?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.open',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeLeader',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe('The user ID.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeModerator',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe(
          'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeOwner',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        userId: type('string').describe('The ID of the user to be removed as owner '),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.rename',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        name: type('string').describe(
          'The new name of the private group. It can not be the same as another or the existing name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setAnnouncement',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        announcement: type('string').describe('The announcement to set for the private group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setCustomFields',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        customFields: type({}).describe('The custom fields to set for the private group.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setDescription',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        description: type('string').describe('Enter a description for the private channel.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setPurpose',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe('The private group ID.'),
        purpose: type('string').describe('The group purpose'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setReadOnly',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        readOnly: type('boolean').describe('Boolean to represent the group read-only status'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setTopic',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        topic: type('string').describe("Enter the group's topic."),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setType',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        ),
        type: type('string').describe('Enter the group type.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.unarchive',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({ roomId: type('string').describe('The room ID that you want to unarchive.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.files',
    sValidator(
      'query',
      type({
        'roomName?': 'string',
        'roomId?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        'typeGroup?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setEncrypted',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        encrypted: type('boolean').describe('Whether or not to encrypt the room.'),
        roomId: type('string').describe(
          'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.convertToTeam',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        roomId: type('string').describe(
          'Enter the private channel that you want to convert to a private team.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.roles',
    sValidator('query', type({ roomId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      type({
        'text?': 'string',
        'type?': 'string',
        'workspace?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.open',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ roomId: type('string').describe('The ID of the room to open.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.hide',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'roomId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/findOrCreateInvite',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        rid: type('string').describe('The room ID that the invite is being created for.'),
        days: type('number.integer').describe(
          'The number of days that the invite will be valid for. Send `0` for unlimited.',
        ),
        maxUses: type('number.integer').describe(
          'The number of times that the invite can be used. Send `0` for unlimited.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.roles',
    sValidator('query', type({ rid: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.isMember',
    sValidator('query', type({ roomId: 'string', userId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    sValidator(
      'query',
      type({
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': 'unknown',
        selector: 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.media/:rid',
    sValidator('param', type({ rid: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'form',
      type({
        file: type('File').describe('The file to upload.'),
        'content?': type('string').describe(
          'A JSON-encoded object containing additional metadata for the uploaded file.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    sValidator('param', type({ rid: 'string', fileId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'description?': type('string').describe('Enter a file description.'),
        'fileName?': type('string').describe('Overrides the file name stored during upload.'),
        'fileContent?': type({}).describe('Overrides the file content stored during upload.'),
        'emoji?': type('string').describe(
          'The emoji you enter will be displayed as the avatar when the message is sent.',
        ),
        'groupable?': type('boolean').describe('Whether or not multiple messages can be grouped.'),
        'msg?': type('string').describe('Enter a message to be sent with the file.'),
        'tmid?': type('string').describe(
          'If you want to send the file to a thread, enter the thread ID here.',
        ),
        'avatar?': type('string').describe(
          'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
        ),
        'alias?': type('string').describe(
          'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
        ),
        'customFields?': type('string').describe(
          "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploads.delete',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        fileId: type('string').describe(
          "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/listInvites', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/removeInvite/:_id',
    sValidator('param', type({ _id: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/useInviteToken',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ token: type('string').describe('The invite token to use.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'attributes?': type({ '[string]': 'string[]' }).describe(
          'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'values?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'values?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'key?': 'string',
        'values?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/attributes',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ 'key?': 'string', 'values?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/users/sync',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'usernames?': 'string[]',
        'ids?': 'string[]',
        'emails?': 'string[]',
        'ldapIds?': 'string[]',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator('json', type({ key: 'string', values: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    sValidator('query', type({ 'rid?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/rooms',
    sValidator(
      'query',
      type({
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'filter?': 'string',
        'filterType?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type({
        'members?': type('string[]').describe(
          'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
        ),
        'excludeSelf?': type('boolean').describe(
          'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
        ),
        'rid?': type('string').describe(
          'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
        ),
        attributes: type({ '[string]': 'string[]' }).describe(
          'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
        ),
        'filter?': type('string').describe(
          'Existing room form only. Text to search members by. Matches the username or the name.',
        ),
        'group?': type("'loses' | 'retains'").describe(
          'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
        ),
        'after?': type({ '_id?': 'string', 'username?': 'string' }).describe(
          'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/audit',
    sValidator(
      'query',
      type({
        'start?': 'string',
        'end?': 'string',
        'actor?': 'string',
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort?': 'string',
      }),
    ),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/pdp/health',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.get',
    sValidator('query', type({ 'updatedSince?': 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.getOne',
    sValidator('query', type({ roomId: 'string' })),
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.read',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(type({ roomId: type('string').describe('The room ID.'), 'readThreads?': 'boolean' })).or(
        type({ rid: type('string').describe('The room ID.'), 'readThreads?': 'boolean' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.unread',
    sValidator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    sValidator(
      'json',
      type(type({ roomId: type('string').describe('The room ID.') })).or(
        type({
          firstUnreadMessage: type({
            '_id?': type('string').describe('The message ID.'),
            ' _id': 'unknown',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
