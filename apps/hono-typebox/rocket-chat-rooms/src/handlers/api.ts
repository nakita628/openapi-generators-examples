import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The name of the channel.' }),
        members: Type.Optional(
          Type.Array(Type.String(), {
            description: 'An array of the users to be added to the channel when it is created.',
          }),
        ),
        readOnly: Type.Optional(
          Type.Boolean({
            description: 'Set if the channel is read only or not. It is `false` by default.',
          }),
        ),
        excludeSelf: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
          }),
        ),
        customFields: Type.Optional(
          Type.Object(
            {},
            {
              description:
                "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
            },
          ),
        ),
        extraData: Type.Optional(
          Type.Object(
            {
              broadcast: Type.Optional(
                Type.Boolean({ description: 'Whether the channel should be a broadcast room.' }),
              ),
              encrypted: Type.Optional(
                Type.Boolean({ description: 'Whether the channel should be encrypted.' }),
              ),
              teamId: Type.Optional(
                Type.String({
                  description:
                    'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
                }),
              ),
              topic: Type.Optional(Type.String({ description: 'The topic of the channel.' })),
              federated: Type.Optional(
                Type.Boolean({
                  description: 'Whether the channel should be federated (Matrix federation).',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addAll',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's ID." }),
        activeUsersOnly: Type.Optional(
          Type.Boolean({ description: 'Add only active users. It is `false` by default.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addLeader',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        userId: Type.String({ description: 'The ID of the user to be made leader.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addModerator',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        userId: Type.String({ description: 'The user ID that you want to set as the moderator.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addOwner',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        userId: Type.String({
          description: 'The user ID that you want to set as the channel owner.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.anonymousread',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.archive',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID that you want to archive.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.close',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'The channel ID that you want to close from your list.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.counters',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String({ examples: ['RtycPC29hqLJfT9xj'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description:
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
        roomName: Type.Optional(
          Type.String({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['general'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.files',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        typeGroup: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.history',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        latest: Type.Optional(Type.String()),
        oldest: Type.Optional(Type.String()),
        inclusive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        showThreadMessages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        unreads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.info',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.invite',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description:
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
        ),
        roomName: Type.Optional(
          Type.String({
            description:
              "The channel's name. This parameter is required if no `roomId` is provided.",
            examples: ['general'],
          }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
        userIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          }),
        ),
        user: Type.Optional(
          Type.String({
            description:
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          }),
        ),
        usernames: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            examples: [['john.doe', 'jane.doe']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.join',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        joinCode: Type.Optional(
          Type.String({
            description:
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.kick',
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        userId: Type.String({ description: 'The id of the user to be removed.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.leave',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description: 'The channel ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list.joined',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.members',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        status: Type.Optional(Type.Array(Type.String(), { examples: ["['online', 'away']"] })),
        filter: Type.Optional(Type.String({ examples: ['my-nickname'] })),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.messages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mentionIds: Type.Optional(Type.String()),
        starredIds: Type.Optional(Type.String()),
        pinned: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.moderators',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.online',
    tbValidator('query', Type.Object({ _id: Type.String({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.open',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ roomId: Type.String({ description: "The channel's ID." }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeLeader',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        userId: Type.String({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeModerator',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        userId: Type.String({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeOwner',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        userId: Type.String({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.rename',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's ID." }),
        name: Type.String({
          description: 'The new name of the channel. It can not be the same as the current name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.roles',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        announcement: Type.String({ description: 'The announcement to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setCustomFields',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
        }),
        customFields: Type.Object(
          { organization: Type.Optional(Type.String()) },
          { description: 'The custom fields to set for the channel.' },
        ),
        organization: Type.Unknown(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDefault',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        default: Type.Boolean({ description: 'Boolean of whether the room is default or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDescription',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        description: Type.String({ description: 'The description to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setJoinCode',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's ID." }),
        joinCode: Type.String({
          description: 'The join code that will be required for any user to join this channel.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setPurpose',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        purpose: Type.String({ description: 'The description to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setReadOnly',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The channel ID.' }),
        readOnly: Type.Boolean({ description: 'Boolean of whether the room is read-only or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setTopic',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's ID." }),
        topic: Type.String({ description: "The channel's topic" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setType',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
        }),
        type: Type.String({
          description:
            "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.unarchive',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description: 'The channel ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getIntegrations',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.convertToTeam',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Union([Type.Any(), Type.Any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveNotification',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: "The channel's id" }),
        notifications: Type.Object(
          {
            desktopNotifications: Type.Optional(
              Type.String({
                description:
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
              }),
            ),
            disableNotifications: Type.Optional(
              Type.String({
                description:
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
              }),
            ),
            emailNotifications: Type.Optional(
              Type.String({
                description:
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
              }),
            ),
            audioNotificationValue: Type.Optional(
              Type.String({ description: 'The value for audio notification sound.' }),
            ),
            desktopNotificationDuration: Type.Optional(
              Type.String({ description: 'The value for desktop notification duration.' }),
            ),
            audioNotifications: Type.Optional(
              Type.String({
                description:
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              }),
            ),
            unreadAlert: Type.Optional(
              Type.String({
                description:
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              }),
            ),
            hideUnreadStatus: Type.Optional(
              Type.String({
                description:
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
              }),
            ),
            mobilePushNotifications: Type.Optional(
              Type.String({
                description:
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              }),
            ),
          },
          { description: 'The object that contains the following parameters.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveDraft',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          rid: Type.String({ minLength: 1, description: 'The room ID.' }),
          draft: Type.String({
            description: 'The draft text. Send an empty string to clear the draft.',
          }),
          tmid: Type.Optional(
            Type.String({
              pattern: '^[^.$]+$',
              minLength: 1,
              description:
                "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms',
    tbValidator(
      'query',
      Type.Object({
        types: Type.Optional(Type.Array(Type.String())),
        filter: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID.' }),
        latest: Type.String({ description: 'The end of time range of messages.' }),
        oldest: Type.String({ description: 'The start of the time range of messages.' }),
        inclusive: Type.Optional(
          Type.Boolean({
            description:
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
          }),
        ),
        excludePinned: Type.Optional(
          Type.Boolean({
            description:
              'Whether pinned messages should be deleted. By default, the value is false.',
          }),
        ),
        filesOnly: Type.Optional(
          Type.Boolean({
            description:
              'Whether to only delete files and keep messages intact. By default, the value is false.',
          }),
        ),
        users: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
          }),
        ),
        limit: Type.Optional(
          Type.Integer({
            description: 'The amount of messages to prune. By default, the value is 0 (all).',
          }),
        ),
        ignoreDiscussion: Type.Optional(
          Type.Boolean({
            description: "If true, discussions aren't pruned. By default, the value is false.",
            default: false,
          }),
        ),
        ignoreDiscussionOrigin: Type.Optional(
          Type.Boolean({
            description:
              'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
            default: false,
          }),
        ),
        ignoreThreads: Type.Optional(
          Type.Boolean({
            description: "If true, threads aren't pruned. By default, the value is false.",
            default: false,
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.history',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        previous: Type.Optional(Type.String()),
        next: Type.Optional(Type.String()),
        aroundId: Type.Optional(Type.String()),
        lastSeen: Type.Optional(Type.String({ format: 'date-time' })),
        showThreadMessages: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.info',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    tbValidator(
      'query',
      Type.Object({
        roomName: Type.Optional(Type.String()),
        roomId: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.get',
    tbValidator('query', Type.Object({ updatedSince: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.join',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object(
          {
            roomId: Type.String({
              description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
            joinCode: Type.Optional(
              Type.String({
                description:
                  "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
                examples: ['1234'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
        Type.Object(
          {
            roomName: Type.String({
              description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['general'],
            }),
            joinCode: Type.Optional(
              Type.String({
                description:
                  "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
                examples: ['1234'],
              }),
            ),
          },
          { additionalProperties: false },
        ),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.leave',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description: 'The room ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'The room ID that you want to delete.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.favorite',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
        }),
        favorite: Type.Boolean({ description: 'A boolean to mark the room as favourite or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    tbValidator('query', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    tbValidator('query', Type.Object({ selector: Type.String({ examples: ['{"name":"ran"}'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    tbValidator('query', Type.Object({ selector: Type.String({ examples: ['{"name":"ran"}'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    tbValidator('query', Type.Object({ rid: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.' }),
        roomName: Type.Optional(Type.String({ description: 'The name of the room.' })),
        roomDescription: Type.Optional(
          Type.String({ description: 'The description of the room.' }),
        ),
        roomAvatar: Type.Optional(Type.String({ description: 'The base64 image.' })),
        featured: Type.Optional(
          Type.Boolean({ description: 'Whether the room is featured or not.' }),
        ),
        roomTopic: Type.Optional(Type.String({ description: 'The topic of the room.' })),
        roomAnnouncement: Type.Optional(
          Type.String({ description: 'The announcement of the room.' }),
        ),
        roomCustomFields: Type.Optional(
          Type.Object({}, { description: 'An object of the custom fields of the room.' }),
        ),
        roomType: Type.Optional(
          Type.String({
            description:
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
          }),
        ),
        readOnly: Type.Optional(
          Type.Boolean({ description: 'Whether the room is read-only or not.' }),
        ),
        reactWhenReadOnly: Type.Optional(
          Type.Boolean({ description: 'Whether users can react when the room is read-only.' }),
        ),
        systemMessages: Type.Optional(
          Type.Array(Type.String(), { description: 'The system messages that the room supports.' }),
        ),
        default: Type.Optional(
          Type.Boolean({ description: 'Whether the room is the default room or not.' }),
        ),
        joinCode: Type.Optional(Type.String({ description: 'The join code of the room.' })),
        streamingOptions: Type.Optional(
          Type.Object({}, { description: 'The streaming options of the room.' }),
        ),
        retentionEnabled: Type.Optional(
          Type.Boolean({ description: 'Whether retention is enabled for the room or not.' }),
        ),
        retentionMaxAge: Type.Optional(
          Type.String({
            description: 'The maximum age (in days) of messages to be retained in the room.',
          }),
        ),
        retentionExcludePinned: Type.Optional(
          Type.Boolean({
            description: 'Whether to exclude pinned messages from retention or not.',
          }),
        ),
        retentionFilesOnly: Type.Optional(
          Type.Boolean({ description: 'Whether to retain only files in the room or not.' }),
        ),
        retentionIgnoreThreads: Type.Optional(
          Type.Boolean({
            description: 'Whether to ignore threads when retaining messages or not.',
          }),
        ),
        retentionOverrideGlobal: Type.Optional(
          Type.Boolean({
            description: 'Whether to override the global retention settings for the room or not.',
          }),
        ),
        encrypted: Type.Optional(
          Type.Boolean({ description: 'Whether the room is encrypted or not.' }),
        ),
        favorite: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
            },
          ),
        ),
        sidepanel: Type.Optional(
          Type.Object(
            {
              items: Type.Optional(
                Type.Array(Type.String({ examples: ['["discussions", "channels"]'] }), {
                  description: 'The options are `discussions` and `channels`.',
                }),
              ),
            },
            {
              description:
                "List the team's channels or discussions to be displayed in the sidepanel.",
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.nameExists',
    tbValidator('query', Type.Object({ roomName: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room Id.' }),
        action: Type.String({ description: 'It can either be archive or otherwise unarchived.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.export',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID.' }),
        type: Type.String({
          description:
            'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
        }),
        dateFrom: Type.Optional(
          Type.String({
            description:
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
          }),
        ),
        dateTo: Type.Optional(
          Type.String({
            description:
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
          }),
        ),
        format: Type.Optional(
          Type.String({
            description:
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
          }),
        ),
        toUsers: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
          }),
        ),
        toEmails: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
          }),
        ),
        messages: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
          }),
        ),
        subject: Type.Optional(
          Type.String({
            description: 'The subject of the email. It is required if `type` is `email`. ',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.muteUser',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
          examples: ['CkCPNfjfhiwWLqC'],
        }),
        roomId: Type.String({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        userId: Type.String({
          description:
            'The user that you want to unmute. Alternatively, use the `username` parameter.',
          examples: ['CkCPNfjfhiwWLqC'],
        }),
        roomId: Type.String({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        prid: Type.String({ description: 'Parent room ID of the discussion.' }),
        t_name: Type.String({ description: 'Discussion name.' }),
        users: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
          }),
        ),
        pmid: Type.Optional(
          Type.String({
            description: 'Parent message ID (if the discussion comes from a message).',
          }),
        ),
        reply: Type.Optional(Type.String({ description: 'The reply of the discussion.' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.images',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['6630e42b72f069422b1022c1'] }),
        startingFromId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit/rooms.members',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        filter: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        roomName: Type.Optional(Type.String({ examples: ['test-team'] })),
        filter: Type.Optional(Type.String({ examples: ['user'] })),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
        status: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({ description: 'The team name.' }),
        type: Type.Union([Type.Literal(0), Type.Literal(1)], {
          description:
            'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
        }),
        members: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The user IDs to add to the team when it is created.',
          }),
        ),
        room: Type.Optional(
          Type.Object({
            id: Type.Optional(
              Type.String({
                description: "The ID of an existing room to use as the team's main room.",
              }),
            ),
            readOnly: Type.Optional(Type.Boolean()),
          }),
        ),
        sidepanel: Type.Optional(
          Type.Object(
            {
              items: Type.Optional(
                Type.Array(Type.String({ examples: ['["discussions", "channels"]'] }), {
                  description: 'The options are `discussions` and `channels`.',
                }),
              ),
            },
            {
              description:
                "List the team's channels or discussions to be displayed in the sidepanel.",
            },
          ),
        ),
        owner: Type.Optional(Type.String({ description: 'Set the owner of the team.' })),
        abacAttributes: Type.Optional(
          Type.Record(Type.String(), Type.Array(Type.String()), {
            description:
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listAll',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.list',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(Type.Any()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.info',
    tbValidator(
      'query',
      Type.Object({ teamId: Type.Optional(Type.String()), teamName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.update',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({ description: 'The team ID.' }),
        data: Type.Object(
          { name: Type.Optional(Type.String()), type: Type.Optional(Type.Integer()) },
          { description: 'The new team name and type (0 - public, 1 - private).' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addMembers',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({
          description:
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        }),
        members: Type.Array(
          Type.Object({
            userId: Type.Optional(Type.String()),
            roles: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
              }),
            ),
          }),
          { description: 'The users (IDs and roles) to add to the team.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateMember',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({
          description:
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        }),
        member: Type.Object(
          {
            userId: Type.Optional(Type.String({ description: 'Enter the user ID.' })),
            roles: Type.Optional(
              Type.Array(Type.Any(), {
                description:
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
              }),
            ),
          },
          { description: 'The users (IDs and roles) to add or update in the team.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.members',
    tbValidator(
      'query',
      Type.Object({
        teamName: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        username: Type.Optional(Type.String()),
        status: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.leave',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({
          description:
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        }),
        rooms: Type.Array(Type.String(), {
          description: 'The team room IDs to remove the user from.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeMember',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({
          description:
            "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        }),
        userId: Type.String({ description: 'The user ID to remove from the team.' }),
        rooms: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The rooms (IDs) from which the user should be removed.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamName: Type.Optional(
          Type.String({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
          }),
        ),
        teamId: Type.Optional(
          Type.String({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
          }),
        ),
        roomsToRemove: Type.Optional(
          Type.Array(Type.String({ examples: ['8dugqGhuRvCBLdZft'] }), {
            description: 'The room IDs to delete along with the team.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.autocomplete',
    tbValidator('query', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.convertToChannel',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({ description: 'The team ID that you want to convert to a channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addRooms',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamId: Type.String({
          description:
            "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
        }),
        rooms: Type.Array(Type.String(), {
          description: 'The IDs of the rooms to be added to the team.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeRoom',
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        teamName: Type.Optional(
          Type.String({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            examples: ['team01'],
          }),
        ),
        teamId: Type.Optional(
          Type.String({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            examples: ['d8eiFT9fIwfs'],
          }),
        ),
        roomId: Type.Optional(
          Type.String({
            description: 'The room ID to be removed from the team.',
            examples: ['8dugqGhuRvCBLdZft'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateRoom',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The room ID that you want to update.' }),
        isDefault: Type.Boolean({
          description: 'Sets the room as auto-join (true) or not (false).',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRooms',
    tbValidator(
      'query',
      Type.Object({
        teamId: Type.Optional(Type.String()),
        teamName: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    tbValidator(
      'query',
      Type.Object({
        teamName: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String()),
        userId: Type.String(),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listChildren',
    tbValidator(
      'query',
      Type.Object({
        teamName: Type.Optional(Type.String()),
        teamId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        filter: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        roomId: Type.Optional(Type.String({ examples: ['66c82d78237405fc05fc1eef'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.online',
    tbValidator('query', Type.Object({ _id: Type.String({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.getIntegrations',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String({ examples: ['6731de043b74d3c57d334d0c'] }),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addAll',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        }),
        activeUsersOnly: Type.Optional(
          Type.Boolean({ description: 'Add only active users to the room.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addLeader',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: "The groups's (private channel) ID.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({ description: "The user's ID.", examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addModerator',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: "The groups's (private channel) ID.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({ description: "The user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addOwner',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: "Enter the group's (private channel) ID.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({
          description: "Enter the user's ID.",
          examples: ['nSYqWzZ4GsKTX4dyK'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.archive',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The group ID that you want to archive. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.close',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description:
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.counters',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        userId: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.create',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'The name of the new private group.',
          examples: ['groupname'],
        }),
        readOnly: Type.Optional(
          Type.Boolean({
            description:
              'Set if the private channel is read-only or not. The default value is false.',
            examples: [false],
          }),
        ),
        members: Type.Optional(
          Type.Array(Type.String({ examples: ['rocket.cat'] }), {
            description: 'The users to add to the private channel when it is created.',
          }),
        ),
        excludeSelf: Type.Optional(
          Type.Boolean({
            description:
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            examples: [false],
          }),
        ),
        customFields: Type.Optional(
          Type.Object(
            {},
            {
              description:
                'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
            },
          ),
        ),
        abacAttributes: Type.Optional(
          Type.Record(Type.String(), Type.Array(Type.String()), {
            description:
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          }),
        ),
        extraData: Type.Optional(
          Type.Object(
            {
              broadcast: Type.Optional(
                Type.Boolean({
                  description: 'Whether the group should be a broadcast group. False by default.',
                }),
              ),
              encrypted: Type.Optional(
                Type.Boolean({
                  description:
                    'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
                }),
              ),
              teamId: Type.Optional(
                Type.String({
                  description:
                    'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
                }),
              ),
              xmppFederated: Type.Optional(
                Type.Boolean({
                  description:
                    "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                  examples: [true],
                }),
              ),
            },
            {
              description:
                'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description:
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
        roomName: Type.Optional(
          Type.String({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.history',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.String(),
        latest: Type.Optional(Type.String()),
        oldest: Type.Optional(Type.String()),
        inclusive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        unreads: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.info',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.invite',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description:
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
        roomName: Type.Optional(
          Type.String({
            description: 'The group name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          }),
        ),
        userId: Type.Optional(
          Type.String({
            description:
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
        ),
        username: Type.Optional(
          Type.String({
            description:
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            examples: ['john.doe'],
          }),
        ),
        userIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
          }),
        ),
        usernames: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            examples: [['john.doe', 'jane.doe']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.kick',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the private room ID from which you want to remove the user.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({
          description: 'Enter the user ID that you want to remove.',
          examples: ['nSYqWzZ4GsKTX4dyK'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.leave',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.Optional(
          Type.String({
            description: 'The group ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.listAll',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.list',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.members',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(Type.Array(Type.String())),
        filter: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.messages',
    tbValidator(
      'query',
      Type.Object({
        roomId: Type.Optional(Type.String()),
        roomName: Type.Optional(Type.String()),
        sort: Type.Optional(Type.Any()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        mentionIds: Type.Optional(Type.String()),
        starredIds: Type.Optional(Type.String()),
        pinned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.moderators',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.Optional(Type.String()), roomName: Type.Optional(Type.String()) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.open',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            'The room ID that you want to add to the sidebar. Alternatively, you can use the `roomName` parameter and enter the room name, instead of the ID.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeLeader',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({ description: 'The user ID.', examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeModerator',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({
          description:
            'The ID of the user to be removed from moderator role. Alternatively, you can use the `userName` parameter and enter the username, instead of the ID.',
          examples: ['oCHkav5Zf6vmpu2W2'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeOwner',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        userId: Type.String({
          description: 'The ID of the user to be removed as owner ',
          examples: ['oCHkav5Zf6vmpu2W2'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.rename',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        name: Type.String({
          description:
            'The new name of the private group. It can not be the same as another or the existing name.',
          examples: ['newname'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setAnnouncement',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        announcement: Type.String({
          description: 'The announcement to set for the private group.',
          examples: ['Test announcement'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setCustomFields',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['euzoT67Gx6nXcn66M'],
        }),
        customFields: Type.Object(
          {},
          { description: 'The custom fields to set for the private group.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setDescription',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        description: Type.String({
          description: 'Enter a description for the private channel.',
          examples: ['Test description'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setPurpose',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({ description: 'The private group ID.' }),
        purpose: Type.String({ description: 'The group purpose' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setReadOnly',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMei5LbX'],
        }),
        readOnly: Type.Boolean({
          description: 'Boolean to represent the group read-only status',
          examples: [true],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setTopic',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          examples: ['ByehQjC44FwMeiLbX'],
        }),
        topic: Type.String({
          description: "Enter the group's topic.",
          examples: ['QA discussions'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setType',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description:
            "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
        }),
        type: Type.String({ description: 'Enter the group type.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.unarchive',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'The room ID that you want to unarchive.',
          examples: ['ByehQjC44FwMeiLbX'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.files',
    tbValidator(
      'query',
      Type.Object({
        roomName: Type.Optional(Type.String()),
        roomId: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        typeGroup: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setEncrypted',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        encrypted: Type.Boolean({ description: 'Whether or not to encrypt the room.' }),
        roomId: Type.String({
          description:
            'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.convertToTeam',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        roomId: Type.String({
          description: 'Enter the private channel that you want to convert to a private team.',
          examples: ['JZ8Y2dLfYhsg323Rf'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.roles',
    tbValidator(
      'query',
      Type.Object({ roomId: Type.String({ examples: ['67ade8ef57422a89b02e2ce3'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    tbValidator(
      'query',
      Type.Object({
        text: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        workspace: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.open',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ roomId: Type.String({ description: 'The ID of the room to open.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.hide',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ roomId: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/findOrCreateInvite',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        rid: Type.String({ description: 'The room ID that the invite is being created for.' }),
        days: Type.Integer({
          description:
            'The number of days that the invite will be valid for. Send `0` for unlimited.',
        }),
        maxUses: Type.Integer({
          description: 'The number of times that the invite can be used. Send `0` for unlimited.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.roles',
    tbValidator(
      'query',
      Type.Object({ rid: Type.String({ examples: ['658282732dd9f928ad989e98'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.isMember',
    tbValidator('query', Type.Object({ roomId: Type.String(), userId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    tbValidator(
      'query',
      Type.Object({
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Any()),
        selector: Type.String({ examples: ['{"name":"api"}'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.media/:rid',
    tbValidator(
      'param',
      Type.Object({ rid: Type.String({ examples: ['674eca3e43725ce31dd9a2e8'] }) }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({ description: 'The file to upload.' }),
        content: Type.Optional(
          Type.String({
            description:
              'A JSON-encoded object containing additional metadata for the uploaded file.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    tbValidator(
      'param',
      Type.Object({
        rid: Type.String({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        fileId: Type.String({ examples: ['69424442ddfe6ceaf280f93f'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({ description: 'Enter a file description.', examples: ['file description'] }),
        ),
        fileName: Type.Optional(
          Type.String({
            description: 'Overrides the file name stored during upload.',
            examples: ['renamed-file.jpg'],
          }),
        ),
        fileContent: Type.Optional(
          Type.Object({}, { description: 'Overrides the file content stored during upload.' }),
        ),
        emoji: Type.Optional(
          Type.String({
            description:
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            examples: [':one:'],
          }),
        ),
        groupable: Type.Optional(
          Type.Boolean({ description: 'Whether or not multiple messages can be grouped.' }),
        ),
        msg: Type.Optional(
          Type.String({
            description: 'Enter a message to be sent with the file.',
            examples: ['hello world'],
          }),
        ),
        tmid: Type.Optional(
          Type.String({
            description: 'If you want to send the file to a thread, enter the thread ID here.',
            examples: ['ZSnsznbWKqppnRny5'],
          }),
        ),
        avatar: Type.Optional(
          Type.String({
            description:
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            examples: ['https://picsum.photos/200'],
          }),
        ),
        alias: Type.Optional(
          Type.String({
            description:
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            examples: ['test user'],
          }),
        ),
        customFields: Type.Optional(
          Type.String({
            description:
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            examples: ['{\\"priority\\": \\"low\\"}'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploads.delete',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        fileId: Type.String({
          description:
            "Enter the file ID of the file that you want to delete. You can get this value from the <a href='https://developer.rocket.chat/apidocs/get-room-images' target='_blank'>Get Room Images</a> endpoint.",
          examples: ['699e6b8a8eddae7c5eaed9c3'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/listInvites', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/removeInvite/:_id',
    tbValidator('param', Type.Object({ _id: Type.String() })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/useInviteToken',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({ token: Type.String({ description: 'The invite token to use.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        attributes: Type.Optional(
          Type.Record(Type.String(), Type.Array(Type.String()), {
            description:
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            examples: [{ department: ['navControl'] }],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ values: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator('json', Type.Object({ values: Type.Optional(Type.Array(Type.String())) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        key: Type.Optional(Type.String()),
        values: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/attributes',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        key: Type.Optional(Type.String()),
        values: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/users/sync',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        usernames: Type.Optional(Type.Array(Type.String())),
        ids: Type.Optional(Type.Array(Type.String())),
        emails: Type.Optional(Type.Array(Type.String())),
        ldapIds: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        key: Type.String({ examples: ['my_department'] }),
        values: Type.Array(Type.String(), { examples: [['eng', 'sales']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    tbValidator('query', Type.Object({ rid: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/rooms',
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        filter: Type.Optional(Type.String()),
        filterType: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Object({
        members: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            examples: [['jane.doe', 'john.roe']],
          }),
        ),
        excludeSelf: Type.Optional(
          Type.Boolean({
            description:
              'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
            examples: [false],
            default: false,
          }),
        ),
        rid: Type.Optional(
          Type.String({
            description:
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            examples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
          }),
        ),
        attributes: Type.Record(Type.String(), Type.Array(Type.String()), {
          description:
            'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
          examples: [{ clearance: ['secret'] }],
        }),
        filter: Type.Optional(
          Type.String({
            description:
              'Existing room form only. Text to search members by. Matches the username or the name.',
            examples: ['jane'],
          }),
        ),
        group: Type.Optional(
          Type.Union([Type.Literal('loses'), Type.Literal('retains')], {
            description:
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            examples: ['loses'],
          }),
        ),
        after: Type.Optional(
          Type.Object(
            { _id: Type.Optional(Type.String()), username: Type.Optional(Type.String()) },
            {
              description:
                'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
              examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/audit',
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(Type.String()),
        end: Type.Optional(Type.String()),
        actor: Type.Optional(Type.String()),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        count: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
              (value) => Number.isFinite(Number(value)),
              () => 'must be a finite number',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/pdp/health',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.get',
    tbValidator(
      'query',
      Type.Object({
        updatedSince: Type.Optional(Type.String({ examples: ['2017-11-25T15:08:17.248Z'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.getOne',
    tbValidator('query', Type.Object({ roomId: Type.String({ examples: ['ByehQjC44FwMeiLbX'] }) })),
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.read',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({
          roomId: Type.String({
            description: 'The room ID.',
            examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
          }),
          readThreads: Type.Optional(Type.Boolean()),
        }),
        Type.Object({
          rid: Type.String({
            description: 'The room ID.',
            examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
          }),
          readThreads: Type.Optional(Type.Boolean()),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.unread',
    tbValidator(
      'header',
      Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
    ),
    tbValidator(
      'json',
      Type.Union([
        Type.Object({ roomId: Type.String({ description: 'The room ID.' }) }),
        Type.Object({
          firstUnreadMessage: Type.Object({
            _id: Type.Optional(Type.String({ description: 'The message ID.' })),
            ' _id': Type.Unknown(),
          }),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
