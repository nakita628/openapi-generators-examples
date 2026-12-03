import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemKindSchema,
  ClientCapabilitiesDtoSchema,
  GeneralCommandSchema,
  GeneralCommandTypeSchema,
  MediaTypeSchema,
  MessageCommandSchema,
  PlayCommandSchema,
  PlaybackProgressInfoSchema,
  PlaybackStartInfoSchema,
  PlaybackStopInfoSchema,
  PlaystateCommandSchema,
  SessionInfoDtoSchema,
} from '../components'

const t = initTRPC.create()

export const SessionsRouter = t.router({
  postSessionsPlaying: t.procedure
    .input(PlaybackStartInfoSchema.describe('Class PlaybackStartInfo.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingPing: t.procedure.input(type({ playSessionId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsPlayingProgress: t.procedure
    .input(PlaybackProgressInfoSchema.describe('Class PlaybackProgressInfo.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsPlayingStopped: t.procedure
    .input(PlaybackStopInfoSchema.describe('Class PlaybackStopInfo.'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessions: t.procedure
    .input(
      type({
        'controllableByUserId?': 'string.uuid',
        'deviceId?': 'string',
        'activeWithinSeconds?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SessionInfoDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommand: t.procedure
    .input(type({ sessionId: 'string', body: GeneralCommandSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdCommandCommand: t.procedure
    .input(
      type({
        sessionId: 'string',
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdMessage: t.procedure
    .input(
      type({
        sessionId: 'string',
        body: MessageCommandSchema.describe('A command to display a message on a client.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlaying: t.procedure
    .input(
      type({
        sessionId: 'string',
        playCommand: PlayCommandSchema.describe('Enum PlayCommand.'),
        itemIds: 'string.uuid[]',
        'startPositionTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'mediaSourceId?': 'string',
        'audioStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'subtitleStreamIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdPlayingCommand: t.procedure
    .input(
      type({
        sessionId: 'string',
        command: PlaystateCommandSchema.describe('Enum PlaystateCommand.'),
        'seekPositionTicks?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'controllingUserId?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdSystemCommand: t.procedure
    .input(
      type({
        sessionId: 'string',
        command: GeneralCommandTypeSchema.describe(
          'This exists simply to identify a set of known commands.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdUserUserId: t.procedure
    .input(type({ sessionId: 'string', userId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSessionsSessionIdUserUserId: t.procedure
    .input(type({ sessionId: 'string', userId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsSessionIdViewing: t.procedure
    .input(
      type({
        sessionId: 'string',
        itemType: BaseItemKindSchema.describe('The base item kind.'),
        itemId: 'string',
        itemName: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilities: t.procedure
    .input(
      type({
        'id?': 'string',
        'playableMediaTypes?': type(MediaTypeSchema).array(),
        'supportedCommands?': type(GeneralCommandTypeSchema).array(),
        'supportsMediaControl?': 'boolean',
        'supportsPersistentIdentifier?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsCapabilitiesFull: t.procedure
    .input(
      type({
        'id?': 'string',
        body: ClientCapabilitiesDtoSchema.describe('Client capabilities dto.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSessionsLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSessionsViewing: t.procedure
    .input(type({ 'sessionId?': 'string', itemId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
