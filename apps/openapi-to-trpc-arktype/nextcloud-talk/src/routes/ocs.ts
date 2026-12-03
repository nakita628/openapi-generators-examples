import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BanSchema,
  BotFeaturesSchema,
  BotSchema,
  BotWithDetailsSchema,
  CallPeerSchema,
  CapabilitiesSchema,
  ChatMentionSuggestionSchema,
  ChatMessageSchema,
  ChatMessageWithParentSchema,
  ChatReminderSchema,
  ChatReminderUpcomingSchema,
  ConversationPresetSchema,
  ConversationTagSchema,
  DashboardEventSchema,
  FederationInviteSchema,
  InvitationListSchema,
  LiveTranscriptionLanguageSchema,
  MatrixAccountSchema,
  MatrixDirectoryRoomSchema,
  MatrixDirectoryUserSchema,
  MatrixHomeserverSchema,
  MatrixLinkHomeserverSchema,
  MatrixVerificationSchema,
  MatterbridgeConfigFieldsSchema,
  MatterbridgeProcessStateSchema,
  MatterbridgeWithProcessStateSchema,
  OCSMetaSchema,
  ParticipantSchema,
  PollDraftSchema,
  PollSchema,
  ReactionSchema,
  RoomSchema,
  ScheduledMessageSchema,
  SignalingSessionSchema,
  SignalingSettingsSchema,
  ThreadInfoSchema,
} from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'darkTheme?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatar: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarEmoji: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        emoji: type('string').describe('Emoji'),
        'color?': type('string | null').describe('Color of the emoji'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenAvatarDark: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMatrixAvatarSize: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        mxid: 'string',
        'darkTheme?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(BanSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBanToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        actorType: type("'users' | 'guests' | 'emails' | 'ip'").describe(
          'Type of actor to ban, or `ip` when banning a clients remote address',
        ),
        actorId: type('string').describe(
          'Actor ID or the IP address or range in case of type `ip`',
        ),
        'internalNote?': type('string').describe('Optional internal note (max. 4000 characters)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: BanSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBanTokenBanId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        banId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        botId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).or('null') }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenBotId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        botId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(BotSchema).or('null') }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        mode: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n | 3n')
          .describe('Mode of the breakout rooms'),
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20'))
          .describe(
            'Number of breakout rooms - Constants {@see BreakoutRoom::MINIMUM_ROOM_AMOUNT} and {@see BreakoutRoom::MAXIMUM_ROOM_AMOUNT}',
          ),
        'attendeeMap?': type('string').describe('Mapping of the attendees to breakout rooms'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenBroadcast: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        message: type('string').describe('Message to broadcast'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenAttendees: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeMap: type('string').describe(
          'JSON encoded mapping of the attendees to breakout rooms `array<int, int>`',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRequestAssistance: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenRooms: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBreakoutRoomsTokenSwitch: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        target: type('string').describe('Target breakout room'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionDashboardEvents: t.procedure
    .input(type({ apiVersion: "'v4'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DashboardEventSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenMutualEvents: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(DashboardEventSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(CallPeerSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        flags: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15'))
          .describe('New flags'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'flags?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15')),
        )
          .or('null')
          .describe('In-Call flags'),
        'silent?': type('boolean').describe('Join the call silently'),
        'recordingConsent?': type('boolean').describe(
          'When the user ticked a checkbox and agreed with being recorded (Only needed when the `config => call => recording-consent` capability is set to {@see RecordingService::CONSENT_REQUIRED_YES} or the capability is {@see RecordingService::CONSENT_REQUIRED_OPTIONAL} and the conversation `recordingConsent` value is {@see RecordingService::CONSENT_REQUIRED_YES} )',
        ),
        'silentFor?': type('string[]').describe(
          'Send no call notification for previous participants',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallToken: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'all?': 'boolean',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenDownload: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'format?': "'csv'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        sessionId: type('string').describe('Federated session id to update the flags with'),
        flags: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15'))
          .describe('New flags'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        sessionId: type('string').describe('Federated session id to join with'),
        'flags?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
            .narrow((data, ctx) => data <= 15n || ctx.mustBe('at most 15')),
        )
          .or('null')
          .describe('In-Call flags'),
        'silent?': type('boolean').describe('Join the call silently'),
        'recordingConsent?': type('boolean').describe('Agreement to be recorded'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionCallTokenFederation: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        sessionId: 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenRingAttendeeId: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionCallTokenDialoutAttendeeId: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCallTokenNotificationState: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        lookIntoFuture: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
        'lastKnownMessageId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'lastCommonReadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'timeout?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 30n || ctx.mustBe('at most 30')),
        'setReadMarker?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'includeLastKnown?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'noStatusUpdate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'markNotificationsAsRead?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        message: type('string').describe('the message to send'),
        'actorDisplayName?': type('string').describe('for guests'),
        'referenceId?': type('string').describe(
          'for the message to be able to later identify it again',
        ),
        'replyTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Parent id which this message is a reply to'),
        'replyToToken?': type('string').describe('Parent token to which reply is initiated'),
        'silent?': type('boolean').describe(
          'If sent silent the chat message will not create any notifications',
        ),
        'threadTitle?': type('string').describe(
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        ),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ScheduledMessageSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSchedule: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        message: type('string').describe('The message to send'),
        sendAt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('When to send the scheduled message'),
        'replyTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Parent id which this scheduled message is a reply to'),
        'silent?': type('boolean').describe(
          'If sent silent the scheduled message will not create any notifications when sent',
        ),
        'threadTitle?': type('string').describe(
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        ),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Thread id without quoting a specific message (requires `threads` capability)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('string').and(/^[0-9]+$/),
        message: type('string').describe('The scheduled message to send'),
        sendAt: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('When to send the scheduled message'),
        'silent?': type('boolean').describe(
          'If sent silent the scheduled message will not create any notifications',
        ),
        'threadTitle?': type('string').describe(
          'The thread title if scheduled message is creating a thread',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ScheduledMessageSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenScheduleMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('string').and(/^[0-9]+$/),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({}) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        objectType: 'string',
        'lastKnownMessageId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 200n || ctx.mustBe('at most 200')),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': ChatMessageSchema }) }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenShare: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        objectType: type('string').describe('Type of the object'),
        objectId: type('string').describe('ID of the object'),
        'metaData?': type('string').describe(
          'Additional metadata, sample value: `{\\"type\\":\\"geo-location\\",\\"id\\":\\"geo:52.5450511,13.3741463\\",\\"name\\":\\"Nextcloud Berlin Office\\",\\"latitude\\":\\"52.5450511\\",\\"longitude\\":\\"13.3741463\\"}`',
        ),
        'actorDisplayName?': type('string').describe('Guest name'),
        'referenceId?': type('string').describe('Reference ID'),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Thread id which this message is a reply to without quoting a specific message (also requires `threads` capability)',
          ),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenSummarize: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        fromMessageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .describe('Offset from where on the summary should be generated'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            taskId: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
            'nextOffset?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdContext: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        message: type('string').describe('the message to send'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ChatMessageWithParentSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Timestamp of the reminder'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ChatReminderSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdReminder: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ 'error?': 'string' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatUpcomingReminders: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ChatReminderUpcomingSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'lastReadMessage?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= -2n || ctx.mustBe('at least -2')),
        )
          .or('null')
          .describe('ID if the last read message (Optional only with `chat-read-last` capability)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenRead: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenShareOverview: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 20n || ctx.mustBe('at most 20')),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': type(ChatMessageSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'pinUntil?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Unix timestamp when to unpin the message'),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPin: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({
        ocs: type({ meta: OCSMetaSchema, data: type(ChatMessageWithParentSchema).or('null') }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionChatTokenMessageIdPinSelf: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenMentions: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        search: 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'includeStatus?': 'boolean',
      }),
    )
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ChatMentionSuggestionSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachmentFolder: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'fileNames?': type('string[]').describe('Desired filenames to probe'),
        'allowUpdate?': type('boolean').describe('Allow recipients to modify shared files'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ folder: 'string', renames: type(type({ '[string]': 'string' })).array() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenAttachment: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        filePath: type('string').describe(
          'Path of the file relative to the user\'s home root (e.g. "Talk/Group Chat-abc123/Draft/uuid.jpg")',
        ),
        referenceId: type('string').describe('Client-generated reference ID for the message'),
        'talkMetaData?': type('string').describe(
          'JSON-encoded metadata (caption, messageType, silent, …)',
        ),
        'fileName?': type('string').describe(
          'Desired final file name; the service resolves conflicts by appending " (1)", " (2)", … if already taken',
        ),
        'allowUpdate?': type('boolean').describe('Allow recipients to modify shared files'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ renames: type(type({ '[string]': 'string' })).array() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(type({ apiVersion: "'v4'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ConversationTagSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionTags: t.procedure
    .input(type({ apiVersion: "'v4'", name: type('string').describe('Name of the tag') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        tagId: type('string').and(/^\d+$/),
        name: type('string').describe('New name for the tag'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionTagsTagId: t.procedure
    .input(type({ apiVersion: "'v4'", tagId: type('string').and(/^\d+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsReorder: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        orderedIds: type('string[]').describe('Ordered list of tag IDs'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ConversationTagSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionTagsTagIdCollapsed: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        tagId: type('string').and(/^\d+$/),
        collapsed: type('boolean').describe('Whether the tag should be collapsed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ConversationTagSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFileFileId: t.procedure
    .input(type({ apiVersion: "'v1'", fileId: type('string').and(/^.+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPublicshareShareToken: t.procedure
    .input(type({ apiVersion: "'v1'", shareToken: type('string').and(/^.+$/) }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ token: 'string', userId: 'string', userDisplayName: 'string' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionGuestTokenName: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        displayName: type('string').describe('New display name'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionLanguages: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': LiveTranscriptionLanguageSchema }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTranslationLanguages: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            originLanguages: type({ '[string]': LiveTranscriptionLanguageSchema }),
            targetLanguages: type({ '[string]': LiveTranscriptionLanguageSchema }),
            defaultTargetLanguageId: 'string',
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenLanguage: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        languageId: type('string').describe('the ID of the language to set'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionLiveTranscriptionTokenTargetLanguage: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        targetLanguageId: type('string').describe('the ID of the language to set'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            canLink: 'boolean',
            account: type(MatrixAccountSchema).or('null'),
            connected: 'boolean',
            homeservers: type(MatrixLinkHomeserverSchema).array(),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(type({ apiVersion: "'v1'", password: type('string').describe('Matrix password') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        homeserverId: type('string').describe('Id of the homeserver'),
        user: type('string').describe('Matrix localpart or full user id'),
        password: type('string').describe('Matrix password'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixAccountSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccount: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountCheck: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ account: MatrixAccountSchema, connected: 'boolean' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixVerificationSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAccountVerification: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAccountBackup: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        recoveryKey: type('string').describe('Recovery key as shown by Matrix clients'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            restored: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryRooms: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        'search?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'since?': 'string',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            rooms: type(MatrixDirectoryRoomSchema).array(),
            nextBatch: 'string | null',
            total: type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            ).or('null'),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixDirectoryUsers: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        'search?': 'string',
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ users: type(MatrixDirectoryUserSchema).array(), limited: 'boolean' }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixInviteId: t.procedure
    .input(type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoom: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        'name?': type('string').describe('Name of the room, ignored for direct chats'),
        'topic?': type('string').describe('Topic of the room'),
        'invites?': type('string[]').describe('Matrix user ids to invite'),
        'direct?': type('boolean').describe('Create a direct chat with the only invited user'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixRoomJoin: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        reference: type('string').describe(
          'Room alias like `#room:example.org`, room id or a matrix.to link',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ token: 'string | null' }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatterbridgeWithProcessStateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        enabled: type('boolean').describe('If the bridge should be enabled'),
        'parts?': MatterbridgeConfigFieldsSchema.describe('New parts'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridgeToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeTokenProcess: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatterbridgeProcessStateSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        question: type('string').describe('Question of the poll'),
        options: type('string[]').describe('Options of the poll'),
        resultMode: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('Mode how the results will be shown'),
        maxVotes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of maximum votes per voter'),
        'draft?': type('boolean').describe(
          'Whether the poll should be saved as a draft (only allowed for moderators and with `talk-polls-drafts` capability)',
        ),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Thread id which this poll should be posted into (also requires `threads` capability)',
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenDraftPollId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pollId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        question: type('string').describe('Question of the poll'),
        options: type('string[]').describe('Options of the poll'),
        resultMode: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('Mode how the results will be shown'),
        maxVotes: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of maximum votes per voter'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PollDraftSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenDrafts: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(PollDraftSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pollId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pollId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'optionIds?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        )
          .array()
          .describe('IDs of the selected options'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionPollTokenPollId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pollId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: PollSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPollTokenPollIdExportFormat: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pollId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        format: "'ods' | 'csv'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionPresetsRoom: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(ConversationPresetSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionPublicshareauth: t.procedure
    .input(
      type({ apiVersion: "'v1'", shareToken: type('string').describe('Token of the file share') }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ token: 'string', name: 'string', displayName: 'string' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'reaction?': 'string | null',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': type(ReactionSchema).array() }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        reaction: type('string').describe('Emoji to add'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': type(ReactionSchema).array() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionReactionTokenMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        reaction: 'string',
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ '[string]': type(ReactionSchema).array() }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        status: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Type of the recording'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingToken: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRecordingTokenNotification: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRetry: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        taskId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('ID of the failed task'),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Timestamp of the notification to be dismissed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenShareChat: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        fileId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('ID of the file'),
        timestamp: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('Timestamp of the notification to be dismissed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        'noStatusUpdate?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'includeStatus?': 'boolean',
        'modifiedSince?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'includeLastMessage?': 'boolean',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoom: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        'roomType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Type of the room'),
        'invite?': type('string').describe(
          'User, group, … ID to invite Deprecated: Use the `$participants` array instead',
        ),
        'roomName?': type('string').describe(
          'Name of the room, unless the legacy mode providing `$invite` and `$source` is used, the name must no longer be empty with the `conversation-creation-all` capability (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        ),
        'source?': type('string').describe(
          "Source of the invite ID ('circles' to create a room with a circle, etc.) Deprecated: Use the `$participants` array instead",
        ),
        'objectType?': type('string').describe(
          'Type of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        ),
        'objectId?': type('string').describe(
          'ID of the object (Ignored if `$roomType` is {@see Room::TYPE_ONE_TO_ONE})',
        ),
        'password?': type('string').describe(
          'The room password (only available with `conversation-creation-password` capability) (Ignored if `$roomType` is not {@see Room::TYPE_PUBLIC})',
        ),
        'readOnly?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Read only state of the conversation (Default writable) (only available with `conversation-creation-all` capability)',
          ),
        'listable?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n')
          .describe(
            'Scope where the conversation is listable (Default not listable for anyone) (only available with `conversation-creation-all` capability)',
          ),
        'messageExpiration?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe(
            'Seconds after which messages will disappear, 0 disables expiration (Default 0) (only available with `conversation-creation-all` capability)',
          ),
        'lobbyState?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Lobby state of the conversation (Default lobby is disabled) (only available with `conversation-creation-all` capability)',
          ),
        'lobbyTimer?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe(
            'Timer when the lobby will be removed (Default null, will not be disabled automatically) (only available with `conversation-creation-all` capability)',
          ),
        'sipEnabled?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n')
          .describe(
            'Whether SIP dial-in shall be enabled (only available with `conversation-creation-all` capability)',
          ),
        'permissions?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe(
            'Default permissions for participants (only available with `conversation-creation-all` capability)',
          ),
        'recordingConsent?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Whether participants need to agree to a recording before joining a call (only available with `conversation-creation-all` capability)',
          ),
        'mentionPermissions?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe(
            'Who can mention at-all in the chat (only available with `conversation-creation-all` capability)',
          ),
        'description?': type('string').describe(
          'Description for the conversation (limited to 2.000 characters) (only available with `conversation-creation-all` capability)',
        ),
        'emoji?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Emoji for the avatar of the conversation (only available with `conversation-creation-all` capability)',
          ),
        'avatarColor?': type(
          type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        )
          .or('null')
          .describe(
            'Background color of the avatar (Only considered when an emoji was provided) (only available with `conversation-creation-all` capability)',
          ),
        'participants?': InvitationListSchema.describe(
          'List of participants to add grouped by type (only available with `conversation-creation-all` capability)',
        ),
        'owner?': type('string').describe(
          'User ID that will be used as actor and made owner of the conversation. Required when the request is authenticated as external call service, otherwise ignored.',
        ),
        'preset?': type('string | null').describe(
          'Identifier of the preset that was used (only available with `conversation-preset` capability)',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionListedRoom: t.procedure
    .input(type({ apiVersion: "'v4'", 'searchTerm?': 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRooms: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(RoomSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        roomName: type('string').describe('New name'),
        'owner?': type('string').describe(
          'User ID of an owner of the conversation that will be used as actor. Required when the request is authenticated as external call service, otherwise ignored.',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomToken: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomNoteToSelf: t.procedure
    .input(type({ apiVersion: "'v4'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFavorite: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotify: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        level: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New level'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenNotifyCalls: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        level: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New level'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenDescription: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        description: type('string').describe(
          'New description for the conversation (limited to 2.000 characters, was 500 before Talk 21)',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenObject: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'includeStatus?': 'boolean',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        owner: type('string').describe(
          'User ID of an owner of the conversation that will be used as actor',
        ),
        'participants?': InvitationListSchema.describe(
          'List of participants the conversation should have grouped by type',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipants: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        newParticipant: type('string').describe('New participant'),
        'source?': type(
          "'users' | 'groups' | 'circles' | 'emails' | 'federated_users' | 'phones' | 'teams'",
        ).describe('Source of the participant'),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            'type?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenBreakoutRoomsParticipants: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'includeStatus?': 'boolean',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsSelf: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendees: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'password?': type('string').describe(
          'New password (only available with `conversation-creation-password` capability)',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPublic: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenReadOnly: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        state: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('New read-only state'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenListable: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        scope: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n')
          .describe('Scope where the room is listable'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenMentionPermissions: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        mentionPermissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('New mention permissions'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPassword: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        password: type('string').describe('New password'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenArchive: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenPreserve: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenTags: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'tagIds?': type('string[]').describe('IDs of tags to assign (empty array to unassign all)'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportant: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenSensitive: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'password?': type('string').describe('Password of the room'),
        'force?': type('boolean').describe('Create a new session if necessary'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsActive: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsState: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        state: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('of the room'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('ID of the attendee'),
        'participantType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Level to promote the attendee to: owner (`1`) or moderator (`2`), `0` to only grant moderator permissions. Guests are promoted to guest moderator (`6`) and can never become owners.',
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenModerators: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'participantType?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenPermissionsMode: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        mode: "'call' | 'default'",
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe('New permissions'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissions: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        attendeeId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('ID of the attendee'),
        method: type("'set' | 'remove' | 'add'").describe(
          "Method of updating permissions ('set', 'remove', 'add')",
        ),
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe('New permissions'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ParticipantSchema).array() }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenAttendeesPermissionsAll: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        method: type("'set' | 'remove' | 'add'").describe(
          "Method of updating permissions ('set', 'remove', 'add')",
        ),
        permissions: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 511n || ctx.mustBe('at most 511'))
          .describe('New permissions'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarLobby: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        state: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n')
          .describe('New state'),
        'timer?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('Timer when the lobby will be removed'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenWebinarSip: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        state: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n')
          .describe('New state'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionRoomTokenRecordingConsent: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        recordingConsent: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'New consent setting for the conversation (Only {@see RecordingService::CONSENT_REQUIRED_NO} and {@see RecordingService::CONSENT_REQUIRED_YES} are allowed here.)',
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenParticipantsResendInvitations: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'attendeeId?': type(
          type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        )
          .or('null')
          .describe('ID of the attendee'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMessageExpiration: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        seconds: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .describe('New time'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenImportEmails: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'testRun?': type('boolean').describe(
          'When set to true, the file is validated and no email is actually sent nor any participant added to the conversation',
        ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            invites: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            duplicates: type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            'invalid?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            'invalidLines?': type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
            ).array(),
            'type?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .narrow((data, ctx) => data >= -1n || ctx.mustBe('at least -1'))
              .narrow((data, ctx) => data <= 6n || ctx.mustBe('at most 6')),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenCapabilities: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(CapabilitiesSchema).or('unknown') }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMeeting: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        calendarUri: type('string').describe(
          "Last part of the calendar URI as seen by the participant e.g. 'personal' or 'company_shared_by_other_user'",
        ),
        start: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp when the meeting starts'),
        'attendeeIds?': type(
          type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ).array(),
        )
          .or('null')
          .describe(
            'List of attendee ids to invite, if null everyone will be invited, if empty array only the actor will receive the event',
          ),
        'end?': type(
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
          .describe('Unix timestamp when the meeting ends, falls back to 60 minutes after start'),
        'title?': type('string | null').describe(
          'Title or summary of the event, falling back to the conversation name if none is given',
        ),
        'description?': type('string | null').describe(
          'Description of the event, falling back to the conversation description if none is given',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        muteUntil: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp until notifications are muted'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenMute: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsUser: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        key: type(
          "'attachment_folder' | 'read_status_privacy' | 'typing_privacy' | 'play_sounds'",
        ).describe('Key to update'),
        'value?': type(
          type('string').or(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ),
        )
          .or('null')
          .describe('New value for the key'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingSettings: t.procedure
    .input(type({ apiVersion: "'v3'", 'token?': 'string' }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: SignalingSettingsSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(type({ apiVersion: "'v3'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type(
            type({ type: 'string', data: type(type(SignalingSessionSchema).array()).or('string') }),
          ).array(),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingToken: t.procedure
    .input(
      type({
        apiVersion: "'v3'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messages: type('string').describe('JSON encoded messages'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedTempUserAvatar: t.procedure
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsRecent: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 50n || ctx.mustBe('at most 50')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ThreadInfoSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatSubscribedThreads: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(ThreadInfoSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsThreadId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        threadId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        threadTitle: type('string').describe('New thread title, must not be empty'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionChatTokenThreadsMessageIdNotify: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        level: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('New level'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: ThreadInfoSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSize: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        cloudId: 'string',
        'darkTheme?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyNewUserAvatarSizeDark: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        cloudId: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSize: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        cloudId: 'string',
        'darkTheme?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionProxyTokenUserAvatarSizeDark: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        size: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('64n | 512n'),
        cloudId: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionFederationInvitationId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionFederationInvitation: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(FederationInviteSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'sessionId?': type('string | null').describe('Federated session id to join with'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenFederationActive: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        sessionId: 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenMessage: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        message: type('string').describe('The message to send'),
        'referenceId?': type('string').describe(
          'For the message to be able to later identify it again',
        ),
        'replyTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Parent id which this message is a reply to'),
        'silent?': type('boolean').describe(
          'If sent silent the chat message will not create any notifications',
        ),
        'threadTitle?': type('string').describe(
          'Only supported when not replying, when given will create a thread (requires `threads` capability)',
        ),
        'threadId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Thread id which this message is a reply to without quoting a specific message (ignored when $replyTo is given, also requires `threads` capability)',
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        reaction: type('string').describe('Reaction to add'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBotTokenReactionMessageId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        messageId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        reaction: 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionBotAskFeatures: t.procedure
    .input(type({ apiVersion: "'v1'", token: type('string').describe('Conversation token') }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: BotFeaturesSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBotAdmin: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(BotWithDetailsSchema).array() }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionCertificateExpiration: t.procedure
    .input(type({ apiVersion: "'v1'", host: 'string' }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            expiration_in_days: type(
              type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                ),
            ).or('null'),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverRequesttrial: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        url: type('string').describe('Server URL'),
        name: type('string').describe('Display name of the user'),
        email: type('string').describe('Email of the user'),
        language: type('string').describe('Language of the user'),
        country: type('string').describe('Country of the user'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ '[string]': type({}) }) }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionHostedsignalingserverDelete: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(
      type({ ocs: type({ meta: OCSMetaSchema, data: type(MatrixHomeserverSchema).array() }) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserver: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        serverName: type('string').describe('Matrix server name, e.g. example.org'),
        'name?': type('string').describe('Label shown to users'),
        'baseUrl?': type('string').describe('Optional client API base URL override'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        id: type('string').and(/^\d+$/),
        'name?': type('string | null').describe('New label'),
        'enabled?': type('boolean | null').describe('Whether users may link accounts on it'),
        'baseUrl?': type('string | null').describe('New client API base URL'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverId: t.procedure
    .input(type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionMatrixAdminHomeserverIdTest: t.procedure
    .input(type({ apiVersion: "'v1'", id: type('string').and(/^\d+$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: MatrixHomeserverSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionBridgeVersion: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ version: 'string' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionBridge: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRecordingWelcomeServerId: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        serverId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ version: 'number' }) }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSettingsSip: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        'sipGroups?': type('string[]').describe('New SIP groups'),
        'dialInInfo?': type('string').describe('New dial info'),
        'sharedSecret?': type('string').describe('New shared secret'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionSignalingWelcomeServerId: t.procedure
    .input(
      type({
        apiVersion: "'v3'",
        serverId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            version: 'string',
            'warning?': 'string',
            'features?': type('string[]').and(type('unknown[] >= 1')),
          }),
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingBackend: t.procedure
    .input(type({ apiVersion: "'v1'" }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenRequestUpload: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        owner: type('string').describe('User that will own the recording file.'),
        fileName: type('string').describe(
          'Suggested file name of the recording. The extension must be one of the allowed recording formats.',
        ),
      }),
    )
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({ token: 'string', password: 'string', fileName: 'string' }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRecordingTokenStore: t.procedure
    .input(
      type({
        apiVersion: "'v1'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        'owner?': type('string | null').describe(
          'User that will own the recording file. `null` is actually not allowed and will always result in a "400 Bad Request". It\'s only allowed code-wise to handle requests where the post data exceeded the limits, so we can return a proper error instead of "500 Internal Server Error".',
        ),
        'fileName?': type('string | null').describe(
          'The sanitized file name returned by the request-upload request. When provided, no multipart `file` is expected.',
        ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOcsV2PhpAppsSpreedApiApiVersionRoomTokenPinPin: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pin: type('string').and(/^\d{7,32}$/),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialin: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        pin: type('string').describe('PIN the participant used to dial-in'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomDirectDialIn: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        phoneNumber: type('string').describe('Phone number that is called'),
        caller: type('string').describe('Phone number of the person calling in'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenVerifyDialout: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        number: type('string').describe('E164 formatted phone number'),
        'options?': type({
          'actorId?': 'string',
          'actorType?': 'string',
          'attendeeId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        }).describe('Additional details to verify the validity of the request'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionRoomTokenOpenDialIn: t.procedure
    .input(type({ apiVersion: "'v4'", token: type('string').and(/^[a-z0-9]{4,30}$/) }))
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: RoomSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsSpreedApiApiVersionRoomTokenRejectedDialout: t.procedure
    .input(
      type({
        apiVersion: "'v4'",
        token: type('string').and(/^[a-z0-9]{4,30}$/),
        callId: 'string',
        'options?': 'string',
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOcsV2PhpAppsSpreedApiApiVersionSignalingBackend: t.procedure
    .input(type({ apiVersion: "'v3'" }))
    .output(
      type({
        ocs: type({
          meta: OCSMetaSchema,
          data: type({
            type: 'string',
            'error?': type({ code: 'string', message: 'string' }),
            'auth?': type({
              version: 'string',
              'userid?': 'string',
              'user?': type({ '[string]': type({}) }),
            }),
            'room?': type({
              version: 'string',
              'roomid?': 'string',
              'properties?': type({ '[string]': type({}) }),
              'permissions?': 'string[]',
              'session?': type({ '[string]': type({}) }),
            }),
          }),
        }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
