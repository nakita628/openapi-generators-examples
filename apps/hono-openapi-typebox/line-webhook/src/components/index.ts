import { Type, type Static } from 'typebox'

export const SourceSchema = Type.Object(
  { type: Type.String({ description: 'source type' }) },
  {
    ref: 'Source',
    description: 'the source of the event.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#source-user' },
  },
)

export type Source = Static<typeof SourceSchema>

export const EventModeSchema = Type.Union([Type.Literal('active'), Type.Literal('standby')], {
  ref: 'EventMode',
  description: 'Channel state.',
})

export type EventMode = Static<typeof EventModeSchema>

export const DeliveryContextSchema = Type.Object(
  {
    isRedelivery: Type.Boolean({
      description: 'Whether the webhook event is a redelivered one or not.',
    }),
  },
  { ref: 'DeliveryContext', description: "webhook's delivery context information" },
)

export type DeliveryContext = Static<typeof DeliveryContextSchema>

export const EventSchema = Type.Object(
  {
    type: Type.String({ description: 'Type of the event' }),
    source: Type.Optional(SourceSchema),
    timestamp: Type.Integer({ description: 'Time of the event in milliseconds.' }),
    mode: EventModeSchema,
    webhookEventId: Type.String({
      description:
        'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
    }),
    deliveryContext: DeliveryContextSchema,
  },
  { ref: 'Event', description: 'Webhook event' },
)

export type Event = Static<typeof EventSchema>

export const CallbackRequestSchema = Type.Object(
  {
    destination: Type.String({
      pattern: '^U[0-9a-f]{32}$',
      minLength: 33,
      maxLength: 33,
      description:
        'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
    }),
    events: Type.Array(EventSchema, {
      description:
        "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
    }),
  },
  {
    ref: 'CallbackRequest',
    description:
      'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#request-body' },
  },
)

export type CallbackRequest = Static<typeof CallbackRequestSchema>

export const UserSourceSchema = Type.Intersect(
  [
    SourceSchema,
    Type.Object({
      userId: Type.Optional(Type.String({ description: 'ID of the source user' })),
      type: Type.Unknown(),
    }),
  ],
  { ref: 'UserSource' },
)

export type UserSource = Static<typeof UserSourceSchema>

export const GroupSourceSchema = Type.Intersect(
  [
    SourceSchema,
    Type.Object({
      groupId: Type.String({ description: 'Group ID of the source group chat' }),
      userId: Type.Optional(
        Type.String({
          description:
            'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
        }),
      ),
      type: Type.Unknown(),
    }),
  ],
  { ref: 'GroupSource' },
)

export type GroupSource = Static<typeof GroupSourceSchema>

export const RoomSourceSchema = Type.Intersect(
  [
    SourceSchema,
    Type.Object(
      {
        userId: Type.Optional(
          Type.String({
            description:
              'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
          }),
        ),
        roomId: Type.String({ description: 'Room ID of the source multi-person chat' }),
        type: Type.Unknown(),
      },
      { description: 'Source multi-person chat' },
    ),
  ],
  { ref: 'RoomSource' },
)

export type RoomSource = Static<typeof RoomSourceSchema>

export const MessageContentSchema = Type.Object(
  { type: Type.String({ description: 'Type' }), id: Type.String({ description: 'Message ID' }) },
  {
    ref: 'MessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
  },
)

export type MessageContent = Static<typeof MessageContentSchema>

export const MessageEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.Optional(Type.String()),
      message: MessageContentSchema,
      type: Type.Unknown(),
    }),
  ],
  {
    ref: 'MessageEvent',
    description: 'Webhook event object which contains the sent message.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
  },
)

export type MessageEvent = Static<typeof MessageEventSchema>

export const ContentProviderSchema = Type.Object(
  {
    type: Type.Union([Type.Literal('line'), Type.Literal('external')], {
      description: 'Provider of the image file.',
    }),
    originalContentUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'URL of the image file. Only included when contentProvider.type is external.',
      }),
    ),
    previewImageUrl: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'URL of the preview image. Only included when contentProvider.type is external.',
      }),
    ),
  },
  { ref: 'ContentProvider', description: 'Provider of the media file.' },
)

export type ContentProvider = Static<typeof ContentProviderSchema>

export const EmojiSchema = Type.Object(
  {
    index: Type.Integer({
      description:
        'Index position for a character in text, with the first character being at position 0.',
    }),
    length: Type.Integer({
      description: 'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
    }),
    productId: Type.String({ description: 'Product ID for a LINE emoji set.' }),
    emojiId: Type.String({ description: 'ID for a LINE emoji inside a set.' }),
  },
  { ref: 'Emoji' },
)

export type Emoji = Static<typeof EmojiSchema>

export const MentioneeSchema = Type.Object(
  {
    type: Type.String({ description: 'Mentioned target.' }),
    index: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Index position of the user mention for a character in text, with the first character being at position 0.',
    }),
    length: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
    }),
  },
  {
    ref: 'Mentionee',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
  },
)

export type Mentionee = Static<typeof MentioneeSchema>

export const MentionSchema = Type.Object(
  {
    mentionees: Type.Array(MentioneeSchema, {
      description: 'Array of one or more mention objects. Max: 20 mentions',
    }),
  },
  { ref: 'Mention' },
)

export type Mention = Static<typeof MentionSchema>

export const TextMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object({
      text: Type.String({ description: 'Message text.' }),
      emojis: Type.Optional(
        Type.Array(EmojiSchema, {
          description:
            'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
        }),
      ),
      mention: Type.Optional(MentionSchema),
      quoteToken: Type.String({ description: 'Quote token to quote this message.\n' }),
      quotedMessageId: Type.Optional(
        Type.String({
          description:
            'Message ID of a quoted message. Only included when the received message quotes a past message.',
        }),
      ),
      markAsReadToken: Type.Optional(
        Type.String({ description: 'Token used to mark the message as read.\n' }),
      ),
    }),
  ],
  {
    ref: 'TextMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
  },
)

export type TextMessageContent = Static<typeof TextMessageContentSchema>

export const UserMentioneeSchema = Type.Intersect(
  [
    MentioneeSchema,
    Type.Object({
      userId: Type.Optional(
        Type.String({
          description:
            'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
        }),
      ),
      isSelf: Type.Optional(
        Type.Boolean({
          description: 'Whether the mentioned user is the bot that receives the webhook.',
        }),
      ),
    }),
  ],
  { ref: 'UserMentionee', description: 'Mentioned target is user' },
)

export type UserMentionee = Static<typeof UserMentioneeSchema>

export const AllMentioneeSchema = Type.Intersect([MentioneeSchema, Type.Object({})], {
  ref: 'AllMentionee',
  description: 'Mentioned target is entire group',
})

export type AllMentionee = Static<typeof AllMentioneeSchema>

export const ImageSetSchema = Type.Object(
  {
    id: Type.String({
      description: 'Image set ID. Only included when multiple images are sent simultaneously.',
    }),
    index: Type.Optional(
      Type.Integer({
        description:
          "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of images sent simultaneously.' }),
    ),
  },
  { ref: 'ImageSet' },
)

export type ImageSet = Static<typeof ImageSetSchema>

export const ImageMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object({
      contentProvider: ContentProviderSchema,
      imageSet: Type.Optional(ImageSetSchema),
      quoteToken: Type.String({ description: 'Quote token to quote this message.\n' }),
      markAsReadToken: Type.Optional(
        Type.String({ description: 'Token used to mark the message as read.\n' }),
      ),
    }),
  ],
  {
    ref: 'ImageMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-image' },
  },
)

export type ImageMessageContent = Static<typeof ImageMessageContentSchema>

export const VideoMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object(
      {
        duration: Type.Optional(
          Type.Integer({ description: 'Length of video file (milliseconds)' }),
        ),
        contentProvider: ContentProviderSchema,
        quoteToken: Type.String({ description: 'Quote token to quote this message.\n' }),
        markAsReadToken: Type.Optional(
          Type.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      {
        description:
          'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
      },
    ),
  ],
  {
    ref: 'VideoMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-video' },
  },
)

export type VideoMessageContent = Static<typeof VideoMessageContentSchema>

export const AudioMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object(
      {
        contentProvider: ContentProviderSchema,
        duration: Type.Optional(
          Type.Integer({ description: 'Length of audio file (milliseconds)' }),
        ),
        markAsReadToken: Type.Optional(
          Type.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the audio content sent from the source.' },
    ),
  ],
  {
    ref: 'AudioMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-audio' },
  },
)

export type AudioMessageContent = Static<typeof AudioMessageContentSchema>

export const FileMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object(
      {
        fileName: Type.String({ description: 'File name' }),
        fileSize: Type.Integer({ description: 'File size in bytes' }),
        markAsReadToken: Type.Optional(
          Type.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the file sent from the source.' },
    ),
  ],
  {
    ref: 'FileMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-file' },
  },
)

export type FileMessageContent = Static<typeof FileMessageContentSchema>

export const LocationMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object(
      {
        title: Type.Optional(Type.String({ description: 'Title' })),
        address: Type.Optional(Type.String({ description: 'Address' })),
        latitude: Type.Number({ description: 'Latitude' }),
        longitude: Type.Number({ description: 'Longitude' }),
        markAsReadToken: Type.Optional(
          Type.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the location data sent from the source.' },
    ),
  ],
  {
    ref: 'LocationMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-location' },
  },
)

export type LocationMessageContent = Static<typeof LocationMessageContentSchema>

export const StickerMessageContentSchema = Type.Intersect(
  [
    MessageContentSchema,
    Type.Object(
      {
        packageId: Type.String({ description: 'Package ID' }),
        stickerId: Type.String({ description: 'Sticker ID' }),
        stickerResourceType: Type.Union([
          Type.Literal('STATIC'),
          Type.Literal('ANIMATION'),
          Type.Literal('SOUND'),
          Type.Literal('ANIMATION_SOUND'),
          Type.Literal('POPUP'),
          Type.Literal('POPUP_SOUND'),
          Type.Literal('CUSTOM'),
          Type.Literal('MESSAGE'),
          Type.Literal('NAME_TEXT'),
          Type.Literal('PER_STICKER_TEXT'),
        ]),
        keywords: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 15,
            description:
              'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
          }),
        ),
        text: Type.Optional(
          Type.String({
            maxLength: 100,
            description:
              'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
          }),
        ),
        quoteToken: Type.String({ description: 'Quote token to quote this message.\n' }),
        quotedMessageId: Type.Optional(
          Type.String({
            description:
              'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
          }),
        ),
        markAsReadToken: Type.Optional(
          Type.String({ description: 'Token used to mark the message as read.\n\n' }),
        ),
      },
      { description: 'Message object which contains the sticker data sent from the source.' },
    ),
  ],
  {
    ref: 'StickerMessageContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-sticker' },
  },
)

export type StickerMessageContent = Static<typeof StickerMessageContentSchema>

export const UnsendDetailSchema = Type.Object(
  { messageId: Type.String({ description: 'The message ID of the unsent message' }) },
  {
    ref: 'UnsendDetail',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
  },
)

export type UnsendDetail = Static<typeof UnsendDetailSchema>

export const UnsendEventSchema = Type.Intersect(
  [EventSchema, Type.Object({ unsend: UnsendDetailSchema })],
  {
    ref: 'UnsendEvent',
    description: 'Event object for when the user unsends a message.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
  },
)

export type UnsendEvent = Static<typeof UnsendEventSchema>

export const FollowDetailSchema = Type.Object(
  {
    isUnblocked: Type.Boolean({
      description: 'Whether a user has added your LINE Official Account as a friend or unblocked.',
    }),
  },
  {
    ref: 'FollowDetail',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
  },
)

export type FollowDetail = Static<typeof FollowDetailSchema>

export const FollowEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
      follow: FollowDetailSchema,
    }),
  ],
  {
    ref: 'FollowEvent',
    description:
      'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
  },
)

export type FollowEvent = Static<typeof FollowEventSchema>

export const UnfollowEventSchema = Type.Intersect([EventSchema, Type.Object({})], {
  ref: 'UnfollowEvent',
  description: 'Event object for when your LINE Official Account is blocked.',
  externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unfollow-event' },
})

export type UnfollowEvent = Static<typeof UnfollowEventSchema>

export const JoinEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
    }),
  ],
  {
    ref: 'JoinEvent',
    description:
      'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#join-event' },
  },
)

export type JoinEvent = Static<typeof JoinEventSchema>

export const LeaveEventSchema = Type.Intersect([EventSchema, Type.Object({})], {
  ref: 'LeaveEvent',
  description:
    'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
  externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#leave-event' },
})

export type LeaveEvent = Static<typeof LeaveEventSchema>

export const JoinedMembersSchema = Type.Object(
  {
    members: Type.Array(UserSourceSchema, {
      description: 'Users who joined. Array of source user objects.',
    }),
  },
  {
    ref: 'JoinedMembers',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  },
)

export type JoinedMembers = Static<typeof JoinedMembersSchema>

export const MemberJoinedEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
      joined: JoinedMembersSchema,
    }),
  ],
  {
    ref: 'MemberJoinedEvent',
    description:
      'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  },
)

export type MemberJoinedEvent = Static<typeof MemberJoinedEventSchema>

export const LeftMembersSchema = Type.Object(
  {
    members: Type.Array(UserSourceSchema, {
      description: 'Users who left. Array of source user objects.',
    }),
  },
  {
    ref: 'LeftMembers',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  },
)

export type LeftMembers = Static<typeof LeftMembersSchema>

export const MemberLeftEventSchema = Type.Intersect(
  [EventSchema, Type.Object({ left: LeftMembersSchema })],
  {
    ref: 'MemberLeftEvent',
    description:
      'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  },
)

export type MemberLeftEvent = Static<typeof MemberLeftEventSchema>

export const PostbackContentSchema = Type.Object(
  {
    data: Type.String({ description: 'Postback data' }),
    params: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  {
    ref: 'PostbackContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
  },
)

export type PostbackContent = Static<typeof PostbackContentSchema>

export const PostbackEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.Optional(
        Type.String({ description: 'Reply token used to send reply message to this event' }),
      ),
      postback: PostbackContentSchema,
    }),
  ],
  {
    ref: 'PostbackEvent',
    description:
      'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
  },
)

export type PostbackEvent = Static<typeof PostbackEventSchema>

export const VideoPlayCompleteSchema = Type.Object(
  {
    trackingId: Type.String({
      description:
        'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
    }),
  },
  {
    ref: 'VideoPlayComplete',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  },
)

export type VideoPlayComplete = Static<typeof VideoPlayCompleteSchema>

export const VideoPlayCompleteEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
      videoPlayComplete: VideoPlayCompleteSchema,
    }),
  ],
  {
    ref: 'VideoPlayCompleteEvent',
    description:
      'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  },
)

export type VideoPlayCompleteEvent = Static<typeof VideoPlayCompleteEventSchema>

export const BeaconContentSchema = Type.Object(
  {
    hwid: Type.String({ description: 'Hardware ID of the beacon that was detected' }),
    type: Type.Union([Type.Literal('enter'), Type.Literal('banner'), Type.Literal('stay')], {
      description: 'Type of beacon event.',
    }),
    dm: Type.Optional(Type.String({ description: 'Device message of beacon that was detected.' })),
  },
  {
    ref: 'BeaconContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
  },
)

export type BeaconContent = Static<typeof BeaconContentSchema>

export const BeaconEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
      beacon: BeaconContentSchema,
    }),
  ],
  {
    ref: 'BeaconEvent',
    description:
      'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
  },
)

export type BeaconEvent = Static<typeof BeaconEventSchema>

export const LinkContentSchema = Type.Object(
  {
    result: Type.Union([Type.Literal('ok'), Type.Literal('failed')], {
      description:
        'One of the following values to indicate whether linking the account was successful or not',
    }),
    nonce: Type.String({
      description: 'Specified nonce (number used once) when verifying the user ID.',
    }),
  },
  {
    ref: 'LinkContent',
    description: 'Content of the account link event.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  },
)

export type LinkContent = Static<typeof LinkContentSchema>

export const AccountLinkEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.Optional(
        Type.String({
          description:
            "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
        }),
      ),
      link: LinkContentSchema,
    }),
  ],
  {
    ref: 'AccountLinkEvent',
    description:
      "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  },
)

export type AccountLinkEvent = Static<typeof AccountLinkEventSchema>

export const MembershipContentSchema = Type.Object(
  { type: Type.String({ description: 'Type of membership event.' }), membershipId: Type.Unknown() },
  {
    ref: 'MembershipContent',
    description: 'Content of the membership event.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  },
)

export type MembershipContent = Static<typeof MembershipContentSchema>

export const MembershipEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.String({
        description: 'Reply token used to send reply message to this event',
      }),
      membership: MembershipContentSchema,
    }),
  ],
  {
    ref: 'MembershipEvent',
    description:
      "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  },
)

export type MembershipEvent = Static<typeof MembershipEventSchema>

export const JoinedMembershipContentSchema = Type.Intersect(
  [
    MembershipContentSchema,
    Type.Object({
      membershipId: Type.Integer({
        description:
          'The ID of the membership that the user joined. This is defined for each membership.',
      }),
    }),
  ],
  { ref: 'JoinedMembershipContent' },
)

export type JoinedMembershipContent = Static<typeof JoinedMembershipContentSchema>

export const LeftMembershipContentSchema = Type.Intersect(
  [
    MembershipContentSchema,
    Type.Object({
      membershipId: Type.Integer({
        description:
          'The ID of the membership that the user left. This is defined for each membership.',
      }),
    }),
  ],
  { ref: 'LeftMembershipContent' },
)

export type LeftMembershipContent = Static<typeof LeftMembershipContentSchema>

export const RenewedMembershipContentSchema = Type.Intersect(
  [
    MembershipContentSchema,
    Type.Object({
      membershipId: Type.Integer({
        description:
          'The ID of the membership that the user renewed. This is defined for each membership.',
      }),
    }),
  ],
  { ref: 'RenewedMembershipContent' },
)

export type RenewedMembershipContent = Static<typeof RenewedMembershipContentSchema>

export const ModuleContentSchema = Type.Object(
  { type: Type.String({ description: 'Type' }) },
  {
    ref: 'ModuleContent',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  },
)

export type ModuleContent = Static<typeof ModuleContentSchema>

export const ModuleEventSchema = Type.Intersect(
  [EventSchema, Type.Object({ module: ModuleContentSchema })],
  {
    ref: 'ModuleEvent',
    description:
      'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  },
)

export type ModuleEvent = Static<typeof ModuleEventSchema>

export const AttachedModuleContentSchema = Type.Intersect(
  [
    ModuleContentSchema,
    Type.Object({
      botId: Type.String({
        description: 'User ID of the bot on the attached LINE Official Account',
      }),
      scopes: Type.Array(Type.String(), {
        description:
          'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
      }),
    }),
  ],
  {
    ref: 'AttachedModuleContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#attached-event' },
  },
)

export type AttachedModuleContent = Static<typeof AttachedModuleContentSchema>

export const DetachedModuleContentSchema = Type.Intersect(
  [
    ModuleContentSchema,
    Type.Object({
      botId: Type.String({ description: 'Detached LINE Official Account bot user ID' }),
      reason: Type.Literal('bot_deleted', { description: 'Reason for detaching' }),
    }),
  ],
  {
    ref: 'DetachedModuleContent',
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#detached-event' },
  },
)

export type DetachedModuleContent = Static<typeof DetachedModuleContentSchema>

export const ChatControlSchema = Type.Object(
  { expireAt: Type.Integer() },
  {
    ref: 'ChatControl',
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
  },
)

export type ChatControl = Static<typeof ChatControlSchema>

export const ActivatedEventSchema = Type.Intersect(
  [EventSchema, Type.Object({ chatControl: ChatControlSchema })],
  {
    ref: 'ActivatedEvent',
    description:
      'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
  },
)

export type ActivatedEvent = Static<typeof ActivatedEventSchema>

export const DeactivatedEventSchema = Type.Intersect([EventSchema, Type.Object({})], {
  ref: 'DeactivatedEvent',
  description:
    'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#deactivated-event' },
})

export type DeactivatedEvent = Static<typeof DeactivatedEventSchema>

export const BotSuspendedEventSchema = Type.Intersect([EventSchema, Type.Object({})], {
  ref: 'BotSuspendedEvent',
  description:
    'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#botsuspend-event' },
})

export type BotSuspendedEvent = Static<typeof BotSuspendedEventSchema>

export const BotResumedEventSchema = Type.Intersect([EventSchema, Type.Object({})], {
  ref: 'BotResumedEvent',
  description:
    'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#botresumed-event' },
})

export type BotResumedEvent = Static<typeof BotResumedEventSchema>

export const PnpDeliverySchema = Type.Object(
  {
    data: Type.String({
      description:
        'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    }),
  },
  {
    ref: 'PnpDelivery',
    description:
      'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  },
)

export type PnpDelivery = Static<typeof PnpDeliverySchema>

export const PnpDeliveryCompletionEventSchema = Type.Intersect(
  [EventSchema, Type.Object({ delivery: PnpDeliverySchema })],
  {
    ref: 'PnpDeliveryCompletionEvent',
    description:
      'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  },
)

export type PnpDeliveryCompletionEvent = Static<typeof PnpDeliveryCompletionEventSchema>

export const MessageEditedEventSchema = Type.Intersect(
  [
    EventSchema,
    Type.Object({
      replyToken: Type.Optional(Type.String()),
      message: MessageContentSchema,
      type: Type.Unknown(),
    }),
  ],
  {
    ref: 'MessageEditedEvent',
    description:
      'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#edit-event' },
  },
)

export type MessageEditedEvent = Static<typeof MessageEditedEventSchema>
