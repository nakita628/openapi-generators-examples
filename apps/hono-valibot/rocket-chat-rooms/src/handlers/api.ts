import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The name of the channel.')),
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of the users to be added to the channel when it is created.'),
          ),
        ),
        readOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Set if the channel is read only or not. It is `false` by default.'),
          ),
        ),
        excludeSelf: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
            ),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
            ),
          ),
        ),
        extraData: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                broadcast: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be a broadcast room.'),
                ),
                encrypted: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be encrypted.'),
                ),
                teamId: v.pipe(
                  v.string(),
                  v.description(
                    'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
                  ),
                ),
                topic: v.pipe(v.string(), v.description('The topic of the channel.')),
                federated: v.pipe(
                  v.boolean(),
                  v.description('Whether the channel should be federated (Matrix federation).'),
                ),
              }),
            ),
            v.description(
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addAll',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        activeUsersOnly: v.optional(
          v.pipe(v.boolean(), v.description('Add only active users. It is `false` by default.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addLeader',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(v.string(), v.description('The ID of the user to be made leader.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addModerator',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(
          v.string(),
          v.description('The user ID that you want to set as the moderator.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addOwner',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        userId: v.pipe(
          v.string(),
          v.description('The user ID that you want to set as the channel owner.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.anonymousread',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.archive',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID that you want to archive.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.close',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The channel ID that you want to close from your list.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.counters',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          userId: v.pipe(v.string(), v.metadata({ examples: ['RtycPC29hqLJfT9xj'] })),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            ),
            v.metadata({ examples: ['general'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.files',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          typeGroup: v.string(),
          name: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.history',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          latest: v.string(),
          oldest: v.string(),
          inclusive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          showThreadMessages: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          unreads: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.info',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.invite',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            ),
            v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              "The channel's name. This parameter is required if no `roomId` is provided.",
            ),
            v.metadata({ examples: ['general'] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          userIds: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            ),
            v.metadata({ examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          user: v.pipe(
            v.string(),
            v.description(
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            ),
            v.metadata({ examples: [['john.doe', 'jane.doe']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.join',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        joinCode: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.kick',
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description('The id of the user to be removed.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.leave',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The channel ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list.joined',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.members',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          status: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.metadata({ examples: ["['online', 'away']"] }),
          ),
          filter: v.pipe(v.string(), v.metadata({ examples: ['my-nickname'] })),
          sort: v.any(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.messages',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        mentionIds: v.optional(v.string()),
        starredIds: v.optional(v.string()),
        pinned: v.optional(v.string()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.moderators',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.online',
    sValidator(
      'query',
      v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['5HmCfpoB7jp2uibTC'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.open',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ roomId: v.pipe(v.string(), v.description("The channel's ID.")) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeLeader',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeModerator',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeOwner',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        userId: v.pipe(v.string(), v.description("The user's id")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.rename',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        name: v.pipe(
          v.string(),
          v.description('The new name of the channel. It can not be the same as the current name.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.roles',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        announcement: v.pipe(v.string(), v.description('The announcement to set for the channel.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setCustomFields',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.looseObject({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
            ),
          ),
          customFields: v.pipe(
            v.partial(v.object({ organization: v.string() })),
            v.description('The custom fields to set for the channel.'),
          ),
        }),
        v.check((input) => ['organization'].every((key) => key in input)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDefault',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        default: v.pipe(
          v.boolean(),
          v.description('Boolean of whether the room is default or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDescription',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        description: v.pipe(v.string(), v.description('The description to set for the channel.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setJoinCode',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        joinCode: v.pipe(
          v.string(),
          v.description('The join code that will be required for any user to join this channel.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setPurpose',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        purpose: v.pipe(v.string(), v.description('The description to set for the channel.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setReadOnly',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The channel ID.')),
        readOnly: v.pipe(
          v.boolean(),
          v.description('Boolean of whether the room is read-only or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setTopic',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's ID.")),
        topic: v.pipe(v.string(), v.description("The channel's topic")),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setType',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.unarchive',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The channel ID that you want to unarchive.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getIntegrations',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.convertToTeam',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.union([v.any(), v.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveNotification',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description("The channel's id")),
        notifications: v.pipe(
          v.partial(
            v.object({
              desktopNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              disableNotifications: v.pipe(
                v.string(),
                v.description(
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
                ),
              ),
              emailNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              audioNotificationValue: v.pipe(
                v.string(),
                v.description('The value for audio notification sound.'),
              ),
              desktopNotificationDuration: v.pipe(
                v.string(),
                v.description('The value for desktop notification duration.'),
              ),
              audioNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              unreadAlert: v.pipe(
                v.string(),
                v.description(
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
              hideUnreadStatus: v.pipe(
                v.string(),
                v.description(
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
                ),
              ),
              mobilePushNotifications: v.pipe(
                v.string(),
                v.description(
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
                ),
              ),
            }),
          ),
          v.description('The object that contains the following parameters.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveDraft',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.strictObject({
        rid: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('The room ID.')),
        draft: v.pipe(
          v.string(),
          v.description('The draft text. Send an empty string to clear the draft.'),
        ),
        tmid: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[^.$]+$/), v.minCodePoints(1)),
            v.description(
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms',
    sValidator(
      'query',
      v.partial(
        v.object({
          types: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          filter: v.string(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID.')),
        latest: v.pipe(v.string(), v.description('The end of time range of messages.')),
        oldest: v.pipe(v.string(), v.description('The start of the time range of messages.')),
        inclusive: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
            ),
          ),
        ),
        excludePinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether pinned messages should be deleted. By default, the value is false.',
            ),
          ),
        ),
        filesOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether to only delete files and keep messages intact. By default, the value is false.',
            ),
          ),
        ),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
            ),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The amount of messages to prune. By default, the value is 0 (all).'),
          ),
        ),
        ignoreDiscussion: v.pipe(
          v.optional(v.boolean(), false),
          v.description("If true, discussions aren't pruned. By default, the value is false."),
        ),
        ignoreDiscussionOrigin: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
          ),
        ),
        ignoreThreads: v.pipe(
          v.optional(v.boolean(), false),
          v.description("If true, threads aren't pruned. By default, the value is false."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.history',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        count: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
        previous: v.optional(v.string()),
        next: v.optional(v.string()),
        aroundId: v.optional(v.string()),
        lastSeen: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        showThreadMessages: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.info',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomName: v.string(),
          roomId: v.string(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.get',
    sValidator('query', v.partial(v.object({ updatedSince: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.join',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.strictObject({
          roomId: v.pipe(
            v.string(),
            v.description('The ID of the room to join. Provide either `roomId` or `roomName`.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          joinCode: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              ),
              v.metadata({ examples: ['1234'] }),
            ),
          ),
        }),
        v.strictObject({
          roomName: v.pipe(
            v.string(),
            v.description('The name of the room to join. Provide either `roomId` or `roomName`.'),
            v.metadata({ examples: ['general'] }),
          ),
          joinCode: v.optional(
            v.pipe(
              v.string(),
              v.description(
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              ),
              v.metadata({ examples: ['1234'] }),
            ),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.leave',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The room ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room ID that you want to delete.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.favorite',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          ),
        ),
        favorite: v.pipe(
          v.boolean(),
          v.description('A boolean to mark the room as favourite or not.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    sValidator('query', v.object({ name: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    sValidator(
      'query',
      v.object({ selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"ran"}'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    sValidator(
      'query',
      v.object({ selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"ran"}'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    sValidator('query', v.object({ rid: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        roomName: v.optional(v.pipe(v.string(), v.description('The name of the room.'))),
        roomDescription: v.optional(
          v.pipe(v.string(), v.description('The description of the room.')),
        ),
        roomAvatar: v.optional(v.pipe(v.string(), v.description('The base64 image.'))),
        featured: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is featured or not.')),
        ),
        roomTopic: v.optional(v.pipe(v.string(), v.description('The topic of the room.'))),
        roomAnnouncement: v.optional(
          v.pipe(v.string(), v.description('The announcement of the room.')),
        ),
        roomCustomFields: v.optional(
          v.pipe(v.object({}), v.description('An object of the custom fields of the room.')),
        ),
        roomType: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
            ),
          ),
        ),
        readOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is read-only or not.')),
        ),
        reactWhenReadOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether users can react when the room is read-only.')),
        ),
        systemMessages: v.optional(
          v.pipe(v.array(v.string()), v.description('The system messages that the room supports.')),
        ),
        default: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is the default room or not.')),
        ),
        joinCode: v.optional(v.pipe(v.string(), v.description('The join code of the room.'))),
        streamingOptions: v.optional(
          v.pipe(v.object({}), v.description('The streaming options of the room.')),
        ),
        retentionEnabled: v.optional(
          v.pipe(v.boolean(), v.description('Whether retention is enabled for the room or not.')),
        ),
        retentionMaxAge: v.optional(
          v.pipe(
            v.string(),
            v.description('The maximum age (in days) of messages to be retained in the room.'),
          ),
        ),
        retentionExcludePinned: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to exclude pinned messages from retention or not.'),
          ),
        ),
        retentionFilesOnly: v.optional(
          v.pipe(v.boolean(), v.description('Whether to retain only files in the room or not.')),
        ),
        retentionIgnoreThreads: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to ignore threads when retaining messages or not.'),
          ),
        ),
        retentionOverrideGlobal: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether to override the global retention settings for the room or not.'),
          ),
        ),
        encrypted: v.optional(
          v.pipe(v.boolean(), v.description('Whether the room is encrypted or not.')),
        ),
        favorite: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
            ),
          ),
        ),
        sidepanel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['["discussions", "channels"]'] })),
                  ),
                  v.description('The options are `discussions` and `channels`.'),
                ),
              }),
            ),
            v.description(
              "List the team's channels or discussions to be displayed in the sidepanel.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.nameExists',
    sValidator('query', v.object({ roomName: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room Id.')),
        action: v.pipe(
          v.string(),
          v.description('It can either be archive or otherwise unarchived.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.export',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID.')),
        type: v.pipe(
          v.string(),
          v.description(
            'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          ),
        ),
        dateFrom: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
            ),
          ),
        ),
        dateTo: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
            ),
          ),
        ),
        format: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
            ),
          ),
        ),
        toUsers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
            ),
          ),
        ),
        toEmails: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
            ),
          ),
        ),
        messages: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
            ),
          ),
        ),
        subject: v.optional(
          v.pipe(
            v.string(),
            v.description('The subject of the email. It is required if `type` is `email`. '),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.muteUser',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
          ),
          v.metadata({ examples: ['CkCPNfjfhiwWLqC'] }),
        ),
        roomId: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        userId: v.pipe(
          v.string(),
          v.description(
            'The user that you want to unmute. Alternatively, use the `username` parameter.',
          ),
          v.metadata({ examples: ['CkCPNfjfhiwWLqC'] }),
        ),
        roomId: v.pipe(
          v.string(),
          v.description('The room ID.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        prid: v.pipe(v.string(), v.description('Parent room ID of the discussion.')),
        t_name: v.pipe(v.string(), v.description('Discussion name.')),
        users: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
            ),
          ),
        ),
        pmid: v.optional(
          v.pipe(
            v.string(),
            v.description('Parent message ID (if the discussion comes from a message).'),
          ),
        ),
        reply: v.optional(v.pipe(v.string(), v.description('The reply of the discussion.'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.images',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['6630e42b72f069422b1022c1'] })),
        startingFromId: v.optional(v.string()),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit/rooms.members',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        filter: v.optional(v.string()),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        roomName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['test-team'] }))),
        filter: v.optional(v.pipe(v.string(), v.metadata({ examples: ['user'] }))),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.string()),
        status: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(v.string(), v.description('The team name.')),
        type: v.pipe(
          v.union([v.literal(0), v.literal(1)]),
          v.description(
            'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The user IDs to add to the team when it is created.'),
          ),
        ),
        room: v.optional(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description("The ID of an existing room to use as the team's main room."),
              ),
              readOnly: v.boolean(),
            }),
          ),
        ),
        sidepanel: v.optional(
          v.pipe(
            v.partial(
              v.object({
                items: v.pipe(
                  v.array(
                    v.pipe(v.string(), v.metadata({ examples: ['["discussions", "channels"]'] })),
                  ),
                  v.description('The options are `discussions` and `channels`.'),
                ),
              }),
            ),
            v.description(
              "List the team's channels or discussions to be displayed in the sidepanel.",
            ),
          ),
        ),
        owner: v.optional(v.pipe(v.string(), v.description('Set the owner of the team.'))),
        abacAttributes: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            ),
            v.metadata({ examples: [{ clearance: ['secret'] }] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listAll',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          sort: v.any(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.info',
    sValidator('query', v.partial(v.object({ teamId: v.string(), teamName: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.update',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(v.string(), v.description('The team ID.')),
        data: v.pipe(
          v.partial(v.object({ name: v.string(), type: v.pipe(v.number(), v.integer()) })),
          v.description('The new team name and type (0 - public, 1 - private).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addMembers',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        members: v.pipe(
          v.array(
            v.partial(
              v.object({
                userId: v.string(),
                roles: v.pipe(
                  v.array(v.string()),
                  v.description(
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                  ),
                ),
              }),
            ),
          ),
          v.description('The users (IDs and roles) to add to the team.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateMember',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        member: v.pipe(
          v.partial(
            v.object({
              userId: v.pipe(v.string(), v.description('Enter the user ID.')),
              roles: v.pipe(
                v.array(v.any()),
                v.description(
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
                ),
              ),
            }),
          ),
          v.description('The users (IDs and roles) to add or update in the team.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.members',
    sValidator(
      'query',
      v.partial(
        v.object({
          teamName: v.string(),
          teamId: v.string(),
          name: v.string(),
          username: v.string(),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.leave',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        rooms: v.pipe(
          v.array(v.string()),
          v.description('The team room IDs to remove the user from.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeMember',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        userId: v.pipe(v.string(), v.description('The user ID to remove from the team.')),
        rooms: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The rooms (IDs) from which the user should be removed.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          teamName: v.pipe(
            v.string(),
            v.description(
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            ),
          ),
          teamId: v.pipe(
            v.string(),
            v.description(
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            ),
          ),
          roomsToRemove: v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['8dugqGhuRvCBLdZft'] }))),
            v.description('The room IDs to delete along with the team.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.autocomplete',
    sValidator('query', v.object({ name: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.convertToChannel',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description('The team ID that you want to convert to a channel.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addRooms',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        teamId: v.pipe(
          v.string(),
          v.description(
            "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          ),
        ),
        rooms: v.pipe(
          v.array(v.string()),
          v.description('The IDs of the rooms to be added to the team.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeRoom',
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          teamName: v.pipe(
            v.string(),
            v.description(
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            ),
            v.metadata({ examples: ['team01'] }),
          ),
          teamId: v.pipe(
            v.string(),
            v.description(
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            ),
            v.metadata({ examples: ['d8eiFT9fIwfs'] }),
          ),
          roomId: v.pipe(
            v.string(),
            v.description('The room ID to be removed from the team.'),
            v.metadata({ examples: ['8dugqGhuRvCBLdZft'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateRoom',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The room ID that you want to update.')),
        isDefault: v.pipe(
          v.boolean(),
          v.description('Sets the room as auto-join (true) or not (false).'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRooms',
    sValidator(
      'query',
      v.partial(
        v.object({
          teamId: v.string(),
          teamName: v.string(),
          type: v.string(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    sValidator(
      'query',
      v.object({
        teamName: v.optional(v.string()),
        teamId: v.optional(v.string()),
        userId: v.string(),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listChildren',
    sValidator(
      'query',
      v.partial(
        v.object({
          teamName: v.string(),
          teamId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          filter: v.string(),
          type: v.string(),
          roomId: v.pipe(v.string(), v.metadata({ examples: ['66c82d78237405fc05fc1eef'] })),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.online',
    sValidator(
      'query',
      v.object({ _id: v.pipe(v.string(), v.metadata({ examples: ['5HmCfpoB7jp2uibTC'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.getIntegrations',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['6731de043b74d3c57d334d0c'] })),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addAll',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
        ),
        activeUsersOnly: v.optional(
          v.pipe(v.boolean(), v.description('Add only active users to the room.')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addLeader',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("The groups's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("The user's ID."),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addModerator',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("The groups's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("The user's ID."),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addOwner',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description("Enter the group's (private channel) ID."),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description("Enter the user's ID."),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.archive',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.close',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.counters',
    sValidator(
      'query',
      v.partial(v.object({ roomId: v.string(), roomName: v.string(), userId: v.string() })),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.create',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('The name of the new private group.'),
          v.metadata({ examples: ['groupname'] }),
        ),
        readOnly: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Set if the private channel is read-only or not. The default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        members: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['rocket.cat'] }))),
            v.description('The users to add to the private channel when it is created.'),
          ),
        ),
        excludeSelf: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        customFields: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
            ),
          ),
        ),
        abacAttributes: v.optional(
          v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            ),
            v.metadata({ examples: [{ clearance: ['secret'] }] }),
          ),
        ),
        extraData: v.optional(
          v.pipe(
            v.partial(
              v.object({
                broadcast: v.pipe(
                  v.boolean(),
                  v.description('Whether the group should be a broadcast group. False by default.'),
                ),
                encrypted: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
                  ),
                ),
                teamId: v.pipe(
                  v.string(),
                  v.description(
                    'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
                  ),
                ),
                xmppFederated: v.pipe(
                  v.boolean(),
                  v.description(
                    "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
            v.description(
              'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description(
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            ),
            v.metadata({ examples: ['private-abc'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.history',
    sValidator(
      'query',
      v.object({
        roomId: v.string(),
        latest: v.optional(v.string()),
        oldest: v.optional(v.string()),
        inclusive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        unreads: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.info',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    sValidator('header', v.object({ 'x-user-id': v.string(), 'x-auth-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.invite',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description(
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            ),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
          roomName: v.pipe(
            v.string(),
            v.description('The group name. This parameter is required if no `roomId` is provided.'),
            v.metadata({ examples: ['private-abc'] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description(
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            ),
            v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description(
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            ),
            v.metadata({ examples: ['john.doe'] }),
          ),
          userIds: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            ),
            v.metadata({ examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']] }),
          ),
          usernames: v.pipe(
            v.array(v.string()),
            v.description(
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            ),
            v.metadata({ examples: [['john.doe', 'jane.doe']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.kick',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the private room ID from which you want to remove the user.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('Enter the user ID that you want to remove.'),
          v.metadata({ examples: ['nSYqWzZ4GsKTX4dyK'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.leave',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The group ID that you want to leave.'),
            v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.listAll',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.list',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.members',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          status: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          filter: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.messages',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomId: v.string(),
          roomName: v.string(),
          sort: v.any(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          mentionIds: v.string(),
          starredIds: v.string(),
          pinned: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.moderators',
    sValidator('query', v.partial(v.object({ roomId: v.string(), roomName: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.open',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeLeader',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The user ID.'),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeModerator',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description(
            'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
          ),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeOwner',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user to be removed as owner '),
          v.metadata({ examples: ['oCHkav5Zf6vmpu2W2'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.rename',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The new name of the private group. It can not be the same as another or the existing name.',
          ),
          v.metadata({ examples: ['newname'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setAnnouncement',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        announcement: v.pipe(
          v.string(),
          v.description('The announcement to set for the private group.'),
          v.metadata({ examples: ['Test announcement'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setCustomFields',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['euzoT67Gx6nXcn66M'] }),
        ),
        customFields: v.pipe(
          v.object({}),
          v.description('The custom fields to set for the private group.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setDescription',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        description: v.pipe(
          v.string(),
          v.description('Enter a description for the private channel.'),
          v.metadata({ examples: ['Test description'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setPurpose',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(v.string(), v.description('The private group ID.')),
        purpose: v.pipe(v.string(), v.description('The group purpose')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setReadOnly',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMei5LbX'] }),
        ),
        readOnly: v.pipe(
          v.boolean(),
          v.description('Boolean to represent the group read-only status'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setTopic',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
        topic: v.pipe(
          v.string(),
          v.description("Enter the group's topic."),
          v.metadata({ examples: ['QA discussions'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setType',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description(
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          ),
        ),
        type: v.pipe(v.string(), v.description('Enter the group type.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.unarchive',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('The room ID that you want to unarchive.'),
          v.metadata({ examples: ['ByehQjC44FwMeiLbX'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.files',
    sValidator(
      'query',
      v.partial(
        v.object({
          roomName: v.string(),
          roomId: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
          typeGroup: v.string(),
          name: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setEncrypted',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        encrypted: v.pipe(v.boolean(), v.description('Whether or not to encrypt the room.')),
        roomId: v.pipe(
          v.string(),
          v.description(
            'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.convertToTeam',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        roomId: v.pipe(
          v.string(),
          v.description('Enter the private channel that you want to convert to a private team.'),
          v.metadata({ examples: ['JZ8Y2dLfYhsg323Rf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.roles',
    sValidator(
      'query',
      v.object({
        roomId: v.pipe(v.string(), v.metadata({ examples: ['67ade8ef57422a89b02e2ce3'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      v.partial(
        v.object({
          text: v.string(),
          type: v.string(),
          workspace: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          sort: v.any(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.open',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ roomId: v.pipe(v.string(), v.description('The ID of the room to open.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.hide',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ roomId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/findOrCreateInvite',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        rid: v.pipe(v.string(), v.description('The room ID that the invite is being created for.')),
        days: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'The number of days that the invite will be valid for. Send `0` for unlimited.',
          ),
        ),
        maxUses: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The number of times that the invite can be used. Send `0` for unlimited.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.roles',
    sValidator(
      'query',
      v.object({ rid: v.pipe(v.string(), v.metadata({ examples: ['658282732dd9f928ad989e98'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.isMember',
    sValidator('query', v.object({ roomId: v.string(), userId: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    sValidator(
      'query',
      v.object({
        count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        sort: v.optional(v.any()),
        selector: v.pipe(v.string(), v.metadata({ examples: ['{"name":"api"}'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.media/:rid',
    sValidator(
      'param',
      v.object({ rid: v.pipe(v.string(), v.metadata({ examples: ['674eca3e43725ce31dd9a2e8'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'form',
      v.object({
        file: v.pipe(v.file(), v.description('The file to upload.')),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'A JSON-encoded object containing additional metadata for the uploaded file.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    sValidator(
      'param',
      v.object({
        rid: v.pipe(v.string(), v.metadata({ examples: ['66cd971f6fcbb8e8b3cf8e69'] })),
        fileId: v.pipe(v.string(), v.metadata({ examples: ['69424442ddfe6ceaf280f93f'] })),
      }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.string(),
            v.description('Enter a file description.'),
            v.metadata({ examples: ['file description'] }),
          ),
          fileName: v.pipe(
            v.string(),
            v.description('Overrides the file name stored during upload.'),
            v.metadata({ examples: ['renamed-file.jpg'] }),
          ),
          fileContent: v.pipe(
            v.object({}),
            v.description('Overrides the file content stored during upload.'),
          ),
          emoji: v.pipe(
            v.string(),
            v.description(
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            ),
            v.metadata({ examples: [':one:'] }),
          ),
          groupable: v.pipe(
            v.boolean(),
            v.description('Whether or not multiple messages can be grouped.'),
          ),
          msg: v.pipe(
            v.string(),
            v.description('Enter a message to be sent with the file.'),
            v.metadata({ examples: ['hello world'] }),
          ),
          tmid: v.pipe(
            v.string(),
            v.description('If you want to send the file to a thread, enter the thread ID here.'),
            v.metadata({ examples: ['ZSnsznbWKqppnRny5'] }),
          ),
          avatar: v.pipe(
            v.string(),
            v.description(
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            ),
            v.metadata({ examples: ['https://picsum.photos/200'] }),
          ),
          alias: v.pipe(
            v.string(),
            v.description(
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            ),
            v.metadata({ examples: ['test user'] }),
          ),
          customFields: v.pipe(
            v.string(),
            v.description(
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            ),
            v.metadata({ examples: ['{\\"priority\\": \\"low\\"}'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploads.delete',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        fileId: v.pipe(
          v.string(),
          v.description(
            "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
          ),
          v.metadata({ examples: ['699e6b8a8eddae7c5eaed9c3'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/listInvites', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/removeInvite/:_id',
    sValidator('param', v.object({ _id: v.string() })),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/useInviteToken',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({ token: v.pipe(v.string(), v.description('The invite token to use.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          attributes: v.pipe(
            v.record(v.string(), v.array(v.string())),
            v.description(
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            ),
            v.metadata({ examples: [{ department: ['navControl'] }] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ values: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ values: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          key: v.string(),
          values: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/attributes',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator('json', v.partial(v.object({ key: v.string(), values: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/users/sync',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          usernames: v.array(v.string()),
          ids: v.array(v.string()),
          emails: v.array(v.string()),
          ldapIds: v.array(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        key: v.pipe(v.string(), v.metadata({ examples: ['my_department'] })),
        values: v.pipe(v.array(v.string()), v.metadata({ examples: [['eng', 'sales']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    sValidator('query', v.partial(v.object({ rid: v.string() }))),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/rooms',
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          filter: v.string(),
          filterType: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.object({
        members: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            ),
            v.metadata({ examples: [['jane.doe', 'john.roe']] }),
          ),
        ),
        excludeSelf: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
          ),
          v.metadata({ examples: [false] }),
        ),
        rid: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            ),
            v.metadata({ examples: ['64f0a1c2b3d4e5f6a7b8c9d0'] }),
          ),
        ),
        attributes: v.pipe(
          v.record(v.string(), v.array(v.string())),
          v.description(
            'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
          ),
          v.metadata({ examples: [{ clearance: ['secret'] }] }),
        ),
        filter: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Existing room form only. Text to search members by. Matches the username or the name.',
            ),
            v.metadata({ examples: ['jane'] }),
          ),
        ),
        group: v.optional(
          v.pipe(
            v.picklist(['loses', 'retains']),
            v.description(
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            ),
            v.metadata({ examples: ['loses'] }),
          ),
        ),
        after: v.optional(
          v.pipe(
            v.partial(v.object({ _id: v.string(), username: v.string() })),
            v.description(
              'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
            ),
            v.metadata({ examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/audit',
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.string(),
          end: v.string(),
          actor: v.string(),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          count: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          sort: v.string(),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/pdp/health',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.get',
    sValidator(
      'query',
      v.partial(
        v.object({
          updatedSince: v.pipe(v.string(), v.metadata({ examples: ['2017-11-25T15:08:17.248Z'] })),
        }),
      ),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.getOne',
    sValidator(
      'query',
      v.object({ roomId: v.pipe(v.string(), v.metadata({ examples: ['ByehQjC44FwMeiLbX'] })) }),
    ),
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.read',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({
          roomId: v.pipe(
            v.string(),
            v.description('The room ID.'),
            v.metadata({ examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'] }),
          ),
          readThreads: v.optional(v.boolean()),
        }),
        v.object({
          rid: v.pipe(
            v.string(),
            v.description('The room ID.'),
            v.metadata({ examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'] }),
          ),
          readThreads: v.optional(v.boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.unread',
    sValidator('header', v.object({ 'x-auth-token': v.string(), 'x-user-id': v.string() })),
    sValidator(
      'json',
      v.union([
        v.object({ roomId: v.pipe(v.string(), v.description('The room ID.')) }),
        v.object({
          firstUnreadMessage: v.pipe(
            v.looseObject({
              _id: v.optional(v.pipe(v.string(), v.description('The message ID.'))),
            }),
            v.check((input) => [' _id'].every((key) => key in input)),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
