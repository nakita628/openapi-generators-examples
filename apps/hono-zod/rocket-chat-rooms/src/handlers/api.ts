import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .post(
    '/api/v1/channels.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The name of the channel.' }),
        members: z
          .array(z.string())
          .meta({
            description: 'An array of the users to be added to the channel when it is created.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({
            description: 'Set if the channel is read only or not. It is `false` by default.',
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not automatically added as a member of the channel. The default `value` is false.',
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              "If you have defined custom fields for your workspace, you can provide them in this object parameter. For details, see the <a href='https://docs.rocket.chat/docs/custom-fields' target='_blank'>Custom Fields</a> document.",
          })
          .exactOptional(),
        extraData: z
          .strictObject({
            broadcast: z
              .boolean()
              .meta({ description: 'Whether the channel should be a broadcast room.' })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({ description: 'Whether the channel should be encrypted.' })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'An existing team ID to associate with this channel. Requires the `create-team-channel` permission.',
              })
              .exactOptional(),
            topic: z.string().meta({ description: 'The topic of the channel.' }).exactOptional(),
            federated: z
              .boolean()
              .meta({ description: 'Whether the channel should be federated (Matrix federation).' })
              .exactOptional(),
          })
          .meta({
            description:
              "Additional channel settings applied at creation.\nFor more information, see <a href='https://docs.rocket.chat/use-rocket.chat/user-guides/rooms/channels#channel-privacy-and-encryption' target='_blank'>Channels</a>.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addAll',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users. It is `false` by default.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addLeader',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z.string().meta({ description: 'The ID of the user to be made leader.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addModerator',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the moderator.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.addOwner',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        userId: z
          .string()
          .meta({ description: 'The user ID that you want to set as the channel owner.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.anonymousread',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.archive',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID that you want to archive.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.close',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({ description: 'The channel ID that you want to close from your list.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.counters',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z
          .string()
          .meta({ examples: ['RtycPC29hqLJfT9xj'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              'Enter the room ID. This parameter is required if no `roomName` is provided.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['general'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.files',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.history',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.stringbool().exactOptional(),
        showThreadMessages: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.info',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.invite',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. This parameter is required if no `roomName` is provided.",
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              "The channel's name. This parameter is required if no `roomId` is provided.",
            examples: ['general'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of IDs of the users to invite. Cannot be combined with `username`, `user`, or `usernames`.',
            examples: [['ByehQjC44FwMeiLbX', 'Wq3kLm8TzR2vNpX5d']],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        user: z
          .string()
          .meta({
            description:
              'The username of the user to invite. Alternative to `username`. Cannot be combined with `userId` or `userIds`.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames of the users to invite. Cannot be combined with `userId` or `userIds`.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.join',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        joinCode: z
          .string()
          .meta({
            description:
              "The join code of the room. Channels can be password-protected. In that case, users must enter the password for access. See <a href='https://docs.rocket.chat/docs/channels#channel-information' target='_blank'>Channel information</a> for details.\nThe join code isn't needed if the user has the `join-without-join-code` permission.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.kick',
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: 'The id of the user to be removed.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.leave',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list.joined',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.members',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ examples: ["['online', 'away']"] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['my-nickname'] })
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.messages',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.moderators',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.online',
    sValidator('query', z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.open',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ roomId: z.string().meta({ description: "The channel's ID." }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeLeader',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeModerator',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.removeOwner',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        userId: z.string().meta({ description: "The user's id" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.rename',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        name: z
          .string()
          .meta({
            description: 'The new name of the channel. It can not be the same as the current name.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.roles',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setAnnouncement',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        announcement: z.string().meta({ description: 'The announcement to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setCustomFields',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z
        .looseObject({
          roomId: z
            .string()
            .meta({
              description:
                "The channel's ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value.",
            }),
          customFields: z
            .object({ organization: z.string().exactOptional() })
            .meta({ description: 'The custom fields to set for the channel.' }),
        })
        .refine((val) => ['organization'].every((key) => key in val)),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDefault',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        default: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is default or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setDescription',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        description: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setJoinCode',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        joinCode: z
          .string()
          .meta({
            description: 'The join code that will be required for any user to join this channel.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setPurpose',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        purpose: z.string().meta({ description: 'The description to set for the channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setReadOnly',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The channel ID.' }),
        readOnly: z
          .boolean()
          .meta({ description: 'Boolean of whether the room is read-only or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setTopic',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's ID." }),
        topic: z.string().meta({ description: "The channel's topic" }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.setType',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The channel's ID. Alternatively, enter the `channelName` parameter and provide the channel's name as the value.",
          }),
        type: z
          .string()
          .meta({
            description:
              "The channel's type. The type of room this channel should be, either c or p. \n\n`c` is for channel and `p` is for private.",
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.unarchive',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The channel ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getAllUserMentionsByChannel',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/channels.getIntegrations',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/channels.convertToTeam',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.xor([z.any(), z.any()])),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveNotification',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: "The channel's id" }),
        notifications: z
          .object({
            desktopNotifications: z
              .string()
              .meta({
                description:
                  'The value for desktop notifications. The options are: \n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            disableNotifications: z
              .string()
              .meta({
                description:
                  "The value to disable/enable channel's notifications. \n\nThe options are:\n- 0\n- 1",
              })
              .exactOptional(),
            emailNotifications: z
              .string()
              .meta({
                description:
                  'The value for email notifications. \nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            audioNotificationValue: z
              .string()
              .meta({ description: 'The value for audio notification sound.' })
              .exactOptional(),
            desktopNotificationDuration: z
              .string()
              .meta({ description: 'The value for desktop notification duration.' })
              .exactOptional(),
            audioNotifications: z
              .string()
              .meta({
                description:
                  'The value for audio notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            unreadAlert: z
              .string()
              .meta({
                description:
                  'The value for unread alerts notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
            hideUnreadStatus: z
              .string()
              .meta({
                description:
                  'The value to disable/enable number of unread messages. \nThe options are:\n- 0\n- 1',
              })
              .exactOptional(),
            mobilePushNotifications: z
              .string()
              .meta({
                description:
                  'The value for mobile push notifications. \n\nThe options are:\n- nothing\n- mentions\n- all\n- default',
              })
              .exactOptional(),
          })
          .meta({ description: 'The object that contains the following parameters.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveDraft',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.strictObject({
        rid: z.string().min(1).meta({ description: 'The room ID.' }),
        draft: z
          .string()
          .meta({ description: 'The draft text. Send an empty string to clear the draft.' }),
        tmid: z
          .string()
          .regex(/^[^.$]+$/)
          .min(1)
          .meta({
            description:
              "The ID of the thread's main message. Omit this parameter to save or clear the main room draft.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms',
    sValidator(
      'query',
      z.object({
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.cleanHistory',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID.' }),
        latest: z.string().meta({ description: 'The end of time range of messages.' }),
        oldest: z.string().meta({ description: 'The start of the time range of messages.' }),
        inclusive: z
          .boolean()
          .meta({
            description:
              'Whether messages which land on the latest and oldest dates should be included. By default, the value is false.',
          })
          .exactOptional(),
        excludePinned: z
          .boolean()
          .meta({
            description:
              'Whether pinned messages should be deleted. By default, the value is false.',
          })
          .exactOptional(),
        filesOnly: z
          .boolean()
          .meta({
            description:
              'Whether to only delete files and keep messages intact. By default, the value is false.',
          })
          .exactOptional(),
        users: z
          .array(z.string())
          .meta({
            description:
              'Specific set of users whose content to delete. By default, the value is [], that is, everyone.',
          })
          .exactOptional(),
        limit: z
          .int()
          .meta({
            description: 'The amount of messages to prune. By default, the value is 0 (all).',
          })
          .exactOptional(),
        ignoreDiscussion: z
          .boolean()
          .default(false)
          .meta({
            description: "If true, discussions aren't pruned. By default, the value is false.",
          })
          .exactOptional(),
        ignoreDiscussionOrigin: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, keeps the message each discussion started from, and its file. Takes effect only when `ignoreDiscussion` is true. Applies to discussions started after the workspace was updated; older discussions are pruned as before. By default, the value is false.',
          })
          .exactOptional(),
        ignoreThreads: z
          .boolean()
          .default(false)
          .meta({ description: "If true, threads aren't pruned. By default, the value is false." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.history',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1),
          )
          .default(20)
          .exactOptional(),
        previous: z.string().exactOptional(),
        next: z.string().exactOptional(),
        aroundId: z.string().exactOptional(),
        lastSeen: z.iso.datetime({ offset: true }).exactOptional(),
        showThreadMessages: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.info',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.getDiscussions',
    sValidator(
      'query',
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.get',
    sValidator('query', z.object({ updatedSince: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.join',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.xor([
        z.strictObject({
          roomId: z
            .string()
            .meta({
              description: 'The ID of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['ByehQjC44FwMeiLbX'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
        z.strictObject({
          roomName: z
            .string()
            .meta({
              description: 'The name of the room to join. Provide either `roomId` or `roomName`.',
              examples: ['general'],
            }),
          joinCode: z
            .string()
            .meta({
              description:
                "The join code of the room. Rooms can be password-protected. In that case, users must enter the password for access. The join code isn't needed if the user has the `join-without-join-code` permission.",
              examples: ['1234'],
            })
            .exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.leave',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to delete.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.favorite',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The room ID. Alternatively, enter the `roomName` parameter and provide the room's name as the value. You must be a member of the room.",
          }),
        favorite: z
          .boolean()
          .meta({ description: 'A boolean to mark the room as favourite or not.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.availableForTeams',
    sValidator('query', z.object({ name: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate',
    sValidator('query', z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.adminRooms',
    sValidator('query', z.object({ selector: z.string().meta({ examples: ['{"name":"ran"}'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.adminRooms.getRoom',
    sValidator('query', z.object({ rid: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.saveRoomSettings',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        roomName: z.string().meta({ description: 'The name of the room.' }).exactOptional(),
        roomDescription: z
          .string()
          .meta({ description: 'The description of the room.' })
          .exactOptional(),
        roomAvatar: z.string().meta({ description: 'The base64 image.' }).exactOptional(),
        featured: z
          .boolean()
          .meta({ description: 'Whether the room is featured or not.' })
          .exactOptional(),
        roomTopic: z.string().meta({ description: 'The topic of the room.' }).exactOptional(),
        roomAnnouncement: z
          .string()
          .meta({ description: 'The announcement of the room.' })
          .exactOptional(),
        roomCustomFields: z
          .object({})
          .meta({ description: 'An object of the custom fields of the room.' })
          .exactOptional(),
        roomType: z
          .string()
          .meta({
            description:
              'The type of the room. It could be `c` for public rooms or `p` for private rooms.',
          })
          .exactOptional(),
        readOnly: z
          .boolean()
          .meta({ description: 'Whether the room is read-only or not.' })
          .exactOptional(),
        reactWhenReadOnly: z
          .boolean()
          .meta({ description: 'Whether users can react when the room is read-only.' })
          .exactOptional(),
        systemMessages: z
          .array(z.string())
          .meta({ description: 'The system messages that the room supports.' })
          .exactOptional(),
        default: z
          .boolean()
          .meta({ description: 'Whether the room is the default room or not.' })
          .exactOptional(),
        joinCode: z.string().meta({ description: 'The join code of the room.' }).exactOptional(),
        streamingOptions: z
          .object({})
          .meta({ description: 'The streaming options of the room.' })
          .exactOptional(),
        retentionEnabled: z
          .boolean()
          .meta({ description: 'Whether retention is enabled for the room or not.' })
          .exactOptional(),
        retentionMaxAge: z
          .string()
          .meta({
            description: 'The maximum age (in days) of messages to be retained in the room.',
          })
          .exactOptional(),
        retentionExcludePinned: z
          .boolean()
          .meta({ description: 'Whether to exclude pinned messages from retention or not.' })
          .exactOptional(),
        retentionFilesOnly: z
          .boolean()
          .meta({ description: 'Whether to retain only files in the room or not.' })
          .exactOptional(),
        retentionIgnoreThreads: z
          .boolean()
          .meta({ description: 'Whether to ignore threads when retaining messages or not.' })
          .exactOptional(),
        retentionOverrideGlobal: z
          .boolean()
          .meta({
            description: 'Whether to override the global retention settings for the room or not.',
          })
          .exactOptional(),
        encrypted: z
          .boolean()
          .meta({ description: 'Whether the room is encrypted or not.' })
          .exactOptional(),
        favorite: z
          .object({})
          .meta({
            description:
              'The favorite settings of the room. Whether the room is marked as favorite and whether it is set as the default room.',
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.nameExists',
    sValidator('query', z.object({ roomName: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.changeArchivationState',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room Id.' }),
        action: z
          .string()
          .meta({ description: 'It can either be archive or otherwise unarchived.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.export',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID.' }),
        type: z
          .string()
          .meta({
            description:
              'How you want the room to be exported. The type of export selected determines the remaining required parameters. It can be either `email` or `file`.',
          }),
        dateFrom: z
          .string()
          .meta({
            description:
              'Start date to begin fetching. Use `dateFrom` if  the type is `file`. By default, it selects the oldest possible date.',
          })
          .exactOptional(),
        dateTo: z
          .string()
          .meta({
            description:
              'End date for fetching. By default it selects the current date. Use `dateTo` if  the `type` is  `file`.',
          })
          .exactOptional(),
        format: z
          .string()
          .meta({
            description:
              'The file type to export as. It can either be `html` or `json`. Use `format` if  the `type` is  `file`.',
          })
          .exactOptional(),
        toUsers: z
          .array(z.string())
          .meta({
            description:
              'An array of users that should recieve the export. ecieve the export. It is required if `type` is `email`.',
          })
          .exactOptional(),
        toEmails: z
          .array(z.string())
          .meta({
            description:
              'An array of any additional emails that should recieve the export. It is required if `type` is `email`. ',
          })
          .exactOptional(),
        messages: z
          .array(z.string())
          .meta({
            description:
              'An array of  messageId for  the messages that should be exported. It is required if `type` is `email`.  ',
          })
          .exactOptional(),
        subject: z
          .string()
          .meta({ description: 'The subject of the email. It is required if `type` is `email`. ' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.muteUser',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to mute. Alternatively, use the `username` parameter and enter the username as the value.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.unmuteUser',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        userId: z
          .string()
          .meta({
            description:
              'The user that you want to unmute. Alternatively, use the `username` parameter.',
            examples: ['CkCPNfjfhiwWLqC'],
          }),
        roomId: z.string().meta({ description: 'The room ID.', examples: ['JZ8Y2dLfYhsg323Rf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.createDiscussion',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        prid: z.string().meta({ description: 'Parent room ID of the discussion.' }),
        t_name: z.string().meta({ description: 'Discussion name.' }),
        users: z
          .array(z.string())
          .meta({
            description:
              'Array of users to join in the discussion, if not provided, it will be an empty array. (Note: if provided, it must be an array).',
          })
          .exactOptional(),
        pmid: z
          .string()
          .meta({ description: 'Parent message ID (if the discussion comes from a message).' })
          .exactOptional(),
        reply: z.string().meta({ description: 'The reply of the discussion.' }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.images',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['6630e42b72f069422b1022c1'] }),
        startingFromId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/audit/rooms.members',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        filter: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.membersOrderedByRole',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        roomName: z
          .string()
          .meta({ examples: ['test-team'] })
          .exactOptional(),
        filter: z
          .string()
          .meta({ examples: ['user'] })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().meta({ description: 'The team name.' }),
        type: z
          .union([z.literal(0), z.literal(1)])
          .meta({
            description:
              'Privacy of the team (0 - Public, 1 - Private). Any other value is rejected with a 400 error.',
          }),
        members: z
          .array(z.string())
          .meta({ description: 'The user IDs to add to the team when it is created.' })
          .exactOptional(),
        room: z
          .object({
            id: z
              .string()
              .meta({ description: "The ID of an existing room to use as the team's main room." })
              .exactOptional(),
            readOnly: z.boolean().exactOptional(),
          })
          .exactOptional(),
        sidepanel: z
          .object({
            items: z
              .array(z.string().meta({ examples: ['["discussions", "channels"]'] }))
              .meta({ description: 'The options are `discussions` and `channels`.' })
              .exactOptional(),
          })
          .meta({
            description:
              "List the team's channels or discussions to be displayed in the sidepanel.",
          })
          .exactOptional(),
        owner: z.string().meta({ description: 'Set the owner of the team.' }).exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the team as an ABAC-managed private team with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. The team `type` must be `1` (private); a public team (`type` `0`) is rejected with `error-abac-attributes-private-rooms-only`, not converted to private. You cannot combine it with `room.id`, and `owner`, if sent, must be the caller. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no team is created. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listAll',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.list',
    sValidator(
      'query',
      z.object({
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.info',
    sValidator(
      'query',
      z.object({ teamId: z.string().exactOptional(), teamName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.update',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z.string().meta({ description: 'The team ID.' }),
        data: z
          .object({ name: z.string().exactOptional(), type: z.int().exactOptional() })
          .meta({ description: 'The new team name and type (0 - public, 1 - private).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addMembers',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        members: z
          .array(
            z.object({
              userId: z.string().exactOptional(),
              roles: z
                .array(z.string())
                .meta({
                  description:
                    "To assign roles, you also need the permission for each role in the team's main room: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error.",
                })
                .exactOptional(),
            }),
          )
          .meta({ description: 'The users (IDs and roles) to add to the team.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateMember',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        member: z
          .object({
            userId: z.string().meta({ description: 'Enter the user ID.' }).exactOptional(),
            roles: z
              .array(z.any())
              .meta({
                description:
                  "You also need the permission for each role you add or remove: `set-owner` for `owner`, `set-moderator` for `moderator`, and `set-leader` for `leader`. Any other role except `member` requires `access-permissions`, and the `admin` role also requires `assign-admin-role`. If you don't have them, the request fails with a `403` error. ",
              })
              .exactOptional(),
          })
          .meta({ description: 'The users (IDs and roles) to add or update in the team.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.members',
    sValidator(
      'query',
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.leave',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The team room IDs to remove the user from.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeMember',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        userId: z.string().meta({ description: 'The user ID to remove from the team.' }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The rooms (IDs) from which the user should be removed.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
          })
          .exactOptional(),
        roomsToRemove: z
          .array(z.string().meta({ examples: ['8dugqGhuRvCBLdZft'] }))
          .meta({ description: 'The room IDs to delete along with the team.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.autocomplete',
    sValidator('query', z.object({ name: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.convertToChannel',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({ description: 'The team ID that you want to convert to a channel.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.addRooms',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        teamId: z
          .string()
          .meta({
            description:
              "Enter the team ID to which you want to add the rooms. Alternatively, enter the `teamName` parameter and provide the team's name as the value.",
          }),
        rooms: z
          .array(z.string())
          .meta({ description: 'The IDs of the rooms to be added to the team.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.removeRoom',
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    sValidator(
      'json',
      z.object({
        teamName: z
          .string()
          .meta({
            description:
              'Enter the team name. This parameter is required if `teamId` is not provided.',
            examples: ['team01'],
          })
          .exactOptional(),
        teamId: z
          .string()
          .meta({
            description:
              'Enter the team ID. This parameter is required if `teamName` is not provided.',
            examples: ['d8eiFT9fIwfs'],
          })
          .exactOptional(),
        roomId: z
          .string()
          .meta({
            description: 'The room ID to be removed from the team.',
            examples: ['8dugqGhuRvCBLdZft'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/teams.updateRoom',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The room ID that you want to update.' }),
        isDefault: z
          .boolean()
          .meta({ description: 'Sets the room as auto-join (true) or not (false).' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRooms',
    sValidator(
      'query',
      z.object({
        teamId: z.string().exactOptional(),
        teamName: z.string().exactOptional(),
        type: z.string().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listRoomsOfUser',
    sValidator(
      'query',
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        userId: z.string(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/teams.listChildren',
    sValidator(
      'query',
      z.object({
        teamName: z.string().exactOptional(),
        teamId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        filter: z.string().exactOptional(),
        type: z.string().exactOptional(),
        roomId: z
          .string()
          .meta({ examples: ['66c82d78237405fc05fc1eef'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.online',
    sValidator('query', z.object({ _id: z.string().meta({ examples: ['5HmCfpoB7jp2uibTC'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.getIntegrations',
    sValidator(
      'query',
      z.object({
        roomId: z.string().meta({ examples: ['6731de043b74d3c57d334d0c'] }),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addAll',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the group ID. Alternatively, you can enter the name using the `roomName` query parameter. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        activeUsersOnly: z
          .boolean()
          .meta({ description: 'Add only active users to the room.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addLeader',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addModerator',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: "The groups's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: "The user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.addOwner',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: "Enter the group's (private channel) ID.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({ description: "Enter the user's ID.", examples: ['nSYqWzZ4GsKTX4dyK'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.archive',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID that you want to close. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.counters',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        userId: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.create',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'The name of the new private group.', examples: ['groupname'] }),
        readOnly: z
          .boolean()
          .meta({
            description:
              'Set if the private channel is read-only or not. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        members: z
          .array(z.string().meta({ examples: ['rocket.cat'] }))
          .meta({ description: 'The users to add to the private channel when it is created.' })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .meta({
            description:
              'If set to true, the user calling the endpoint is not added as a member of the private channel. The default value is false.',
            examples: [false],
          })
          .exactOptional(),
        customFields: z
          .object({})
          .meta({
            description:
              'You add custom fields for private rooms using this parameter. Enter the key and value that you want to associate with this room. For example, `{ "company": "sell-and-more" }`. The custom fields are not displayed in the workspace UI.',
          })
          .exactOptional(),
        abacAttributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Optional. Creates the private channel as an ABAC-managed room with these attributes. Map of attribute keys to the values to assign, for example `{ "clearance": ["secret"] }`. Keys and values can contain letters, digits, `_` and `-`. Use 1 to 10 keys, each with 1 to 10 unique values.\nRequires ABAC to be enabled and the `create-abac-managed-room` permission. You can only assign values returned by `GET /api/v1/abac/attributes.listAssignable`. You must meet the attributes yourself; otherwise the request fails with `error-abac-creator-not-admitted` and no room is created. A value outside the values you are offered returns `error-abac-invalid-attributes`. Members who do not meet the attributes are not added and are listed in `skippedMembers`.',
            examples: [{ clearance: ['secret'] }],
          })
          .exactOptional(),
        extraData: z
          .object({
            broadcast: z
              .boolean()
              .meta({
                description: 'Whether the group should be a broadcast group. False by default.',
              })
              .exactOptional(),
            encrypted: z
              .boolean()
              .meta({
                description:
                  'Whether the private room should use end-to-end encryption. When **Force end-to-end encryption on private rooms** is enabled, omit this field or set it to `true`. Setting it to `false` returns the `error-encrypted-private-rooms-enforced` error. Federated private rooms are exempt from this policy.',
              })
              .exactOptional(),
            teamId: z
              .string()
              .meta({
                description:
                  'Enter the team ID for which you want to create a group. You will get an error if the team does not exist.',
              })
              .exactOptional(),
            xmppFederated: z
              .boolean()
              .meta({
                description:
                  "Set to `true` to create the private channel as an XMPP federated room that users on remote XMPP servers can join. Its XMPP address is built from the private channel name, the MUC subdomain, and the domain set for the native XMPP server.\nThe native XMPP server must be enabled with a valid domain. Otherwise, the request fails with `error-xmpp-federation-disabled`. You can't combine it with `federated`, `encrypted`, `broadcast`, or `readOnly`; the request fails with `error-xmpp-room-options-not-allowed`. With `abacAttributes`, the request fails with `error-abac-federated-room-attributes`.\nThe created private channel is returned with an `xmppFederation` object that holds its XMPP address in `muc`.",
                examples: [true],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enter the following details for the object:\n\nNote: For more information, see <a href="https://docs.rocket.chat/docs/channels" target="_blank">Channels</a>.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "Enter the room ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description:
              'Enter the room name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.history',
    sValidator(
      'query',
      z.object({
        roomId: z.string(),
        latest: z.string().exactOptional(),
        oldest: z.string().exactOptional(),
        inclusive: z.stringbool().exactOptional(),
        unreads: z.stringbool().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.info',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.invite',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. This parameter is required if no `roomName` is provided. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
        roomName: z
          .string()
          .meta({
            description: 'The group name. This parameter is required if no `roomId` is provided.',
            examples: ['private-abc'],
          })
          .exactOptional(),
        userId: z
          .string()
          .meta({
            description:
              'The ID of the user to be invited. This parameter is required if no `username`, `userIds`, or `usernames` is provided.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description:
              'The username of the user to be invited. This parameter is required if no `userId`, `userIds`, or `usernames` is provided.',
            examples: ['john.doe'],
          })
          .exactOptional(),
        userIds: z
          .array(z.string())
          .meta({
            description:
              'An array of user IDs to invite. This parameter is required if no `userId`, `username`, or `usernames` is provided.',
            examples: [['nSYqWzZ4GsKTX4dyK', 'SYqWzZ4Gsasdfgh']],
          })
          .exactOptional(),
        usernames: z
          .array(z.string())
          .meta({
            description:
              'An array of usernames to invite. This parameter is required if no `userId`, `username`, or `userIds` is provided.',
            examples: [['john.doe', 'jane.doe']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.kick',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private room ID from which you want to remove the user.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'Enter the user ID that you want to remove.',
            examples: ['nSYqWzZ4GsKTX4dyK'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.leave',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The group ID that you want to leave.',
            examples: ['ByehQjC44FwMeiLbX'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.listAll',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.list',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.members',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.messages',
    sValidator(
      'query',
      z.object({
        roomId: z.string().exactOptional(),
        roomName: z.string().exactOptional(),
        sort: z.any().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        mentionIds: z.string().exactOptional(),
        starredIds: z.string().exactOptional(),
        pinned: z.stringbool().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.moderators',
    sValidator(
      'query',
      z.object({ roomId: z.string().exactOptional(), roomName: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.open',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z.string().meta({ description: 'The user ID.', examples: ['oCHkav5Zf6vmpu2W2'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.removeModerator',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        userId: z
          .string()
          .meta({
            description: 'The ID of the user to be removed as owner ',
            examples: ['oCHkav5Zf6vmpu2W2'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.rename',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        name: z
          .string()
          .meta({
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
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        announcement: z
          .string()
          .meta({
            description: 'The announcement to set for the private group.',
            examples: ['Test announcement'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setCustomFields',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group's ID. Alternatively, use the `roomName` parameter and provide the room's name as the value. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['euzoT67Gx6nXcn66M'],
          }),
        customFields: z
          .object({})
          .meta({ description: 'The custom fields to set for the private group.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setDescription',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        description: z
          .string()
          .meta({
            description: 'Enter a description for the private channel.',
            examples: ['Test description'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setPurpose',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z.string().meta({ description: 'The private group ID.' }),
        purpose: z.string().meta({ description: 'The group purpose' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setReadOnly',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The private group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMei5LbX'],
          }),
        readOnly: z
          .boolean()
          .meta({
            description: 'Boolean to represent the group read-only status',
            examples: [true],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setTopic',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        topic: z
          .string()
          .meta({ description: "Enter the group's topic.", examples: ['QA discussions'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setType',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description:
              "The group ID. You can find the IDs by using any of the following endpoints:\n* <a href='https://developer.rocket.chat/apidocs/get-list-of-user-groups' target='_blank'>Get List of User Groups</a>: This endpoint returns all private channels in the workspace, if you have the required permissions to view them.\n* <a href='https://developer.rocket.chat/apidocs/get-groups' target='_blank'>Get Groups</a>: This endpoint returns the private channels that you are a member of.",
          }),
        type: z.string().meta({ description: 'Enter the group type.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.unarchive',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'The room ID that you want to unarchive.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.files',
    sValidator(
      'query',
      z.object({
        roomName: z.string().exactOptional(),
        roomId: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        typeGroup: z.string().exactOptional(),
        name: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.setEncrypted',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        encrypted: z.boolean().meta({ description: 'Whether or not to encrypt the room.' }),
        roomId: z
          .string()
          .meta({
            description:
              'The group ID. Alternatively, use the `roomName` parameter and enter the group name.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/groups.convertToTeam',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        roomId: z
          .string()
          .meta({
            description: 'Enter the private channel that you want to convert to a private team.',
            examples: ['JZ8Y2dLfYhsg323Rf'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/groups.roles',
    sValidator(
      'query',
      z.object({ roomId: z.string().meta({ examples: ['67ade8ef57422a89b02e2ce3'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/directory',
    sValidator(
      'query',
      z.object({
        text: z.string().exactOptional(),
        type: z.string().exactOptional(),
        workspace: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.open',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ roomId: z.string().meta({ description: 'The ID of the room to open.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.hide',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ roomId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/findOrCreateInvite',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        rid: z.string().meta({ description: 'The room ID that the invite is being created for.' }),
        days: z
          .int()
          .meta({
            description:
              'The number of days that the invite will be valid for. Send `0` for unlimited.',
          }),
        maxUses: z
          .int()
          .meta({
            description: 'The number of times that the invite can be used. Send `0` for unlimited.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.roles',
    sValidator(
      'query',
      z.object({ rid: z.string().meta({ examples: ['658282732dd9f928ad989e98'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.isMember',
    sValidator('query', z.object({ roomId: z.string(), userId: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rooms.autocomplete.channelAndPrivate.withPagination',
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z.any().exactOptional(),
        selector: z.string().meta({ examples: ['{"name":"api"}'] }),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.media/:rid',
    sValidator(
      'param',
      z.object({ rid: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }) }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'form',
      z.object({
        file: z.file().meta({ description: 'The file to upload.' }),
        content: z
          .string()
          .meta({
            description:
              'A JSON-encoded object containing additional metadata for the uploaded file.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rooms.mediaConfirm/:rid/:fileId',
    sValidator(
      'param',
      z.object({
        rid: z.string().meta({ examples: ['66cd971f6fcbb8e8b3cf8e69'] }),
        fileId: z.string().meta({ examples: ['69424442ddfe6ceaf280f93f'] }),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .meta({ description: 'Enter a file description.', examples: ['file description'] })
          .exactOptional(),
        fileName: z
          .string()
          .meta({
            description: 'Overrides the file name stored during upload.',
            examples: ['renamed-file.jpg'],
          })
          .exactOptional(),
        fileContent: z
          .object({})
          .meta({ description: 'Overrides the file content stored during upload.' })
          .exactOptional(),
        emoji: z
          .string()
          .meta({
            description:
              'The emoji you enter will be displayed as the avatar when the message is sent.',
            examples: [':one:'],
          })
          .exactOptional(),
        groupable: z
          .boolean()
          .meta({ description: 'Whether or not multiple messages can be grouped.' })
          .exactOptional(),
        msg: z
          .string()
          .meta({
            description: 'Enter a message to be sent with the file.',
            examples: ['hello world'],
          })
          .exactOptional(),
        tmid: z
          .string()
          .meta({
            description: 'If you want to send the file to a thread, enter the thread ID here.',
            examples: ['ZSnsznbWKqppnRny5'],
          })
          .exactOptional(),
        avatar: z
          .string()
          .meta({
            description:
              'Enter the avatar that will be displayed when the message is sent. You need the `message-impersonate` permission.',
            examples: ['https://picsum.photos/200'],
          })
          .exactOptional(),
        alias: z
          .string()
          .meta({
            description:
              'Enter the alias that will be used instead of your username when sending the message. You need the `message-impersonate` permission.',
            examples: ['test user'],
          })
          .exactOptional(),
        customFields: z
          .string()
          .meta({
            description:
              "Enter custom fields if you have defined them in the <a href='https://docs.rocket.chat/docs/message' target='_blank'>Message</a> settings.",
            examples: ['{\\"priority\\": \\"low\\"}'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/uploads.delete',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        fileId: z
          .string()
          .meta({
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
    sValidator('param', z.object({ _id: z.string() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/useInviteToken',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ token: z.string().meta({ description: 'The invite token to use.' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Map of attribute keys to the values the room requires, for example `{ "department": ["navControl"] }`. Replaces every attribute the room has. A member must hold every value listed for a key to keep access. Send an empty object to remove all attributes.',
            examples: [{ department: ['navControl'] }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ values: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator('json', z.object({ values: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/rooms/:rid/attributes/:key',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        key: z.string().exactOptional(),
        values: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/attributes',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({ key: z.string().exactOptional(), values: z.array(z.string()).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/users/sync',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        usernames: z.array(z.string()).exactOptional(),
        ids: z.array(z.string()).exactOptional(),
        emails: z.array(z.string()).exactOptional(),
        ldapIds: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        key: z.string().meta({ examples: ['my_department'] }),
        values: z.array(z.string()).meta({ examples: [['eng', 'sales']] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/abac/attributes/:_id',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes/:key/is-in-use',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listKeys',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/attributes.listAssignable',
    sValidator('query', z.object({ rid: z.string().exactOptional() })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/rooms',
    sValidator(
      'query',
      z.object({
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        filter: z.string().exactOptional(),
        filterType: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/abac/rooms.evaluateMembership',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.object({
        members: z
          .array(z.string())
          .meta({
            description:
              'New room form only (required). Usernames of the users to evaluate. Values must be unique.',
            examples: [['jane.doe', 'john.roe']],
          })
          .exactOptional(),
        excludeSelf: z
          .boolean()
          .default(false)
          .meta({
            description:
              'New room form only. If `true`, the caller is not evaluated as a member. Defaults to `false`.',
            examples: [false],
          })
          .exactOptional(),
        rid: z
          .string()
          .meta({
            description:
              'Existing room form only (required). The ID of the private room whose members you want to evaluate.',
            examples: ['64f0a1c2b3d4e5f6a7b8c9d0'],
          })
          .exactOptional(),
        attributes: z
          .record(z.string(), z.array(z.string()))
          .meta({
            description:
              'Required. Map of attribute keys to the values to evaluate. Keys and values can contain letters, digits, `_` and `-`. Each key takes 1 to 10 unique values, and up to 10 keys are allowed.\nIn the new room form, at least one key is required. In the existing room form, an empty object previews clearing all attributes.',
            examples: [{ clearance: ['secret'] }],
          }),
        filter: z
          .string()
          .meta({
            description:
              'Existing room form only. Text to search members by. Matches the username or the name.',
            examples: ['jane'],
          })
          .exactOptional(),
        group: z
          .enum(['loses', 'retains'])
          .meta({
            description:
              'Existing room form only. Return only the members who would lose access (`loses`) or keep it (`retains`).',
            examples: ['loses'],
          })
          .exactOptional(),
        after: z
          .object({ _id: z.string().exactOptional(), username: z.string().exactOptional() })
          .meta({
            description:
              'Existing room form only. The `next` cursor from the previous response, used to fetch the next page.',
            examples: [{ _id: 'aB3dE5fG7hJ9kL1mN', username: 'jane.doe' }],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/audit',
    sValidator(
      'query',
      z.object({
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
        actor: z.string().exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/abac/pdp/health',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.get',
    sValidator(
      'query',
      z.object({
        updatedSince: z
          .string()
          .meta({ examples: ['2017-11-25T15:08:17.248Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions.getOne',
    sValidator('query', z.object({ roomId: z.string().meta({ examples: ['ByehQjC44FwMeiLbX'] }) })),
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.read',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.union([
        z.object({
          roomId: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
        z.object({
          rid: z
            .string()
            .meta({
              description: 'The room ID.',
              examples: ['L6su9mxwdDkvdSaT9hvzu8z6mHFigiXy6Y'],
            }),
          readThreads: z.boolean().exactOptional(),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions.unread',
    sValidator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    sValidator(
      'json',
      z.union([
        z.object({ roomId: z.string().meta({ description: 'The room ID.' }) }),
        z.object({
          firstUnreadMessage: z
            .looseObject({
              _id: z.string().meta({ description: 'The message ID.' }).exactOptional(),
            })
            .refine((val) => [' _id'].every((key) => key in val)),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
