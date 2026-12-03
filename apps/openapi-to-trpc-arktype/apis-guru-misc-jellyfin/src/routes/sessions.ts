import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceProfileSchema,
  GeneralCommandTypeSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
  SessionInfoSchema,
} from '../components'

const t = initTRPC.create()

export const SessionsRouter = t.router({
  getSessions: t.procedure
    .input(
      type({
        'controllableByUserId?': type('string.uuid | null').describe(
          'Filter by sessions that a given user is allowed to remote control.',
        ),
        'deviceId?': type('string | null').describe('Filter by device Id.'),
        'activeWithinSeconds?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. Filter by sessions that were active in the last n seconds.'),
      }),
    )
    .output(type(SessionInfoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      type({
        'id?': type('string | null').describe('The session id.'),
        'playableMediaTypes?': type('string[] | null').describe(
          'A list of playable media types, comma delimited. Audio, Video, Book, Photo.',
        ),
        'supportedCommands?': type(type(GeneralCommandTypeSchema).array())
          .or('null')
          .describe('A list of supported remote control commands, comma delimited.'),
        'supportsMediaControl?': type('boolean').describe(
          'Determines whether media can be played remotely..',
        ),
        'supportsSync?': type('boolean').describe('Determines whether sync is supported.'),
        'supportsPersistentIdentifier?': type('boolean').describe(
          'Determines whether the device supports a unique identifier.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      type({
        'id?': type('string | null').describe('The session id.'),
        'AppStoreUrl?': type('string | null').describe('Gets or sets the app store url.'),
        'DeviceProfile?': DeviceProfileSchema,
        'IconUrl?': type('string | null').describe('Gets or sets the icon url.'),
        'MessageCallbackUrl?': type('string | null').describe(
          'Gets or sets the message callback url.',
        ),
        'PlayableMediaTypes?': type('string[] | null').describe(
          'Gets or sets the list of playable media types.',
        ),
        'SupportedCommands?': type(type(GeneralCommandTypeSchema).array())
          .or('null')
          .describe('Gets or sets the list of supported commands.'),
        'SupportsContentUploading?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports content uploading.',
        ),
        'SupportsMediaControl?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports media control.',
        ),
        'SupportsPersistentIdentifier?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports a persistent identifier.',
        ),
        'SupportsSync?': type('boolean').describe(
          'Gets or sets a value indicating whether session supports sync.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlaying: t.procedure.input(PlaybackStartInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingPing: t.procedure
    .input(type({ 'playSessionId?': type('string | null').describe('Playback session id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingProgress: t.procedure.input(PlaybackProgressInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingStopped: t.procedure.input(PlaybackStopInfoSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(
      type({
        'sessionId?': type('string | null').describe('The session id.'),
        itemId: type('string').describe('The item id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        'Arguments?': type(type({ '[string]': 'string' })).or('null'),
        'ControllingUserId?': 'string.uuid',
        'Name?': GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        text: type('string').describe('The message test.'),
        'header?': type('string | null').describe('The message header.'),
        'timeoutMs?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe(
            'The message timeout. If omitted the user will have to confirm viewing the message.',
          ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        playCommand: PlayCommandSchema,
        itemIds: type('string.uuid[]').describe('The ids of the items to play, comma delimited.'),
        'startPositionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The starting position of the first item.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        command: PlaystateCommandSchema,
        'seekPositionTicks?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .or('null')
          .describe('The optional position ticks.'),
        'controllingUserId?': type('string | null').describe('The optional controlling user id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        command: GeneralCommandTypeSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session id.'),
        userId: type('string.uuid').describe('The user id.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      type({
        sessionId: type('string').describe('The session Id.'),
        itemType: type('string').describe('The type of item to browse to.'),
        itemId: type('string').describe('The Id of the item.'),
        itemName: type('string').describe('The name of the item.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
