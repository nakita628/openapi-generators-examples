import { t } from 'elysia'

export const SourceSchema = t.Object(
  { type: t.String({ description: 'source type' }) },
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#source-user' },
    description: 'the source of the event.',
  },
)

export const EventModeSchema = t.UnionEnum(['active', 'standby'], {
  description: 'Channel state.',
  default: undefined,
})

export const DeliveryContextSchema = t.Object(
  {
    isRedelivery: t.Boolean({
      description: 'Whether the webhook event is a redelivered one or not.',
    }),
  },
  { description: "webhook's delivery context information" },
)

export const EventSchema = t.Object(
  {
    type: t.String({ description: 'Type of the event' }),
    source: t.Optional(SourceSchema),
    timestamp: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Time of the event in milliseconds.',
    }),
    mode: EventModeSchema,
    webhookEventId: t.String({
      description:
        'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
    }),
    deliveryContext: DeliveryContextSchema,
  },
  { description: 'Webhook event' },
)

export const CallbackRequestSchema = t.Object(
  {
    destination: t.String({
      pattern: '^U[0-9a-f]{32}$',
      minLength: 33,
      maxLength: 33,
      description:
        'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
    }),
    events: t.Array(EventSchema, {
      description:
        "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
    }),
  },
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#request-body' },
    description:
      'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
  },
)

export const UserSourceSchema = t.Intersect([
  SourceSchema,
  t.Object({ userId: t.Optional(t.String({ description: 'ID of the source user' })) }),
])

export const GroupSourceSchema = t.Intersect([
  SourceSchema,
  t.Object({
    groupId: t.String({ description: 'Group ID of the source group chat' }),
    userId: t.Optional(
      t.String({
        description:
          'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
      }),
    ),
  }),
])

export const RoomSourceSchema = t.Intersect([
  SourceSchema,
  t.Object(
    {
      userId: t.Optional(
        t.String({
          description:
            'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
        }),
      ),
      roomId: t.String({ description: 'Room ID of the source multi-person chat' }),
    },
    { description: 'Source multi-person chat' },
  ),
])

export const MessageContentSchema = t.Object(
  { type: t.String({ description: 'Type' }), id: t.String({ description: 'Message ID' }) },
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
  },
)

export const MessageEventSchema = t.Intersect(
  [EventSchema, t.Object({ replyToken: t.Optional(t.String()), message: MessageContentSchema })],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
    description: 'Webhook event object which contains the sent message.',
  },
)

export const ContentProviderSchema = t.Object(
  {
    type: t.UnionEnum(['line', 'external'], {
      description: 'Provider of the image file.',
      default: undefined,
    }),
    originalContentUrl: t.Optional(
      t.String({
        format: 'uri',
        description: 'URL of the image file. Only included when contentProvider.type is external.',
      }),
    ),
    previewImageUrl: t.Optional(
      t.String({
        format: 'uri',
        description:
          'URL of the preview image. Only included when contentProvider.type is external.',
      }),
    ),
  },
  { description: 'Provider of the media file.' },
)

export const EmojiSchema = t.Object({
  index: t.Integer({
    maximum: 9007199254740991,
    description:
      'Index position for a character in text, with the first character being at position 0.',
  }),
  length: t.Integer({
    maximum: 9007199254740991,
    description: 'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
  }),
  productId: t.String({ description: 'Product ID for a LINE emoji set.' }),
  emojiId: t.String({ description: 'ID for a LINE emoji inside a set.' }),
})

export const MentioneeSchema = t.Object(
  {
    type: t.String({ description: 'Mentioned target.' }),
    index: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Index position of the user mention for a character in text, with the first character being at position 0.',
    }),
    length: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
    }),
  },
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' } },
)

export const MentionSchema = t.Object({
  mentionees: t.Array(MentioneeSchema, {
    description: 'Array of one or more mention objects. Max: 20 mentions',
  }),
})

export const TextMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object({
      text: t.String({ description: 'Message text.' }),
      emojis: t.Optional(
        t.Array(EmojiSchema, {
          description:
            'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
        }),
      ),
      mention: t.Optional(MentionSchema),
      quoteToken: t.String({ description: 'Quote token to quote this message.\n' }),
      quotedMessageId: t.Optional(
        t.String({
          description:
            'Message ID of a quoted message. Only included when the received message quotes a past message.',
        }),
      ),
      markAsReadToken: t.Optional(
        t.String({ description: 'Token used to mark the message as read.\n' }),
      ),
    }),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' } },
)

export const UserMentioneeSchema = t.Intersect(
  [
    MentioneeSchema,
    t.Object({
      userId: t.Optional(
        t.String({
          description:
            'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
        }),
      ),
      isSelf: t.Optional(
        t.Boolean({
          description: 'Whether the mentioned user is the bot that receives the webhook.',
        }),
      ),
    }),
  ],
  { description: 'Mentioned target is user' },
)

export const AllMentioneeSchema = t.Intersect([MentioneeSchema, t.Object({})], {
  description: 'Mentioned target is entire group',
})

export const ImageSetSchema = t.Object({
  id: t.String({
    description: 'Image set ID. Only included when multiple images are sent simultaneously.',
  }),
  index: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
    }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of images sent simultaneously.',
    }),
  ),
})

export const ImageMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object({
      contentProvider: ContentProviderSchema,
      imageSet: t.Optional(ImageSetSchema),
      quoteToken: t.String({ description: 'Quote token to quote this message.\n' }),
      markAsReadToken: t.Optional(
        t.String({ description: 'Token used to mark the message as read.\n' }),
      ),
    }),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-image' } },
)

export const VideoMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object(
      {
        duration: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Length of video file (milliseconds)',
          }),
        ),
        contentProvider: ContentProviderSchema,
        quoteToken: t.String({ description: 'Quote token to quote this message.\n' }),
        markAsReadToken: t.Optional(
          t.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      {
        description:
          'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
      },
    ),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-video' } },
)

export const AudioMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object(
      {
        contentProvider: ContentProviderSchema,
        duration: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            description: 'Length of audio file (milliseconds)',
          }),
        ),
        markAsReadToken: t.Optional(
          t.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the audio content sent from the source.' },
    ),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-audio' } },
)

export const FileMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object(
      {
        fileName: t.String({ description: 'File name' }),
        fileSize: t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
        markAsReadToken: t.Optional(
          t.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the file sent from the source.' },
    ),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-file' } },
)

export const LocationMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object(
      {
        title: t.Optional(t.String({ description: 'Title' })),
        address: t.Optional(t.String({ description: 'Address' })),
        latitude: t.Number({ format: 'double', description: 'Latitude' }),
        longitude: t.Number({ format: 'double', description: 'Longitude' }),
        markAsReadToken: t.Optional(
          t.String({ description: 'Token used to mark the message as read.\n' }),
        ),
      },
      { description: 'Message object which contains the location data sent from the source.' },
    ),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-location' } },
)

export const StickerMessageContentSchema = t.Intersect(
  [
    MessageContentSchema,
    t.Object(
      {
        packageId: t.String({ description: 'Package ID' }),
        stickerId: t.String({ description: 'Sticker ID' }),
        stickerResourceType: t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        keywords: t.Optional(
          t.Array(t.String(), {
            maxItems: 15,
            description:
              'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
          }),
        ),
        text: t.Optional(
          t.String({
            maxLength: 100,
            description:
              'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
          }),
        ),
        quoteToken: t.String({ description: 'Quote token to quote this message.\n' }),
        quotedMessageId: t.Optional(
          t.String({
            description:
              'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
          }),
        ),
        markAsReadToken: t.Optional(
          t.String({ description: 'Token used to mark the message as read.\n\n' }),
        ),
      },
      { description: 'Message object which contains the sticker data sent from the source.' },
    ),
  ],
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-sticker' } },
)

export const UnsendDetailSchema = t.Object(
  { messageId: t.String({ description: 'The message ID of the unsent message' }) },
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' } },
)

export const UnsendEventSchema = t.Intersect(
  [EventSchema, t.Object({ unsend: UnsendDetailSchema })],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
    description: 'Event object for when the user unsends a message.',
  },
)

export const FollowDetailSchema = t.Object(
  {
    isUnblocked: t.Boolean({
      description: 'Whether a user has added your LINE Official Account as a friend or unblocked.',
    }),
  },
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' } },
)

export const FollowEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
      follow: FollowDetailSchema,
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
    description:
      'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
  },
)

export const UnfollowEventSchema = t.Intersect([EventSchema, t.Object({})], {
  externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unfollow-event' },
  description: 'Event object for when your LINE Official Account is blocked.',
})

export const JoinEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#join-event' },
    description:
      'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
  },
)

export const LeaveEventSchema = t.Intersect([EventSchema, t.Object({})], {
  externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#leave-event' },
  description:
    'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
})

export const JoinedMembersSchema = t.Object(
  {
    members: t.Array(UserSourceSchema, {
      description: 'Users who joined. Array of source user objects.',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  },
)

export const MemberJoinedEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
      joined: JoinedMembersSchema,
    }),
  ],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
    description:
      'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
  },
)

export const LeftMembersSchema = t.Object(
  {
    members: t.Array(UserSourceSchema, {
      description: 'Users who left. Array of source user objects.',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  },
)

export const MemberLeftEventSchema = t.Intersect(
  [EventSchema, t.Object({ left: LeftMembersSchema })],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
    description:
      'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
  },
)

export const PostbackContentSchema = t.Object(
  {
    data: t.String({ description: 'Postback data' }),
    params: t.Optional(t.Record(t.String(), t.String())),
  },
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
  },
)

export const PostbackEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.Optional(
        t.String({ description: 'Reply token used to send reply message to this event' }),
      ),
      postback: PostbackContentSchema,
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
    description:
      'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
  },
)

export const VideoPlayCompleteSchema = t.Object(
  {
    trackingId: t.String({
      description:
        'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  },
)

export const VideoPlayCompleteEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
      videoPlayComplete: VideoPlayCompleteSchema,
    }),
  ],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
    description:
      'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
  },
)

export const BeaconContentSchema = t.Object(
  {
    hwid: t.String({ description: 'Hardware ID of the beacon that was detected' }),
    type: t.UnionEnum(['enter', 'banner', 'stay'], {
      description: 'Type of beacon event.',
      default: undefined,
    }),
    dm: t.Optional(t.String({ description: 'Device message of beacon that was detected.' })),
  },
  { externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' } },
)

export const BeaconEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
      beacon: BeaconContentSchema,
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
    description:
      'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
  },
)

export const LinkContentSchema = t.Object(
  {
    result: t.UnionEnum(['ok', 'failed'], {
      description:
        'One of the following values to indicate whether linking the account was successful or not',
      default: undefined,
    }),
    nonce: t.String({
      description: 'Specified nonce (number used once) when verifying the user ID.',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
    description: 'Content of the account link event.',
  },
)

export const AccountLinkEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.Optional(
        t.String({
          description:
            "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
        }),
      ),
      link: LinkContentSchema,
    }),
  ],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
    description:
      "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
  },
)

export const MembershipContentSchema = t.Object(
  { type: t.String({ description: 'Type of membership event.' }) },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
    description: 'Content of the membership event.',
  },
)

export const MembershipEventSchema = t.Intersect(
  [
    EventSchema,
    t.Object({
      replyToken: t.String({ description: 'Reply token used to send reply message to this event' }),
      membership: MembershipContentSchema,
    }),
  ],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
    description:
      "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
  },
)

export const JoinedMembershipContentSchema = t.Intersect([
  MembershipContentSchema,
  t.Object({
    membershipId: t.Integer({
      maximum: 9007199254740991,
      description:
        'The ID of the membership that the user joined. This is defined for each membership.',
    }),
  }),
])

export const LeftMembershipContentSchema = t.Intersect([
  MembershipContentSchema,
  t.Object({
    membershipId: t.Integer({
      maximum: 9007199254740991,
      description:
        'The ID of the membership that the user left. This is defined for each membership.',
    }),
  }),
])

export const RenewedMembershipContentSchema = t.Intersect([
  MembershipContentSchema,
  t.Object({
    membershipId: t.Integer({
      maximum: 9007199254740991,
      description:
        'The ID of the membership that the user renewed. This is defined for each membership.',
    }),
  }),
])

export const ModuleContentSchema = t.Object(
  { type: t.String({ description: 'Type' }) },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  },
)

export const ModuleEventSchema = t.Intersect(
  [EventSchema, t.Object({ module: ModuleContentSchema })],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
    description:
      'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
  },
)

export const AttachedModuleContentSchema = t.Intersect(
  [
    ModuleContentSchema,
    t.Object({
      botId: t.String({ description: 'User ID of the bot on the attached LINE Official Account' }),
      scopes: t.Array(t.String(), {
        description:
          'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
      }),
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#attached-event' },
  },
)

export const DetachedModuleContentSchema = t.Intersect(
  [
    ModuleContentSchema,
    t.Object({
      botId: t.String({ description: 'Detached LINE Official Account bot user ID' }),
      reason: t.Literal('bot_deleted', { description: 'Reason for detaching' }),
    }),
  ],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#detached-event' },
  },
)

export const ChatControlSchema = t.Object(
  { expireAt: t.Integer({ format: 'int64', maximum: 9007199254740991 }) },
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
  },
)

export const ActivatedEventSchema = t.Intersect(
  [EventSchema, t.Object({ chatControl: ChatControlSchema })],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
    description:
      'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
  },
)

export const DeactivatedEventSchema = t.Intersect([EventSchema, t.Object({})], {
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#deactivated-event' },
  description:
    'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
})

export const BotSuspendedEventSchema = t.Intersect([EventSchema, t.Object({})], {
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#botsuspend-event' },
  description:
    'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
})

export const BotResumedEventSchema = t.Intersect([EventSchema, t.Object({})], {
  externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#botresumed-event' },
  description:
    'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
})

export const PnpDeliverySchema = t.Object(
  {
    data: t.String({
      description:
        'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    }),
  },
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
    description:
      'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
  },
)

export const PnpDeliveryCompletionEventSchema = t.Intersect(
  [EventSchema, t.Object({ delivery: PnpDeliverySchema })],
  {
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
    description:
      'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
  },
)

export const MessageEditedEventSchema = t.Intersect(
  [EventSchema, t.Object({ replyToken: t.Optional(t.String()), message: MessageContentSchema })],
  {
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#edit-event' },
    description:
      'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
  },
)
