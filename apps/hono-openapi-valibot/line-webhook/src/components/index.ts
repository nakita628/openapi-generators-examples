import * as v from 'valibot'

export const SourceSchema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('source type')) }),
    v.description('the source of the event.'),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#source-user' },
    }),
  ),
  v.metadata({ ref: 'Source' }),
)

export type Source = v.InferOutput<typeof SourceSchema>

export const EventModeSchema = v.pipe(
  v.pipe(v.picklist(['active', 'standby']), v.description('Channel state.')),
  v.metadata({ ref: 'EventMode' }),
)

export type EventMode = v.InferOutput<typeof EventModeSchema>

export const DeliveryContextSchema = v.pipe(
  v.pipe(
    v.object({
      isRedelivery: v.pipe(
        v.boolean(),
        v.description('Whether the webhook event is a redelivered one or not.'),
      ),
    }),
    v.description("webhook's delivery context information"),
  ),
  v.metadata({ ref: 'DeliveryContext' }),
)

export type DeliveryContext = v.InferOutput<typeof DeliveryContextSchema>

export const EventSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.string(), v.description('Type of the event')),
      source: v.optional(SourceSchema),
      timestamp: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Time of the event in milliseconds.'),
      ),
      mode: EventModeSchema,
      webhookEventId: v.pipe(
        v.string(),
        v.description(
          'Webhook Event ID. An ID that uniquely identifies a webhook event. This is a string in ULID format.',
        ),
      ),
      deliveryContext: DeliveryContextSchema,
    }),
    v.description('Webhook event'),
  ),
  v.metadata({ ref: 'Event' }),
)

export type Event = v.InferOutput<typeof EventSchema>

export const CallbackRequestSchema = v.pipe(
  v.pipe(
    v.object({
      destination: v.pipe(
        v.pipe(v.string(), v.regex(/^U[0-9a-f]{32}$/), v.codePoints(33)),
        v.description(
          'User ID of a bot that should receive webhook events.\nThe user ID value is a string that matches the regular expression, `U[0-9a-f]{32}`.\n',
        ),
      ),
      events: v.pipe(
        v.array(EventSchema),
        v.description(
          "Array of webhook event objects.\nThe LINE Platform may send an empty array that doesn't include a webhook event object to confirm communication.\n",
        ),
      ),
    }),
    v.description(
      'The request body contains a JSON object with the user ID of a bot that should receive webhook events and an array of webhook event objects.\n',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#request-body' },
    }),
  ),
  v.metadata({ ref: 'CallbackRequest' }),
)

export type CallbackRequest = v.InferOutput<typeof CallbackRequestSchema>

export const UserSourceSchema = v.pipe(
  v.intersect([
    SourceSchema,
    v.pipe(
      v.looseObject({
        userId: v.optional(v.pipe(v.string(), v.description('ID of the source user'))),
      }),
      v.check((input) => ['type'].every((key) => Object.hasOwn(input, key))),
    ),
  ]),
  v.metadata({ ref: 'UserSource' }),
)

export type UserSource = v.InferOutput<typeof UserSourceSchema>

export const GroupSourceSchema = v.pipe(
  v.intersect([
    SourceSchema,
    v.pipe(
      v.looseObject({
        groupId: v.pipe(v.string(), v.description('Group ID of the source group chat')),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
            ),
          ),
        ),
      }),
      v.check((input) => ['type'].every((key) => Object.hasOwn(input, key))),
    ),
  ]),
  v.metadata({ ref: 'GroupSource' }),
)

export type GroupSource = v.InferOutput<typeof GroupSourceSchema>

export const RoomSourceSchema = v.pipe(
  v.intersect([
    SourceSchema,
    v.pipe(
      v.pipe(
        v.looseObject({
          userId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'ID of the source user. Only included in message events. Only users of LINE for iOS and LINE for Android are included in userId.',
              ),
            ),
          ),
          roomId: v.pipe(v.string(), v.description('Room ID of the source multi-person chat')),
        }),
        v.check((input) => ['type'].every((key) => Object.hasOwn(input, key))),
      ),
      v.description('Source multi-person chat'),
    ),
  ]),
  v.metadata({ ref: 'RoomSource' }),
)

export type RoomSource = v.InferOutput<typeof RoomSourceSchema>

export const MessageContentSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.string(), v.description('Type')),
      id: v.pipe(v.string(), v.description('Message ID')),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#message-event',
      },
    }),
  ),
  v.metadata({ ref: 'MessageContent' }),
)

export type MessageContent = v.InferOutput<typeof MessageContentSchema>

export const MessageEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.pipe(
        v.looseObject({ replyToken: v.optional(v.string()), message: MessageContentSchema }),
        v.check((input) => ['type'].every((key) => Object.hasOwn(input, key))),
      ),
    ]),
    v.description('Webhook event object which contains the sent message.'),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#message-event',
      },
    }),
  ),
  v.metadata({ ref: 'MessageEvent' }),
)

export type MessageEvent = v.InferOutput<typeof MessageEventSchema>

export const ContentProviderSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.picklist(['line', 'external']), v.description('Provider of the image file.')),
      originalContentUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the image file. Only included when contentProvider.type is external.',
          ),
        ),
      ),
      previewImageUrl: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description(
            'URL of the preview image. Only included when contentProvider.type is external.',
          ),
        ),
      ),
    }),
    v.description('Provider of the media file.'),
  ),
  v.metadata({ ref: 'ContentProvider' }),
)

export type ContentProvider = v.InferOutput<typeof ContentProviderSchema>

export const EmojiSchema = v.pipe(
  v.object({
    index: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Index position for a character in text, with the first character being at position 0.',
      ),
    ),
    length: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The length of the LINE emoji string. For LINE emoji (hello), 7 is the length.',
      ),
    ),
    productId: v.pipe(v.string(), v.description('Product ID for a LINE emoji set.')),
    emojiId: v.pipe(v.string(), v.description('ID for a LINE emoji inside a set.')),
  }),
  v.metadata({ ref: 'Emoji' }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const MentioneeSchema = v.pipe(
  v.pipe(
    v.object({
      type: v.pipe(v.string(), v.description('Mentioned target.')),
      index: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Index position of the user mention for a character in text, with the first character being at position 0.',
        ),
      ),
      length: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The length of the text of the mentioned user. For a mention @example, 8 is the length.',
        ),
      ),
    }),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
    }),
  ),
  v.metadata({ ref: 'Mentionee' }),
)

export type Mentionee = v.InferOutput<typeof MentioneeSchema>

export const MentionSchema = v.pipe(
  v.object({
    mentionees: v.pipe(
      v.array(MentioneeSchema),
      v.description('Array of one or more mention objects. Max: 20 mentions'),
    ),
  }),
  v.metadata({ ref: 'Mention' }),
)

export type Mention = v.InferOutput<typeof MentionSchema>

export const TextMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.object({
        text: v.pipe(v.string(), v.description('Message text.')),
        emojis: v.optional(
          v.pipe(
            v.array(EmojiSchema),
            v.description(
              'Array of one or more LINE emoji objects. Only included in the message event when the text property contains a LINE emoji.',
            ),
          ),
        ),
        mention: v.optional(MentionSchema),
        quoteToken: v.pipe(v.string(), v.description('Quote token to quote this message.\n')),
        quotedMessageId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Message ID of a quoted message. Only included when the received message quotes a past message.',
            ),
          ),
        ),
        markAsReadToken: v.optional(
          v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
        ),
      }),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-text' },
    }),
  ),
  v.metadata({ ref: 'TextMessageContent' }),
)

export type TextMessageContent = v.InferOutput<typeof TextMessageContentSchema>

export const UserMentioneeSchema = v.pipe(
  v.pipe(
    v.intersect([
      MentioneeSchema,
      v.partial(
        v.object({
          userId: v.pipe(
            v.string(),
            v.description(
              'User ID of the mentioned user. Only included if mention.mentions[].type is user and the user consents to the LINE Official Account obtaining their user profile information.',
            ),
          ),
          isSelf: v.pipe(
            v.boolean(),
            v.description('Whether the mentioned user is the bot that receives the webhook.'),
          ),
        }),
      ),
    ]),
    v.description('Mentioned target is user'),
  ),
  v.metadata({ ref: 'UserMentionee' }),
)

export type UserMentionee = v.InferOutput<typeof UserMentioneeSchema>

export const AllMentioneeSchema = v.pipe(
  v.pipe(
    v.intersect([MentioneeSchema, v.object({})]),
    v.description('Mentioned target is entire group'),
  ),
  v.metadata({ ref: 'AllMentionee' }),
)

export type AllMentionee = v.InferOutput<typeof AllMentioneeSchema>

export const ImageSetSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description('Image set ID. Only included when multiple images are sent simultaneously.'),
    ),
    index: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "An index starting from 1, indicating the image number in a set of images sent simultaneously. Only included when multiple images are sent simultaneously. However, it won't be included if the sender is using LINE 11.15 or earlier for Android.",
        ),
      ),
    ),
    total: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The total number of images sent simultaneously.'),
      ),
    ),
  }),
  v.metadata({ ref: 'ImageSet' }),
)

export type ImageSet = v.InferOutput<typeof ImageSetSchema>

export const ImageMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.object({
        contentProvider: ContentProviderSchema,
        imageSet: v.optional(ImageSetSchema),
        quoteToken: v.pipe(v.string(), v.description('Quote token to quote this message.\n')),
        markAsReadToken: v.optional(
          v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
        ),
      }),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-image' },
    }),
  ),
  v.metadata({ ref: 'ImageMessageContent' }),
)

export type ImageMessageContent = v.InferOutput<typeof ImageMessageContentSchema>

export const VideoMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.pipe(
        v.object({
          duration: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Length of video file (milliseconds)'),
            ),
          ),
          contentProvider: ContentProviderSchema,
          quoteToken: v.pipe(v.string(), v.description('Quote token to quote this message.\n')),
          markAsReadToken: v.optional(
            v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
          ),
        }),
        v.description(
          'Message object which contains the video content sent from the source. The preview image is displayed in the chat and the video is played when the image is tapped.',
        ),
      ),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-video' },
    }),
  ),
  v.metadata({ ref: 'VideoMessageContent' }),
)

export type VideoMessageContent = v.InferOutput<typeof VideoMessageContentSchema>

export const AudioMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.pipe(
        v.object({
          contentProvider: ContentProviderSchema,
          duration: v.optional(
            v.pipe(
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.description('Length of audio file (milliseconds)'),
            ),
          ),
          markAsReadToken: v.optional(
            v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
          ),
        }),
        v.description('Message object which contains the audio content sent from the source.'),
      ),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-audio' },
    }),
  ),
  v.metadata({ ref: 'AudioMessageContent' }),
)

export type AudioMessageContent = v.InferOutput<typeof AudioMessageContentSchema>

export const FileMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.pipe(
        v.object({
          fileName: v.pipe(v.string(), v.description('File name')),
          fileSize: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
          markAsReadToken: v.optional(
            v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
          ),
        }),
        v.description('Message object which contains the file sent from the source.'),
      ),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-file' },
    }),
  ),
  v.metadata({ ref: 'FileMessageContent' }),
)

export type FileMessageContent = v.InferOutput<typeof FileMessageContentSchema>

export const LocationMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.pipe(
        v.object({
          title: v.optional(v.pipe(v.string(), v.description('Title'))),
          address: v.optional(v.pipe(v.string(), v.description('Address'))),
          latitude: v.pipe(v.number(), v.description('Latitude')),
          longitude: v.pipe(v.number(), v.description('Longitude')),
          markAsReadToken: v.optional(
            v.pipe(v.string(), v.description('Token used to mark the message as read.\n')),
          ),
        }),
        v.description('Message object which contains the location data sent from the source.'),
      ),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-location' },
    }),
  ),
  v.metadata({ ref: 'LocationMessageContent' }),
)

export type LocationMessageContent = v.InferOutput<typeof LocationMessageContentSchema>

export const StickerMessageContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      MessageContentSchema,
      v.pipe(
        v.object({
          packageId: v.pipe(v.string(), v.description('Package ID')),
          stickerId: v.pipe(v.string(), v.description('Sticker ID')),
          stickerResourceType: v.picklist([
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
          keywords: v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(15)),
              v.description(
                'Array of up to 15 keywords describing the sticker.\nIf a sticker has 16 or more keywords, a random selection of 15 keywords will be returned.\nThe keyword selection is random for each event, so different keywords may be returned for the same sticker.\n',
              ),
            ),
          ),
          text: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(100)),
              v.description(
                'Any text entered by the user. This property is only included for message stickers.\nMax character limit: 100\n',
              ),
            ),
          ),
          quoteToken: v.pipe(v.string(), v.description('Quote token to quote this message.\n')),
          quotedMessageId: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Message ID of a quoted message. Only included when the received message quotes a past message.\n',
              ),
            ),
          ),
          markAsReadToken: v.optional(
            v.pipe(v.string(), v.description('Token used to mark the message as read.\n\n')),
          ),
        }),
        v.description('Message object which contains the sticker data sent from the source.'),
      ),
    ]),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#wh-sticker' },
    }),
  ),
  v.metadata({ ref: 'StickerMessageContent' }),
)

export type StickerMessageContent = v.InferOutput<typeof StickerMessageContentSchema>

export const UnsendDetailSchema = v.pipe(
  v.pipe(
    v.object({
      messageId: v.pipe(v.string(), v.description('The message ID of the unsent message')),
    }),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
    }),
  ),
  v.metadata({ ref: 'UnsendDetail' }),
)

export type UnsendDetail = v.InferOutput<typeof UnsendDetailSchema>

export const UnsendEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({ unsend: UnsendDetailSchema })]),
    v.description('Event object for when the user unsends a message.'),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#unsend-event' },
    }),
  ),
  v.metadata({ ref: 'UnsendEvent' }),
)

export type UnsendEvent = v.InferOutput<typeof UnsendEventSchema>

export const FollowDetailSchema = v.pipe(
  v.pipe(
    v.object({
      isUnblocked: v.pipe(
        v.boolean(),
        v.description(
          'Whether a user has added your LINE Official Account as a friend or unblocked.',
        ),
      ),
    }),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
    }),
  ),
  v.metadata({ ref: 'FollowDetail' }),
)

export type FollowDetail = v.InferOutput<typeof FollowDetailSchema>

export const FollowEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
        follow: FollowDetailSchema,
      }),
    ]),
    v.description(
      'Event object for when your LINE Official Account is added as a friend (or unblocked). You can reply to follow events.',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#follow-event' },
    }),
  ),
  v.metadata({ ref: 'FollowEvent' }),
)

export type FollowEvent = v.InferOutput<typeof FollowEventSchema>

export const UnfollowEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({})]),
    v.description('Event object for when your LINE Official Account is blocked.'),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#unfollow-event',
      },
    }),
  ),
  v.metadata({ ref: 'UnfollowEvent' }),
)

export type UnfollowEvent = v.InferOutput<typeof UnfollowEventSchema>

export const JoinEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
      }),
    ]),
    v.description(
      'Event object for when your LINE Official Account joins a group chat or multi-person chat. You can reply to join events.',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#join-event' },
    }),
  ),
  v.metadata({ ref: 'JoinEvent' }),
)

export type JoinEvent = v.InferOutput<typeof JoinEventSchema>

export const LeaveEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({})]),
    v.description(
      'Event object for when a user removes your LINE Official Account from a group chat or when your LINE Official Account leaves a group chat or multi-person chat.',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#leave-event' },
    }),
  ),
  v.metadata({ ref: 'LeaveEvent' }),
)

export type LeaveEvent = v.InferOutput<typeof LeaveEventSchema>

export const JoinedMembersSchema = v.pipe(
  v.pipe(
    v.object({
      members: v.pipe(
        v.array(UserSourceSchema),
        v.description('Users who joined. Array of source user objects.'),
      ),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
      },
    }),
  ),
  v.metadata({ ref: 'JoinedMembers' }),
)

export type JoinedMembers = v.InferOutput<typeof JoinedMembersSchema>

export const MemberJoinedEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
        joined: JoinedMembersSchema,
      }),
    ]),
    v.description(
      'Event object for when a user joins a group chat or multi-person chat that the LINE Official Account is in.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#member-joined-event',
      },
    }),
  ),
  v.metadata({ ref: 'MemberJoinedEvent' }),
)

export type MemberJoinedEvent = v.InferOutput<typeof MemberJoinedEventSchema>

export const LeftMembersSchema = v.pipe(
  v.pipe(
    v.object({
      members: v.pipe(
        v.array(UserSourceSchema),
        v.description('Users who left. Array of source user objects.'),
      ),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
      },
    }),
  ),
  v.metadata({ ref: 'LeftMembers' }),
)

export type LeftMembers = v.InferOutput<typeof LeftMembersSchema>

export const MemberLeftEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({ left: LeftMembersSchema })]),
    v.description(
      'Event object for when a user leaves a group chat or multi-person chat that the LINE Official Account is in.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#member-left-event',
      },
    }),
  ),
  v.metadata({ ref: 'MemberLeftEvent' }),
)

export type MemberLeftEvent = v.InferOutput<typeof MemberLeftEventSchema>

export const PostbackContentSchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(v.string(), v.description('Postback data')),
      params: v.optional(v.record(v.string(), v.string())),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event',
      },
    }),
  ),
  v.metadata({ ref: 'PostbackContent' }),
)

export type PostbackContent = v.InferOutput<typeof PostbackContentSchema>

export const PostbackEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.optional(
          v.pipe(v.string(), v.description('Reply token used to send reply message to this event')),
        ),
        postback: PostbackContentSchema,
      }),
    ]),
    v.description(
      'Event object for when a user performs a postback action which initiates a postback. You can reply to postback events.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#postback-event',
      },
    }),
  ),
  v.metadata({ ref: 'PostbackEvent' }),
)

export type PostbackEvent = v.InferOutput<typeof PostbackEventSchema>

export const VideoPlayCompleteSchema = v.pipe(
  v.pipe(
    v.object({
      trackingId: v.pipe(
        v.string(),
        v.description(
          'ID used to identify a video. Returns the same value as the trackingId assigned to the video message.',
        ),
      ),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
      },
    }),
  ),
  v.metadata({ ref: 'VideoPlayComplete' }),
)

export type VideoPlayComplete = v.InferOutput<typeof VideoPlayCompleteSchema>

export const VideoPlayCompleteEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
        videoPlayComplete: VideoPlayCompleteSchema,
      }),
    ]),
    v.description(
      'Event for when a user finishes viewing a video at least once with the specified trackingId sent by the LINE Official Account.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#video-viewing-complete',
      },
    }),
  ),
  v.metadata({ ref: 'VideoPlayCompleteEvent' }),
)

export type VideoPlayCompleteEvent = v.InferOutput<typeof VideoPlayCompleteEventSchema>

export const BeaconContentSchema = v.pipe(
  v.pipe(
    v.object({
      hwid: v.pipe(v.string(), v.description('Hardware ID of the beacon that was detected')),
      type: v.pipe(v.picklist(['enter', 'banner', 'stay']), v.description('Type of beacon event.')),
      dm: v.optional(
        v.pipe(v.string(), v.description('Device message of beacon that was detected.')),
      ),
    }),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
    }),
  ),
  v.metadata({ ref: 'BeaconContent' }),
)

export type BeaconContent = v.InferOutput<typeof BeaconContentSchema>

export const BeaconEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
        beacon: BeaconContentSchema,
      }),
    ]),
    v.description(
      'Event object for when a user enters the range of a LINE Beacon. You can reply to beacon events.',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#beacon-event' },
    }),
  ),
  v.metadata({ ref: 'BeaconEvent' }),
)

export type BeaconEvent = v.InferOutput<typeof BeaconEventSchema>

export const LinkContentSchema = v.pipe(
  v.pipe(
    v.object({
      result: v.pipe(
        v.picklist(['ok', 'failed']),
        v.description(
          'One of the following values to indicate whether linking the account was successful or not',
        ),
      ),
      nonce: v.pipe(
        v.string(),
        v.description('Specified nonce (number used once) when verifying the user ID.'),
      ),
    }),
    v.description('Content of the account link event.'),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
      },
    }),
  ),
  v.metadata({ ref: 'LinkContent' }),
)

export type LinkContent = v.InferOutput<typeof LinkContentSchema>

export const AccountLinkEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Reply token used to send reply message to this event. This property won't be included if linking the account has failed.",
            ),
          ),
        ),
        link: LinkContentSchema,
      }),
    ]),
    v.description(
      "Event object for when a user has linked their LINE account with a provider's service account. You can reply to account link events.",
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#account-link-event',
      },
    }),
  ),
  v.metadata({ ref: 'AccountLinkEvent' }),
)

export type AccountLinkEvent = v.InferOutput<typeof AccountLinkEventSchema>

export const MembershipContentSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.looseObject({ type: v.pipe(v.string(), v.description('Type of membership event.')) }),
      v.check((input) => ['membershipId'].every((key) => Object.hasOwn(input, key))),
    ),
    v.description('Content of the membership event.'),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
      },
    }),
  ),
  v.metadata({ ref: 'MembershipContent' }),
)

export type MembershipContent = v.InferOutput<typeof MembershipContentSchema>

export const MembershipEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.object({
        replyToken: v.pipe(
          v.string(),
          v.description('Reply token used to send reply message to this event'),
        ),
        membership: MembershipContentSchema,
      }),
    ]),
    v.description(
      "This event indicates that a user has subscribed (joined), unsubscribed (left), or renewed the bot's membership.",
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/messaging-api/#membership-event',
      },
    }),
  ),
  v.metadata({ ref: 'MembershipEvent' }),
)

export type MembershipEvent = v.InferOutput<typeof MembershipEventSchema>

export const JoinedMembershipContentSchema = v.pipe(
  v.intersect([
    MembershipContentSchema,
    v.object({
      membershipId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the membership that the user joined. This is defined for each membership.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'JoinedMembershipContent' }),
)

export type JoinedMembershipContent = v.InferOutput<typeof JoinedMembershipContentSchema>

export const LeftMembershipContentSchema = v.pipe(
  v.intersect([
    MembershipContentSchema,
    v.object({
      membershipId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the membership that the user left. This is defined for each membership.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'LeftMembershipContent' }),
)

export type LeftMembershipContent = v.InferOutput<typeof LeftMembershipContentSchema>

export const RenewedMembershipContentSchema = v.pipe(
  v.intersect([
    MembershipContentSchema,
    v.object({
      membershipId: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The ID of the membership that the user renewed. This is defined for each membership.',
        ),
      ),
    }),
  ]),
  v.metadata({ ref: 'RenewedMembershipContent' }),
)

export type RenewedMembershipContent = v.InferOutput<typeof RenewedMembershipContentSchema>

export const ModuleContentSchema = v.pipe(
  v.pipe(
    v.object({ type: v.pipe(v.string(), v.description('Type')) }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
      },
    }),
  ),
  v.metadata({ ref: 'ModuleContent' }),
)

export type ModuleContent = v.InferOutput<typeof ModuleContentSchema>

export const ModuleEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({ module: ModuleContentSchema })]),
    v.description(
      'This event indicates that the module channel has been attached to the LINE Official Account. Sent to the webhook URL server of the module channel.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#module-channel-specific-webhook-events',
      },
    }),
  ),
  v.metadata({ ref: 'ModuleEvent' }),
)

export type ModuleEvent = v.InferOutput<typeof ModuleEventSchema>

export const AttachedModuleContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      ModuleContentSchema,
      v.object({
        botId: v.pipe(
          v.string(),
          v.description('User ID of the bot on the attached LINE Official Account'),
        ),
        scopes: v.pipe(
          v.array(v.string()),
          v.description(
            'An array of strings indicating the scope permitted by the admin of the LINE Official Account.',
          ),
        ),
      }),
    ]),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#attached-event',
      },
    }),
  ),
  v.metadata({ ref: 'AttachedModuleContent' }),
)

export type AttachedModuleContent = v.InferOutput<typeof AttachedModuleContentSchema>

export const DetachedModuleContentSchema = v.pipe(
  v.pipe(
    v.intersect([
      ModuleContentSchema,
      v.object({
        botId: v.pipe(v.string(), v.description('Detached LINE Official Account bot user ID')),
        reason: v.pipe(v.literal('bot_deleted'), v.description('Reason for detaching')),
      }),
    ]),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#detached-event',
      },
    }),
  ),
  v.metadata({ ref: 'DetachedModuleContent' }),
)

export type DetachedModuleContent = v.InferOutput<typeof DetachedModuleContentSchema>

export const ChatControlSchema = v.pipe(
  v.pipe(
    v.object({
      expireAt: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event',
      },
    }),
  ),
  v.metadata({ ref: 'ChatControl' }),
)

export type ChatControl = v.InferOutput<typeof ChatControlSchema>

export const ActivatedEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({ chatControl: ChatControlSchema })]),
    v.description(
      'This event indicates that the module channel has been switched to Active Channel by calling the Acquire Control API. Sent to the webhook URL server of the module channel.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#activated-event',
      },
    }),
  ),
  v.metadata({ ref: 'ActivatedEvent' }),
)

export type ActivatedEvent = v.InferOutput<typeof ActivatedEventSchema>

export const DeactivatedEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({})]),
    v.description(
      'This event indicates that the module channel has been switched to Standby Channel by calling Acquire Control API or Release Control API. Sent to the webhook URL server of the module channel.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#deactivated-event',
      },
    }),
  ),
  v.metadata({ ref: 'DeactivatedEvent' }),
)

export type DeactivatedEvent = v.InferOutput<typeof DeactivatedEventSchema>

export const BotSuspendedEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({})]),
    v.description(
      'This event indicates that the LINE Official Account has been suspended (Suspend). Sent to the webhook URL server of the module channel.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#botsuspend-event',
      },
    }),
  ),
  v.metadata({ ref: 'BotSuspendedEvent' }),
)

export type BotSuspendedEvent = v.InferOutput<typeof BotSuspendedEventSchema>

export const BotResumedEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({})]),
    v.description(
      'This event indicates that the LINE Official Account has returned from the suspended state. Sent to the webhook URL server of the module channel.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/reference/partner-docs/#botresumed-event',
      },
    }),
  ),
  v.metadata({ ref: 'BotResumedEvent' }),
)

export type BotResumedEvent = v.InferOutput<typeof BotResumedEventSchema>

export const PnpDeliverySchema = v.pipe(
  v.pipe(
    v.object({
      data: v.pipe(
        v.string(),
        v.description(
          'A hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
        ),
      ),
    }),
    v.description(
      'A delivery object containing a hashed phone number string or a string specified by `X-Line-Delivery-Tag` header',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
      },
    }),
  ),
  v.metadata({ ref: 'PnpDelivery' }),
)

export type PnpDelivery = v.InferOutput<typeof PnpDeliverySchema>

export const PnpDeliveryCompletionEventSchema = v.pipe(
  v.pipe(
    v.intersect([EventSchema, v.object({ delivery: PnpDeliverySchema })]),
    v.description(
      'When a request is made to the LINE notification messages API and delivery of the LINE notification message to the user is completed, a dedicated webhook event (delivery completion event) is sent from the LINE Platform to the webhook URL of the bot server.',
    ),
    v.metadata({
      externalDocs: {
        url: 'https://developers.line.biz/en/docs/partner-docs/line-notification-messages/message-sending-complete-webhook-event/#overview-delivery-webhook-event',
      },
    }),
  ),
  v.metadata({ ref: 'PnpDeliveryCompletionEvent' }),
)

export type PnpDeliveryCompletionEvent = v.InferOutput<typeof PnpDeliveryCompletionEventSchema>

export const MessageEditedEventSchema = v.pipe(
  v.pipe(
    v.intersect([
      EventSchema,
      v.pipe(
        v.looseObject({ replyToken: v.optional(v.string()), message: MessageContentSchema }),
        v.check((input) => ['type'].every((key) => Object.hasOwn(input, key))),
      ),
    ]),
    v.description(
      'Webhook event object which contains the edited message. This event is triggered when a user edits a text message.\nCurrently, message editing is not available in one-on-one chats with LINE Official Accounts, so this event is only triggered in group chats.\nMultiple messageEdited webhook events may arrive out of order. The event with the largest timestamp represents the latest edit state.\n',
    ),
    v.metadata({
      externalDocs: { url: 'https://developers.line.biz/en/reference/messaging-api/#edit-event' },
    }),
  ),
  v.metadata({ ref: 'MessageEditedEvent' }),
)

export type MessageEditedEvent = v.InferOutput<typeof MessageEditedEventSchema>
