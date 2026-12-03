import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AddParticipantsSearchResultSchema = Schema.Struct({
  department: Schema.optionalKey(
    Schema.String.annotate({ description: 'The department of the participant' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the participant' }),
  ),
  isMember: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is the participant a member, true or false' }),
  ),
  jobTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job title of the participant' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the participant' }),
  ),
  smallImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uri of the small picture of the participant' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'the tenant id of the participant' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the participant' })),
}).annotate({ identifier: 'AddParticipantsSearchResult' })

export type AddParticipantsSearchResult = Schema.Schema.Type<
  typeof AddParticipantsSearchResultSchema
>

export const AttachmentSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The creation time of the attachment.' }),
  ),
  creatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the creator of the attachment.' }),
  ),
  deleteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'The delete URL of the attachment.' }),
  ),
  fileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The id of the attachment file.' }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the attachment file.' }),
  ),
  itemId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The item id to which the attachment is attached.' }),
  ),
  mimeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The mime type of the attachment file.' }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The modification time of the attachment.' }),
  ),
  size: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The size of the attachment file.' }),
  ),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the attachment.' })),
}).annotate({ identifier: 'Attachment' })

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const SpaceSchema = Schema.Struct({
  accessModeType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the access mode type of the space.' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The space creation time.' }),
  ),
  creatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the space creator.' }),
  ),
  defaultRole: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the default role of a new participant.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The space description.' }),
  ),
  largePictureBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64 encoded image that can be set during the creation and the update of a space.',
    }),
  ),
  largePictureContentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content type of the image.' }),
  ),
  largePictureId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file id of the large version of the picture.' }),
  ),
  lastContentCreationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Time stamp when the last content (topic / reply) was created within this space.',
    }),
  ),
  lastContentCreatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'User ID of the user which created the last content.' }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The space modification time.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The unique space name.' })),
  numberOfExternalParticipants: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of external participants in the space.' }),
  ),
  numberOfParticipants: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of participants in the space.' }),
  ),
  numberOfPinnedTopics: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of pinned topics in the space.' }),
  ),
  numberOfReplies: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of replies in the space.' }),
  ),
  numberOfTopics: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of topics in the space.' }),
  ),
  ownerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the space owner.' }),
  ),
  smallPictureBase64: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base64 encoded image that can be set during the creation and the update of a space.',
    }),
  ),
  smallPictureContentType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content type of the image.' }),
  ),
  smallPictureId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file id of the small version of the picture.' }),
  ),
  spaceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique space ID generated by the backend during the creation of the space.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the status of the space.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The list of space tags.' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the space tenant.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the space type.' })),
}).annotate({ identifier: 'Space' })

export type Space = Schema.Schema.Type<typeof SpaceSchema>

export const BasicSearchResultSchema = Schema.Struct({
  spaces: Schema.optionalKey(Schema.Array(SpaceSchema).annotate({ description: 'List of spaces' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)',
    }),
  ),
}).annotate({ identifier: 'BasicSearchResult' })

export type BasicSearchResult = Schema.Schema.Type<typeof BasicSearchResultSchema>

export const BridgeNumberSchema = Schema.Struct({
  bridgeNumber: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The number that has to be called to join the real time session of a conversation',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country where the bridge is hosted' }),
  ),
  isMostUsed: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is most used' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'The locale of the bridge' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name / identifier of the bridge' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Information of the billing for the call, i.e. if the caller has to pay or not for the call',
    }),
  ),
}).annotate({ identifier: 'BridgeNumber' })

export type BridgeNumber = Schema.Schema.Type<typeof BridgeNumberSchema>

export const ConversationSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the small avatar image of the conversation',
    }),
  ),
  avatarLarge: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the large avatar image of the conversation',
    }),
  ),
  convId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the conversation' })),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'UTC timestamp when the conversation was created' }),
  ),
  creatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user who created the conversation' }),
  ),
  creatorTenantId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the Circuit domain (tenant) where the creator of the conversation belongs to',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the conversation. This field is available only for conversations with type COMMUNITY',
    }),
  ),
  isGuestAccessDisabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether guest access to the conversation is disabled or not',
    }),
  ),
  isModerated: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether the conversation is moderated or not. In a moderated conversation only participants who have been assigned the role of a moderator are allowed to add or remove participants into the conversation',
    }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'UTC timestamp when the conversation was modified. A conversation is modified when any of the conversation object fields change but not when conversation items are added or edited',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of active participants' }),
  ),
  topic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the conversation. Conversations of type DIRECT cannot have a title',
    }),
  ),
  topicPlaceholder: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The title of the conversation. Conversations of type DIRECT cannot have a title',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the conversation. It can be one of the following: DIRECT, GROUP, COMMUNITY or LARGE',
    }),
  ),
}).annotate({ identifier: 'Conversation' })

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const ConversationDetailsSchema = Schema.Struct({
  bridgeNumbers: Schema.optionalKey(
    Schema.Array(BridgeNumberSchema).annotate({
      description:
        'A list of bridge numbers which can be used to dial in to the real time session via phone',
    }),
  ),
  convId: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  conversationCreatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user ID of the conversation creator' }),
  ),
  isModerationAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the conversation is allowed to be moderated',
    }),
  ),
  isRecordingAllowed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates if the conversation is allowed to be recorded',
    }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A link that can be used in a browser to join the session',
    }),
  ),
  pin: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PIN to join a real time session via phone' }),
  ),
}).annotate({ identifier: 'ConversationDetails' })

export type ConversationDetails = Schema.Schema.Type<typeof ConversationDetailsSchema>

export const RtcEndedSchema = Schema.Struct({
  duration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The duration of the call.' }),
  ),
  maxNumberOfAttendees: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The maximum number of attendees during a call.' }),
  ),
  pickFromParticipant: Schema.optionalKey(
    Schema.String.annotate({ description: 'UserID of the pick from participant.' }),
  ),
}).annotate({ identifier: 'RtcEnded' })

export type RtcEnded = Schema.Schema.Type<typeof RtcEndedSchema>

export const RtcMovedSchema = Schema.Struct({
  conversationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'ID of the conversation moved from or to.' }),
  ),
  direction: Schema.optionalKey(
    Schema.String.annotate({ description: 'Moved from or to conversation.' }),
  ),
}).annotate({ identifier: 'RtcMoved' })

export type RtcMoved = Schema.Schema.Type<typeof RtcMovedSchema>

export const RtcParticipantSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the participant.' }),
  ),
  fullyQualifiedNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'missing documentation' }),
  ),
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  resolvedUser: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'missing documentation' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The RTC type of the participant.' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the participant.' })),
}).annotate({ identifier: 'RtcParticipant' })

export type RtcParticipant = Schema.Schema.Type<typeof RtcParticipantSchema>

export const RtcItemSchema = Schema.Struct({
  ended: Schema.optionalKey(RtcEndedSchema),
  missed: Schema.optionalKey(Schema.String.annotate({ description: 'Indicates a missed call.' })),
  moved: Schema.optionalKey(RtcMovedSchema),
  rtcParticipants: Schema.optionalKey(
    Schema.Array(RtcParticipantSchema).annotate({ description: 'Participants of the call.' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the RTC item.' })),
}).annotate({ identifier: 'RtcItem' })

export type RtcItem = Schema.Schema.Type<typeof RtcItemSchema>

export const SystemItemSchema = Schema.Struct({
  affectedParticipants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List off affected participants (user ID of the Circuit user) in case the item type PARTICIPANT_ADDED or PARTICIPANT_REMOVED',
    }),
  ),
  newTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filled with the new topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
    }),
  ),
  oldTopic: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filled with the previous topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the system item' })),
}).annotate({ identifier: 'SystemItem' })

export type SystemItem = Schema.Schema.Type<typeof SystemItemSchema>

export const PreviewSchema = Schema.Struct({
  imageURI: Schema.optionalKey(Schema.String.annotate({ description: 'n/a' })),
  srcURL: Schema.optionalKey(Schema.String.annotate({ description: 'n/a' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'n/a' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'n/a' })),
}).annotate({ identifier: 'Preview' })

export type Preview = Schema.Schema.Type<typeof PreviewSchema>

export const ConversationTextItemSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The content of the text item' }),
  ),
  contentType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the text item. It can be one of the following: RICH (with HTML content) or PLAIN (only text)',
    }),
  ),
  formMetaData: Schema.optionalKey(Schema.String.annotate({ description: 'The meta data form' })),
  isWebhookMessage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is this a webhook message?' }),
  ),
  likedUserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Array of IDs of the users who liked the item',
    }),
  ),
  parentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the parent item of the text item. This field is optional and can be used for thread views',
    }),
  ),
  preview: Schema.optionalKey(PreviewSchema),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The state of the text item. It can be one of the following: CREATED (which denotes that it was not modified since its creation), EDITED (which denotes that the creator of this item modified the item) or DELETED (which denotes that the item itself exists but its content was removed)',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TThe subject of the text item. This field is optional and maybe filled when creating the text item',
    }),
  ),
}).annotate({ identifier: 'ConversationTextItem' })

export type ConversationTextItem = Schema.Schema.Type<typeof ConversationTextItemSchema>

export const ConversationItemSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Array(AttachmentSchema).annotate({ description: 'Array of files attached to the item' }),
  ),
  convId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the conversation the item belongs to' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'UTC timestamp when the item was created' }),
  ),
  creatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user who created the conversation item' }),
  ),
  includeInUnreadCount: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the item is included in the unread message count',
    }),
  ),
  itemId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the item' })),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'UTC timestamp when the conversation was modified' }),
  ),
  rtc: Schema.optionalKey(RtcItemSchema),
  system: Schema.optionalKey(SystemItemSchema),
  text: Schema.optionalKey(ConversationTextItemSchema),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the conversation item. It can be one of the following TEXT, SYSTEM or RTC',
    }),
  ),
}).annotate({ identifier: 'ConversationItem' })

export type ConversationItem = Schema.Schema.Type<typeof ConversationItemSchema>

export const ConversationParticipantSchema = Schema.Struct({
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The display name of the participant.' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the participant.' }),
  ),
  isDeleted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the participant is deleted.' }),
  ),
  largeImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The large image uri of the participant.' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the participant.' }),
  ),
  smallImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The small image uri of the participant;' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the participant' })),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique user id of the participant.' }),
  ),
}).annotate({ identifier: 'ConversationParticipant' })

export type ConversationParticipant = Schema.Schema.Type<typeof ConversationParticipantSchema>

export const ConversationParticipantsListSchema = Schema.Struct({
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'are more results available, then start another search with finer query',
    }),
  ),
  participantList: Schema.optionalKey(
    Schema.Array(ConversationParticipantSchema).annotate({ description: 'list of participants' }),
  ),
  searchPointer: Schema.optionalKey(
    Schema.String.annotate({ description: 'pointer for stored search ' }),
  ),
}).annotate({ identifier: 'ConversationParticipantsList' })

export type ConversationParticipantsList = Schema.Schema.Type<
  typeof ConversationParticipantsListSchema
>

export const ConversationSearchResultItemSchema = Schema.Struct({
  convId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the conversation to which the matching items belong.',
    }),
  ),
  itemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The conversation items which contain the search result. The list maybe empty in case a hit was found for the conversation related data like topic or participants.',
    }),
  ),
}).annotate({ identifier: 'ConversationSearchResultItem' })

export type ConversationSearchResultItem = Schema.Schema.Type<
  typeof ConversationSearchResultItemSchema
>

export const ConversationSearchResultSchema = Schema.Struct({
  matchingConversations: Schema.optionalKey(
    Schema.Array(ConversationSearchResultItemSchema).annotate({
      description: 'A list of result items for conversations that match the search term.',
    }),
  ),
}).annotate({ identifier: 'ConversationSearchResult' })

export type ConversationSearchResult = Schema.Schema.Type<typeof ConversationSearchResultSchema>

export const ConversationsPageSchema = Schema.Struct({
  conversationList: Schema.optionalKey(
    Schema.Array(ConversationSchema).annotate({ description: 'List of conversations' }),
  ),
  hasMore: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Has more pages of conversations' }),
  ),
  nextPagePointer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Pointer to the next set page of conversations' }),
  ),
}).annotate({ identifier: 'ConversationsPage' })

export type ConversationsPage = Schema.Schema.Type<typeof ConversationsPageSchema>

export const DirectoryResultSchema = Schema.Struct({
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'are more results available, than start another search',
    }),
  ),
  searchPointer: Schema.optionalKey(
    Schema.String.annotate({ description: 'pointer for stored search ' }),
  ),
  spaces: Schema.optionalKey(Schema.Array(SpaceSchema).annotate({ description: 'list of spaces' })),
}).annotate({ identifier: 'DirectoryResult' })

export type DirectoryResult = Schema.Schema.Type<typeof DirectoryResultSchema>

export const SpaceAttachmentSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'time this item has been created' }),
  ),
  creatorId: Schema.optionalKey(Schema.String.annotate({ description: 'the id of the creator' })),
  fileId: Schema.optionalKey(Schema.String.annotate({ description: 'the id of the field' })),
  fileName: Schema.optionalKey(Schema.String.annotate({ description: 'name of the file' })),
  inlineUsage: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'is inline usage allowed' }),
  ),
  itemId: Schema.optionalKey(Schema.String.annotate({ description: 'id of the item' })),
  layout: Schema.optionalKey(Schema.String.annotate({ description: 'layout' })),
  mimeType: Schema.optionalKey(Schema.String.annotate({ description: 'the media type' })),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'the time this item has been ben modified' }),
  ),
  size: Schema.optionalKey(Schema.Number.annotate({ description: 'size of this file' })),
  spaceId: Schema.optionalKey(Schema.String.annotate({ description: 'id of the space' })),
  thumbnailId: Schema.optionalKey(
    Schema.String.annotate({ description: 'the id of the tumbnail' }),
  ),
}).annotate({ identifier: 'SpaceAttachment' })

export type SpaceAttachment = Schema.Schema.Type<typeof SpaceAttachmentSchema>

export const SpaceExternalAttachmentSchema = Schema.Struct({
  attachment: Schema.optionalKey(SpaceAttachmentSchema),
  downloadLocation: Schema.optionalKey(
    Schema.String.annotate({ description: 'the location of the download' }),
  ),
  previewLocation: Schema.optionalKey(
    Schema.String.annotate({ description: 'the location of the preview' }),
  ),
  shareLinkToken: Schema.optionalKey(
    Schema.String.annotate({ description: 'The share link token' }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'the type' })),
}).annotate({ identifier: 'SpaceExternalAttachment' })

export type SpaceExternalAttachment = Schema.Schema.Type<typeof SpaceExternalAttachmentSchema>

export const SpaceItemPreviewSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of this preview' }),
  ),
  html: Schema.optionalKey(Schema.String.annotate({ description: 'Html code' })),
  imageURI: Schema.optionalKey(Schema.String.annotate({ description: 'The URI of the image' })),
  provider: Schema.optionalKey(Schema.String.annotate({ description: 'the provider' })),
  srcURL: Schema.optionalKey(Schema.String.annotate({ description: 'The URL of the source' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of this preview' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of this preview' })),
}).annotate({ identifier: 'SpaceItemPreview' })

export type SpaceItemPreview = Schema.Schema.Type<typeof SpaceItemPreviewSchema>

export const SharedItemSchema = Schema.Struct({
  containerId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the container' }),
  ),
  containerName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the container' }),
  ),
  containerType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the container' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time this Item has been created' }),
  ),
  creatorId: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the creator' })),
  itemId: Schema.optionalKey(Schema.String.annotate({ description: 'Id of the item' })),
  parentTopicId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the parent topic' }),
  ),
  subType: Schema.optionalKey(Schema.String.annotate({ description: 'The subtype' })),
}).annotate({ identifier: 'SharedItem' })

export type SharedItem = Schema.Schema.Type<typeof SharedItemSchema>

export const SpaceItemSchema = Schema.Struct({
  Status: Schema.optionalKey(Schema.String.annotate({ description: 'The Status of this item' })),
  attachments: Schema.optionalKey(
    Schema.Array(SpaceAttachmentSchema).annotate({ description: 'The list of attachments' }),
  ),
  complex: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is this item complex' })),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The content of this item' })),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time this item got created' }),
  ),
  creatorId: Schema.optionalKey(Schema.String.annotate({ description: 'The Id of the creator' })),
  deletedBy: Schema.optionalKey(
    Schema.String.annotate({ description: 'Incase this item got deleted, the id of the deletor' }),
  ),
  externalAttachments: Schema.optionalKey(
    Schema.Array(SpaceExternalAttachmentSchema).annotate({
      description: 'A list of external attachments',
    }),
  ),
  formMetaData: Schema.optionalKey(
    Schema.String.annotate({ description: 'Incase there is FormMetaData' }),
  ),
  itemId: Schema.optionalKey(Schema.String.annotate({ description: 'the Id of this item' })),
  mentionedUsers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'A list of userIds who have been mentioned in this item',
    }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'the time this item got modified' }),
  ),
  numberOfLikes: Schema.optionalKey(Schema.Number.annotate({ description: 'The number of likes' })),
  previews: Schema.optionalKey(
    Schema.Array(SpaceItemPreviewSchema).annotate({ description: 'A list of previews' }),
  ),
  sharedItems: Schema.optionalKey(
    Schema.Array(SharedItemSchema).annotate({ description: 'missing documentation' }),
  ),
  spaceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'the Id of the space containing this item' }),
  ),
  tenantId: Schema.optionalKey(Schema.String.annotate({ description: 'the Id of the tenant' })),
}).annotate({ identifier: 'SpaceItem' })

export type SpaceItem = Schema.Schema.Type<typeof SpaceItemSchema>

export const FlaggedItemSchema = Schema.Struct({
  item: Schema.optionalKey(SpaceItemSchema),
  parentItem: Schema.optionalKey(SpaceItemSchema),
}).annotate({ identifier: 'FlaggedItem' })

export type FlaggedItem = Schema.Schema.Type<typeof FlaggedItemSchema>

export const FlaggedItemsResultSchema = Schema.Struct({
  flaggedItems: Schema.optionalKey(
    Schema.Array(FlaggedItemSchema).annotate({ description: 'A list of flagged items' }),
  ),
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'More results available (true-use searchpointer for next search/false)',
    }),
  ),
  searchPointer: Schema.optionalKey(Schema.String.annotate({ description: 'The searchpointer' })),
}).annotate({ identifier: 'FlaggedItemsResult' })

export type FlaggedItemsResult = Schema.Schema.Type<typeof FlaggedItemsResultSchema>

export const GetSpacesResultSchema = Schema.Struct({}).annotate({ identifier: 'GetSpacesResult' })

export type GetSpacesResult = Schema.Schema.Type<typeof GetSpacesResultSchema>

export const IncomingWebhookSchema = Schema.Struct({
  conversationId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The conversation where the posts go to' }),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Milliseconds since 1.1.1900 when the hook was created',
    }),
  ),
  creatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Th e user who created the webhook' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short plain text to describe the webhook' }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Milliseconds since 1.1.1900 when the hook was modified',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'A name to identify the webhook' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Status may be ENABLED or DISABLED. A disabled hook cannot be used',
    }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tenant where the conversation and users belong to',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url where the webhokk can be used' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user who will occur as author of the posts' }),
  ),
  webhookId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique id of the webhook' }),
  ),
}).annotate({ identifier: 'IncomingWebhook' })

export type IncomingWebhook = Schema.Schema.Type<typeof IncomingWebhookSchema>

export const IncomingWebhookSlackMessageSchema = Schema.Struct({
  fileURL: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  markdown: Schema.optionalKey(Schema.Boolean.annotate({ description: 'missing documentation' })),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
    }),
  ),
}).annotate({ identifier: 'IncomingWebhookSlackMessage' })

export type IncomingWebhookSlackMessage = Schema.Schema.Type<
  typeof IncomingWebhookSlackMessageSchema
>

export const LabelSchema = Schema.Struct({
  labelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the label' }),
  ),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The clear text value' })),
}).annotate({ identifier: 'Label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const LabelIdsSchema = Schema.Struct({
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of label ids.' }),
  ),
}).annotate({ identifier: 'LabelIds' })

export type LabelIds = Schema.Schema.Type<typeof LabelIdsSchema>

export const ParticipantSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was added to the space' }),
  ),
  labelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of label IDs of all the labels assigned to the space.',
    }),
  ),
  lastContentCreationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Time stamp when user last created content in the space.',
    }),
  ),
  lastReadTimestamp: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Last time stamp when the user read content in this space.',
    }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was changed last.' }),
  ),
  numberOfReplies: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of replies in the space created by this participant.',
    }),
  ),
  numberOfTopics: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of topics in the space created by this participant.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the role of the participant.' }),
  ),
  spaceId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique ID of the space to which the participant.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the state of the participant;' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique tenant id of the participant.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique user id of the participant.' }),
  ),
}).annotate({ identifier: 'Participant' })

export type Participant = Schema.Schema.Type<typeof ParticipantSchema>

export const ParticipantAddResultSchema = Schema.Struct({}).annotate({
  identifier: 'ParticipantAddResult',
})

export type ParticipantAddResult = Schema.Schema.Type<typeof ParticipantAddResultSchema>

export const ParticipantSearchResultSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was added to the space' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the participant' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the participant' }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was changed last.' }),
  ),
  numberOfReplies: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of replies in the space created by this participant.',
    }),
  ),
  numberOfTopics: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Number of topics in the space created by this participant.',
    }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the role of the participant' }),
  ),
  smallImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uri of the small picture of the participant' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the state of the participant' }),
  ),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'the tenant id of the participant' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the participant' })),
}).annotate({ identifier: 'ParticipantSearchResult' })

export type ParticipantSearchResult = Schema.Schema.Type<typeof ParticipantSearchResultSchema>

export const ParticipantSearchResultLargeSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was added to the space' }),
  ),
  department: Schema.optionalKey(
    Schema.String.annotate({ description: 'The department of the participant' }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the participant' }),
  ),
  isMember: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Is the participant a member of the space' }),
  ),
  jobDescription: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job description of the participant' }),
  ),
  lastContentCreationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last time the participant created content.' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the participant' }),
  ),
  modificationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the participant was changed last.' }),
  ),
  numberOfReplies: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of replies' }),
  ),
  numberOfTopics: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of topics' }),
  ),
  reason: Schema.optionalKey(Schema.String.annotate({ description: 'The reason of it all (42)' })),
  role: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the role of the participant' }),
  ),
  smallImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The uri of the small picture of the participant' }),
  ),
  spaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the space' })),
  state: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the state ' })),
  tenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'the tenant id of the participant' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the participant' })),
}).annotate({ identifier: 'ParticipantSearchResultLarge' })

export type ParticipantSearchResultLarge = Schema.Schema.Type<
  typeof ParticipantSearchResultLargeSchema
>

export const ParticipantSpaceWrapperSchema = Schema.Struct({}).annotate({
  identifier: 'ParticipantSpaceWrapper',
})

export type ParticipantSpaceWrapper = Schema.Schema.Type<typeof ParticipantSpaceWrapperSchema>

export const ParticipantsImportDataResultSchema = Schema.Struct({
  actualNumberOfImportedParticipants: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Actual number of imported participants' }),
  ),
  estimatedImportDuration: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Estimated import duration' }),
  ),
  importEndDate: Schema.optionalKey(Schema.Number.annotate({ description: 'Import end date' })),
  importFileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file id of the import' }),
  ),
  importFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the import file' }),
  ),
  importProgress: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The progress of the import' }),
  ),
  importStartDate: Schema.optionalKey(Schema.Number.annotate({ description: 'Import start date' })),
  importStatus: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of the import' }),
  ),
  plannedNumberOfImportedParticipants: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Planned number of imported participants' }),
  ),
  resultFileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The file id of the result file' }),
  ),
  resultFileName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the result file' }),
  ),
}).annotate({ identifier: 'ParticipantsImportDataResult' })

export type ParticipantsImportDataResult = Schema.Schema.Type<
  typeof ParticipantsImportDataResultSchema
>

export const ParticipantsLikeSchema = Schema.Struct({
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the user' }),
  ),
  largeImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The large image uri of the user' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the user' }),
  ),
  smallImageUri: Schema.optionalKey(
    Schema.String.annotate({ description: 'The small image uri of the user' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the user' })),
}).annotate({ identifier: 'ParticipantsLike' })

export type ParticipantsLike = Schema.Schema.Type<typeof ParticipantsLikeSchema>

export const ParticipantsLikeResultSchema = Schema.Struct({
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'More results available (true-use searchpointer for next search/false)',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(ParticipantsLikeSchema).annotate({
      description: 'A list of participants who like the topic',
    }),
  ),
  searchPointer: Schema.optionalKey(Schema.String.annotate({ description: 'The searchpointer' })),
}).annotate({ identifier: 'ParticipantsLikeResult' })

export type ParticipantsLikeResult = Schema.Schema.Type<typeof ParticipantsLikeResultSchema>

export const ParticipantsSearchResultSchema = Schema.Struct({
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'are more results available, than start another search',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(ParticipantSearchResultSchema).annotate({ description: 'list of participants' }),
  ),
  searchPointer: Schema.optionalKey(
    Schema.String.annotate({ description: 'pointer for stored search ' }),
  ),
}).annotate({ identifier: 'ParticipantsSearchResult' })

export type ParticipantsSearchResult = Schema.Schema.Type<typeof ParticipantsSearchResultSchema>

export const ParticipantsSearchResultLargeSchema = Schema.Struct({
  hasMore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'are more results available, then start another search with finer query',
    }),
  ),
  participants: Schema.optionalKey(
    Schema.Array(ParticipantSearchResultLargeSchema).annotate({
      description: 'list of participants',
    }),
  ),
  searchPointer: Schema.optionalKey(
    Schema.String.annotate({ description: 'pointer for stored search ' }),
  ),
}).annotate({ identifier: 'ParticipantsSearchResultLarge' })

export type ParticipantsSearchResultLarge = Schema.Schema.Type<
  typeof ParticipantsSearchResultLargeSchema
>

export const PinnedTopicSchema = Schema.Struct({
  conversationId: Schema.optionalKey(
    Schema.String.annotate({ description: '"ID of the conversation"' }),
  ),
  conversationItemId: Schema.optionalKey(
    Schema.String.annotate({ description: '"ID of the pinned topic"' }),
  ),
  pinnedTime: Schema.optionalKey(
    Schema.Number.annotate({ description: '"The exact moment the Pinning was happening"' }),
  ),
}).annotate({ identifier: 'PinnedTopic' })

export type PinnedTopic = Schema.Schema.Type<typeof PinnedTopicSchema>

export const PresenceSchema = Schema.Struct({
  dndUntil: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Timestamp until the DND state of the user is active' }),
  ),
  isOptedOut: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether the user has opted out of their presence',
    }),
  ),
  latitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The latitude of the geo location of the user' }),
  ),
  locationText: Schema.optionalKey(
    Schema.String.annotate({ description: 'The geo location of the user in clear text' }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The longitude of the geo location of the user' }),
  ),
  mobile: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Identifies whether the presence state is based on the state information of a mobile device or not',
    }),
  ),
  poor: Schema.optionalKey(Schema.Boolean.annotate({ description: 'n/a' })),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The presence state of the user. It can be one of the following: AVAILABLE, OFFLINE, AWAY, BUSY, or DND (Do-Not-Disturb)',
    }),
  ),
  statusMessage: Schema.optionalKey(
    Schema.String.annotate({ description: 'A free formed status message of the user' }),
  ),
  timeZoneOffset: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The timezone offset of the user compared to UTC' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user' })),
}).annotate({ identifier: 'Presence' })

export type Presence = Schema.Schema.Type<typeof PresenceSchema>

export const SpacePinnedTopicSchema = Schema.Struct({
  position: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The position of a pinned topic' }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({ description: 'The subject of a pinned topic' }),
  ),
  topicId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of a pinned topic' })),
}).annotate({ identifier: 'SpacePinnedTopic' })

export type SpacePinnedTopic = Schema.Schema.Type<typeof SpacePinnedTopicSchema>

export const SpaceReplySchema = Schema.Struct({
  parentTopicId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the parent topic' }),
  ),
  spaceItem: Schema.optionalKey(SpaceItemSchema),
}).annotate({ identifier: 'SpaceReply' })

export type SpaceReply = Schema.Schema.Type<typeof SpaceReplySchema>

export const SpaceSearchResultDetailedSchema = Schema.Struct({
  fileIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: '=The list of file ids' }),
  ),
  itemIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: '=The list of items ids' }),
  ),
  spaceId: Schema.optionalKey(Schema.String.annotate({ description: 'The id of the space' })),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)',
    }),
  ),
}).annotate({ identifier: 'SpaceSearchResultDetailed' })

export type SpaceSearchResultDetailed = Schema.Schema.Type<typeof SpaceSearchResultDetailedSchema>

export const SpaceSearchResultDetailedBackSchema = Schema.Struct({
  resList: Schema.optionalKey(
    Schema.Array(SpaceSearchResultDetailedSchema).annotate({
      description:
        'A list of v2restspacesearchresultdetailedback containing spaceId, item ids and file ids',
    }),
  ),
}).annotate({ identifier: 'SpaceSearchResultDetailedBack' })

export type SpaceSearchResultDetailedBack = Schema.Schema.Type<
  typeof SpaceSearchResultDetailedBackSchema
>

export const SpaceTopicSchema = Schema.Struct({
  lastContentCreationTime: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last time new content was created' }),
  ),
  lastContentCreatorId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Id of the last content creator' }),
  ),
  numberOfReplies: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of replies this topic has' }),
  ),
  pinned: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Is this topic pinned' })),
  spaceItem: Schema.optionalKey(SpaceItemSchema),
  subject: Schema.optionalKey(Schema.String.annotate({ description: 'The subject of this topic' })),
  tags: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'The tags ' })),
}).annotate({ identifier: 'SpaceTopic' })

export type SpaceTopic = Schema.Schema.Type<typeof SpaceTopicSchema>

export const SpaceTopicWithRepliesSchema = Schema.Struct({
  replies: Schema.optionalKey(
    Schema.Array(SpaceReplySchema).annotate({
      description: 'A List holding the replies for a topic',
    }),
  ),
  topic: Schema.optionalKey(SpaceTopicSchema),
}).annotate({ identifier: 'SpaceTopicWithReplies' })

export type SpaceTopicWithReplies = Schema.Schema.Type<typeof SpaceTopicWithRepliesSchema>

export const SpacesSearchTermSchema = Schema.Struct({
  endTime: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The end time' })),
  scope: Schema.optionalKey(Schema.String.annotate({ description: 'The scope of the search' })),
  searchTerm: Schema.optionalKey(Schema.String.annotate({ description: 'The search term' })),
  startTime: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The start time' })),
}).annotate({ identifier: 'SpacesSearchTerm' })

export type SpacesSearchTerm = Schema.Schema.Type<typeof SpacesSearchTermSchema>

export const SpacesSearchTermResultSchema = Schema.Struct({
  resList: Schema.optionalKey(
    Schema.Array(SpacesSearchTermSchema).annotate({ description: 'A list of space search terms.' }),
  ),
}).annotate({ identifier: 'SpacesSearchTermResult' })

export type SpacesSearchTermResult = Schema.Schema.Type<typeof SpacesSearchTermResultSchema>

export const StringSchema = Schema.Struct({
  CASE_INSENSITIVE_ORDER: Schema.optionalKey(Schema.Unknown),
}).annotate({ identifier: 'String' })

export type String = Schema.Schema.Type<typeof StringSchema>

export const SupportInfoSchema = Schema.Struct({
  supportEmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the support' }),
  ),
  supportType: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The type of support (a number)' }),
  ),
}).annotate({ identifier: 'SupportInfo' })

export type SupportInfo = Schema.Schema.Type<typeof SupportInfoSchema>

export const UserEmailAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'the email address' })),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'the type of the email address' }),
  ),
}).annotate({ identifier: 'UserEmailAddress' })

export type UserEmailAddress = Schema.Schema.Type<typeof UserEmailAddressSchema>

export const UserPhoneNumberSchema = Schema.Struct({
  phoneNumber: Schema.optionalKey(Schema.String.annotate({ description: 'the phone number' })),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'the type of the phone number' })),
}).annotate({ identifier: 'UserPhoneNumber' })

export type UserPhoneNumber = Schema.Schema.Type<typeof UserPhoneNumberSchema>

export const UserSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the small avatar picture.' }),
  ),
  avatarLarge: Schema.optionalKey(
    Schema.String.annotate({ description: 'The URL of the large avatar picture.' }),
  ),
  company: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the user's company" }),
  ),
  department: Schema.optionalKey(Schema.String.annotate({ description: 'missing documentation' })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's display name" }),
  ),
  emailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary email address of the user' }),
  ),
  emailAddresses: Schema.optionalKey(
    Schema.Array(UserEmailAddressSchema).annotate({
      description: 'additional email addresses of the user',
    }),
  ),
  firstName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The first name of the user' }),
  ),
  jobTitle: Schema.optionalKey(
    Schema.String.annotate({ description: 'The job title of the user' }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The last name of the user' }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'The locale of the user. (E.g. en-US, de-DE)' }),
  ),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'provisioned phone number of the user' }),
  ),
  phoneNumbers: Schema.optionalKey(
    Schema.Array(UserPhoneNumberSchema).annotate({
      description: 'additional phone numbers of the user',
    }),
  ),
  primaryTenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary tenant id' }),
  ),
  secondaryEmailAddress: Schema.optionalKey(
    Schema.String.annotate({ description: 'The secondary email address' }),
  ),
  secondaryTenantId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The secondary tenant id' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the user' })),
  userState: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the user, e.g. deleted' }),
  ),
  userType: Schema.optionalKey(Schema.String.annotate({ description: 'the type of the user' })),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const V2DistributedClientInfoSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String.annotate({ description: 'The client id' })),
  clientVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the client' }),
  ),
  deviceSubtype: Schema.optionalKey(Schema.String.annotate({ description: 'The device sub type' })),
  deviceType: Schema.optionalKey(Schema.String.annotate({ description: 'The devicetype' })),
  hardwareModel: Schema.optionalKey(Schema.String.annotate({ description: 'The hardware model' })),
  homeNode: Schema.optionalKey(Schema.String.annotate({ description: 'The home node name' })),
  manufacturer: Schema.optionalKey(Schema.String.annotate({ description: 'The manufacturer' })),
  osVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'The version of the operating system' }),
  ),
  userId: Schema.optionalKey(Schema.String.annotate({ description: 'The user id' })),
}).annotate({ identifier: 'V2DistributedClientInfo' })

export type V2DistributedClientInfo = Schema.Schema.Type<typeof V2DistributedClientInfoSchema>

export const WebHookSchema = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The time when this WebHook was created. This does not necessary mean the time when an manifest file was created.',
    }),
  ),
  filter: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An optional list of filter parameters for this webhook.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier for this webhook. Can be used later to unregister the webhook.',
    }),
  ),
  subscriptionIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The optional list of userids for which this webhook is subscribed, i.e. presence events for the user are forwarded to the WebHook callback URL.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of a WebHook. This can either be MANUAL or EXTENSION. While manual WebHooks are only temporary and for development only use, permanent ones (EXTENSION) will bemanaged by the system.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The callback URL of this webhook.' }),
  ),
  userId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The user ID for which this webhook is subscribed, i.e. events for this user are forwarded to the WebHook callback URL.',
    }),
  ),
}).annotate({ identifier: 'WebHook' })

export type WebHook = Schema.Schema.Type<typeof WebHookSchema>

export const OauthSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://circuitsandbox.net/oauth/authorize',
      scopes: {
        ALL: 'allows full access to all functionalities of the REST API',
        CALLS: 'allows to start or join real time collaboration session',
        CALL_RECORDING: 'allows to record a call',
        CREATE_CONVERSATIONS_CONTENT: 'Create content of conversations',
        CREATE_SPACE_CONTENT: '*Originally missing*',
        DELETE_CONVERSATIONS_CONTENT: 'Delete content of conversations',
        DELETE_SPACE_CONTENT: '*Originally missing*',
        MANAGE_CONVERSATIONS: 'Manage conversations',
        MANAGE_PRESENCE: 'Manage presence state',
        MANAGE_SPACE: '*Originally missing*',
        MENTION_EVENT: 'allows to receive text item events in which the user was mentioned',
        MODERATE_CONVERSATIONS: 'MOderate conversations',
        ORGANIZE_CONVERSATIONS: 'Organize conversations',
        ORGANIZE_SPACE: '*Originally missing*',
        READ_CONVERSATIONS: 'allows to read conversations of the authenticated user',
        READ_SPACE: '*Originally missing*',
        READ_USER:
          'allows to read user information for all users that belong to the tenant of the authenticated user',
        READ_USER_PROFILE: 'allows to read the user profile of the authenticated user',
        SEARCH_CONVERSATIONS: 'Search conversations',
        UPDATE_CONVERSATION_CONTENT: 'Update content of conversations',
        UPDATE_SPACE_CONTENT: '*Originally missing*',
        USER_MANAGEMENT: 'allows to create, update and delete users',
        USER_TO_USER: 'User2User',
        WRITE_CONVERSATIONS:
          'allows to create and update conversations of the authenticated user or to post messages',
        WRITE_SPACE: '*Originally missing*',
        WRITE_USER_PROFILE: 'allows to update the user profile of the authenticated user',
      },
    },
  },
  type: 'oauth2',
}

export const AddParticipantCommunityRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            participants: Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 6500, {
                  expected: 'a string of at most 6500 characters',
                }),
              ),
            ).annotate({
              description:
                'The IDs or the unique email addresses of the Circuit users that should to be added.',
            }),
          }),
        ),
      ),
    },
  },
  required: true,
}
