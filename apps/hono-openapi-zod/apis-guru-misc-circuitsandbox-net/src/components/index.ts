import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AddParticipantsSearchResultSchema = z
  .object({
    department: z
      .string()
      .meta({ description: 'The department of the participant' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the participant' })
      .exactOptional(),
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
  .meta({ ref: 'AddParticipantsSearchResult' })

export type AddParticipantsSearchResult = z.infer<typeof AddParticipantsSearchResultSchema>

export const AttachmentSchema = z
  .object({
    creationTime: z
      .number()
      .meta({ description: 'The creation time of the attachment.' })
      .exactOptional(),
    creatorId: z
      .string()
      .meta({ description: 'The id of the creator of the attachment.' })
      .exactOptional(),
    deleteUrl: z
      .string()
      .meta({ description: 'The delete URL of the attachment.' })
      .exactOptional(),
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
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const SpaceSchema = z
  .object({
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
        description:
          'The unique space ID generated by the backend during the creation of the space.',
      })
      .exactOptional(),
    status: z
      .string()
      .meta({ description: 'The name of the status of the space.' })
      .exactOptional(),
    tags: z.array(z.string()).meta({ description: 'The list of space tags.' }).exactOptional(),
    tenantId: z.string().meta({ description: 'The ID of the space tenant.' }).exactOptional(),
    type: z.string().meta({ description: 'The name of the space type.' }).exactOptional(),
  })
  .meta({ ref: 'Space' })

export type Space = z.infer<typeof SpaceSchema>

export const BasicSearchResultSchema = z
  .object({
    spaces: z.array(SpaceSchema).meta({ description: 'List of spaces' }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)' })
      .exactOptional(),
  })
  .meta({ ref: 'BasicSearchResult' })

export type BasicSearchResult = z.infer<typeof BasicSearchResultSchema>

export const BridgeNumberSchema = z
  .object({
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
  .meta({ ref: 'BridgeNumber' })

export type BridgeNumber = z.infer<typeof BridgeNumberSchema>

export const ConversationSchema = z
  .object({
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
      .meta({
        description: 'Indicates whether guest access to the conversation is disabled or not',
      })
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
  .meta({ ref: 'Conversation' })

export type Conversation = z.infer<typeof ConversationSchema>

export const ConversationDetailsSchema = z
  .object({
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
  .meta({ ref: 'ConversationDetails' })

export type ConversationDetails = z.infer<typeof ConversationDetailsSchema>

export const RtcEndedSchema = z
  .object({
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
  .meta({ ref: 'RtcEnded' })

export type RtcEnded = z.infer<typeof RtcEndedSchema>

export const RtcMovedSchema = z
  .object({
    conversationId: z
      .string()
      .meta({ description: 'ID of the conversation moved from or to.' })
      .exactOptional(),
    direction: z.string().meta({ description: 'Moved from or to conversation.' }).exactOptional(),
  })
  .meta({ ref: 'RtcMoved' })

export type RtcMoved = z.infer<typeof RtcMovedSchema>

export const RtcParticipantSchema = z
  .object({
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
  .meta({ ref: 'RtcParticipant' })

export type RtcParticipant = z.infer<typeof RtcParticipantSchema>

export const RtcItemSchema = z
  .object({
    ended: RtcEndedSchema.exactOptional(),
    missed: z.string().meta({ description: 'Indicates a missed call.' }).exactOptional(),
    moved: RtcMovedSchema.exactOptional(),
    rtcParticipants: z
      .array(RtcParticipantSchema)
      .meta({ description: 'Participants of the call.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the RTC item.' }).exactOptional(),
  })
  .meta({ ref: 'RtcItem' })

export type RtcItem = z.infer<typeof RtcItemSchema>

export const SystemItemSchema = z
  .object({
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
  .meta({ ref: 'SystemItem' })

export type SystemItem = z.infer<typeof SystemItemSchema>

export const PreviewSchema = z
  .object({
    imageURI: z.string().meta({ description: 'n/a' }).exactOptional(),
    srcURL: z.string().meta({ description: 'n/a' }).exactOptional(),
    title: z.string().meta({ description: 'n/a' }).exactOptional(),
    type: z.string().meta({ description: 'n/a' }).exactOptional(),
  })
  .meta({ ref: 'Preview' })

export type Preview = z.infer<typeof PreviewSchema>

export const ConversationTextItemSchema = z
  .object({
    content: z.string().meta({ description: 'The content of the text item' }).exactOptional(),
    contentType: z
      .string()
      .meta({
        description:
          'The type of the text item. It can be one of the following: RICH (with HTML content) or PLAIN (only text)',
      })
      .exactOptional(),
    formMetaData: z.string().meta({ description: 'The meta data form' }).exactOptional(),
    isWebhookMessage: z
      .boolean()
      .meta({ description: 'Is this a webhook message?' })
      .exactOptional(),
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
  .meta({ ref: 'ConversationTextItem' })

export type ConversationTextItem = z.infer<typeof ConversationTextItemSchema>

export const ConversationItemSchema = z
  .object({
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
  .meta({ ref: 'ConversationItem' })

export type ConversationItem = z.infer<typeof ConversationItemSchema>

export const ConversationParticipantSchema = z
  .object({
    displayName: z
      .string()
      .meta({ description: 'The display name of the participant.' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the participant.' })
      .exactOptional(),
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
  .meta({ ref: 'ConversationParticipant' })

export type ConversationParticipant = z.infer<typeof ConversationParticipantSchema>

export const ConversationParticipantsListSchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({
        description: 'are more results available, then start another search with finer query',
      })
      .exactOptional(),
    participantList: z
      .array(ConversationParticipantSchema)
      .meta({ description: 'list of participants' })
      .exactOptional(),
    searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
  })
  .meta({ ref: 'ConversationParticipantsList' })

export type ConversationParticipantsList = z.infer<typeof ConversationParticipantsListSchema>

export const ConversationSearchResultItemSchema = z
  .object({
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
  .meta({ ref: 'ConversationSearchResultItem' })

export type ConversationSearchResultItem = z.infer<typeof ConversationSearchResultItemSchema>

export const ConversationSearchResultSchema = z
  .object({
    matchingConversations: z
      .array(ConversationSearchResultItemSchema)
      .meta({ description: 'A list of result items for conversations that match the search term.' })
      .exactOptional(),
  })
  .meta({ ref: 'ConversationSearchResult' })

export type ConversationSearchResult = z.infer<typeof ConversationSearchResultSchema>

export const ConversationsPageSchema = z
  .object({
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
  .meta({ ref: 'ConversationsPage' })

export type ConversationsPage = z.infer<typeof ConversationsPageSchema>

export const DirectoryResultSchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({ description: 'are more results available, than start another search' })
      .exactOptional(),
    searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
    spaces: z.array(SpaceSchema).meta({ description: 'list of spaces' }).exactOptional(),
  })
  .meta({ ref: 'DirectoryResult' })

export type DirectoryResult = z.infer<typeof DirectoryResultSchema>

export const SpaceAttachmentSchema = z
  .object({
    creationTime: z
      .number()
      .meta({ description: 'time this item has been created' })
      .exactOptional(),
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
  .meta({ ref: 'SpaceAttachment' })

export type SpaceAttachment = z.infer<typeof SpaceAttachmentSchema>

export const SpaceExternalAttachmentSchema = z
  .object({
    attachment: SpaceAttachmentSchema.exactOptional(),
    downloadLocation: z
      .string()
      .meta({ description: 'the location of the download' })
      .exactOptional(),
    previewLocation: z
      .string()
      .meta({ description: 'the location of the preview' })
      .exactOptional(),
    shareLinkToken: z.string().meta({ description: 'The share link token' }).exactOptional(),
    type: z.string().meta({ description: 'the type' }).exactOptional(),
  })
  .meta({ ref: 'SpaceExternalAttachment' })

export type SpaceExternalAttachment = z.infer<typeof SpaceExternalAttachmentSchema>

export const SpaceItemPreviewSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'The description of this preview' })
      .exactOptional(),
    html: z.string().meta({ description: 'Html code' }).exactOptional(),
    imageURI: z.string().meta({ description: 'The URI of the image' }).exactOptional(),
    provider: z.string().meta({ description: 'the provider' }).exactOptional(),
    srcURL: z.string().meta({ description: 'The URL of the source' }).exactOptional(),
    title: z.string().meta({ description: 'The title of this preview' }).exactOptional(),
    type: z.string().meta({ description: 'The type of this preview' }).exactOptional(),
  })
  .meta({ ref: 'SpaceItemPreview' })

export type SpaceItemPreview = z.infer<typeof SpaceItemPreviewSchema>

export const SharedItemSchema = z
  .object({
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
  .meta({ ref: 'SharedItem' })

export type SharedItem = z.infer<typeof SharedItemSchema>

export const SpaceItemSchema = z
  .object({
    Status: z.string().meta({ description: 'The Status of this item' }).exactOptional(),
    attachments: z
      .array(SpaceAttachmentSchema)
      .meta({ description: 'The list of attachments' })
      .exactOptional(),
    complex: z.boolean().meta({ description: 'Is this item complex' }).exactOptional(),
    content: z.string().meta({ description: 'The content of this item' }).exactOptional(),
    creationTime: z
      .number()
      .meta({ description: 'The time this item got created' })
      .exactOptional(),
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
  .meta({ ref: 'SpaceItem' })

export type SpaceItem = z.infer<typeof SpaceItemSchema>

export const FlaggedItemSchema = z
  .object({ item: SpaceItemSchema.exactOptional(), parentItem: SpaceItemSchema.exactOptional() })
  .meta({ ref: 'FlaggedItem' })

export type FlaggedItem = z.infer<typeof FlaggedItemSchema>

export const FlaggedItemsResultSchema = z
  .object({
    flaggedItems: z
      .array(FlaggedItemSchema)
      .meta({ description: 'A list of flagged items' })
      .exactOptional(),
    hasMore: z
      .boolean()
      .meta({
        description: 'More results available (true-use searchpointer for next search/false)',
      })
      .exactOptional(),
    searchPointer: z.string().meta({ description: 'The searchpointer' }).exactOptional(),
  })
  .meta({ ref: 'FlaggedItemsResult' })

export type FlaggedItemsResult = z.infer<typeof FlaggedItemsResultSchema>

export const GetSpacesResultSchema = z.object({}).meta({ ref: 'GetSpacesResult' })

export type GetSpacesResult = z.infer<typeof GetSpacesResultSchema>

export const IncomingWebhookSchema = z
  .object({
    conversationId: z
      .string()
      .meta({ description: 'The conversation where the posts go to' })
      .exactOptional(),
    creationTime: z
      .number()
      .meta({ description: 'Milliseconds since 1.1.1900 when the hook was created' })
      .exactOptional(),
    creatorId: z
      .string()
      .meta({ description: 'Th e user who created the webhook' })
      .exactOptional(),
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
  .meta({ ref: 'IncomingWebhook' })

export type IncomingWebhook = z.infer<typeof IncomingWebhookSchema>

export const IncomingWebhookSlackMessageSchema = z
  .object({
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
  .meta({ ref: 'IncomingWebhookSlackMessage' })

export type IncomingWebhookSlackMessage = z.infer<typeof IncomingWebhookSlackMessageSchema>

export const LabelSchema = z
  .object({
    labelId: z.string().meta({ description: 'The unique ID of the label' }).exactOptional(),
    value: z.string().meta({ description: 'The clear text value' }).exactOptional(),
  })
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const LabelIdsSchema = z
  .object({
    labelIds: z.array(z.string()).meta({ description: 'A list of label ids.' }).exactOptional(),
  })
  .meta({ ref: 'LabelIds' })

export type LabelIds = z.infer<typeof LabelIdsSchema>

export const ParticipantSchema = z
  .object({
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
  .meta({ ref: 'Participant' })

export type Participant = z.infer<typeof ParticipantSchema>

export const ParticipantAddResultSchema = z.object({}).meta({ ref: 'ParticipantAddResult' })

export type ParticipantAddResult = z.infer<typeof ParticipantAddResultSchema>

export const ParticipantSearchResultSchema = z
  .object({
    creationTime: z
      .number()
      .meta({ description: 'Time when the participant was added to the space' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the participant' })
      .exactOptional(),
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
    role: z
      .string()
      .meta({ description: 'The name of the role of the participant' })
      .exactOptional(),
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
  .meta({ ref: 'ParticipantSearchResult' })

export type ParticipantSearchResult = z.infer<typeof ParticipantSearchResultSchema>

export const ParticipantSearchResultLargeSchema = z
  .object({
    creationTime: z
      .number()
      .meta({ description: 'Time when the participant was added to the space' })
      .exactOptional(),
    department: z
      .string()
      .meta({ description: 'The department of the participant' })
      .exactOptional(),
    firstName: z
      .string()
      .meta({ description: 'The first name of the participant' })
      .exactOptional(),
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
    role: z
      .string()
      .meta({ description: 'The name of the role of the participant' })
      .exactOptional(),
    smallImageUri: z
      .string()
      .meta({ description: 'The uri of the small picture of the participant' })
      .exactOptional(),
    spaceId: z.string().meta({ description: 'The id of the space' }).exactOptional(),
    state: z.string().meta({ description: 'The name of the state ' }).exactOptional(),
    tenantId: z.string().meta({ description: 'the tenant id of the participant' }).exactOptional(),
    userId: z.string().meta({ description: 'The id of the participant' }).exactOptional(),
  })
  .meta({ ref: 'ParticipantSearchResultLarge' })

export type ParticipantSearchResultLarge = z.infer<typeof ParticipantSearchResultLargeSchema>

export const ParticipantSpaceWrapperSchema = z.object({}).meta({ ref: 'ParticipantSpaceWrapper' })

export type ParticipantSpaceWrapper = z.infer<typeof ParticipantSpaceWrapperSchema>

export const ParticipantsImportDataResultSchema = z
  .object({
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
    resultFileId: z
      .string()
      .meta({ description: 'The file id of the result file' })
      .exactOptional(),
    resultFileName: z.string().meta({ description: 'The name of the result file' }).exactOptional(),
  })
  .meta({ ref: 'ParticipantsImportDataResult' })

export type ParticipantsImportDataResult = z.infer<typeof ParticipantsImportDataResultSchema>

export const ParticipantsLikeSchema = z
  .object({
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
  .meta({ ref: 'ParticipantsLike' })

export type ParticipantsLike = z.infer<typeof ParticipantsLikeSchema>

export const ParticipantsLikeResultSchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({
        description: 'More results available (true-use searchpointer for next search/false)',
      })
      .exactOptional(),
    participants: z
      .array(ParticipantsLikeSchema)
      .meta({ description: 'A list of participants who like the topic' })
      .exactOptional(),
    searchPointer: z.string().meta({ description: 'The searchpointer' }).exactOptional(),
  })
  .meta({ ref: 'ParticipantsLikeResult' })

export type ParticipantsLikeResult = z.infer<typeof ParticipantsLikeResultSchema>

export const ParticipantsSearchResultSchema = z
  .object({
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
  .meta({ ref: 'ParticipantsSearchResult' })

export type ParticipantsSearchResult = z.infer<typeof ParticipantsSearchResultSchema>

export const ParticipantsSearchResultLargeSchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({
        description: 'are more results available, then start another search with finer query',
      })
      .exactOptional(),
    participants: z
      .array(ParticipantSearchResultLargeSchema)
      .meta({ description: 'list of participants' })
      .exactOptional(),
    searchPointer: z.string().meta({ description: 'pointer for stored search ' }).exactOptional(),
  })
  .meta({ ref: 'ParticipantsSearchResultLarge' })

export type ParticipantsSearchResultLarge = z.infer<typeof ParticipantsSearchResultLargeSchema>

export const PinnedTopicSchema = z
  .object({
    conversationId: z.string().meta({ description: '"ID of the conversation"' }).exactOptional(),
    conversationItemId: z
      .string()
      .meta({ description: '"ID of the pinned topic"' })
      .exactOptional(),
    pinnedTime: z
      .number()
      .meta({ description: '"The exact moment the Pinning was happening"' })
      .exactOptional(),
  })
  .meta({ ref: 'PinnedTopic' })

export type PinnedTopic = z.infer<typeof PinnedTopicSchema>

export const PresenceSchema = z
  .object({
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
  .meta({ ref: 'Presence' })

export type Presence = z.infer<typeof PresenceSchema>

export const SpacePinnedTopicSchema = z
  .object({
    position: z.number().meta({ description: 'The position of a pinned topic' }).exactOptional(),
    subject: z.string().meta({ description: 'The subject of a pinned topic' }).exactOptional(),
    topicId: z.string().meta({ description: 'The id of a pinned topic' }).exactOptional(),
  })
  .meta({ ref: 'SpacePinnedTopic' })

export type SpacePinnedTopic = z.infer<typeof SpacePinnedTopicSchema>

export const SpaceReplySchema = z
  .object({
    parentTopicId: z.string().meta({ description: 'The Id of the parent topic' }).exactOptional(),
    spaceItem: SpaceItemSchema.exactOptional(),
  })
  .meta({ ref: 'SpaceReply' })

export type SpaceReply = z.infer<typeof SpaceReplySchema>

export const SpaceSearchResultDetailedSchema = z
  .object({
    fileIds: z.array(z.string()).meta({ description: '=The list of file ids' }).exactOptional(),
    itemIds: z.array(z.string()).meta({ description: '=The list of items ids' }).exactOptional(),
    spaceId: z.string().meta({ description: 'The id of the space' }).exactOptional(),
    status: z
      .string()
      .meta({ description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)' })
      .exactOptional(),
  })
  .meta({ ref: 'SpaceSearchResultDetailed' })

export type SpaceSearchResultDetailed = z.infer<typeof SpaceSearchResultDetailedSchema>

export const SpaceSearchResultDetailedBackSchema = z
  .object({
    resList: z
      .array(SpaceSearchResultDetailedSchema)
      .meta({
        description:
          'A list of v2restspacesearchresultdetailedback containing spaceId, item ids and file ids',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SpaceSearchResultDetailedBack' })

export type SpaceSearchResultDetailedBack = z.infer<typeof SpaceSearchResultDetailedBackSchema>

export const SpaceTopicSchema = z
  .object({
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
  .meta({ ref: 'SpaceTopic' })

export type SpaceTopic = z.infer<typeof SpaceTopicSchema>

export const SpaceTopicWithRepliesSchema = z
  .object({
    replies: z
      .array(SpaceReplySchema)
      .meta({ description: 'A List holding the replies for a topic' })
      .exactOptional(),
    topic: SpaceTopicSchema.exactOptional(),
  })
  .meta({ ref: 'SpaceTopicWithReplies' })

export type SpaceTopicWithReplies = z.infer<typeof SpaceTopicWithRepliesSchema>

export const SpacesSearchTermSchema = z
  .object({
    endTime: z.any().meta({ description: 'The end time' }).exactOptional(),
    scope: z.string().meta({ description: 'The scope of the search' }).exactOptional(),
    searchTerm: z.string().meta({ description: 'The search term' }).exactOptional(),
    startTime: z.any().meta({ description: 'The start time' }).exactOptional(),
  })
  .meta({ ref: 'SpacesSearchTerm' })

export type SpacesSearchTerm = z.infer<typeof SpacesSearchTermSchema>

export const SpacesSearchTermResultSchema = z
  .object({
    resList: z
      .array(SpacesSearchTermSchema)
      .meta({ description: 'A list of space search terms.' })
      .exactOptional(),
  })
  .meta({ ref: 'SpacesSearchTermResult' })

export type SpacesSearchTermResult = z.infer<typeof SpacesSearchTermResultSchema>

export const StringSchema = z
  .object({ CASE_INSENSITIVE_ORDER: z.any().exactOptional() })
  .meta({ ref: 'String' })

export type String = z.infer<typeof StringSchema>

export const SupportInfoSchema = z
  .object({
    supportEmailAddress: z
      .string()
      .meta({ description: 'The email address of the support' })
      .exactOptional(),
    supportType: z.any().meta({ description: 'The type of support (a number)' }).exactOptional(),
  })
  .meta({ ref: 'SupportInfo' })

export type SupportInfo = z.infer<typeof SupportInfoSchema>

export const UserEmailAddressSchema = z
  .object({
    address: z.string().meta({ description: 'the email address' }).exactOptional(),
    type: z.string().meta({ description: 'the type of the email address' }).exactOptional(),
  })
  .meta({ ref: 'UserEmailAddress' })

export type UserEmailAddress = z.infer<typeof UserEmailAddressSchema>

export const UserPhoneNumberSchema = z
  .object({
    phoneNumber: z.string().meta({ description: 'the phone number' }).exactOptional(),
    type: z.string().meta({ description: 'the type of the phone number' }).exactOptional(),
  })
  .meta({ ref: 'UserPhoneNumber' })

export type UserPhoneNumber = z.infer<typeof UserPhoneNumberSchema>

export const UserSchema = z
  .object({
    avatar: z
      .string()
      .meta({ description: 'The URL of the small avatar picture.' })
      .exactOptional(),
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
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const V2DistributedClientInfoSchema = z
  .object({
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
  .meta({ ref: 'V2DistributedClientInfo' })

export type V2DistributedClientInfo = z.infer<typeof V2DistributedClientInfoSchema>

export const WebHookSchema = z
  .object({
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
  .meta({ ref: 'WebHook' })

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
      schema: resolver(
        z.object({
          participants: z
            .array(z.string().max(6500))
            .meta({
              description:
                'The IDs or the unique email addresses of the Circuit users that should to be added.',
            }),
        }),
      ),
    },
  },
  required: true,
}
