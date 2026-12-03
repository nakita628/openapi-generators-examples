import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AddParticipantsSearchResultSchema = z.object({
  department: z.string().meta({ description: 'The department of the participant' }).exactOptional(),
  firstName: z.string().meta({ description: 'The first name of the participant' }).exactOptional(),
  isMember: z
    .boolean()
    .meta({ description: 'is the participant a member, true or false' })
    .exactOptional(),
  jobTitle: z.string().meta({ description: 'The job title of the participant' }).exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the participant' }).exactOptional(),
  smallImageUri: z
    .string()
    .meta({ description: 'The uri of the small picture of the participant' })
    .exactOptional(),
  tenantId: z.string().meta({ description: 'the tenant id of the participant' }).exactOptional(),
  userId: z.string().meta({ description: 'The id of the participant' }).exactOptional(),
})

export type AddParticipantsSearchResult = z.infer<typeof AddParticipantsSearchResultSchema>

export const AttachmentSchema = z.object({
  creationTime: z
    .number()
    .meta({ description: 'The creation time of the attachment.' })
    .exactOptional(),
  creatorId: z
    .string()
    .meta({ description: 'The id of the creator of the attachment.' })
    .exactOptional(),
  deleteUrl: z.string().meta({ description: 'The delete URL of the attachment.' }).exactOptional(),
  fileId: z.string().meta({ description: 'The id of the attachment file.' }).exactOptional(),
  fileName: z.string().meta({ description: 'The name of the attachment file.' }).exactOptional(),
  itemId: z
    .string()
    .meta({ description: 'The item id to which the attachment is attached.' })
    .exactOptional(),
  mimeType: z
    .string()
    .meta({ description: 'The mime type of the attachment file.' })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'The modification time of the attachment.' })
    .exactOptional(),
  size: z.number().meta({ description: 'The size of the attachment file.' }).exactOptional(),
  url: z.string().meta({ description: 'The URL of the attachment.' }).exactOptional(),
})

export type Attachment = z.infer<typeof AttachmentSchema>

export const SpaceSchema = z.object({
  accessModeType: z
    .string()
    .meta({ description: 'The name of the access mode type of the space.' })
    .exactOptional(),
  creationTime: z.number().meta({ description: 'The space creation time.' }).exactOptional(),
  creatorId: z.string().meta({ description: 'The ID of the space creator.' }).exactOptional(),
  defaultRole: z
    .string()
    .meta({ description: 'The name of the default role of a new participant.' })
    .exactOptional(),
  description: z.string().meta({ description: 'The space description.' }).exactOptional(),
  largePictureBase64: z
    .string()
    .meta({
      description:
        'Base64 encoded image that can be set during the creation and the update of a space.',
    })
    .exactOptional(),
  largePictureContentType: z
    .string()
    .meta({ description: 'The content type of the image.' })
    .exactOptional(),
  largePictureId: z
    .string()
    .meta({ description: 'The file id of the large version of the picture.' })
    .exactOptional(),
  lastContentCreationTime: z
    .number()
    .meta({
      description:
        'Time stamp when the last content (topic / reply) was created within this space.',
    })
    .exactOptional(),
  lastContentCreatorId: z
    .string()
    .meta({ description: 'User ID of the user which created the last content.' })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'The space modification time.' })
    .exactOptional(),
  name: z.string().meta({ description: 'The unique space name.' }).exactOptional(),
  numberOfExternalParticipants: z
    .number()
    .meta({ description: 'Number of external participants in the space.' })
    .exactOptional(),
  numberOfParticipants: z
    .number()
    .meta({ description: 'Number of participants in the space.' })
    .exactOptional(),
  numberOfPinnedTopics: z
    .number()
    .meta({ description: 'Number of pinned topics in the space.' })
    .exactOptional(),
  numberOfReplies: z
    .number()
    .meta({ description: 'Number of replies in the space.' })
    .exactOptional(),
  numberOfTopics: z
    .number()
    .meta({ description: 'Number of topics in the space.' })
    .exactOptional(),
  ownerId: z.string().meta({ description: 'The ID of the space owner.' }).exactOptional(),
  smallPictureBase64: z
    .string()
    .meta({
      description:
        'Base64 encoded image that can be set during the creation and the update of a space.',
    })
    .exactOptional(),
  smallPictureContentType: z
    .string()
    .meta({ description: 'The content type of the image.' })
    .exactOptional(),
  smallPictureId: z
    .string()
    .meta({ description: 'The file id of the small version of the picture.' })
    .exactOptional(),
  spaceId: z
    .string()
    .meta({
      description: 'The unique space ID generated by the backend during the creation of the space.',
    })
    .exactOptional(),
  status: z.string().meta({ description: 'The name of the status of the space.' }).exactOptional(),
  tags: z.array(z.string()).meta({ description: 'The list of space tags.' }).exactOptional(),
  tenantId: z.string().meta({ description: 'The ID of the space tenant.' }).exactOptional(),
  type: z.string().meta({ description: 'The name of the space type.' }).exactOptional(),
})

export type Space = z.infer<typeof SpaceSchema>

export const BasicSearchResultSchema = z.object({
  spaces: z.array(SpaceSchema).meta({ description: 'List of spaces' }).exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)' })
    .exactOptional(),
})

export type BasicSearchResult = z.infer<typeof BasicSearchResultSchema>

export const BridgeNumberSchema = z.object({
  bridgeNumber: z
    .string()
    .meta({
      description:
        'The number that has to be called to join the real time session of a conversation',
    })
    .exactOptional(),
  country: z
    .string()
    .meta({ description: 'The country where the bridge is hosted' })
    .exactOptional(),
  isMostUsed: z.boolean().meta({ description: 'Is most used' }).exactOptional(),
  locale: z.string().meta({ description: 'The locale of the bridge' }).exactOptional(),
  name: z.string().meta({ description: 'The name / identifier of the bridge' }).exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'Information of the billing for the call, i.e. if the caller has to pay or not for the call',
    })
    .exactOptional(),
})

export type BridgeNumber = z.infer<typeof BridgeNumberSchema>

export const ConversationSchema = z.object({
  avatar: z
    .string()
    .meta({ description: 'The URL of the small avatar image of the conversation' })
    .exactOptional(),
  avatarLarge: z
    .string()
    .meta({ description: 'The URL of the large avatar image of the conversation' })
    .exactOptional(),
  convId: z.string().meta({ description: 'The ID of the conversation' }).exactOptional(),
  creationTime: z
    .number()
    .meta({ description: 'UTC timestamp when the conversation was created' })
    .exactOptional(),
  creatorId: z
    .string()
    .meta({ description: 'The ID of the user who created the conversation' })
    .exactOptional(),
  creatorTenantId: z
    .string()
    .meta({
      description:
        'The ID of the Circuit domain (tenant) where the creator of the conversation belongs to',
    })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description:
        'The description of the conversation. This field is available only for conversations with type COMMUNITY',
    })
    .exactOptional(),
  isGuestAccessDisabled: z
    .boolean()
    .meta({ description: 'Indicates whether guest access to the conversation is disabled or not' })
    .exactOptional(),
  isModerated: z
    .boolean()
    .meta({
      description:
        'Indicates whether the conversation is moderated or not. In a moderated conversation only participants who have been assigned the role of a moderator are allowed to add or remove participants into the conversation',
    })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({
      description:
        'UTC timestamp when the conversation was modified. A conversation is modified when any of the conversation object fields change but not when conversation items are added or edited',
    })
    .exactOptional(),
  participants: z
    .array(z.string())
    .meta({ description: 'Array of active participants' })
    .exactOptional(),
  topic: z
    .string()
    .meta({
      description:
        'The title of the conversation. Conversations of type DIRECT cannot have a title',
    })
    .exactOptional(),
  topicPlaceholder: z
    .string()
    .meta({
      description:
        'The title of the conversation. Conversations of type DIRECT cannot have a title',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the conversation. It can be one of the following: DIRECT, GROUP, COMMUNITY or LARGE',
    })
    .exactOptional(),
})

export type Conversation = z.infer<typeof ConversationSchema>

export const ConversationDetailsSchema = z.object({
  bridgeNumbers: z
    .array(BridgeNumberSchema)
    .meta({
      description:
        'A list of bridge numbers which can be used to dial in to the real time session via phone',
    })
    .exactOptional(),
  convId: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  conversationCreatorId: z
    .string()
    .meta({ description: 'The user ID of the conversation creator' })
    .exactOptional(),
  isModerationAllowed: z
    .boolean()
    .meta({ description: 'Indicates if the conversation is allowed to be moderated' })
    .exactOptional(),
  isRecordingAllowed: z
    .boolean()
    .meta({ description: 'Indicates if the conversation is allowed to be recorded' })
    .exactOptional(),
  link: z
    .string()
    .meta({ description: 'A link that can be used in a browser to join the session' })
    .exactOptional(),
  pin: z
    .string()
    .meta({ description: 'The PIN to join a real time session via phone' })
    .exactOptional(),
})

export type ConversationDetails = z.infer<typeof ConversationDetailsSchema>

export const RtcEndedSchema = z.object({
  duration: z.number().meta({ description: 'The duration of the call.' }).exactOptional(),
  maxNumberOfAttendees: z
    .number()
    .meta({ description: 'The maximum number of attendees during a call.' })
    .exactOptional(),
  pickFromParticipant: z
    .string()
    .meta({ description: 'UserID of the pick from participant.' })
    .exactOptional(),
})

export type RtcEnded = z.infer<typeof RtcEndedSchema>

export const RtcMovedSchema = z.object({
  conversationId: z
    .string()
    .meta({ description: 'ID of the conversation moved from or to.' })
    .exactOptional(),
  direction: z.string().meta({ description: 'Moved from or to conversation.' }).exactOptional(),
})

export type RtcMoved = z.infer<typeof RtcMovedSchema>

export const RtcParticipantSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'The display name of the participant.' })
    .exactOptional(),
  fullyQualifiedNumber: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  phoneNumber: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  resolvedUser: z.any().meta({ description: 'missing documentation' }).exactOptional(),
  type: z.string().meta({ description: 'The RTC type of the participant.' }).exactOptional(),
  userId: z.string().meta({ description: 'The ID of the participant.' }).exactOptional(),
})

export type RtcParticipant = z.infer<typeof RtcParticipantSchema>

export const RtcItemSchema = z.object({
  ended: RtcEndedSchema.exactOptional(),
  missed: z.string().meta({ description: 'Indicates a missed call.' }).exactOptional(),
  moved: RtcMovedSchema.exactOptional(),
  rtcParticipants: z
    .array(RtcParticipantSchema)
    .meta({ description: 'Participants of the call.' })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the RTC item.' }).exactOptional(),
})

export type RtcItem = z.infer<typeof RtcItemSchema>

export const SystemItemSchema = z.object({
  affectedParticipants: z
    .array(z.string())
    .meta({
      description:
        'List off affected participants (user ID of the Circuit user) in case the item type PARTICIPANT_ADDED or PARTICIPANT_REMOVED',
    })
    .exactOptional(),
  newTopic: z
    .string()
    .meta({
      description:
        'Filled with the new topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
    })
    .exactOptional(),
  oldTopic: z
    .string()
    .meta({
      description:
        'Filled with the previous topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
    })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the system item' }).exactOptional(),
})

export type SystemItem = z.infer<typeof SystemItemSchema>

export const PreviewSchema = z.object({
  imageURI: z.string().meta({ description: 'n/a' }).exactOptional(),
  srcURL: z.string().meta({ description: 'n/a' }).exactOptional(),
  title: z.string().meta({ description: 'n/a' }).exactOptional(),
  type: z.string().meta({ description: 'n/a' }).exactOptional(),
})

export type Preview = z.infer<typeof PreviewSchema>

export const ConversationTextItemSchema = z.object({
  content: z.string().meta({ description: 'The content of the text item' }).exactOptional(),
  contentType: z
    .string()
    .meta({
      description:
        'The type of the text item. It can be one of the following: RICH (with HTML content) or PLAIN (only text)',
    })
    .exactOptional(),
  formMetaData: z.string().meta({ description: 'The meta data form' }).exactOptional(),
  isWebhookMessage: z.boolean().meta({ description: 'Is this a webhook message?' }).exactOptional(),
  likedUserIds: z
    .array(z.string())
    .meta({ description: 'Array of IDs of the users who liked the item' })
    .exactOptional(),
  parentId: z
    .string()
    .meta({
      description:
        'The ID of the parent item of the text item. This field is optional and can be used for thread views',
    })
    .exactOptional(),
  preview: PreviewSchema.exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'The state of the text item. It can be one of the following: CREATED (which denotes that it was not modified since its creation), EDITED (which denotes that the creator of this item modified the item) or DELETED (which denotes that the item itself exists but its content was removed)',
    })
    .exactOptional(),
  subject: z
    .string()
    .meta({
      description:
        'TThe subject of the text item. This field is optional and maybe filled when creating the text item',
    })
    .exactOptional(),
})

export type ConversationTextItem = z.infer<typeof ConversationTextItemSchema>

export const ConversationItemSchema = z.object({
  attachments: z
    .array(AttachmentSchema)
    .meta({ description: 'Array of files attached to the item' })
    .exactOptional(),
  convId: z
    .string()
    .meta({ description: 'The ID of the conversation the item belongs to' })
    .exactOptional(),
  creationTime: z
    .number()
    .meta({ description: 'UTC timestamp when the item was created' })
    .exactOptional(),
  creatorId: z
    .string()
    .meta({ description: 'The ID of the user who created the conversation item' })
    .exactOptional(),
  includeInUnreadCount: z
    .boolean()
    .meta({ description: 'Indicates whether the item is included in the unread message count' })
    .exactOptional(),
  itemId: z.string().meta({ description: 'The ID of the item' }).exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'UTC timestamp when the conversation was modified' })
    .exactOptional(),
  rtc: RtcItemSchema.exactOptional(),
  system: SystemItemSchema.exactOptional(),
  text: ConversationTextItemSchema.exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of the conversation item. It can be one of the following TEXT, SYSTEM or RTC',
    })
    .exactOptional(),
})

export type ConversationItem = z.infer<typeof ConversationItemSchema>

export const ConversationParticipantSchema = z.object({
  displayName: z
    .string()
    .meta({ description: 'The display name of the participant.' })
    .exactOptional(),
  firstName: z.string().meta({ description: 'The first name of the participant.' }).exactOptional(),
  isDeleted: z.boolean().meta({ description: 'If the participant is deleted.' }).exactOptional(),
  largeImageUri: z
    .string()
    .meta({ description: 'The large image uri of the participant.' })
    .exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the participant.' }).exactOptional(),
  smallImageUri: z
    .string()
    .meta({ description: 'The small image uri of the participant;' })
    .exactOptional(),
  type: z.string().meta({ description: 'The type of the participant' }).exactOptional(),
  userId: z
    .string()
    .meta({ description: 'The unique user id of the participant.' })
    .exactOptional(),
})

export type ConversationParticipant = z.infer<typeof ConversationParticipantSchema>

export const ConversationParticipantsListSchema = z.object({
  hasMore: z
    .boolean()
    .meta({ description: 'are more results available, then start another search with finer query' })
    .exactOptional(),
  participantList: z
    .array(ConversationParticipantSchema)
    .meta({ description: 'list of participants' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
})

export type ConversationParticipantsList = z.infer<typeof ConversationParticipantsListSchema>

export const ConversationSearchResultItemSchema = z.object({
  convId: z
    .string()
    .meta({ description: 'The ID of the conversation to which the matching items belong.' })
    .exactOptional(),
  itemIds: z
    .array(z.string())
    .meta({
      description:
        'The conversation items which contain the search result. The list maybe empty in case a hit was found for the conversation related data like topic or participants.',
    })
    .exactOptional(),
})

export type ConversationSearchResultItem = z.infer<typeof ConversationSearchResultItemSchema>

export const ConversationSearchResultSchema = z.object({
  matchingConversations: z
    .array(ConversationSearchResultItemSchema)
    .meta({ description: 'A list of result items for conversations that match the search term.' })
    .exactOptional(),
})

export type ConversationSearchResult = z.infer<typeof ConversationSearchResultSchema>

export const ConversationsPageSchema = z.object({
  conversationList: z
    .array(ConversationSchema)
    .meta({ description: 'List of conversations' })
    .exactOptional(),
  hasMore: z.any().meta({ description: 'Has more pages of conversations' }).exactOptional(),
  nextPagePointer: z
    .string()
    .meta({ description: 'Pointer to the next set page of conversations' })
    .exactOptional(),
})

export type ConversationsPage = z.infer<typeof ConversationsPageSchema>

export const DirectoryResultSchema = z.object({
  hasMore: z
    .boolean()
    .meta({ description: 'are more results available, than start another search' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
  spaces: z.array(SpaceSchema).meta({ description: 'list of spaces' }).exactOptional(),
})

export type DirectoryResult = z.infer<typeof DirectoryResultSchema>

export const SpaceAttachmentSchema = z.object({
  creationTime: z.number().meta({ description: 'time this item has been created' }).exactOptional(),
  creatorId: z.string().meta({ description: 'the id of the creator' }).exactOptional(),
  fileId: z.string().meta({ description: 'the id of the field' }).exactOptional(),
  fileName: z.string().meta({ description: 'name of the file' }).exactOptional(),
  inlineUsage: z.boolean().meta({ description: 'is inline usage allowed' }).exactOptional(),
  itemId: z.string().meta({ description: 'id of the item' }).exactOptional(),
  layout: z.string().meta({ description: 'layout' }).exactOptional(),
  mimeType: z.string().meta({ description: 'the media type' }).exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'the time this item has been ben modified' })
    .exactOptional(),
  size: z.number().meta({ description: 'size of this file' }).exactOptional(),
  spaceId: z.string().meta({ description: 'id of the space' }).exactOptional(),
  thumbnailId: z.string().meta({ description: 'the id of the tumbnail' }).exactOptional(),
})

export type SpaceAttachment = z.infer<typeof SpaceAttachmentSchema>

export const SpaceExternalAttachmentSchema = z.object({
  attachment: SpaceAttachmentSchema.exactOptional(),
  downloadLocation: z
    .string()
    .meta({ description: 'the location of the download' })
    .exactOptional(),
  previewLocation: z.string().meta({ description: 'the location of the preview' }).exactOptional(),
  shareLinkToken: z.string().meta({ description: 'The share link token' }).exactOptional(),
  type: z.string().meta({ description: 'the type' }).exactOptional(),
})

export type SpaceExternalAttachment = z.infer<typeof SpaceExternalAttachmentSchema>

export const SpaceItemPreviewSchema = z.object({
  description: z.string().meta({ description: 'The description of this preview' }).exactOptional(),
  html: z.string().meta({ description: 'Html code' }).exactOptional(),
  imageURI: z.string().meta({ description: 'The URI of the image' }).exactOptional(),
  provider: z.string().meta({ description: 'the provider' }).exactOptional(),
  srcURL: z.string().meta({ description: 'The URL of the source' }).exactOptional(),
  title: z.string().meta({ description: 'The title of this preview' }).exactOptional(),
  type: z.string().meta({ description: 'The type of this preview' }).exactOptional(),
})

export type SpaceItemPreview = z.infer<typeof SpaceItemPreviewSchema>

export const SharedItemSchema = z.object({
  containerId: z.string().meta({ description: 'The Id of the container' }).exactOptional(),
  containerName: z.string().meta({ description: 'Name of the container' }).exactOptional(),
  containerType: z.string().meta({ description: 'Type of the container' }).exactOptional(),
  creationTime: z
    .number()
    .meta({ description: 'The time this Item has been created' })
    .exactOptional(),
  creatorId: z.string().meta({ description: 'The Id of the creator' }).exactOptional(),
  itemId: z.string().meta({ description: 'Id of the item' }).exactOptional(),
  parentTopicId: z.string().meta({ description: 'The Id of the parent topic' }).exactOptional(),
  subType: z.string().meta({ description: 'The subtype' }).exactOptional(),
})

export type SharedItem = z.infer<typeof SharedItemSchema>

export const SpaceItemSchema = z.object({
  Status: z.string().meta({ description: 'The Status of this item' }).exactOptional(),
  attachments: z
    .array(SpaceAttachmentSchema)
    .meta({ description: 'The list of attachments' })
    .exactOptional(),
  complex: z.boolean().meta({ description: 'Is this item complex' }).exactOptional(),
  content: z.string().meta({ description: 'The content of this item' }).exactOptional(),
  creationTime: z.number().meta({ description: 'The time this item got created' }).exactOptional(),
  creatorId: z.string().meta({ description: 'The Id of the creator' }).exactOptional(),
  deletedBy: z
    .string()
    .meta({ description: 'Incase this item got deleted, the id of the deletor' })
    .exactOptional(),
  externalAttachments: z
    .array(SpaceExternalAttachmentSchema)
    .meta({ description: 'A list of external attachments' })
    .exactOptional(),
  formMetaData: z.string().meta({ description: 'Incase there is FormMetaData' }).exactOptional(),
  itemId: z.string().meta({ description: 'the Id of this item' }).exactOptional(),
  mentionedUsers: z
    .array(z.string())
    .meta({ description: 'A list of userIds who have been mentioned in this item' })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'the time this item got modified' })
    .exactOptional(),
  numberOfLikes: z.number().meta({ description: 'The number of likes' }).exactOptional(),
  previews: z
    .array(SpaceItemPreviewSchema)
    .meta({ description: 'A list of previews' })
    .exactOptional(),
  sharedItems: z
    .array(SharedItemSchema)
    .meta({ description: 'missing documentation' })
    .exactOptional(),
  spaceId: z
    .string()
    .meta({ description: 'the Id of the space containing this item' })
    .exactOptional(),
  tenantId: z.string().meta({ description: 'the Id of the tenant' }).exactOptional(),
})

export type SpaceItem = z.infer<typeof SpaceItemSchema>

export const FlaggedItemSchema = z.object({
  item: SpaceItemSchema.exactOptional(),
  parentItem: SpaceItemSchema.exactOptional(),
})

export type FlaggedItem = z.infer<typeof FlaggedItemSchema>

export const FlaggedItemsResultSchema = z.object({
  flaggedItems: z
    .array(FlaggedItemSchema)
    .meta({ description: 'A list of flagged items' })
    .exactOptional(),
  hasMore: z
    .boolean()
    .meta({ description: 'More results available (true-use searchpointer for next search/false)' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'The searchpointer' }).exactOptional(),
})

export type FlaggedItemsResult = z.infer<typeof FlaggedItemsResultSchema>

export const GetSpacesResultSchema = z.object({})

export type GetSpacesResult = z.infer<typeof GetSpacesResultSchema>

export const IncomingWebhookSchema = z.object({
  conversationId: z
    .string()
    .meta({ description: 'The conversation where the posts go to' })
    .exactOptional(),
  creationTime: z
    .number()
    .meta({ description: 'Milliseconds since 1.1.1900 when the hook was created' })
    .exactOptional(),
  creatorId: z.string().meta({ description: 'Th e user who created the webhook' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'A short plain text to describe the webhook' })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'Milliseconds since 1.1.1900 when the hook was modified' })
    .exactOptional(),
  name: z.string().meta({ description: 'A name to identify the webhook' }).exactOptional(),
  status: z
    .string()
    .meta({ description: 'Status may be ENABLED or DISABLED. A disabled hook cannot be used' })
    .exactOptional(),
  tenantId: z
    .string()
    .meta({ description: 'The tenant where the conversation and users belong to' })
    .exactOptional(),
  url: z.string().meta({ description: 'The url where the webhokk can be used' }).exactOptional(),
  userId: z
    .string()
    .meta({ description: 'The user who will occur as author of the posts' })
    .exactOptional(),
  webhookId: z.string().meta({ description: 'Unique id of the webhook' }).exactOptional(),
})

export type IncomingWebhook = z.infer<typeof IncomingWebhookSchema>

export const IncomingWebhookSlackMessageSchema = z.object({
  fileURL: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  filename: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  markdown: z.boolean().meta({ description: 'missing documentation' }).exactOptional(),
  subject: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  text: z
    .string()
    .meta({
      description:
        'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
    })
    .exactOptional(),
})

export type IncomingWebhookSlackMessage = z.infer<typeof IncomingWebhookSlackMessageSchema>

export const LabelSchema = z.object({
  labelId: z.string().meta({ description: 'The unique ID of the label' }).exactOptional(),
  value: z.string().meta({ description: 'The clear text value' }).exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const LabelIdsSchema = z.object({
  labelIds: z.array(z.string()).meta({ description: 'A list of label ids.' }).exactOptional(),
})

export type LabelIds = z.infer<typeof LabelIdsSchema>

export const ParticipantSchema = z.object({
  creationTime: z
    .number()
    .meta({ description: 'Time when the participant was added to the space' })
    .exactOptional(),
  labelIds: z
    .array(z.string())
    .meta({ description: 'The list of label IDs of all the labels assigned to the space.' })
    .exactOptional(),
  lastContentCreationTime: z
    .number()
    .meta({ description: 'Time stamp when user last created content in the space.' })
    .exactOptional(),
  lastReadTimestamp: z
    .number()
    .meta({ description: 'Last time stamp when the user read content in this space.' })
    .exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'Time when the participant was changed last.' })
    .exactOptional(),
  numberOfReplies: z
    .number()
    .meta({ description: 'Number of replies in the space created by this participant.' })
    .exactOptional(),
  numberOfTopics: z
    .number()
    .meta({ description: 'Number of topics in the space created by this participant.' })
    .exactOptional(),
  role: z
    .string()
    .meta({ description: 'The name of the role of the participant.' })
    .exactOptional(),
  spaceId: z
    .string()
    .meta({ description: 'The unique ID of the space to which the participant.' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The name of the state of the participant;' })
    .exactOptional(),
  tenantId: z
    .string()
    .meta({ description: 'The unique tenant id of the participant.' })
    .exactOptional(),
  userId: z
    .string()
    .meta({ description: 'The unique user id of the participant.' })
    .exactOptional(),
})

export type Participant = z.infer<typeof ParticipantSchema>

export const ParticipantAddResultSchema = z.object({})

export type ParticipantAddResult = z.infer<typeof ParticipantAddResultSchema>

export const ParticipantSearchResultSchema = z.object({
  creationTime: z
    .number()
    .meta({ description: 'Time when the participant was added to the space' })
    .exactOptional(),
  firstName: z.string().meta({ description: 'The first name of the participant' }).exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the participant' }).exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'Time when the participant was changed last.' })
    .exactOptional(),
  numberOfReplies: z
    .number()
    .meta({ description: 'Number of replies in the space created by this participant.' })
    .exactOptional(),
  numberOfTopics: z
    .number()
    .meta({ description: 'Number of topics in the space created by this participant.' })
    .exactOptional(),
  role: z.string().meta({ description: 'The name of the role of the participant' }).exactOptional(),
  smallImageUri: z
    .string()
    .meta({ description: 'The uri of the small picture of the participant' })
    .exactOptional(),
  state: z
    .string()
    .meta({ description: 'The name of the state of the participant' })
    .exactOptional(),
  tenantId: z.string().meta({ description: 'the tenant id of the participant' }).exactOptional(),
  userId: z.string().meta({ description: 'The id of the participant' }).exactOptional(),
})

export type ParticipantSearchResult = z.infer<typeof ParticipantSearchResultSchema>

export const ParticipantSearchResultLargeSchema = z.object({
  creationTime: z
    .number()
    .meta({ description: 'Time when the participant was added to the space' })
    .exactOptional(),
  department: z.string().meta({ description: 'The department of the participant' }).exactOptional(),
  firstName: z.string().meta({ description: 'The first name of the participant' }).exactOptional(),
  isMember: z
    .boolean()
    .meta({ description: 'Is the participant a member of the space' })
    .exactOptional(),
  jobDescription: z
    .string()
    .meta({ description: 'The job description of the participant' })
    .exactOptional(),
  lastContentCreationTime: z
    .number()
    .meta({ description: 'The last time the participant created content.' })
    .exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the participant' }).exactOptional(),
  modificationTime: z
    .number()
    .meta({ description: 'Time when the participant was changed last.' })
    .exactOptional(),
  numberOfReplies: z.number().meta({ description: 'The number of replies' }).exactOptional(),
  numberOfTopics: z.number().meta({ description: 'The number of topics' }).exactOptional(),
  reason: z.string().meta({ description: 'The reason of it all (42)' }).exactOptional(),
  role: z.string().meta({ description: 'The name of the role of the participant' }).exactOptional(),
  smallImageUri: z
    .string()
    .meta({ description: 'The uri of the small picture of the participant' })
    .exactOptional(),
  spaceId: z.string().meta({ description: 'The id of the space' }).exactOptional(),
  state: z.string().meta({ description: 'The name of the state ' }).exactOptional(),
  tenantId: z.string().meta({ description: 'the tenant id of the participant' }).exactOptional(),
  userId: z.string().meta({ description: 'The id of the participant' }).exactOptional(),
})

export type ParticipantSearchResultLarge = z.infer<typeof ParticipantSearchResultLargeSchema>

export const ParticipantSpaceWrapperSchema = z.object({})

export type ParticipantSpaceWrapper = z.infer<typeof ParticipantSpaceWrapperSchema>

export const ParticipantsImportDataResultSchema = z.object({
  actualNumberOfImportedParticipants: z
    .number()
    .meta({ description: 'Actual number of imported participants' })
    .exactOptional(),
  estimatedImportDuration: z
    .number()
    .meta({ description: 'Estimated import duration' })
    .exactOptional(),
  importEndDate: z.number().meta({ description: 'Import end date' }).exactOptional(),
  importFileId: z.string().meta({ description: 'The file id of the import' }).exactOptional(),
  importFileName: z.string().meta({ description: 'The name of the import file' }).exactOptional(),
  importProgress: z.number().meta({ description: 'The progress of the import' }).exactOptional(),
  importStartDate: z.number().meta({ description: 'Import start date' }).exactOptional(),
  importStatus: z.string().meta({ description: 'The status of the import' }).exactOptional(),
  plannedNumberOfImportedParticipants: z
    .number()
    .meta({ description: 'Planned number of imported participants' })
    .exactOptional(),
  resultFileId: z.string().meta({ description: 'The file id of the result file' }).exactOptional(),
  resultFileName: z.string().meta({ description: 'The name of the result file' }).exactOptional(),
})

export type ParticipantsImportDataResult = z.infer<typeof ParticipantsImportDataResultSchema>

export const ParticipantsLikeSchema = z.object({
  firstName: z.string().meta({ description: 'The first name of the user' }).exactOptional(),
  largeImageUri: z
    .string()
    .meta({ description: 'The large image uri of the user' })
    .exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the user' }).exactOptional(),
  smallImageUri: z
    .string()
    .meta({ description: 'The small image uri of the user' })
    .exactOptional(),
  userId: z.string().meta({ description: 'The id of the user' }).exactOptional(),
})

export type ParticipantsLike = z.infer<typeof ParticipantsLikeSchema>

export const ParticipantsLikeResultSchema = z.object({
  hasMore: z
    .boolean()
    .meta({ description: 'More results available (true-use searchpointer for next search/false)' })
    .exactOptional(),
  participants: z
    .array(ParticipantsLikeSchema)
    .meta({ description: 'A list of participants who like the topic' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'The searchpointer' }).exactOptional(),
})

export type ParticipantsLikeResult = z.infer<typeof ParticipantsLikeResultSchema>

export const ParticipantsSearchResultSchema = z.object({
  hasMore: z
    .boolean()
    .meta({ description: 'are more results available, than start another search' })
    .exactOptional(),
  participants: z
    .array(ParticipantSearchResultSchema)
    .meta({ description: 'list of participants' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
})

export type ParticipantsSearchResult = z.infer<typeof ParticipantsSearchResultSchema>

export const ParticipantsSearchResultLargeSchema = z.object({
  hasMore: z
    .boolean()
    .meta({ description: 'are more results available, then start another search with finer query' })
    .exactOptional(),
  participants: z
    .array(ParticipantSearchResultLargeSchema)
    .meta({ description: 'list of participants' })
    .exactOptional(),
  searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
})

export type ParticipantsSearchResultLarge = z.infer<typeof ParticipantsSearchResultLargeSchema>

export const PinnedTopicSchema = z.object({
  conversationId: z.string().meta({ description: '"ID of the conversation"' }).exactOptional(),
  conversationItemId: z.string().meta({ description: '"ID of the pinned topic"' }).exactOptional(),
  pinnedTime: z
    .number()
    .meta({ description: '"The exact moment the Pinning was happening"' })
    .exactOptional(),
})

export type PinnedTopic = z.infer<typeof PinnedTopicSchema>

export const PresenceSchema = z.object({
  dndUntil: z
    .number()
    .meta({ description: 'Timestamp until the DND state of the user is active' })
    .exactOptional(),
  isOptedOut: z
    .boolean()
    .meta({ description: 'Indicates whether the user has opted out of their presence' })
    .exactOptional(),
  latitude: z
    .float32()
    .meta({ description: 'The latitude of the geo location of the user' })
    .exactOptional(),
  locationText: z
    .string()
    .meta({ description: 'The geo location of the user in clear text' })
    .exactOptional(),
  longitude: z
    .float32()
    .meta({ description: 'The longitude of the geo location of the user' })
    .exactOptional(),
  mobile: z
    .boolean()
    .meta({
      description:
        'Identifies whether the presence state is based on the state information of a mobile device or not',
    })
    .exactOptional(),
  poor: z.boolean().meta({ description: 'n/a' }).exactOptional(),
  state: z
    .string()
    .meta({
      description:
        'The presence state of the user. It can be one of the following: AVAILABLE, OFFLINE, AWAY, BUSY, or DND (Do-Not-Disturb)',
    })
    .exactOptional(),
  statusMessage: z
    .string()
    .meta({ description: 'A free formed status message of the user' })
    .exactOptional(),
  timeZoneOffset: z
    .number()
    .meta({ description: 'The timezone offset of the user compared to UTC' })
    .exactOptional(),
  userId: z.string().meta({ description: 'The ID of the user' }).exactOptional(),
})

export type Presence = z.infer<typeof PresenceSchema>

export const SpacePinnedTopicSchema = z.object({
  position: z.number().meta({ description: 'The position of a pinned topic' }).exactOptional(),
  subject: z.string().meta({ description: 'The subject of a pinned topic' }).exactOptional(),
  topicId: z.string().meta({ description: 'The id of a pinned topic' }).exactOptional(),
})

export type SpacePinnedTopic = z.infer<typeof SpacePinnedTopicSchema>

export const SpaceReplySchema = z.object({
  parentTopicId: z.string().meta({ description: 'The Id of the parent topic' }).exactOptional(),
  spaceItem: SpaceItemSchema.exactOptional(),
})

export type SpaceReply = z.infer<typeof SpaceReplySchema>

export const SpaceSearchResultDetailedSchema = z.object({
  fileIds: z.array(z.string()).meta({ description: '=The list of file ids' }).exactOptional(),
  itemIds: z.array(z.string()).meta({ description: '=The list of items ids' }).exactOptional(),
  spaceId: z.string().meta({ description: 'The id of the space' }).exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)' })
    .exactOptional(),
})

export type SpaceSearchResultDetailed = z.infer<typeof SpaceSearchResultDetailedSchema>

export const SpaceSearchResultDetailedBackSchema = z.object({
  resList: z
    .array(SpaceSearchResultDetailedSchema)
    .meta({
      description:
        'A list of v2restspacesearchresultdetailedback containing spaceId, item ids and file ids',
    })
    .exactOptional(),
})

export type SpaceSearchResultDetailedBack = z.infer<typeof SpaceSearchResultDetailedBackSchema>

export const SpaceTopicSchema = z.object({
  lastContentCreationTime: z
    .number()
    .meta({ description: 'The last time new content was created' })
    .exactOptional(),
  lastContentCreatorId: z
    .string()
    .meta({ description: 'The Id of the last content creator' })
    .exactOptional(),
  numberOfReplies: z
    .number()
    .meta({ description: 'The number of replies this topic has' })
    .exactOptional(),
  pinned: z.boolean().meta({ description: 'Is this topic pinned' }).exactOptional(),
  spaceItem: SpaceItemSchema.exactOptional(),
  subject: z.string().meta({ description: 'The subject of this topic' }).exactOptional(),
  tags: z.array(z.string()).meta({ description: 'The tags ' }).exactOptional(),
})

export type SpaceTopic = z.infer<typeof SpaceTopicSchema>

export const SpaceTopicWithRepliesSchema = z.object({
  replies: z
    .array(SpaceReplySchema)
    .meta({ description: 'A List holding the replies for a topic' })
    .exactOptional(),
  topic: SpaceTopicSchema.exactOptional(),
})

export type SpaceTopicWithReplies = z.infer<typeof SpaceTopicWithRepliesSchema>

export const SpacesSearchTermSchema = z.object({
  endTime: z.any().meta({ description: 'The end time' }).exactOptional(),
  scope: z.string().meta({ description: 'The scope of the search' }).exactOptional(),
  searchTerm: z.string().meta({ description: 'The search term' }).exactOptional(),
  startTime: z.any().meta({ description: 'The start time' }).exactOptional(),
})

export type SpacesSearchTerm = z.infer<typeof SpacesSearchTermSchema>

export const SpacesSearchTermResultSchema = z.object({
  resList: z
    .array(SpacesSearchTermSchema)
    .meta({ description: 'A list of space search terms.' })
    .exactOptional(),
})

export type SpacesSearchTermResult = z.infer<typeof SpacesSearchTermResultSchema>

export const StringSchema = z.object({ CASE_INSENSITIVE_ORDER: z.any().exactOptional() })

export type String = z.infer<typeof StringSchema>

export const SupportInfoSchema = z.object({
  supportEmailAddress: z
    .string()
    .meta({ description: 'The email address of the support' })
    .exactOptional(),
  supportType: z.any().meta({ description: 'The type of support (a number)' }).exactOptional(),
})

export type SupportInfo = z.infer<typeof SupportInfoSchema>

export const UserEmailAddressSchema = z.object({
  address: z.string().meta({ description: 'the email address' }).exactOptional(),
  type: z.string().meta({ description: 'the type of the email address' }).exactOptional(),
})

export type UserEmailAddress = z.infer<typeof UserEmailAddressSchema>

export const UserPhoneNumberSchema = z.object({
  phoneNumber: z.string().meta({ description: 'the phone number' }).exactOptional(),
  type: z.string().meta({ description: 'the type of the phone number' }).exactOptional(),
})

export type UserPhoneNumber = z.infer<typeof UserPhoneNumberSchema>

export const UserSchema = z.object({
  avatar: z.string().meta({ description: 'The URL of the small avatar picture.' }).exactOptional(),
  avatarLarge: z
    .string()
    .meta({ description: 'The URL of the large avatar picture.' })
    .exactOptional(),
  company: z.string().meta({ description: "The name of the user's company" }).exactOptional(),
  department: z.string().meta({ description: 'missing documentation' }).exactOptional(),
  displayName: z.string().meta({ description: "The user's display name" }).exactOptional(),
  emailAddress: z
    .string()
    .meta({ description: 'The primary email address of the user' })
    .exactOptional(),
  emailAddresses: z
    .array(UserEmailAddressSchema)
    .meta({ description: 'additional email addresses of the user' })
    .exactOptional(),
  firstName: z.string().meta({ description: 'The first name of the user' }).exactOptional(),
  jobTitle: z.string().meta({ description: 'The job title of the user' }).exactOptional(),
  lastName: z.string().meta({ description: 'The last name of the user' }).exactOptional(),
  locale: z
    .string()
    .meta({ description: 'The locale of the user. (E.g. en-US, de-DE)' })
    .exactOptional(),
  phoneNumber: z
    .string()
    .meta({ description: 'provisioned phone number of the user' })
    .exactOptional(),
  phoneNumbers: z
    .array(UserPhoneNumberSchema)
    .meta({ description: 'additional phone numbers of the user' })
    .exactOptional(),
  primaryTenantId: z.string().meta({ description: 'The primary tenant id' }).exactOptional(),
  secondaryEmailAddress: z
    .string()
    .meta({ description: 'The secondary email address' })
    .exactOptional(),
  secondaryTenantId: z.string().meta({ description: 'The secondary tenant id' }).exactOptional(),
  userId: z.string().meta({ description: 'The ID of the user' }).exactOptional(),
  userState: z
    .string()
    .meta({ description: 'The state of the user, e.g. deleted' })
    .exactOptional(),
  userType: z.string().meta({ description: 'the type of the user' }).exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const V2DistributedClientInfoSchema = z.object({
  clientId: z.string().meta({ description: 'The client id' }).exactOptional(),
  clientVersion: z.string().meta({ description: 'The version of the client' }).exactOptional(),
  deviceSubtype: z.string().meta({ description: 'The device sub type' }).exactOptional(),
  deviceType: z.string().meta({ description: 'The devicetype' }).exactOptional(),
  hardwareModel: z.string().meta({ description: 'The hardware model' }).exactOptional(),
  homeNode: z.string().meta({ description: 'The home node name' }).exactOptional(),
  manufacturer: z.string().meta({ description: 'The manufacturer' }).exactOptional(),
  osVersion: z
    .string()
    .meta({ description: 'The version of the operating system' })
    .exactOptional(),
  userId: z.string().meta({ description: 'The user id' }).exactOptional(),
})

export type V2DistributedClientInfo = z.infer<typeof V2DistributedClientInfoSchema>

export const WebHookSchema = z.object({
  creationTime: z
    .number()
    .meta({
      description:
        'The time when this WebHook was created. This does not necessary mean the time when an manifest file was created.',
    })
    .exactOptional(),
  filter: z
    .array(z.string())
    .meta({ description: 'An optional list of filter parameters for this webhook.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The unique identifier for this webhook. Can be used later to unregister the webhook.',
    })
    .exactOptional(),
  subscriptionIds: z
    .array(z.string())
    .meta({
      description:
        'The optional list of userids for which this webhook is subscribed, i.e. presence events for the user are forwarded to the WebHook callback URL.',
    })
    .exactOptional(),
  type: z
    .string()
    .meta({
      description:
        'The type of a WebHook. This can either be MANUAL or EXTENSION. While manual WebHooks are only temporary and for development only use, permanent ones (EXTENSION) will bemanaged by the system.',
    })
    .exactOptional(),
  url: z.string().meta({ description: 'The callback URL of this webhook.' }).exactOptional(),
  userId: z
    .string()
    .meta({
      description:
        'The user ID for which this webhook is subscribed, i.e. events for this user are forwarded to the WebHook callback URL.',
    })
    .exactOptional(),
})

export type WebHook = z.infer<typeof WebHookSchema>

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
      schema: z.object({
        participants: z
          .array(z.string().max(6500))
          .meta({
            description:
              'The IDs or the unique email addresses of the Circuit users that should to be added.',
          }),
      }),
    },
  },
  required: true,
}

export const getConversationsHandler = defineHandler({
  query: z.object({
    modTime: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
    results: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(ConversationSchema),
})

export const getConversationsByIdsHandler = defineHandler({
  query: z.object({
    convIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(2048)),
    ),
  }),
  response: z.array(ConversationSchema),
})

export const getConversationsCommunityHandler = defineHandler({
  query: z.object({
    sort: z
      .enum(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY'])
      .default('ALPHABETICALLY')
      .exactOptional(),
    order: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING').exactOptional(),
    includeOwn: z.stringbool().default(false).exactOptional(),
    startIndex: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(0)
      .exactOptional(),
    results: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(ConversationSchema),
})

export const postConversationsCommunityHandler = defineHandler({
  form: z.object({
    description: z
      .string()
      .max(2048)
      .meta({ description: 'An optional description for the community conversation' })
      .exactOptional(),
    participants: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({
        description:
          'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
      })
      .exactOptional(),
    topic: z
      .string()
      .max(2048)
      .meta({
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      }),
  }),
  response: ConversationSchema,
})

export const putConversationsCommunityConvIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    description: z
      .string()
      .max(2048)
      .meta({ description: 'An optional description for the community conversation' })
      .exactOptional(),
    topic: z
      .string()
      .max(2048)
      .meta({
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      })
      .exactOptional(),
  }),
  response: ConversationSchema,
})

export const postConversationsCommunityConvIdJoinHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  response: ConversationSchema,
})

export const postConversationsCommunityConvIdParticipantsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    participants: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({
        description:
          'The IDs or the unique email addresses of the Circuit users that should to be added.',
      }),
  }),
  response: ConversationSchema,
})

export const deleteConversationsCommunityConvIdParticipantsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  query: z.object({
    participants: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(6500)),
    ),
  }),
  response: ConversationSchema,
})

export const getConversationsConversationdetailsHandler = defineHandler({
  query: z.object({
    convIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(2048)),
    ),
  }),
  response: z.array(ConversationDetailsSchema),
})

export const getConversationsDirectHandler = defineHandler({
  query: z.object({ participant: z.string().max(2048) }),
  response: ConversationSchema,
})

export const postConversationsDirectHandler = defineHandler({
  form: z.object({
    participant: z
      .string()
      .max(2048)
      .meta({
        description:
          'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
      }),
  }),
  response: ConversationSchema,
})

export const getConversationsFavoriteHandler = defineHandler({})

export const postConversationsGroupHandler = defineHandler({
  form: z.object({
    participants: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({
        description:
          'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
      }),
    topic: z
      .string()
      .max(2048)
      .meta({
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      })
      .exactOptional(),
  }),
  response: ConversationSchema,
})

export const putConversationsGroupConvIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    topic: z
      .string()
      .max(2048)
      .meta({
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      })
      .exactOptional(),
  }),
  response: ConversationSchema,
})

export const postConversationsGroupConvIdParticipantsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    participants: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({
        description:
          'The IDs or the unique email addresses of the Circuit users that should to be added.',
      }),
  }),
  response: ConversationSchema,
})

export const deleteConversationsGroupConvIdParticipantsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  query: z.object({
    participants: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(6500)),
    ),
  }),
  response: ConversationSchema,
})

export const getConversationsLabelLabelIdHandler = defineHandler({
  param: z.object({ labelId: z.string().max(2048) }),
  query: z.object({
    nextPagePointer: z.string().max(2048).exactOptional(),
    pageSize: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ConversationsPageSchema,
})

export const getConversationsMessagesFlagHandler = defineHandler({})

export const getConversationsMessagesItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
  response: ConversationItemSchema,
})

export const postConversationsModerateConvIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const getConversationsResolveinvitetokenHandler = defineHandler({
  query: z.object({ token: z.string().max(2048) }),
  response: ConversationSchema,
})

export const getConversationsSearchHandler = defineHandler({
  query: z.object({
    term: z.string().max(2048),
    includeItemIds: z.stringbool().default(false).exactOptional(),
    scope: z
      .enum([
        'FILES',
        'PEOPLE',
        'MEMBERS',
        'MESSAGES',
        'SENTBY',
        'ALL',
        'CONVERSATIONS',
        'LABEL',
        'FILTER',
      ])
      .default('ALL')
      .exactOptional(),
  }),
  response: ConversationSearchResultSchema,
})

export const postConversationsUnmoderateConvIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const getConversationsConvIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  response: ConversationSchema,
})

export const postConversationsConvIdArchiveHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const deleteConversationsConvIdArchiveHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const getConversationsConvIdConversationdetailsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  response: ConversationDetailsSchema,
})

export const postConversationsConvIdFavoriteHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const deleteConversationsConvIdFavoriteHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
})

export const getConversationsConvIdItemsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  query: z.object({
    modTime: z.iso.datetime({ offset: true }).exactOptional(),
    direction: z.enum(['BEFORE', 'AFTER']).default('BEFORE').exactOptional(),
    results: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(ConversationItemSchema),
})

export const postConversationsConvIdLabelHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({ label: z.string().max(2048).meta({ description: 'The actual label ' }) }),
  response: LabelSchema,
})

export const deleteConversationsConvIdLabelLabelIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), labelId: z.string().max(2048) }),
  response: LabelSchema,
})

export const postConversationsConvIdMessagesHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
      .exactOptional(),
    content: z
      .string()
      .max(16384)
      .meta({
        description: 'The actual content of the item, is mandatory unless an attachment is added',
      })
      .exactOptional(),
    formMetaData: z
      .string()
      .max(32768)
      .meta({ description: 'The form meta data of the new text item' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject (headline) of the new text item' })
      .exactOptional(),
  }),
  response: ConversationItemSchema,
})

export const getConversationsConvIdMessagesFlagHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  response: z.array(ConversationItemSchema),
})

export const putConversationsConvIdMessagesItemIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
      .exactOptional(),
    content: z
      .string()
      .max(16384)
      .meta({ description: 'The actual content of the item' })
      .exactOptional(),
    formMetaData: z
      .string()
      .max(32768)
      .meta({ description: 'The form meta data of the new text item' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject (headline) of the new text item' })
      .exactOptional(),
  }),
  response: ConversationItemSchema,
})

export const postConversationsConvIdMessagesItemIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(4096)),
      )
      .meta({ description: 'A comma separated list of attachment IDs from the file API.' })
      .exactOptional(),
    content: z
      .string()
      .max(16384)
      .meta({ description: 'The actual content of the item' })
      .exactOptional(),
    formMetaData: z
      .string()
      .max(32768)
      .meta({ description: 'The form meta data of the new text item' })
      .exactOptional(),
    subject: z
      .string()
      .max(255)
      .meta({ description: 'The subject (headline) of the new text item' })
      .exactOptional(),
  }),
  response: ConversationItemSchema,
})

export const deleteConversationsConvIdMessagesItemIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  response: ConversationItemSchema,
})

export const postConversationsConvIdMessagesItemIdFlagHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  form: z.object({
    itemCreationTime: z
      .string()
      .max(2048)
      .meta({ description: 'The time when the item was created' })
      .exactOptional(),
    parentId: z
      .string()
      .max(2048)
      .meta({ description: "The ID of the item's parent" })
      .exactOptional(),
  }),
})

export const deleteConversationsConvIdMessagesItemIdFlagHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
})

export const postConversationsConvIdMessagesItemIdLikeHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
})

export const deleteConversationsConvIdMessagesItemIdLikeHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
})

export const postConversationsConvIdModeratorsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    moderators: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({ description: 'The list of moderator ids to add ' }),
  }),
})

export const deleteConversationsConvIdModeratorsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  form: z.object({
    moderators: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({ description: 'The list of moderator ids to remove' }),
  }),
})

export const getConversationsConvIdParticipantsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  query: z.object({
    pageSize: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number().min(1).max(25),
    ),
    name: z.string().max(2048).exactOptional(),
    type: z
      .enum(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT'])
      .default('REGULAR')
      .exactOptional(),
    searchPointer: z.string().max(2048).exactOptional(),
  }),
  response: z.array(ConversationParticipantsListSchema),
})

export const getConversationsConvIdPinsHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048) }),
  response: z.array(PinnedTopicSchema),
})

export const postConversationsConvIdPinsItemIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  response: ConversationSchema,
})

export const deleteConversationsConvIdPinsItemIdHandler = defineHandler({
  param: z.object({ convId: z.string().max(2048), itemId: z.string().max(2048) }),
  response: ConversationSchema,
})

export const getRtcSessionsHandler = defineHandler({})

export const getSpacesHandler = defineHandler({
  query: z.object({
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .exactOptional(),
  }),
  response: GetSpacesResultSchema,
})

export const postSpacesCreateHandler = defineHandler({
  form: z.object({
    accessModeType: z
      .enum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL'])
      .default('INTERNAL_ONLY')
      .meta({ description: 'Access mode' }),
    description: z
      .string()
      .max(2048)
      .meta({ description: 'description of the space' })
      .exactOptional(),
    largePictureBase64: z
      .string()
      .max(256000)
      .meta({ description: 'large picture' })
      .exactOptional(),
    name: z.string().max(2048).meta({ description: 'name of the space' }),
    role: z
      .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
      .default('AUTHOR')
      .meta({ description: 'role' }),
    smallPictureBase64: z
      .string()
      .max(256000)
      .meta({ description: 'small picture' })
      .exactOptional(),
    status: z.enum(['ENABLED', 'DISABLED']).default('ENABLED').meta({ description: 'status' }),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'tags of the space' })
      .exactOptional(),
    type: z.enum(['OPEN', 'CLOSED', 'SECRET']).default('SECRET').meta({ description: 'type' }),
  }),
  response: ParticipantSpaceWrapperSchema,
})

export const getSpacesDirectoryHandler = defineHandler({
  query: z.object({
    sortBy: z
      .enum(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE'])
      .default('LAST_CONTENT'),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
    filter: z
      .enum(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED'])
      .default('NONE'),
    query: z.string().max(2048).exactOptional(),
    pagePointer: z.string().max(2048).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: DirectoryResultSchema,
})

export const getSpacesExistsNameHandler = defineHandler({
  param: z.object({ name: z.string().max(2048) }),
})

export const putSpacesFlagItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
})

export const getSpacesFlaggedHandler = defineHandler({
  query: z.object({
    searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
    timestamp: z.iso.datetime({ offset: true }),
    searchPointer: z.string().max(2048).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: FlaggedItemsResultSchema,
})

export const getSpacesIdsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(2048)),
    ),
  }),
  response: GetSpacesResultSchema,
})

export const deleteSpacesItemItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
})

export const putSpacesLikeItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
})

export const getSpacesLikesItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
  query: z.object({
    searchPointer: z.string().max(2048).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ParticipantsLikeResultSchema,
})

export const putSpacesSearchAddRecentHandler = defineHandler({
  form: z.object({
    endTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time.' })
      .exactOptional(),
    scope: z
      .enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE'])
      .meta({ description: 'The scope of the search.' }),
    searchTerm: z.string().max(2048).meta({ description: 'The term to search for.' }),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The start time.' })
      .exactOptional(),
  }),
})

export const putSpacesSearchCancelSearchIdHandler = defineHandler({
  param: z.object({ searchId: z.string().max(2048) }),
})

export const getSpacesSearchRecentHandler = defineHandler({})

export const getSpacesSearchStartBasicHandler = defineHandler({
  query: z.object({
    scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
    searchTerm: z.string().max(2048),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    prioritySpaces: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .exactOptional(),
  }),
  response: BasicSearchResultSchema,
})

export const getSpacesSearchStartDetailedHandler = defineHandler({
  query: z.object({
    scope: z.enum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
    searchTerm: z.string().max(2048),
    startTime: z.iso.datetime({ offset: true }).exactOptional(),
    endTime: z.iso.datetime({ offset: true }).exactOptional(),
    spaceId: z.string().max(2048),
    searchId: z.string().max(2048).exactOptional(),
  }),
  response: z.array(SpaceSearchResultDetailedBackSchema),
})

export const putSpacesTopicTopicIdUpdateTagsHandler = defineHandler({
  param: z.object({ topicId: z.string().max(2048) }),
  form: z.object({
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'The tags to update' }),
  }),
  response: SpaceTopicSchema,
})

export const putSpacesUnflagItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
})

export const putSpacesUnlikeItemIdHandler = defineHandler({
  param: z.object({ itemId: z.string().max(2048) }),
})

export const putSpacesIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    accessModeType: z
      .enum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL', 'NO_CHANGE'])
      .default('NO_CHANGE')
      .meta({ description: 'Access mode' })
      .exactOptional(),
    description: z
      .string()
      .max(2048)
      .meta({ description: 'description of the space' })
      .exactOptional(),
    largePictureBase64: z
      .string()
      .max(256000)
      .meta({ description: 'large picture' })
      .exactOptional(),
    name: z.string().max(2048).meta({ description: 'name of the space' }).exactOptional(),
    ownerId: z.string().max(2048).meta({ description: 'ownerid of the space' }).exactOptional(),
    role: z
      .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER', 'NO_CHANGE'])
      .default('NO_CHANGE')
      .meta({ description: 'role' })
      .exactOptional(),
    smallPictureBase64: z
      .string()
      .max(256000)
      .meta({ description: 'small picture' })
      .exactOptional(),
    status: z
      .enum(['ENABLED', 'DISABLED'])
      .default('ENABLED')
      .meta({ description: 'status' })
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'tags of the space' })
      .exactOptional(),
    type: z
      .enum(['OPEN', 'CLOSED', 'SECRET', 'NO_CHANGE'])
      .default('NO_CHANGE')
      .meta({ description: 'type' })
      .exactOptional(),
  }),
  response: ParticipantSpaceWrapperSchema,
})

export const deleteSpacesIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
})

export const postSpacesIdJoinHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  response: ParticipantSpaceWrapperSchema,
})

export const postSpacesIdLabelsAssignHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'The labels to assign to the space' }),
  }),
  response: z.array(LabelIdsSchema),
})

export const deleteSpacesIdLabelsUnassignHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    labelIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'missing documentation' }),
  }),
  response: z.array(LabelIdsSchema),
})

export const postSpacesIdLeaveHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
})

export const postSpacesIdParticipantHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    role: z
      .enum(['DEFAULT', 'MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
      .default('DEFAULT')
      .meta({ description: 'The name of the role of the participant' }),
    userId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'The user id of the participant' }),
  }),
  response: z.array(ParticipantAddResultSchema),
})

export const postSpacesIdParticipantRemoveHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    userIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'The ids of the participants to remove ' }),
  }),
})

export const getSpacesIdParticipantsHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  query: z.object({
    sortBy: z.enum(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']).default('NAME'),
    sortOrder: z.enum(['ASCENDING', 'DESCENDING']).default('ASCENDING'),
    filterType: z.enum(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
    filterValue: z.string().max(2048).exactOptional(),
    query: z.string().max(2048).exactOptional(),
    searchPointer: z.string().max(2048).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ParticipantsSearchResultSchema,
})

export const getSpacesIdParticipantsPendingHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  query: z.object({
    searchPointer: z.string().max(2048).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: ParticipantsSearchResultSchema,
})

export const getSpacesIdPinnedTopicsHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  response: z.array(SpacePinnedTopicSchema),
})

export const getSpacesIdSearchParticipantsToAddHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  query: z.object({ query: z.string().max(2048) }),
  response: z.array(AddParticipantsSearchResultSchema),
})

export const getSpacesIdSearchSpaceParticipantsHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  query: z.object({ query: z.string().max(2048) }),
  response: z.array(ParticipantsSearchResultLargeSchema),
})

export const putSpacesIdUpdateTimestampHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    timestamp: z.iso.datetime({ offset: true }).meta({ description: 'The new timestamp' }),
  }),
})

export const putSpacesSpaceIdParticipantHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048) }),
  form: z.object({
    role: z
      .enum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'])
      .meta({ description: 'updated role of participant' }),
    userId: z.string().max(2048).meta({ description: 'The id of the participant to update' }),
  }),
})

export const getSpacesSpaceIdParticipantImportIndexHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048) }),
  response: ParticipantsImportDataResultSchema,
})

export const postSpacesSpaceIdParticipantRequestHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048) }),
  form: z.object({
    reason: z
      .string()
      .max(2048)
      .meta({ description: 'Reason why the Access has been requested' })
      .exactOptional(),
  }),
})

export const postSpacesSpaceIdParticipantParticipantIdDenyHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
  form: z.object({
    reason: z
      .string()
      .max(2048)
      .meta({ description: 'Reason why the request has been denied' })
      .exactOptional(),
  }),
})

export const postSpacesSpaceIdParticipantParticipantIdGrantHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), participantId: z.string().max(2048) }),
})

export const postSpacesSpaceIdTopicHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'the attached files' })
      .exactOptional(),
    complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
    content: z
      .string()
      .max(200000)
      .meta({ description: 'The content of this topic' })
      .exactOptional(),
    contentTags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the content tags' })
      .exactOptional(),
    formMetaData: z.string().max(2048).meta({ description: 'The formMetaData' }).exactOptional(),
    mentionedUser: z
      .string()
      .max(2048)
      .meta({ description: 'A list of mentioned users' })
      .exactOptional(),
    subject: z.string().max(2048).meta({ description: 'The subject of the topic' }),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the tags' })
      .exactOptional(),
  }),
  response: SpaceTopicSchema,
})

export const getSpacesSpaceIdTopicTopicIdHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }),
  query: z.object({
    numberOfReplies: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: SpaceTopicWithRepliesSchema,
})

export const putSpacesSpaceIdTopicTopicIdHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'the attached files' })
      .exactOptional(),
    complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
    content: z.string().max(200000).meta({ description: 'content of the topic' }).exactOptional(),
    contentTags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the content tags' })
      .exactOptional(),
    formMetaData: z
      .string()
      .max(2048)
      .meta({ description: 'formMetaData to update' })
      .exactOptional(),
    mentionedUsers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the updated mentioned users' })
      .exactOptional(),
    subject: z.string().max(2048).meta({ description: 'the subject of the topic' }).exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the tags' })
      .exactOptional(),
  }),
  response: SpaceTopicSchema,
})

export const getSpacesSpaceIdTopicTopicIdReplyHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }),
  query: z.object({
    searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: SpaceReplySchema,
})

export const postSpacesSpaceIdTopicTopicIdReplyHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), topicId: z.string().max(2048) }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'the attached files' })
      .exactOptional(),
    complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
    content: z.string().max(200000).meta({ description: 'Content of the reply' }).exactOptional(),
    formMetaData: z
      .string()
      .max(2048)
      .meta({ description: 'formMetaData used in the reply' })
      .exactOptional(),
    mentionedUser: z
      .string()
      .max(2048)
      .meta({ description: 'the user mentioned in the reply' })
      .exactOptional(),
  }),
  response: SpaceReplySchema,
})

export const putSpacesSpaceIdTopicTopicIdReplyReplyIdHandler = defineHandler({
  param: z.object({
    spaceId: z.string().max(2048),
    topicId: z.string().max(2048),
    replyId: z.string().max(2048),
  }),
  form: z.object({
    attachments: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(16000)),
      )
      .meta({ description: 'the attached files' })
      .exactOptional(),
    complex: z.stringbool().meta({ description: 'complex or not' }).exactOptional(),
    content: z
      .string()
      .max(200000)
      .meta({ description: 'the content of the reply' })
      .exactOptional(),
    formMetaData: z
      .string()
      .max(2048)
      .meta({ description: 'formMetaData of the reply' })
      .exactOptional(),
    mentionedUsers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(2048)),
      )
      .meta({ description: 'the mentioned users in the reply' })
      .exactOptional(),
  }),
  response: SpaceReplySchema,
})

export const getSpacesSpaceIdTopicsHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048) }),
  query: z.object({
    searchDirection: z.enum(['BEFORE', 'AFTER']).default('BEFORE'),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
    numberOfResults: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .default(25)
      .exactOptional(),
  }),
  response: z.array(SpaceTopicSchema),
})

export const putSpacesSpaceIdWelcomeboxContentHandler = defineHandler({
  param: z.object({ spaceId: z.string().max(2048), content: z.string().max(2048) }),
  form: z.object({
    displayWelcomeBox: z
      .stringbool()
      .default(false)
      .meta({ description: 'True, false, default:false' })
      .exactOptional(),
  }),
})

export const putSpacesTopicIdPinHandler = defineHandler({
  param: z.object({ topicId: z.string().max(2048) }),
  form: z.object({
    position: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(255),
      )
      .meta({ description: 'The position to pin to' }),
  }),
})

export const putSpacesTopicIdUnpinHandler = defineHandler({
  param: z.object({ topicId: z.string().max(2048) }),
})

export const getTelephonyDeviceInfosHandler = defineHandler({})

export const getTelephonyTelephonyConversationIdHandler = defineHandler({})

export const getTelephonyTelephonyConversationIdJournalHandler = defineHandler({
  param: z.object({ telephonyConversationId: z.string().max(2048) }),
  query: z.object({
    timestamp: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(9223372036854776000),
      )
      .default(0)
      .exactOptional(),
    numberOfEntries: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    direction: z.enum(['AFTER', 'BEFORE', 'BOTH']).default('AFTER').exactOptional(),
    journalFilter: z
      .enum(['ALL', 'MISSED', 'DIALED', 'RECEIVED', 'DIVERTED', 'VOICEMAILS', 'UNHERAD_VOICEMAILS'])
      .default('ALL')
      .exactOptional(),
  }),
  response: z.array(ConversationItemSchema),
})

export const getUsersHandler = defineHandler({
  query: z.object({ name: z.string().max(2048) }),
  response: z.array(UserSchema),
})

export const getUsersLabelsHandler = defineHandler({})

export const postUsersLabelsHandler = defineHandler({
  form: z.object({ label: z.string().max(2048).meta({ description: 'The label value to add' }) }),
  response: LabelSchema,
})

export const deleteUsersLabelsLabelIdHandler = defineHandler({
  param: z.object({ labelId: z.string().max(2048) }),
  response: LabelSchema,
})

export const getUsersListHandler = defineHandler({
  query: z.object({
    name: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(2048)),
    ),
    returnFullUserInfo: z.stringbool().default(false).exactOptional(),
    secondaryLookup: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const getUsersPresenceHandler = defineHandler({
  query: z.object({
    userIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string().max(6500)),
    ),
  }),
  response: z.array(PresenceSchema),
})

export const putUsersPresenceHandler = defineHandler({
  form: z.object({
    clearDND: z
      .stringbool()
      .default(false)
      .meta({ description: 'Clear the DND of the user.' })
      .exactOptional(),
    dndUntil: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Timestamp until the DND state of the user is active. This field is mandatory when the state is set to DND.',
      })
      .exactOptional(),
    state: z.string().max(2048).meta({ description: "The user's presence." }),
    statusMessage: z
      .string()
      .max(2048)
      .meta({ description: 'An optional status message that is displayed instead of the location' })
      .exactOptional(),
  }),
  response: PresenceSchema,
})

export const getUsersProfileHandler = defineHandler({})

export const putUsersProfileHandler = defineHandler({
  form: z.object({
    firstname: z
      .string()
      .max(128)
      .meta({ description: 'The new firstname of the user' })
      .exactOptional(),
    jobTitle: z
      .string()
      .max(128)
      .meta({ description: 'The new job title of the user' })
      .exactOptional(),
    lastname: z
      .string()
      .max(128)
      .meta({ description: 'The new lastname of the user' })
      .exactOptional(),
    locale: z
      .enum([
        'EN_US',
        'DE_DE',
        'EN_GB',
        'ES_ES',
        'FR_FR',
        'IT_IT',
        'RU_RU',
        'ZH_HANS_CN',
        'PT_BR',
        'NL_NL',
        'CA_ES',
      ])
      .meta({
        description:
          'The new locale of the user. One of EN_US, DE_DE, EN_GB, ES_ES, FR_FR, IT_IT, RU_RU, ZH_HANS_CN.',
      })
      .exactOptional(),
  }),
  response: UserSchema,
})

export const getUsersSupportinfoHandler = defineHandler({})

export const getUsersEmailAddressGetUserByEmailHandler = defineHandler({
  param: z.object({ emailAddress: z.string().max(2048) }),
  query: z.object({ secondaryLookup: z.stringbool().exactOptional() }),
  response: UserSchema,
})

export const getUsersIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  response: UserSchema,
})

export const getUsersIdPresenceHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  response: PresenceSchema,
})

export const getWebhooksHandler = defineHandler({})

export const postWebhooksHandler = defineHandler({
  form: z.object({
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'CONVERSATION.CREATE',
            'CONVERSATION.UPDATE',
            'CONVERSATION.ADD_ITEM',
            'CONVERSATION.UPDATE_ITEM',
            'USER.INCOMING_CALL',
            'USER.USER_UPDATED',
            'USER.USER_SETTING_UPDATED',
            'USER.SUBMIT_FORM_DATA',
          ]),
        ),
      )
      .meta({
        description:
          'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
      }),
    url: z.string().max(2048).meta({ description: 'WebHook callback URL' }),
  }),
  response: WebHookSchema,
})

export const deleteWebhooksHandler = defineHandler({})

export const postWebhooksIncomingCreateConversationIdHandler = defineHandler({
  param: z.object({ conversationId: z.string().max(2048) }),
  query: z.object({
    name: z.string().max(2048).exactOptional(),
    userId: z.string().max(2048).exactOptional(),
    description: z.string().max(2048).exactOptional(),
  }),
  response: IncomingWebhookSchema,
})

export const getWebhooksIncomingUserUserIdHandler = defineHandler({
  param: z.object({ userId: z.string().max(2048) }),
  query: z.object({
    pagesize: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    searchpointer: z.string().max(2048).exactOptional(),
  }),
  response: z.array(IncomingWebhookSchema),
})

export const postWebhooksIncomingWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string().max(2048) }),
  form: z.object({
    fileURL: z.string().meta({ description: 'missing documentation' }).exactOptional(),
    filename: z.string().meta({ description: 'missing documentation' }).exactOptional(),
    markdown: z.stringbool().meta({ description: 'missing documentation' }).exactOptional(),
    subject: z.string().meta({ description: 'missing documentation' }).exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
      })
      .exactOptional(),
  }),
})

export const deleteWebhooksIncomingWebhookIdHandler = defineHandler({
  param: z.object({ webhookId: z.string().max(2048) }),
})

export const postWebhooksPresenceHandler = defineHandler({
  form: z.object({
    url: z.string().max(2048).meta({ description: 'WebHook callback URL' }),
    userIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({ description: 'The IDs of the users to subscribe for their presence' }),
  }),
  response: WebHookSchema,
})

export const putWebhooksPresenceIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    url: z.string().max(2048).meta({ description: 'WebHook callback URL' }).exactOptional(),
    userIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().max(6500)),
      )
      .meta({ description: 'The IDs of the users to subscribe for their presence' })
      .exactOptional(),
  }),
  response: WebHookSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  response: WebHookSchema,
})

export const putWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
  form: z.object({
    filter: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'CONVERSATION.CREATE',
            'CONVERSATION.UPDATE',
            'CONVERSATION.ADD_ITEM',
            'CONVERSATION.UPDATE_ITEM',
            'USER.INCOMING_CALL',
            'USER.USER_UPDATED',
            'USER.USER_SETTING_UPDATED',
            'USER.SUBMIT_FORM_DATA',
          ]),
        ),
      )
      .meta({
        description:
          'A filter for WebHooks that checks for a list of configured events. This filter will use a regular expression to determine if it is interested in the events or not. The event itself is converted into a string of format AREA.EVENT. Examples: CONVERSATION.CREATE / USER.UPDATE',
      })
      .exactOptional(),
    url: z.string().max(2048).meta({ description: 'WebHook callback URL' }).exactOptional(),
  }),
  response: WebHookSchema,
})

export const deleteWebhooksIdHandler = defineHandler({
  param: z.object({ id: z.string().max(2048) }),
})
