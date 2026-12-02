import { Effect, Schema, SchemaTransformation } from 'effect'

export const SourceSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'source type' }),
})
  .annotate({
    description: 'the source of the event.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#source-user',
    },
  })
  .annotate({ identifier: 'Source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const EventModeSchema = Schema.Literals(['active', 'standby'])
  .annotate({ description: 'Channel state.' })
  .annotate({ identifier: 'EventMode' })

export type EventMode = Schema.Schema.Type<typeof EventModeSchema>

export const DeliveryContextSchema = Schema.Struct({
  isRedelivery: Schema.Boolean.annotate({
    description: 'Whether the webhook event is a redelivered one or not.',
  }),
})
  .annotate({ description: "webhook's delivery context information" })
  .annotate({ identifier: 'DeliveryContext' })

export type DeliveryContext = Schema.Schema.Type<typeof DeliveryContextSchema>

export const EventSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type of the event' }),
  source: Schema.optionalKey(SourceSchema),
  timestamp: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Time of the event in milliseconds.' }),
  mode: EventModeSchema,
  webhookEventId: Schema.String.annotate({
    description:
      'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
  }),
  deliveryContext: DeliveryContextSchema,
})
  .annotate({ description: 'Webhook event' })
  .annotate({ identifier: 'Event' })

export type Event = Schema.Schema.Type<typeof EventSchema>

export const CallbackRequestSchema = Schema.Struct({
  destination: Schema.String.check(
    Schema.isPattern(/^U[0-9a-f]{32}$/),
    Schema.makeFilter((input) => [...input].length === 33, {
      expected: 'a string of 33 characters',
    }),
  ).annotate({
    description:
      'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
  }),
  events: Schema.Array(EventSchema).annotate({
    description:
      "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
  }),
})
  .annotate({
    description:
      'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#request-body',
    },
  })
  .annotate({ identifier: 'CallbackRequest' })

export type CallbackRequest = Schema.Schema.Type<typeof CallbackRequestSchema>

export const UserSourceSchema = (() => {
  const M0 = SourceSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      userId: Schema.optionalKey(Schema.String.annotate({ description: 'ID of the source user' })),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['type'].every((key) => Object.hasOwn(input, key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'UserSource' })

export type UserSource = Schema.Schema.Type<typeof UserSourceSchema>

export const GroupSourceSchema = (() => {
  const M0 = SourceSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      groupId: Schema.String.annotate({ description: 'Group ID of the source group chat' }),
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
        }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['type'].every((key) => Object.hasOwn(input, key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'GroupSource' })

export type GroupSource = Schema.Schema.Type<typeof GroupSourceSchema>

export const RoomSourceSchema = (() => {
  const M0 = SourceSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      userId: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
        }),
      ),
      roomId: Schema.String.annotate({ description: 'Room ID of the source multi-person chat' }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(Schema.makeFilter((input) => ['type'].every((key) => Object.hasOwn(input, key))))
    .annotate({ description: 'Source multi-person chat' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RoomSource' })

export type RoomSource = Schema.Schema.Type<typeof RoomSourceSchema>

export const MessageContentSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type' }),
  id: Schema.String.annotate({ description: 'Message ID' }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#message-event',
    },
  })
  .annotate({ identifier: 'MessageContent' })

export type MessageContent = Schema.Schema.Type<typeof MessageContentSchema>

export const MessageEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ replyToken: Schema.optionalKey(Schema.String), message: MessageContentSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['type'].every((key) => Object.hasOwn(input, key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Webhook event object which contains the sent message.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#message-event',
    },
  })
  .annotate({ identifier: 'MessageEvent' })

export type MessageEvent = Schema.Schema.Type<typeof MessageEventSchema>

export const ContentProviderSchema = Schema.Struct({
  type: Schema.Literals(['line', 'external']).annotate({
    description: 'Provider of the image file.',
  }),
  originalContentUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the image file. Only included when contentProvider.type is external.',
    }),
  ),
  previewImageUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL of the preview image. Only included when contentProvider.type is external.',
    }),
  ),
})
  .annotate({ description: 'Provider of the media file.' })
  .annotate({ identifier: 'ContentProvider' })

export type ContentProvider = Schema.Schema.Type<typeof ContentProviderSchema>

export const EmojiSchema = Schema.Struct({
  index: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Index position for a character in text, with the first character being at position 0.',
  }),
  length: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
  }),
  productId: Schema.String.annotate({ description: 'Product ID for a LINE emoji set.' }),
  emojiId: Schema.String.annotate({ description: 'ID for a LINE emoji inside a set.' }),
}).annotate({ identifier: 'Emoji' })

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const MentioneeSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Mentioned target.' }),
  index: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'Index position of the user mention for a character in text, with the first character being at position 0.',
  }),
  length: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
  }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text',
    },
  })
  .annotate({ identifier: 'Mentionee' })

export type Mentionee = Schema.Schema.Type<typeof MentioneeSchema>

export const MentionSchema = Schema.Struct({
  mentionees: Schema.Array(MentioneeSchema).annotate({
    description: 'Array of one or more mention objects. Max: 20 mentions',
  }),
}).annotate({ identifier: 'Mention' })

export type Mention = Schema.Schema.Type<typeof MentionSchema>

export const TextMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    text: Schema.String.annotate({ description: 'Message text.' }),
    emojis: Schema.optionalKey(
      Schema.Array(EmojiSchema).annotate({
        description:
          'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
      }),
    ),
    mention: Schema.optionalKey(MentionSchema),
    quoteToken: Schema.String.annotate({ description: 'Quote token to quote this message.\n' }),
    quotedMessageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Message ID of a quoted message. Only included when the received message quotes a past message.',
      }),
    ),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text',
    },
  })
  .annotate({ identifier: 'TextMessageContent' })

export type TextMessageContent = Schema.Schema.Type<typeof TextMessageContentSchema>

export const UserMentioneeSchema = (() => {
  const M0 = MentioneeSchema
  const M1 = Schema.Struct({
    userId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
      }),
    ),
    isSelf: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the mentioned user is the bot that receives the webhook.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Mentioned target is user' })
  .annotate({ identifier: 'UserMentionee' })

export type UserMentionee = Schema.Schema.Type<typeof UserMentioneeSchema>

export const AllMentioneeSchema = (() => {
  const M0 = MentioneeSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Mentioned target is entire group' })
  .annotate({ identifier: 'AllMentionee' })

export type AllMentionee = Schema.Schema.Type<typeof AllMentioneeSchema>

export const ImageSetSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'Image set ID. Only included when multiple images are sent simultaneously.',
  }),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of images sent simultaneously.',
    }),
  ),
}).annotate({ identifier: 'ImageSet' })

export type ImageSet = Schema.Schema.Type<typeof ImageSetSchema>

export const ImageMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    contentProvider: ContentProviderSchema,
    imageSet: Schema.optionalKey(ImageSetSchema),
    quoteToken: Schema.String.annotate({ description: 'Quote token to quote this message.\n' }),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-image',
    },
  })
  .annotate({ identifier: 'ImageMessageContent' })

export type ImageMessageContent = Schema.Schema.Type<typeof ImageMessageContentSchema>

export const VideoMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    duration: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Length of video file (milliseconds)' }),
    ),
    contentProvider: ContentProviderSchema,
    quoteToken: Schema.String.annotate({ description: 'Quote token to quote this message.\n' }),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  }).annotate({
    description:
      'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-video',
    },
  })
  .annotate({ identifier: 'VideoMessageContent' })

export type VideoMessageContent = Schema.Schema.Type<typeof VideoMessageContentSchema>

export const AudioMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    contentProvider: ContentProviderSchema,
    duration: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'Length of audio file (milliseconds)' }),
    ),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  }).annotate({
    description: 'Message object which contains the audio content sent from the source.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-audio',
    },
  })
  .annotate({ identifier: 'AudioMessageContent' })

export type AudioMessageContent = Schema.Schema.Type<typeof AudioMessageContentSchema>

export const FileMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    fileName: Schema.String.annotate({ description: 'File name' }),
    fileSize: Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  }).annotate({ description: 'Message object which contains the file sent from the source.' })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-file',
    },
  })
  .annotate({ identifier: 'FileMessageContent' })

export type FileMessageContent = Schema.Schema.Type<typeof FileMessageContentSchema>

export const LocationMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Title' })),
    address: Schema.optionalKey(Schema.String.annotate({ description: 'Address' })),
    latitude: Schema.Number.annotate({ description: 'Latitude' }),
    longitude: Schema.Number.annotate({ description: 'Longitude' }),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n' }),
    ),
  }).annotate({
    description: 'Message object which contains the location data sent from the source.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-location',
    },
  })
  .annotate({ identifier: 'LocationMessageContent' })

export type LocationMessageContent = Schema.Schema.Type<typeof LocationMessageContentSchema>

export const StickerMessageContentSchema = (() => {
  const M0 = MessageContentSchema
  const M1 = Schema.Struct({
    packageId: Schema.String.annotate({ description: 'Package ID' }),
    stickerId: Schema.String.annotate({ description: 'Sticker ID' }),
    stickerResourceType: Schema.Literals([
      'STATIC',
      'ANIMATION',
      'SOUND',
      'ANIMATION_SOUND',
      'POPUP',
      'POPUP_SOUND',
      'CUSTOM',
      'MESSAGE',
      'NAME_TEXT',
      'PER_STICKER_TEXT',
    ]),
    keywords: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(15))
        .annotate({
          description:
            'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
        }),
    ),
    text: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 100, {
          expected: 'a string of at most 100 characters',
        }),
      ).annotate({
        description:
          'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
      }),
    ),
    quoteToken: Schema.String.annotate({ description: 'Quote token to quote this message.\n' }),
    quotedMessageId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
      }),
    ),
    markAsReadToken: Schema.optionalKey(
      Schema.String.annotate({ description: 'Token used to mark the message as read.\n\n' }),
    ),
  }).annotate({
    description: 'Message object which contains the sticker data sent from the source.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#wh-sticker',
    },
  })
  .annotate({ identifier: 'StickerMessageContent' })

export type StickerMessageContent = Schema.Schema.Type<typeof StickerMessageContentSchema>

export const UnsendDetailSchema = Schema.Struct({
  messageId: Schema.String.annotate({ description: 'The message ID of the unsent message' }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event',
    },
  })
  .annotate({ identifier: 'UnsendDetail' })

export type UnsendDetail = Schema.Schema.Type<typeof UnsendDetailSchema>

export const UnsendEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({ unsend: UnsendDetailSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Event object for when the user unsends a message.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event',
    },
  })
  .annotate({ identifier: 'UnsendEvent' })

export type UnsendEvent = Schema.Schema.Type<typeof UnsendEventSchema>

export const FollowDetailSchema = Schema.Struct({
  isUnblocked: Schema.Boolean.annotate({
    description: 'Whether a user has added your LINE Official Account as a friend or unblocked.',
  }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event',
    },
  })
  .annotate({ identifier: 'FollowDetail' })

export type FollowDetail = Schema.Schema.Type<typeof FollowDetailSchema>

export const FollowEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
    follow: FollowDetailSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event',
    },
  })
  .annotate({ identifier: 'FollowEvent' })

export type FollowEvent = Schema.Schema.Type<typeof FollowEventSchema>

export const UnfollowEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Event object for when your LINE Official Account is blocked.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#unfollow-event',
    },
  })
  .annotate({ identifier: 'UnfollowEvent' })

export type UnfollowEvent = Schema.Schema.Type<typeof UnfollowEventSchema>

export const JoinEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#join-event',
    },
  })
  .annotate({ identifier: 'JoinEvent' })

export type JoinEvent = Schema.Schema.Type<typeof JoinEventSchema>

export const LeaveEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#leave-event',
    },
  })
  .annotate({ identifier: 'LeaveEvent' })

export type LeaveEvent = Schema.Schema.Type<typeof LeaveEventSchema>

export const JoinedMembersSchema = Schema.Struct({
  members: Schema.Array(UserSourceSchema).annotate({
    description: 'Users who joined. Array of source user objects.',
  }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  })
  .annotate({ identifier: 'JoinedMembers' })

export type JoinedMembers = Schema.Schema.Type<typeof JoinedMembersSchema>

export const MemberJoinedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
    joined: JoinedMembersSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  })
  .annotate({ identifier: 'MemberJoinedEvent' })

export type MemberJoinedEvent = Schema.Schema.Type<typeof MemberJoinedEventSchema>

export const LeftMembersSchema = Schema.Struct({
  members: Schema.Array(UserSourceSchema).annotate({
    description: 'Users who left. Array of source user objects.',
  }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  })
  .annotate({ identifier: 'LeftMembers' })

export type LeftMembers = Schema.Schema.Type<typeof LeftMembersSchema>

export const MemberLeftEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({ left: LeftMembersSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  })
  .annotate({ identifier: 'MemberLeftEvent' })

export type MemberLeftEvent = Schema.Schema.Type<typeof MemberLeftEventSchema>

export const PostbackContentSchema = Schema.Struct({
  data: Schema.String.annotate({ description: 'Postback data' }),
  params: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event',
    },
  })
  .annotate({ identifier: 'PostbackContent' })

export type PostbackContent = Schema.Schema.Type<typeof PostbackContentSchema>

export const PostbackEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Reply token used to send reply message to this event',
      }),
    ),
    postback: PostbackContentSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event',
    },
  })
  .annotate({ identifier: 'PostbackEvent' })

export type PostbackEvent = Schema.Schema.Type<typeof PostbackEventSchema>

export const VideoPlayCompleteSchema = Schema.Struct({
  trackingId: Schema.String.annotate({
    description:
      'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
  }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  })
  .annotate({ identifier: 'VideoPlayComplete' })

export type VideoPlayComplete = Schema.Schema.Type<typeof VideoPlayCompleteSchema>

export const VideoPlayCompleteEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
    videoPlayComplete: VideoPlayCompleteSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  })
  .annotate({ identifier: 'VideoPlayCompleteEvent' })

export type VideoPlayCompleteEvent = Schema.Schema.Type<typeof VideoPlayCompleteEventSchema>

export const BeaconContentSchema = Schema.Struct({
  hwid: Schema.String.annotate({ description: 'Hardware ID of the beacon that was detected' }),
  type: Schema.Literals(['enter', 'banner', 'stay']).annotate({
    description: 'Type of beacon event.',
  }),
  dm: Schema.optionalKey(
    Schema.String.annotate({ description: 'Device message of beacon that was detected.' }),
  ),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event',
    },
  })
  .annotate({ identifier: 'BeaconContent' })

export type BeaconContent = Schema.Schema.Type<typeof BeaconContentSchema>

export const BeaconEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
    beacon: BeaconContentSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event',
    },
  })
  .annotate({ identifier: 'BeaconEvent' })

export type BeaconEvent = Schema.Schema.Type<typeof BeaconEventSchema>

export const LinkContentSchema = Schema.Struct({
  result: Schema.Literals(['ok', 'failed']).annotate({
    description:
      'One of the following values to indicate whether linking the account was successful or not',
  }),
  nonce: Schema.String.annotate({
    description: 'Specified nonce (number used once) when verifying the user ID.',
  }),
})
  .annotate({
    description: 'Content of the account link event.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  })
  .annotate({ identifier: 'LinkContent' })

export type LinkContent = Schema.Schema.Type<typeof LinkContentSchema>

export const AccountLinkEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
      }),
    ),
    link: LinkContentSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  })
  .annotate({ identifier: 'AccountLinkEvent' })

export type AccountLinkEvent = Schema.Schema.Type<typeof AccountLinkEventSchema>

export const MembershipContentSchema = Schema.StructWithRest(
  Schema.Struct({ type: Schema.String.annotate({ description: 'Type of membership event.' }) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => ['membershipId'].every((key) => Object.hasOwn(input, key))))
  .annotate({
    description: 'Content of the membership event.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  })
  .annotate({ identifier: 'MembershipContent' })

export type MembershipContent = Schema.Schema.Type<typeof MembershipContentSchema>

export const MembershipEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({
    replyToken: Schema.String.annotate({
      description: 'Reply token used to send reply message to this event',
    }),
    membership: MembershipContentSchema,
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  })
  .annotate({ identifier: 'MembershipEvent' })

export type MembershipEvent = Schema.Schema.Type<typeof MembershipEventSchema>

export const JoinedMembershipContentSchema = (() => {
  const M0 = MembershipContentSchema
  const M1 = Schema.Struct({
    membershipId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the membership that the user joined. This is defined for each membership.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'JoinedMembershipContent' })

export type JoinedMembershipContent = Schema.Schema.Type<typeof JoinedMembershipContentSchema>

export const LeftMembershipContentSchema = (() => {
  const M0 = MembershipContentSchema
  const M1 = Schema.Struct({
    membershipId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the membership that the user left. This is defined for each membership.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'LeftMembershipContent' })

export type LeftMembershipContent = Schema.Schema.Type<typeof LeftMembershipContentSchema>

export const RenewedMembershipContentSchema = (() => {
  const M0 = MembershipContentSchema
  const M1 = Schema.Struct({
    membershipId: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The ID of the membership that the user renewed. This is defined for each membership.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'RenewedMembershipContent' })

export type RenewedMembershipContent = Schema.Schema.Type<typeof RenewedMembershipContentSchema>

export const ModuleContentSchema = Schema.Struct({
  type: Schema.String.annotate({ description: 'Type' }),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  })
  .annotate({ identifier: 'ModuleContent' })

export type ModuleContent = Schema.Schema.Type<typeof ModuleContentSchema>

export const ModuleEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({ module: ModuleContentSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  })
  .annotate({ identifier: 'ModuleEvent' })

export type ModuleEvent = Schema.Schema.Type<typeof ModuleEventSchema>

export const AttachedModuleContentSchema = (() => {
  const M0 = ModuleContentSchema
  const M1 = Schema.Struct({
    botId: Schema.String.annotate({
      description: 'User ID of the bot on the attached LINE Official Account',
    }),
    scopes: Schema.Array(Schema.String).annotate({
      description:
        'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#attached-event',
    },
  })
  .annotate({ identifier: 'AttachedModuleContent' })

export type AttachedModuleContent = Schema.Schema.Type<typeof AttachedModuleContentSchema>

export const DetachedModuleContentSchema = (() => {
  const M0 = ModuleContentSchema
  const M1 = Schema.Struct({
    botId: Schema.String.annotate({ description: 'Detached LINE Official Account bot user ID' }),
    reason: Schema.Literal('bot_deleted').annotate({ description: 'Reason for detaching' }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#detached-event',
    },
  })
  .annotate({ identifier: 'DetachedModuleContent' })

export type DetachedModuleContent = Schema.Schema.Type<typeof DetachedModuleContentSchema>

export const ChatControlSchema = Schema.Struct({
  expireAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
})
  .annotate({
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event',
    },
  })
  .annotate({ identifier: 'ChatControl' })

export type ChatControl = Schema.Schema.Type<typeof ChatControlSchema>

export const ActivatedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({ chatControl: ChatControlSchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event',
    },
  })
  .annotate({ identifier: 'ActivatedEvent' })

export type ActivatedEvent = Schema.Schema.Type<typeof ActivatedEventSchema>

export const DeactivatedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#deactivated-event',
    },
  })
  .annotate({ identifier: 'DeactivatedEvent' })

export type DeactivatedEvent = Schema.Schema.Type<typeof DeactivatedEventSchema>

export const BotSuspendedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#botsuspend-event',
    },
  })
  .annotate({ identifier: 'BotSuspendedEvent' })

export type BotSuspendedEvent = Schema.Schema.Type<typeof BotSuspendedEventSchema>

export const BotResumedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({})
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#botresumed-event',
    },
  })
  .annotate({ identifier: 'BotResumedEvent' })

export type BotResumedEvent = Schema.Schema.Type<typeof BotResumedEventSchema>

export const PnpDeliverySchema = Schema.Struct({
  data: Schema.String.annotate({
    description:
      'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
  }),
})
  .annotate({
    description:
      'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  })
  .annotate({ identifier: 'PnpDelivery' })

export type PnpDelivery = Schema.Schema.Type<typeof PnpDeliverySchema>

export const PnpDeliveryCompletionEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.Struct({ delivery: PnpDeliverySchema })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  })
  .annotate({ identifier: 'PnpDeliveryCompletionEvent' })

export type PnpDeliveryCompletionEvent = Schema.Schema.Type<typeof PnpDeliveryCompletionEventSchema>

export const MessageEditedEventSchema = (() => {
  const M0 = EventSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({ replyToken: Schema.optionalKey(Schema.String), message: MessageContentSchema }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(Schema.makeFilter((input) => ['type'].every((key) => Object.hasOwn(input, key))))
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description:
      'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
    jsonSchemaExternalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#edit-event',
    },
  })
  .annotate({ identifier: 'MessageEditedEvent' })

export type MessageEditedEvent = Schema.Schema.Type<typeof MessageEditedEventSchema>
