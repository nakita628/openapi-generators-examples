import * as z from 'zod'

export const SourceSchema = z
  .object({ type: z.string().meta({ description: 'source type' }) })
  .meta({
    description: 'the source of the event.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#source-user' },
  })
  .meta({ ref: 'Source' })

export type Source = z.infer<typeof SourceSchema>

export const EventModeSchema = z
  .enum(['active', 'standby'])
  .meta({ description: 'Channel state.' })
  .meta({ ref: 'EventMode' })

export type EventMode = z.infer<typeof EventModeSchema>

export const DeliveryContextSchema = z
  .object({
    isRedelivery: z
      .boolean()
      .meta({ description: 'Whether the webhook event is a redelivered one or not.' }),
  })
  .meta({ description: "webhook's delivery context information" })
  .meta({ ref: 'DeliveryContext' })

export type DeliveryContext = z.infer<typeof DeliveryContextSchema>

export const EventSchema = z
  .object({
    type: z.string().meta({ description: 'Type of the event' }),
    source: SourceSchema.exactOptional(),
    timestamp: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Time of the event in milliseconds.' }),
    mode: EventModeSchema,
    webhookEventId: z
      .string()
      .meta({
        description:
          'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
      }),
    deliveryContext: DeliveryContextSchema,
  })
  .meta({ description: 'Webhook event' })
  .meta({ ref: 'Event' })

export type Event = z.infer<typeof EventSchema>

export const CallbackRequestSchema = z
  .object({
    destination: z
      .string()
      .regex(/^U[0-9a-f]{32}$/)
      .length(33)
      .meta({
        description:
          'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
      }),
    events: z
      .array(EventSchema)
      .meta({
        description:
          "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
      }),
  })
  .meta({
    description:
      'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#request-body' },
  })
  .meta({ ref: 'CallbackRequest' })

export type CallbackRequest = z.infer<typeof CallbackRequestSchema>

export const UserSourceSchema = z
  .intersection(
    SourceSchema,
    z
      .looseObject({
        userId: z.string().meta({ description: 'ID of the source user' }).exactOptional(),
      })
      .refine((val) => ['type'].every((key) => Object.hasOwn(val, key))),
  )
  .meta({ ref: 'UserSource' })

export type UserSource = z.infer<typeof UserSourceSchema>

export const GroupSourceSchema = z
  .intersection(
    SourceSchema,
    z
      .looseObject({
        groupId: z.string().meta({ description: 'Group ID of the source group chat' }),
        userId: z
          .string()
          .meta({
            description:
              'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
          })
          .exactOptional(),
      })
      .refine((val) => ['type'].every((key) => Object.hasOwn(val, key))),
  )
  .meta({ ref: 'GroupSource' })

export type GroupSource = z.infer<typeof GroupSourceSchema>

export const RoomSourceSchema = z
  .intersection(
    SourceSchema,
    z
      .looseObject({
        userId: z
          .string()
          .meta({
            description:
              'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
          })
          .exactOptional(),
        roomId: z.string().meta({ description: 'Room ID of the source multi-person chat' }),
      })
      .refine((val) => ['type'].every((key) => Object.hasOwn(val, key)))
      .meta({ description: 'Source multi-person chat' }),
  )
  .meta({ ref: 'RoomSource' })

export type RoomSource = z.infer<typeof RoomSourceSchema>

export const MessageContentSchema = z
  .object({
    type: z.string().meta({ description: 'Type' }),
    id: z.string().meta({ description: 'Message ID' }),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
  })
  .meta({ ref: 'MessageContent' })

export type MessageContent = z.infer<typeof MessageContentSchema>

export const MessageEventSchema = z
  .intersection(
    EventSchema,
    z
      .looseObject({ replyToken: z.string().exactOptional(), message: MessageContentSchema })
      .refine((val) => ['type'].every((key) => Object.hasOwn(val, key))),
  )
  .meta({
    description: 'Webhook event object which contains the sent message.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#message-event' },
  })
  .meta({ ref: 'MessageEvent' })

export type MessageEvent = z.infer<typeof MessageEventSchema>

export const ContentProviderSchema = z
  .object({
    type: z.enum(['line', 'external']).meta({ description: 'Provider of the image file.' }),
    originalContentUrl: z
      .url()
      .meta({
        description: 'URL of the image file. Only included when contentProvider.type is external.',
      })
      .exactOptional(),
    previewImageUrl: z
      .url()
      .meta({
        description:
          'URL of the preview image. Only included when contentProvider.type is external.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Provider of the media file.' })
  .meta({ ref: 'ContentProvider' })

export type ContentProvider = z.infer<typeof ContentProviderSchema>

export const EmojiSchema = z
  .object({
    index: z
      .int()
      .meta({
        description:
          'Index position for a character in text, with the first character being at position 0.',
      }),
    length: z
      .int()
      .meta({
        description:
          'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
      }),
    productId: z.string().meta({ description: 'Product ID for a LINE emoji set.' }),
    emojiId: z.string().meta({ description: 'ID for a LINE emoji inside a set.' }),
  })
  .meta({ ref: 'Emoji' })

export type Emoji = z.infer<typeof EmojiSchema>

export const MentioneeSchema = z
  .object({
    type: z.string().meta({ description: 'Mentioned target.' }),
    index: z
      .int32()
      .meta({
        description:
          'Index position of the user mention for a character in text, with the first character being at position 0.',
      }),
    length: z
      .int32()
      .meta({
        description:
          'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
      }),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
  })
  .meta({ ref: 'Mentionee' })

export type Mentionee = z.infer<typeof MentioneeSchema>

export const MentionSchema = z
  .object({
    mentionees: z
      .array(MentioneeSchema)
      .meta({ description: 'Array of one or more mention objects. Max: 20 mentions' }),
  })
  .meta({ ref: 'Mention' })

export type Mention = z.infer<typeof MentionSchema>

export const TextMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z.object({
      text: z.string().meta({ description: 'Message text.' }),
      emojis: z
        .array(EmojiSchema)
        .meta({
          description:
            'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
        })
        .exactOptional(),
      mention: MentionSchema.exactOptional(),
      quoteToken: z.string().meta({ description: 'Quote token to quote this message.\n' }),
      quotedMessageId: z
        .string()
        .meta({
          description:
            'Message ID of a quoted message. Only included when the received message quotes a past message.',
        })
        .exactOptional(),
      markAsReadToken: z
        .string()
        .meta({ description: 'Token used to mark the message as read.\n' })
        .exactOptional(),
    }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
  })
  .meta({ ref: 'TextMessageContent' })

export type TextMessageContent = z.infer<typeof TextMessageContentSchema>

export const UserMentioneeSchema = z
  .intersection(
    MentioneeSchema,
    z.object({
      userId: z
        .string()
        .meta({
          description:
            'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
        })
        .exactOptional(),
      isSelf: z
        .boolean()
        .meta({ description: 'Whether the mentioned user is the bot that receives the webhook.' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Mentioned target is user' })
  .meta({ ref: 'UserMentionee' })

export type UserMentionee = z.infer<typeof UserMentioneeSchema>

export const AllMentioneeSchema = z
  .intersection(MentioneeSchema, z.object({}))
  .meta({ description: 'Mentioned target is entire group' })
  .meta({ ref: 'AllMentionee' })

export type AllMentionee = z.infer<typeof AllMentioneeSchema>

export const ImageSetSchema = z
  .object({
    id: z
      .string()
      .meta({
        description: 'Image set ID. Only included when multiple images are sent simultaneously.',
      }),
    index: z
      .int()
      .meta({
        description:
          "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
      })
      .exactOptional(),
    total: z
      .int()
      .meta({ description: 'The total number of images sent simultaneously.' })
      .exactOptional(),
  })
  .meta({ ref: 'ImageSet' })

export type ImageSet = z.infer<typeof ImageSetSchema>

export const ImageMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z.object({
      contentProvider: ContentProviderSchema,
      imageSet: ImageSetSchema.exactOptional(),
      quoteToken: z.string().meta({ description: 'Quote token to quote this message.\n' }),
      markAsReadToken: z
        .string()
        .meta({ description: 'Token used to mark the message as read.\n' })
        .exactOptional(),
    }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-image' },
  })
  .meta({ ref: 'ImageMessageContent' })

export type ImageMessageContent = z.infer<typeof ImageMessageContentSchema>

export const VideoMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z
      .object({
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Length of video file (milliseconds)' })
          .exactOptional(),
        contentProvider: ContentProviderSchema,
        quoteToken: z.string().meta({ description: 'Quote token to quote this message.\n' }),
        markAsReadToken: z
          .string()
          .meta({ description: 'Token used to mark the message as read.\n' })
          .exactOptional(),
      })
      .meta({
        description:
          'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
      }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-video' },
  })
  .meta({ ref: 'VideoMessageContent' })

export type VideoMessageContent = z.infer<typeof VideoMessageContentSchema>

export const AudioMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z
      .object({
        contentProvider: ContentProviderSchema,
        duration: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Length of audio file (milliseconds)' })
          .exactOptional(),
        markAsReadToken: z
          .string()
          .meta({ description: 'Token used to mark the message as read.\n' })
          .exactOptional(),
      })
      .meta({
        description: 'Message object which contains the audio content sent from the source.',
      }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-audio' },
  })
  .meta({ ref: 'AudioMessageContent' })

export type AudioMessageContent = z.infer<typeof AudioMessageContentSchema>

export const FileMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z
      .object({
        fileName: z.string().meta({ description: 'File name' }),
        fileSize: z.int().meta({ description: 'File size in bytes' }),
        markAsReadToken: z
          .string()
          .meta({ description: 'Token used to mark the message as read.\n' })
          .exactOptional(),
      })
      .meta({ description: 'Message object which contains the file sent from the source.' }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-file' },
  })
  .meta({ ref: 'FileMessageContent' })

export type FileMessageContent = z.infer<typeof FileMessageContentSchema>

export const LocationMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z
      .object({
        title: z.string().meta({ description: 'Title' }).exactOptional(),
        address: z.string().meta({ description: 'Address' }).exactOptional(),
        latitude: z.number().meta({ description: 'Latitude' }),
        longitude: z.number().meta({ description: 'Longitude' }),
        markAsReadToken: z
          .string()
          .meta({ description: 'Token used to mark the message as read.\n' })
          .exactOptional(),
      })
      .meta({
        description: 'Message object which contains the location data sent from the source.',
      }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-location' },
  })
  .meta({ ref: 'LocationMessageContent' })

export type LocationMessageContent = z.infer<typeof LocationMessageContentSchema>

export const StickerMessageContentSchema = z
  .intersection(
    MessageContentSchema,
    z
      .object({
        packageId: z.string().meta({ description: 'Package ID' }),
        stickerId: z.string().meta({ description: 'Sticker ID' }),
        stickerResourceType: z.enum([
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
        keywords: z
          .array(z.string())
          .max(15)
          .meta({
            description:
              'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
          })
          .exactOptional(),
        text: z
          .string()
          .max(100)
          .meta({
            description:
              'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
          })
          .exactOptional(),
        quoteToken: z.string().meta({ description: 'Quote token to quote this message.\n' }),
        quotedMessageId: z
          .string()
          .meta({
            description:
              'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
          })
          .exactOptional(),
        markAsReadToken: z
          .string()
          .meta({ description: 'Token used to mark the message as read.\n\n' })
          .exactOptional(),
      })
      .meta({
        description: 'Message object which contains the sticker data sent from the source.',
      }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-sticker' },
  })
  .meta({ ref: 'StickerMessageContent' })

export type StickerMessageContent = z.infer<typeof StickerMessageContentSchema>

export const UnsendDetailSchema = z
  .object({ messageId: z.string().meta({ description: 'The message ID of the unsent message' }) })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
  })
  .meta({ ref: 'UnsendDetail' })

export type UnsendDetail = z.infer<typeof UnsendDetailSchema>

export const UnsendEventSchema = z
  .intersection(EventSchema, z.object({ unsend: UnsendDetailSchema }))
  .meta({
    description: 'Event object for when the user unsends a message.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
  })
  .meta({ ref: 'UnsendEvent' })

export type UnsendEvent = z.infer<typeof UnsendEventSchema>

export const FollowDetailSchema = z
  .object({
    isUnblocked: z
      .boolean()
      .meta({
        description:
          'Whether a user has added your LINE Official Account as a friend or unblocked.',
      }),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
  })
  .meta({ ref: 'FollowDetail' })

export type FollowDetail = z.infer<typeof FollowDetailSchema>

export const FollowEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
      follow: FollowDetailSchema,
    }),
  )
  .meta({
    description:
      'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
  })
  .meta({ ref: 'FollowEvent' })

export type FollowEvent = z.infer<typeof FollowEventSchema>

export const UnfollowEventSchema = z
  .intersection(EventSchema, z.object({}))
  .meta({
    description: 'Event object for when your LINE Official Account is blocked.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unfollow-event' },
  })
  .meta({ ref: 'UnfollowEvent' })

export type UnfollowEvent = z.infer<typeof UnfollowEventSchema>

export const JoinEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
    }),
  )
  .meta({
    description:
      'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#join-event' },
  })
  .meta({ ref: 'JoinEvent' })

export type JoinEvent = z.infer<typeof JoinEventSchema>

export const LeaveEventSchema = z
  .intersection(EventSchema, z.object({}))
  .meta({
    description:
      'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#leave-event' },
  })
  .meta({ ref: 'LeaveEvent' })

export type LeaveEvent = z.infer<typeof LeaveEventSchema>

export const JoinedMembersSchema = z
  .object({
    members: z
      .array(UserSourceSchema)
      .meta({ description: 'Users who joined. Array of source user objects.' }),
  })
  .meta({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  })
  .meta({ ref: 'JoinedMembers' })

export type JoinedMembers = z.infer<typeof JoinedMembersSchema>

export const MemberJoinedEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
      joined: JoinedMembersSchema,
    }),
  )
  .meta({
    description:
      'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
    },
  })
  .meta({ ref: 'MemberJoinedEvent' })

export type MemberJoinedEvent = z.infer<typeof MemberJoinedEventSchema>

export const LeftMembersSchema = z
  .object({
    members: z
      .array(UserSourceSchema)
      .meta({ description: 'Users who left. Array of source user objects.' }),
  })
  .meta({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  })
  .meta({ ref: 'LeftMembers' })

export type LeftMembers = z.infer<typeof LeftMembersSchema>

export const MemberLeftEventSchema = z
  .intersection(EventSchema, z.object({ left: LeftMembersSchema }))
  .meta({
    description:
      'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
    },
  })
  .meta({ ref: 'MemberLeftEvent' })

export type MemberLeftEvent = z.infer<typeof MemberLeftEventSchema>

export const PostbackContentSchema = z
  .object({
    data: z.string().meta({ description: 'Postback data' }),
    params: z.record(z.string(), z.string()).exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
  })
  .meta({ ref: 'PostbackContent' })

export type PostbackContent = z.infer<typeof PostbackContentSchema>

export const PostbackEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' })
        .exactOptional(),
      postback: PostbackContentSchema,
    }),
  )
  .meta({
    description:
      'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event' },
  })
  .meta({ ref: 'PostbackEvent' })

export type PostbackEvent = z.infer<typeof PostbackEventSchema>

export const VideoPlayCompleteSchema = z
  .object({
    trackingId: z
      .string()
      .meta({
        description:
          'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
      }),
  })
  .meta({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  })
  .meta({ ref: 'VideoPlayComplete' })

export type VideoPlayComplete = z.infer<typeof VideoPlayCompleteSchema>

export const VideoPlayCompleteEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
      videoPlayComplete: VideoPlayCompleteSchema,
    }),
  )
  .meta({
    description:
      'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
    },
  })
  .meta({ ref: 'VideoPlayCompleteEvent' })

export type VideoPlayCompleteEvent = z.infer<typeof VideoPlayCompleteEventSchema>

export const BeaconContentSchema = z
  .object({
    hwid: z.string().meta({ description: 'Hardware ID of the beacon that was detected' }),
    type: z.enum(['enter', 'banner', 'stay']).meta({ description: 'Type of beacon event.' }),
    dm: z
      .string()
      .meta({ description: 'Device message of beacon that was detected.' })
      .exactOptional(),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
  })
  .meta({ ref: 'BeaconContent' })

export type BeaconContent = z.infer<typeof BeaconContentSchema>

export const BeaconEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
      beacon: BeaconContentSchema,
    }),
  )
  .meta({
    description:
      'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
  })
  .meta({ ref: 'BeaconEvent' })

export type BeaconEvent = z.infer<typeof BeaconEventSchema>

export const LinkContentSchema = z
  .object({
    result: z
      .enum(['ok', 'failed'])
      .meta({
        description:
          'One of the following values to indicate whether linking the account was successful or not',
      }),
    nonce: z
      .string()
      .meta({ description: 'Specified nonce (number used once) when verifying the user ID.' }),
  })
  .meta({
    description: 'Content of the account link event.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  })
  .meta({ ref: 'LinkContent' })

export type LinkContent = z.infer<typeof LinkContentSchema>

export const AccountLinkEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({
          description:
            "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
        })
        .exactOptional(),
      link: LinkContentSchema,
    }),
  )
  .meta({
    description:
      "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
    },
  })
  .meta({ ref: 'AccountLinkEvent' })

export type AccountLinkEvent = z.infer<typeof AccountLinkEventSchema>

export const MembershipContentSchema = z
  .looseObject({ type: z.string().meta({ description: 'Type of membership event.' }) })
  .refine((val) => ['membershipId'].every((key) => Object.hasOwn(val, key)))
  .meta({
    description: 'Content of the membership event.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  })
  .meta({ ref: 'MembershipContent' })

export type MembershipContent = z.infer<typeof MembershipContentSchema>

export const MembershipEventSchema = z
  .intersection(
    EventSchema,
    z.object({
      replyToken: z
        .string()
        .meta({ description: 'Reply token used to send reply message to this event' }),
      membership: MembershipContentSchema,
    }),
  )
  .meta({
    description:
      "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
    },
  })
  .meta({ ref: 'MembershipEvent' })

export type MembershipEvent = z.infer<typeof MembershipEventSchema>

export const JoinedMembershipContentSchema = z
  .intersection(
    MembershipContentSchema,
    z.object({
      membershipId: z
        .int()
        .meta({
          description:
            'The ID of the membership that the user joined. This is defined for each membership.',
        }),
    }),
  )
  .meta({ ref: 'JoinedMembershipContent' })

export type JoinedMembershipContent = z.infer<typeof JoinedMembershipContentSchema>

export const LeftMembershipContentSchema = z
  .intersection(
    MembershipContentSchema,
    z.object({
      membershipId: z
        .int()
        .meta({
          description:
            'The ID of the membership that the user left. This is defined for each membership.',
        }),
    }),
  )
  .meta({ ref: 'LeftMembershipContent' })

export type LeftMembershipContent = z.infer<typeof LeftMembershipContentSchema>

export const RenewedMembershipContentSchema = z
  .intersection(
    MembershipContentSchema,
    z.object({
      membershipId: z
        .int()
        .meta({
          description:
            'The ID of the membership that the user renewed. This is defined for each membership.',
        }),
    }),
  )
  .meta({ ref: 'RenewedMembershipContent' })

export type RenewedMembershipContent = z.infer<typeof RenewedMembershipContentSchema>

export const ModuleContentSchema = z
  .object({ type: z.string().meta({ description: 'Type' }) })
  .meta({
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  })
  .meta({ ref: 'ModuleContent' })

export type ModuleContent = z.infer<typeof ModuleContentSchema>

export const ModuleEventSchema = z
  .intersection(EventSchema, z.object({ module: ModuleContentSchema }))
  .meta({
    description:
      'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
    },
  })
  .meta({ ref: 'ModuleEvent' })

export type ModuleEvent = z.infer<typeof ModuleEventSchema>

export const AttachedModuleContentSchema = z
  .intersection(
    ModuleContentSchema,
    z.object({
      botId: z
        .string()
        .meta({ description: 'User ID of the bot on the attached LINE Official Account' }),
      scopes: z
        .array(z.string())
        .meta({
          description:
            'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
        }),
    }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#attached-event' },
  })
  .meta({ ref: 'AttachedModuleContent' })

export type AttachedModuleContent = z.infer<typeof AttachedModuleContentSchema>

export const DetachedModuleContentSchema = z
  .intersection(
    ModuleContentSchema,
    z.object({
      botId: z.string().meta({ description: 'Detached LINE Official Account bot user ID' }),
      reason: z.literal('bot_deleted').meta({ description: 'Reason for detaching' }),
    }),
  )
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#detached-event' },
  })
  .meta({ ref: 'DetachedModuleContent' })

export type DetachedModuleContent = z.infer<typeof DetachedModuleContentSchema>

export const ChatControlSchema = z
  .object({
    expireAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
  })
  .meta({ ref: 'ChatControl' })

export type ChatControl = z.infer<typeof ChatControlSchema>

export const ActivatedEventSchema = z
  .intersection(EventSchema, z.object({ chatControl: ChatControlSchema }))
  .meta({
    description:
      'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
    externalDocs: { url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event' },
  })
  .meta({ ref: 'ActivatedEvent' })

export type ActivatedEvent = z.infer<typeof ActivatedEventSchema>

export const DeactivatedEventSchema = z
  .intersection(EventSchema, z.object({}))
  .meta({
    description:
      'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#deactivated-event',
    },
  })
  .meta({ ref: 'DeactivatedEvent' })

export type DeactivatedEvent = z.infer<typeof DeactivatedEventSchema>

export const BotSuspendedEventSchema = z
  .intersection(EventSchema, z.object({}))
  .meta({
    description:
      'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#botsuspend-event',
    },
  })
  .meta({ ref: 'BotSuspendedEvent' })

export type BotSuspendedEvent = z.infer<typeof BotSuspendedEventSchema>

export const BotResumedEventSchema = z
  .intersection(EventSchema, z.object({}))
  .meta({
    description:
      'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
    externalDocs: {
      url: 'https://developers.line.biz/en/reference/partner-docs/#botresumed-event',
    },
  })
  .meta({ ref: 'BotResumedEvent' })

export type BotResumedEvent = z.infer<typeof BotResumedEventSchema>

export const PnpDeliverySchema = z
  .object({
    data: z
      .string()
      .meta({
        description:
          'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
      }),
  })
  .meta({
    description:
      'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  })
  .meta({ ref: 'PnpDelivery' })

export type PnpDelivery = z.infer<typeof PnpDeliverySchema>

export const PnpDeliveryCompletionEventSchema = z
  .intersection(EventSchema, z.object({ delivery: PnpDeliverySchema }))
  .meta({
    description:
      'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
    externalDocs: {
      url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
    },
  })
  .meta({ ref: 'PnpDeliveryCompletionEvent' })

export type PnpDeliveryCompletionEvent = z.infer<typeof PnpDeliveryCompletionEventSchema>

export const MessageEditedEventSchema = z
  .intersection(
    EventSchema,
    z
      .looseObject({ replyToken: z.string().exactOptional(), message: MessageContentSchema })
      .refine((val) => ['type'].every((key) => Object.hasOwn(val, key))),
  )
  .meta({
    description:
      'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
    externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#edit-event' },
  })
  .meta({ ref: 'MessageEditedEvent' })

export type MessageEditedEvent = z.infer<typeof MessageEditedEventSchema>
