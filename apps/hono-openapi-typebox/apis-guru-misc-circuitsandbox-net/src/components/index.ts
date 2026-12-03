import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AddParticipantsSearchResultSchema = Type.Object(
  {
    department: Type.Optional(Type.String({ description: 'The department of the participant' })),
    firstName: Type.Optional(Type.String({ description: 'The first name of the participant' })),
    isMember: Type.Optional(
      Type.Boolean({ description: 'is the participant a member, true or false' }),
    ),
    jobTitle: Type.Optional(Type.String({ description: 'The job title of the participant' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the participant' })),
    smallImageUri: Type.Optional(
      Type.String({ description: 'The uri of the small picture of the participant' }),
    ),
    tenantId: Type.Optional(Type.String({ description: 'the tenant id of the participant' })),
    userId: Type.Optional(Type.String({ description: 'The id of the participant' })),
  },
  { ref: 'AddParticipantsSearchResult' },
)

export type AddParticipantsSearchResult = Static<typeof AddParticipantsSearchResultSchema>

export const AttachmentSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Number({ description: 'The creation time of the attachment.' }),
    ),
    creatorId: Type.Optional(
      Type.String({ description: 'The id of the creator of the attachment.' }),
    ),
    deleteUrl: Type.Optional(Type.String({ description: 'The delete URL of the attachment.' })),
    fileId: Type.Optional(Type.String({ description: 'The id of the attachment file.' })),
    fileName: Type.Optional(Type.String({ description: 'The name of the attachment file.' })),
    itemId: Type.Optional(
      Type.String({ description: 'The item id to which the attachment is attached.' }),
    ),
    mimeType: Type.Optional(Type.String({ description: 'The mime type of the attachment file.' })),
    modificationTime: Type.Optional(
      Type.Number({ description: 'The modification time of the attachment.' }),
    ),
    size: Type.Optional(Type.Number({ description: 'The size of the attachment file.' })),
    url: Type.Optional(Type.String({ description: 'The URL of the attachment.' })),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const SpaceSchema = Type.Object(
  {
    accessModeType: Type.Optional(
      Type.String({ description: 'The name of the access mode type of the space.' }),
    ),
    creationTime: Type.Optional(Type.Number({ description: 'The space creation time.' })),
    creatorId: Type.Optional(Type.String({ description: 'The ID of the space creator.' })),
    defaultRole: Type.Optional(
      Type.String({ description: 'The name of the default role of a new participant.' }),
    ),
    description: Type.Optional(Type.String({ description: 'The space description.' })),
    largePictureBase64: Type.Optional(
      Type.String({
        description:
          'Base64 encoded image that can be set during the creation and the update of a space.',
      }),
    ),
    largePictureContentType: Type.Optional(
      Type.String({ description: 'The content type of the image.' }),
    ),
    largePictureId: Type.Optional(
      Type.String({ description: 'The file id of the large version of the picture.' }),
    ),
    lastContentCreationTime: Type.Optional(
      Type.Number({
        description:
          'Time stamp when the last content (topic / reply) was created within this space.',
      }),
    ),
    lastContentCreatorId: Type.Optional(
      Type.String({ description: 'User ID of the user which created the last content.' }),
    ),
    modificationTime: Type.Optional(Type.Number({ description: 'The space modification time.' })),
    name: Type.Optional(Type.String({ description: 'The unique space name.' })),
    numberOfExternalParticipants: Type.Optional(
      Type.Number({ description: 'Number of external participants in the space.' }),
    ),
    numberOfParticipants: Type.Optional(
      Type.Number({ description: 'Number of participants in the space.' }),
    ),
    numberOfPinnedTopics: Type.Optional(
      Type.Number({ description: 'Number of pinned topics in the space.' }),
    ),
    numberOfReplies: Type.Optional(Type.Number({ description: 'Number of replies in the space.' })),
    numberOfTopics: Type.Optional(Type.Number({ description: 'Number of topics in the space.' })),
    ownerId: Type.Optional(Type.String({ description: 'The ID of the space owner.' })),
    smallPictureBase64: Type.Optional(
      Type.String({
        description:
          'Base64 encoded image that can be set during the creation and the update of a space.',
      }),
    ),
    smallPictureContentType: Type.Optional(
      Type.String({ description: 'The content type of the image.' }),
    ),
    smallPictureId: Type.Optional(
      Type.String({ description: 'The file id of the small version of the picture.' }),
    ),
    spaceId: Type.Optional(
      Type.String({
        description:
          'The unique space ID generated by the backend during the creation of the space.',
      }),
    ),
    status: Type.Optional(Type.String({ description: 'The name of the status of the space.' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'The list of space tags.' })),
    tenantId: Type.Optional(Type.String({ description: 'The ID of the space tenant.' })),
    type: Type.Optional(Type.String({ description: 'The name of the space type.' })),
  },
  { ref: 'Space' },
)

export type Space = Static<typeof SpaceSchema>

export const BasicSearchResultSchema = Type.Object(
  {
    spaces: Type.Optional(Type.Array(SpaceSchema, { description: 'List of spaces' })),
    status: Type.Optional(
      Type.String({
        description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)',
      }),
    ),
  },
  { ref: 'BasicSearchResult' },
)

export type BasicSearchResult = Static<typeof BasicSearchResultSchema>

export const BridgeNumberSchema = Type.Object(
  {
    bridgeNumber: Type.Optional(
      Type.String({
        description:
          'The number that has to be called to join the real time session of a conversation',
      }),
    ),
    country: Type.Optional(Type.String({ description: 'The country where the bridge is hosted' })),
    isMostUsed: Type.Optional(Type.Boolean({ description: 'Is most used' })),
    locale: Type.Optional(Type.String({ description: 'The locale of the bridge' })),
    name: Type.Optional(Type.String({ description: 'The name / identifier of the bridge' })),
    type: Type.Optional(
      Type.String({
        description:
          'Information of the billing for the call, i.e. if the caller has to pay or not for the call',
      }),
    ),
  },
  { ref: 'BridgeNumber' },
)

export type BridgeNumber = Static<typeof BridgeNumberSchema>

export const ConversationSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({ description: 'The URL of the small avatar image of the conversation' }),
    ),
    avatarLarge: Type.Optional(
      Type.String({ description: 'The URL of the large avatar image of the conversation' }),
    ),
    convId: Type.Optional(Type.String({ description: 'The ID of the conversation' })),
    creationTime: Type.Optional(
      Type.Number({ description: 'UTC timestamp when the conversation was created' }),
    ),
    creatorId: Type.Optional(
      Type.String({ description: 'The ID of the user who created the conversation' }),
    ),
    creatorTenantId: Type.Optional(
      Type.String({
        description:
          'The ID of the Circuit domain (tenant) where the creator of the conversation belongs to',
      }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          'The description of the conversation. This field is available only for conversations with type COMMUNITY',
      }),
    ),
    isGuestAccessDisabled: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether guest access to the conversation is disabled or not',
      }),
    ),
    isModerated: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether the conversation is moderated or not. In a moderated conversation only participants who have been assigned the role of a moderator are allowed to add or remove participants into the conversation',
      }),
    ),
    modificationTime: Type.Optional(
      Type.Number({
        description:
          'UTC timestamp when the conversation was modified. A conversation is modified when any of the conversation object fields change but not when conversation items are added or edited',
      }),
    ),
    participants: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of active participants' }),
    ),
    topic: Type.Optional(
      Type.String({
        description:
          'The title of the conversation. Conversations of type DIRECT cannot have a title',
      }),
    ),
    topicPlaceholder: Type.Optional(
      Type.String({
        description:
          'The title of the conversation. Conversations of type DIRECT cannot have a title',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the conversation. It can be one of the following: DIRECT, GROUP, COMMUNITY or LARGE',
      }),
    ),
  },
  { ref: 'Conversation' },
)

export type Conversation = Static<typeof ConversationSchema>

export const ConversationDetailsSchema = Type.Object(
  {
    bridgeNumbers: Type.Optional(
      Type.Array(BridgeNumberSchema, {
        description:
          'A list of bridge numbers which can be used to dial in to the real time session via phone',
      }),
    ),
    convId: Type.Optional(Type.String({ description: 'missing documentation' })),
    conversationCreatorId: Type.Optional(
      Type.String({ description: 'The user ID of the conversation creator' }),
    ),
    isModerationAllowed: Type.Optional(
      Type.Boolean({ description: 'Indicates if the conversation is allowed to be moderated' }),
    ),
    isRecordingAllowed: Type.Optional(
      Type.Boolean({ description: 'Indicates if the conversation is allowed to be recorded' }),
    ),
    link: Type.Optional(
      Type.String({ description: 'A link that can be used in a browser to join the session' }),
    ),
    pin: Type.Optional(
      Type.String({ description: 'The PIN to join a real time session via phone' }),
    ),
  },
  { ref: 'ConversationDetails' },
)

export type ConversationDetails = Static<typeof ConversationDetailsSchema>

export const RtcEndedSchema = Type.Object(
  {
    duration: Type.Optional(Type.Number({ description: 'The duration of the call.' })),
    maxNumberOfAttendees: Type.Optional(
      Type.Number({ description: 'The maximum number of attendees during a call.' }),
    ),
    pickFromParticipant: Type.Optional(
      Type.String({ description: 'UserID of the pick from participant.' }),
    ),
  },
  { ref: 'RtcEnded' },
)

export type RtcEnded = Static<typeof RtcEndedSchema>

export const RtcMovedSchema = Type.Object(
  {
    conversationId: Type.Optional(
      Type.String({ description: 'ID of the conversation moved from or to.' }),
    ),
    direction: Type.Optional(Type.String({ description: 'Moved from or to conversation.' })),
  },
  { ref: 'RtcMoved' },
)

export type RtcMoved = Static<typeof RtcMovedSchema>

export const RtcParticipantSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The display name of the participant.' }),
    ),
    fullyQualifiedNumber: Type.Optional(Type.String({ description: 'missing documentation' })),
    phoneNumber: Type.Optional(Type.String({ description: 'missing documentation' })),
    resolvedUser: Type.Optional(Type.Any({ description: 'missing documentation' })),
    type: Type.Optional(Type.String({ description: 'The RTC type of the participant.' })),
    userId: Type.Optional(Type.String({ description: 'The ID of the participant.' })),
  },
  { ref: 'RtcParticipant' },
)

export type RtcParticipant = Static<typeof RtcParticipantSchema>

export const RtcItemSchema = Type.Object(
  {
    ended: Type.Optional(RtcEndedSchema),
    missed: Type.Optional(Type.String({ description: 'Indicates a missed call.' })),
    moved: Type.Optional(RtcMovedSchema),
    rtcParticipants: Type.Optional(
      Type.Array(RtcParticipantSchema, { description: 'Participants of the call.' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the RTC item.' })),
  },
  { ref: 'RtcItem' },
)

export type RtcItem = Static<typeof RtcItemSchema>

export const SystemItemSchema = Type.Object(
  {
    affectedParticipants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List off affected participants (user ID of the Circuit user) in case the item type PARTICIPANT_ADDED or PARTICIPANT_REMOVED',
      }),
    ),
    newTopic: Type.Optional(
      Type.String({
        description:
          'Filled with the new topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
      }),
    ),
    oldTopic: Type.Optional(
      Type.String({
        description:
          'Filled with the previous topic of a conversation if the type of the item is CONVERSATION_RENAMED.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the system item' })),
  },
  { ref: 'SystemItem' },
)

export type SystemItem = Static<typeof SystemItemSchema>

export const PreviewSchema = Type.Object(
  {
    imageURI: Type.Optional(Type.String({ description: 'n/a' })),
    srcURL: Type.Optional(Type.String({ description: 'n/a' })),
    title: Type.Optional(Type.String({ description: 'n/a' })),
    type: Type.Optional(Type.String({ description: 'n/a' })),
  },
  { ref: 'Preview' },
)

export type Preview = Static<typeof PreviewSchema>

export const ConversationTextItemSchema = Type.Object(
  {
    content: Type.Optional(Type.String({ description: 'The content of the text item' })),
    contentType: Type.Optional(
      Type.String({
        description:
          'The type of the text item. It can be one of the following: RICH (with HTML content) or PLAIN (only text)',
      }),
    ),
    formMetaData: Type.Optional(Type.String({ description: 'The meta data form' })),
    isWebhookMessage: Type.Optional(Type.Boolean({ description: 'Is this a webhook message?' })),
    likedUserIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Array of IDs of the users who liked the item' }),
    ),
    parentId: Type.Optional(
      Type.String({
        description:
          'The ID of the parent item of the text item. This field is optional and can be used for thread views',
      }),
    ),
    preview: Type.Optional(PreviewSchema),
    state: Type.Optional(
      Type.String({
        description:
          'The state of the text item. It can be one of the following: CREATED (which denotes that it was not modified since its creation), EDITED (which denotes that the creator of this item modified the item) or DELETED (which denotes that the item itself exists but its content was removed)',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'TThe subject of the text item. This field is optional and maybe filled when creating the text item',
      }),
    ),
  },
  { ref: 'ConversationTextItem' },
)

export type ConversationTextItem = Static<typeof ConversationTextItemSchema>

export const ConversationItemSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Array(AttachmentSchema, { description: 'Array of files attached to the item' }),
    ),
    convId: Type.Optional(
      Type.String({ description: 'The ID of the conversation the item belongs to' }),
    ),
    creationTime: Type.Optional(
      Type.Number({ description: 'UTC timestamp when the item was created' }),
    ),
    creatorId: Type.Optional(
      Type.String({ description: 'The ID of the user who created the conversation item' }),
    ),
    includeInUnreadCount: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether the item is included in the unread message count',
      }),
    ),
    itemId: Type.Optional(Type.String({ description: 'The ID of the item' })),
    modificationTime: Type.Optional(
      Type.Number({ description: 'UTC timestamp when the conversation was modified' }),
    ),
    rtc: Type.Optional(RtcItemSchema),
    system: Type.Optional(SystemItemSchema),
    text: Type.Optional(ConversationTextItemSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of the conversation item. It can be one of the following TEXT, SYSTEM or RTC',
      }),
    ),
  },
  { ref: 'ConversationItem' },
)

export type ConversationItem = Static<typeof ConversationItemSchema>

export const ConversationParticipantSchema = Type.Object(
  {
    displayName: Type.Optional(
      Type.String({ description: 'The display name of the participant.' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the participant.' })),
    isDeleted: Type.Optional(Type.Boolean({ description: 'If the participant is deleted.' })),
    largeImageUri: Type.Optional(
      Type.String({ description: 'The large image uri of the participant.' }),
    ),
    lastName: Type.Optional(Type.String({ description: 'The last name of the participant.' })),
    smallImageUri: Type.Optional(
      Type.String({ description: 'The small image uri of the participant;' }),
    ),
    type: Type.Optional(Type.String({ description: 'The type of the participant' })),
    userId: Type.Optional(Type.String({ description: 'The unique user id of the participant.' })),
  },
  { ref: 'ConversationParticipant' },
)

export type ConversationParticipant = Static<typeof ConversationParticipantSchema>

export const ConversationParticipantsListSchema = Type.Object(
  {
    hasMore: Type.Optional(
      Type.Boolean({
        description: 'are more results available, then start another search with finer query',
      }),
    ),
    participantList: Type.Optional(
      Type.Array(ConversationParticipantSchema, { description: 'list of participants' }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'pointer for stored search ' })),
  },
  { ref: 'ConversationParticipantsList' },
)

export type ConversationParticipantsList = Static<typeof ConversationParticipantsListSchema>

export const ConversationSearchResultItemSchema = Type.Object(
  {
    convId: Type.Optional(
      Type.String({
        description: 'The ID of the conversation to which the matching items belong.',
      }),
    ),
    itemIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The conversation items which contain the search result. The list maybe empty in case a hit was found for the conversation related data like topic or participants.',
      }),
    ),
  },
  { ref: 'ConversationSearchResultItem' },
)

export type ConversationSearchResultItem = Static<typeof ConversationSearchResultItemSchema>

export const ConversationSearchResultSchema = Type.Object(
  {
    matchingConversations: Type.Optional(
      Type.Array(ConversationSearchResultItemSchema, {
        description: 'A list of result items for conversations that match the search term.',
      }),
    ),
  },
  { ref: 'ConversationSearchResult' },
)

export type ConversationSearchResult = Static<typeof ConversationSearchResultSchema>

export const ConversationsPageSchema = Type.Object(
  {
    conversationList: Type.Optional(
      Type.Array(ConversationSchema, { description: 'List of conversations' }),
    ),
    hasMore: Type.Optional(Type.Any({ description: 'Has more pages of conversations' })),
    nextPagePointer: Type.Optional(
      Type.String({ description: 'Pointer to the next set page of conversations' }),
    ),
  },
  { ref: 'ConversationsPage' },
)

export type ConversationsPage = Static<typeof ConversationsPageSchema>

export const DirectoryResultSchema = Type.Object(
  {
    hasMore: Type.Optional(
      Type.Boolean({ description: 'are more results available, than start another search' }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'pointer for stored search ' })),
    spaces: Type.Optional(Type.Array(SpaceSchema, { description: 'list of spaces' })),
  },
  { ref: 'DirectoryResult' },
)

export type DirectoryResult = Static<typeof DirectoryResultSchema>

export const SpaceAttachmentSchema = Type.Object(
  {
    creationTime: Type.Optional(Type.Number({ description: 'time this item has been created' })),
    creatorId: Type.Optional(Type.String({ description: 'the id of the creator' })),
    fileId: Type.Optional(Type.String({ description: 'the id of the field' })),
    fileName: Type.Optional(Type.String({ description: 'name of the file' })),
    inlineUsage: Type.Optional(Type.Boolean({ description: 'is inline usage allowed' })),
    itemId: Type.Optional(Type.String({ description: 'id of the item' })),
    layout: Type.Optional(Type.String({ description: 'layout' })),
    mimeType: Type.Optional(Type.String({ description: 'the media type' })),
    modificationTime: Type.Optional(
      Type.Number({ description: 'the time this item has been ben modified' }),
    ),
    size: Type.Optional(Type.Number({ description: 'size of this file' })),
    spaceId: Type.Optional(Type.String({ description: 'id of the space' })),
    thumbnailId: Type.Optional(Type.String({ description: 'the id of the tumbnail' })),
  },
  { ref: 'SpaceAttachment' },
)

export type SpaceAttachment = Static<typeof SpaceAttachmentSchema>

export const SpaceExternalAttachmentSchema = Type.Object(
  {
    attachment: Type.Optional(SpaceAttachmentSchema),
    downloadLocation: Type.Optional(Type.String({ description: 'the location of the download' })),
    previewLocation: Type.Optional(Type.String({ description: 'the location of the preview' })),
    shareLinkToken: Type.Optional(Type.String({ description: 'The share link token' })),
    type: Type.Optional(Type.String({ description: 'the type' })),
  },
  { ref: 'SpaceExternalAttachment' },
)

export type SpaceExternalAttachment = Static<typeof SpaceExternalAttachmentSchema>

export const SpaceItemPreviewSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ description: 'The description of this preview' })),
    html: Type.Optional(Type.String({ description: 'Html code' })),
    imageURI: Type.Optional(Type.String({ description: 'The URI of the image' })),
    provider: Type.Optional(Type.String({ description: 'the provider' })),
    srcURL: Type.Optional(Type.String({ description: 'The URL of the source' })),
    title: Type.Optional(Type.String({ description: 'The title of this preview' })),
    type: Type.Optional(Type.String({ description: 'The type of this preview' })),
  },
  { ref: 'SpaceItemPreview' },
)

export type SpaceItemPreview = Static<typeof SpaceItemPreviewSchema>

export const SharedItemSchema = Type.Object(
  {
    containerId: Type.Optional(Type.String({ description: 'The Id of the container' })),
    containerName: Type.Optional(Type.String({ description: 'Name of the container' })),
    containerType: Type.Optional(Type.String({ description: 'Type of the container' })),
    creationTime: Type.Optional(
      Type.Number({ description: 'The time this Item has been created' }),
    ),
    creatorId: Type.Optional(Type.String({ description: 'The Id of the creator' })),
    itemId: Type.Optional(Type.String({ description: 'Id of the item' })),
    parentTopicId: Type.Optional(Type.String({ description: 'The Id of the parent topic' })),
    subType: Type.Optional(Type.String({ description: 'The subtype' })),
  },
  { ref: 'SharedItem' },
)

export type SharedItem = Static<typeof SharedItemSchema>

export const SpaceItemSchema = Type.Object(
  {
    Status: Type.Optional(Type.String({ description: 'The Status of this item' })),
    attachments: Type.Optional(
      Type.Array(SpaceAttachmentSchema, { description: 'The list of attachments' }),
    ),
    complex: Type.Optional(Type.Boolean({ description: 'Is this item complex' })),
    content: Type.Optional(Type.String({ description: 'The content of this item' })),
    creationTime: Type.Optional(Type.Number({ description: 'The time this item got created' })),
    creatorId: Type.Optional(Type.String({ description: 'The Id of the creator' })),
    deletedBy: Type.Optional(
      Type.String({ description: 'Incase this item got deleted, the id of the deletor' }),
    ),
    externalAttachments: Type.Optional(
      Type.Array(SpaceExternalAttachmentSchema, { description: 'A list of external attachments' }),
    ),
    formMetaData: Type.Optional(Type.String({ description: 'Incase there is FormMetaData' })),
    itemId: Type.Optional(Type.String({ description: 'the Id of this item' })),
    mentionedUsers: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A list of userIds who have been mentioned in this item',
      }),
    ),
    modificationTime: Type.Optional(
      Type.Number({ description: 'the time this item got modified' }),
    ),
    numberOfLikes: Type.Optional(Type.Number({ description: 'The number of likes' })),
    previews: Type.Optional(
      Type.Array(SpaceItemPreviewSchema, { description: 'A list of previews' }),
    ),
    sharedItems: Type.Optional(
      Type.Array(SharedItemSchema, { description: 'missing documentation' }),
    ),
    spaceId: Type.Optional(
      Type.String({ description: 'the Id of the space containing this item' }),
    ),
    tenantId: Type.Optional(Type.String({ description: 'the Id of the tenant' })),
  },
  { ref: 'SpaceItem' },
)

export type SpaceItem = Static<typeof SpaceItemSchema>

export const FlaggedItemSchema = Type.Object(
  { item: Type.Optional(SpaceItemSchema), parentItem: Type.Optional(SpaceItemSchema) },
  { ref: 'FlaggedItem' },
)

export type FlaggedItem = Static<typeof FlaggedItemSchema>

export const FlaggedItemsResultSchema = Type.Object(
  {
    flaggedItems: Type.Optional(
      Type.Array(FlaggedItemSchema, { description: 'A list of flagged items' }),
    ),
    hasMore: Type.Optional(
      Type.Boolean({
        description: 'More results available (true-use searchpointer for next search/false)',
      }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'The searchpointer' })),
  },
  { ref: 'FlaggedItemsResult' },
)

export type FlaggedItemsResult = Static<typeof FlaggedItemsResultSchema>

export const GetSpacesResultSchema = Type.Object({}, { ref: 'GetSpacesResult' })

export type GetSpacesResult = Static<typeof GetSpacesResultSchema>

export const IncomingWebhookSchema = Type.Object(
  {
    conversationId: Type.Optional(
      Type.String({ description: 'The conversation where the posts go to' }),
    ),
    creationTime: Type.Optional(
      Type.Number({ description: 'Milliseconds since 1.1.1900 when the hook was created' }),
    ),
    creatorId: Type.Optional(Type.String({ description: 'Th e user who created the webhook' })),
    description: Type.Optional(
      Type.String({ description: 'A short plain text to describe the webhook' }),
    ),
    modificationTime: Type.Optional(
      Type.Number({ description: 'Milliseconds since 1.1.1900 when the hook was modified' }),
    ),
    name: Type.Optional(Type.String({ description: 'A name to identify the webhook' })),
    status: Type.Optional(
      Type.String({
        description: 'Status may be ENABLED or DISABLED. A disabled hook cannot be used',
      }),
    ),
    tenantId: Type.Optional(
      Type.String({ description: 'The tenant where the conversation and users belong to' }),
    ),
    url: Type.Optional(Type.String({ description: 'The url where the webhokk can be used' })),
    userId: Type.Optional(
      Type.String({ description: 'The user who will occur as author of the posts' }),
    ),
    webhookId: Type.Optional(Type.String({ description: 'Unique id of the webhook' })),
  },
  { ref: 'IncomingWebhook' },
)

export type IncomingWebhook = Static<typeof IncomingWebhookSchema>

export const IncomingWebhookSlackMessageSchema = Type.Object(
  {
    fileURL: Type.Optional(Type.String({ description: 'missing documentation' })),
    filename: Type.Optional(Type.String({ description: 'missing documentation' })),
    markdown: Type.Optional(Type.Boolean({ description: 'missing documentation' })),
    subject: Type.Optional(Type.String({ description: 'missing documentation' })),
    text: Type.Optional(
      Type.String({
        description:
          'The text which will occur in the conversation. May contain formats like *bold* or _italic_',
      }),
    ),
  },
  { ref: 'IncomingWebhookSlackMessage' },
)

export type IncomingWebhookSlackMessage = Static<typeof IncomingWebhookSlackMessageSchema>

export const LabelSchema = Type.Object(
  {
    labelId: Type.Optional(Type.String({ description: 'The unique ID of the label' })),
    value: Type.Optional(Type.String({ description: 'The clear text value' })),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const LabelIdsSchema = Type.Object(
  { labelIds: Type.Optional(Type.Array(Type.String(), { description: 'A list of label ids.' })) },
  { ref: 'LabelIds' },
)

export type LabelIds = Static<typeof LabelIdsSchema>

export const ParticipantSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was added to the space' }),
    ),
    labelIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of label IDs of all the labels assigned to the space.',
      }),
    ),
    lastContentCreationTime: Type.Optional(
      Type.Number({ description: 'Time stamp when user last created content in the space.' }),
    ),
    lastReadTimestamp: Type.Optional(
      Type.Number({ description: 'Last time stamp when the user read content in this space.' }),
    ),
    modificationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was changed last.' }),
    ),
    numberOfReplies: Type.Optional(
      Type.Number({ description: 'Number of replies in the space created by this participant.' }),
    ),
    numberOfTopics: Type.Optional(
      Type.Number({ description: 'Number of topics in the space created by this participant.' }),
    ),
    role: Type.Optional(Type.String({ description: 'The name of the role of the participant.' })),
    spaceId: Type.Optional(
      Type.String({ description: 'The unique ID of the space to which the participant.' }),
    ),
    state: Type.Optional(Type.String({ description: 'The name of the state of the participant;' })),
    tenantId: Type.Optional(
      Type.String({ description: 'The unique tenant id of the participant.' }),
    ),
    userId: Type.Optional(Type.String({ description: 'The unique user id of the participant.' })),
  },
  { ref: 'Participant' },
)

export type Participant = Static<typeof ParticipantSchema>

export const ParticipantAddResultSchema = Type.Object({}, { ref: 'ParticipantAddResult' })

export type ParticipantAddResult = Static<typeof ParticipantAddResultSchema>

export const ParticipantSearchResultSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was added to the space' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the participant' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the participant' })),
    modificationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was changed last.' }),
    ),
    numberOfReplies: Type.Optional(
      Type.Number({ description: 'Number of replies in the space created by this participant.' }),
    ),
    numberOfTopics: Type.Optional(
      Type.Number({ description: 'Number of topics in the space created by this participant.' }),
    ),
    role: Type.Optional(Type.String({ description: 'The name of the role of the participant' })),
    smallImageUri: Type.Optional(
      Type.String({ description: 'The uri of the small picture of the participant' }),
    ),
    state: Type.Optional(Type.String({ description: 'The name of the state of the participant' })),
    tenantId: Type.Optional(Type.String({ description: 'the tenant id of the participant' })),
    userId: Type.Optional(Type.String({ description: 'The id of the participant' })),
  },
  { ref: 'ParticipantSearchResult' },
)

export type ParticipantSearchResult = Static<typeof ParticipantSearchResultSchema>

export const ParticipantSearchResultLargeSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was added to the space' }),
    ),
    department: Type.Optional(Type.String({ description: 'The department of the participant' })),
    firstName: Type.Optional(Type.String({ description: 'The first name of the participant' })),
    isMember: Type.Optional(
      Type.Boolean({ description: 'Is the participant a member of the space' }),
    ),
    jobDescription: Type.Optional(
      Type.String({ description: 'The job description of the participant' }),
    ),
    lastContentCreationTime: Type.Optional(
      Type.Number({ description: 'The last time the participant created content.' }),
    ),
    lastName: Type.Optional(Type.String({ description: 'The last name of the participant' })),
    modificationTime: Type.Optional(
      Type.Number({ description: 'Time when the participant was changed last.' }),
    ),
    numberOfReplies: Type.Optional(Type.Number({ description: 'The number of replies' })),
    numberOfTopics: Type.Optional(Type.Number({ description: 'The number of topics' })),
    reason: Type.Optional(Type.String({ description: 'The reason of it all (42)' })),
    role: Type.Optional(Type.String({ description: 'The name of the role of the participant' })),
    smallImageUri: Type.Optional(
      Type.String({ description: 'The uri of the small picture of the participant' }),
    ),
    spaceId: Type.Optional(Type.String({ description: 'The id of the space' })),
    state: Type.Optional(Type.String({ description: 'The name of the state ' })),
    tenantId: Type.Optional(Type.String({ description: 'the tenant id of the participant' })),
    userId: Type.Optional(Type.String({ description: 'The id of the participant' })),
  },
  { ref: 'ParticipantSearchResultLarge' },
)

export type ParticipantSearchResultLarge = Static<typeof ParticipantSearchResultLargeSchema>

export const ParticipantSpaceWrapperSchema = Type.Object({}, { ref: 'ParticipantSpaceWrapper' })

export type ParticipantSpaceWrapper = Static<typeof ParticipantSpaceWrapperSchema>

export const ParticipantsImportDataResultSchema = Type.Object(
  {
    actualNumberOfImportedParticipants: Type.Optional(
      Type.Number({ description: 'Actual number of imported participants' }),
    ),
    estimatedImportDuration: Type.Optional(
      Type.Number({ description: 'Estimated import duration' }),
    ),
    importEndDate: Type.Optional(Type.Number({ description: 'Import end date' })),
    importFileId: Type.Optional(Type.String({ description: 'The file id of the import' })),
    importFileName: Type.Optional(Type.String({ description: 'The name of the import file' })),
    importProgress: Type.Optional(Type.Number({ description: 'The progress of the import' })),
    importStartDate: Type.Optional(Type.Number({ description: 'Import start date' })),
    importStatus: Type.Optional(Type.String({ description: 'The status of the import' })),
    plannedNumberOfImportedParticipants: Type.Optional(
      Type.Number({ description: 'Planned number of imported participants' }),
    ),
    resultFileId: Type.Optional(Type.String({ description: 'The file id of the result file' })),
    resultFileName: Type.Optional(Type.String({ description: 'The name of the result file' })),
  },
  { ref: 'ParticipantsImportDataResult' },
)

export type ParticipantsImportDataResult = Static<typeof ParticipantsImportDataResultSchema>

export const ParticipantsLikeSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
    largeImageUri: Type.Optional(Type.String({ description: 'The large image uri of the user' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
    smallImageUri: Type.Optional(Type.String({ description: 'The small image uri of the user' })),
    userId: Type.Optional(Type.String({ description: 'The id of the user' })),
  },
  { ref: 'ParticipantsLike' },
)

export type ParticipantsLike = Static<typeof ParticipantsLikeSchema>

export const ParticipantsLikeResultSchema = Type.Object(
  {
    hasMore: Type.Optional(
      Type.Boolean({
        description: 'More results available (true-use searchpointer for next search/false)',
      }),
    ),
    participants: Type.Optional(
      Type.Array(ParticipantsLikeSchema, {
        description: 'A list of participants who like the topic',
      }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'The searchpointer' })),
  },
  { ref: 'ParticipantsLikeResult' },
)

export type ParticipantsLikeResult = Static<typeof ParticipantsLikeResultSchema>

export const ParticipantsSearchResultSchema = Type.Object(
  {
    hasMore: Type.Optional(
      Type.Boolean({ description: 'are more results available, than start another search' }),
    ),
    participants: Type.Optional(
      Type.Array(ParticipantSearchResultSchema, { description: 'list of participants' }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'pointer for stored search ' })),
  },
  { ref: 'ParticipantsSearchResult' },
)

export type ParticipantsSearchResult = Static<typeof ParticipantsSearchResultSchema>

export const ParticipantsSearchResultLargeSchema = Type.Object(
  {
    hasMore: Type.Optional(
      Type.Boolean({
        description: 'are more results available, then start another search with finer query',
      }),
    ),
    participants: Type.Optional(
      Type.Array(ParticipantSearchResultLargeSchema, { description: 'list of participants' }),
    ),
    searchPointer: Type.Optional(Type.String({ description: 'pointer for stored search ' })),
  },
  { ref: 'ParticipantsSearchResultLarge' },
)

export type ParticipantsSearchResultLarge = Static<typeof ParticipantsSearchResultLargeSchema>

export const PinnedTopicSchema = Type.Object(
  {
    conversationId: Type.Optional(Type.String({ description: '"ID of the conversation"' })),
    conversationItemId: Type.Optional(Type.String({ description: '"ID of the pinned topic"' })),
    pinnedTime: Type.Optional(
      Type.Number({ description: '"The exact moment the Pinning was happening"' }),
    ),
  },
  { ref: 'PinnedTopic' },
)

export type PinnedTopic = Static<typeof PinnedTopicSchema>

export const PresenceSchema = Type.Object(
  {
    dndUntil: Type.Optional(
      Type.Number({ description: 'Timestamp until the DND state of the user is active' }),
    ),
    isOptedOut: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the user has opted out of their presence' }),
    ),
    latitude: Type.Optional(
      Type.Number({ description: 'The latitude of the geo location of the user' }),
    ),
    locationText: Type.Optional(
      Type.String({ description: 'The geo location of the user in clear text' }),
    ),
    longitude: Type.Optional(
      Type.Number({ description: 'The longitude of the geo location of the user' }),
    ),
    mobile: Type.Optional(
      Type.Boolean({
        description:
          'Identifies whether the presence state is based on the state information of a mobile device or not',
      }),
    ),
    poor: Type.Optional(Type.Boolean({ description: 'n/a' })),
    state: Type.Optional(
      Type.String({
        description:
          'The presence state of the user. It can be one of the following: AVAILABLE, OFFLINE, AWAY, BUSY, or DND (Do-Not-Disturb)',
      }),
    ),
    statusMessage: Type.Optional(
      Type.String({ description: 'A free formed status message of the user' }),
    ),
    timeZoneOffset: Type.Optional(
      Type.Number({ description: 'The timezone offset of the user compared to UTC' }),
    ),
    userId: Type.Optional(Type.String({ description: 'The ID of the user' })),
  },
  { ref: 'Presence' },
)

export type Presence = Static<typeof PresenceSchema>

export const SpacePinnedTopicSchema = Type.Object(
  {
    position: Type.Optional(Type.Number({ description: 'The position of a pinned topic' })),
    subject: Type.Optional(Type.String({ description: 'The subject of a pinned topic' })),
    topicId: Type.Optional(Type.String({ description: 'The id of a pinned topic' })),
  },
  { ref: 'SpacePinnedTopic' },
)

export type SpacePinnedTopic = Static<typeof SpacePinnedTopicSchema>

export const SpaceReplySchema = Type.Object(
  {
    parentTopicId: Type.Optional(Type.String({ description: 'The Id of the parent topic' })),
    spaceItem: Type.Optional(SpaceItemSchema),
  },
  { ref: 'SpaceReply' },
)

export type SpaceReply = Static<typeof SpaceReplySchema>

export const SpaceSearchResultDetailedSchema = Type.Object(
  {
    fileIds: Type.Optional(Type.Array(Type.String(), { description: '=The list of file ids' })),
    itemIds: Type.Optional(Type.Array(Type.String(), { description: '=The list of items ids' })),
    spaceId: Type.Optional(Type.String({ description: 'The id of the space' })),
    status: Type.Optional(
      Type.String({
        description: 'The status of the search (NORESULT, ERROR, TIMEOUT, MORERESULT)',
      }),
    ),
  },
  { ref: 'SpaceSearchResultDetailed' },
)

export type SpaceSearchResultDetailed = Static<typeof SpaceSearchResultDetailedSchema>

export const SpaceSearchResultDetailedBackSchema = Type.Object(
  {
    resList: Type.Optional(
      Type.Array(SpaceSearchResultDetailedSchema, {
        description:
          'A list of v2restspacesearchresultdetailedback containing spaceId, item ids and file ids',
      }),
    ),
  },
  { ref: 'SpaceSearchResultDetailedBack' },
)

export type SpaceSearchResultDetailedBack = Static<typeof SpaceSearchResultDetailedBackSchema>

export const SpaceTopicSchema = Type.Object(
  {
    lastContentCreationTime: Type.Optional(
      Type.Number({ description: 'The last time new content was created' }),
    ),
    lastContentCreatorId: Type.Optional(
      Type.String({ description: 'The Id of the last content creator' }),
    ),
    numberOfReplies: Type.Optional(
      Type.Number({ description: 'The number of replies this topic has' }),
    ),
    pinned: Type.Optional(Type.Boolean({ description: 'Is this topic pinned' })),
    spaceItem: Type.Optional(SpaceItemSchema),
    subject: Type.Optional(Type.String({ description: 'The subject of this topic' })),
    tags: Type.Optional(Type.Array(Type.String(), { description: 'The tags ' })),
  },
  { ref: 'SpaceTopic' },
)

export type SpaceTopic = Static<typeof SpaceTopicSchema>

export const SpaceTopicWithRepliesSchema = Type.Object(
  {
    replies: Type.Optional(
      Type.Array(SpaceReplySchema, { description: 'A List holding the replies for a topic' }),
    ),
    topic: Type.Optional(SpaceTopicSchema),
  },
  { ref: 'SpaceTopicWithReplies' },
)

export type SpaceTopicWithReplies = Static<typeof SpaceTopicWithRepliesSchema>

export const SpacesSearchTermSchema = Type.Object(
  {
    endTime: Type.Optional(Type.Any({ description: 'The end time' })),
    scope: Type.Optional(Type.String({ description: 'The scope of the search' })),
    searchTerm: Type.Optional(Type.String({ description: 'The search term' })),
    startTime: Type.Optional(Type.Any({ description: 'The start time' })),
  },
  { ref: 'SpacesSearchTerm' },
)

export type SpacesSearchTerm = Static<typeof SpacesSearchTermSchema>

export const SpacesSearchTermResultSchema = Type.Object(
  {
    resList: Type.Optional(
      Type.Array(SpacesSearchTermSchema, { description: 'A list of space search terms.' }),
    ),
  },
  { ref: 'SpacesSearchTermResult' },
)

export type SpacesSearchTermResult = Static<typeof SpacesSearchTermResultSchema>

export const StringSchema = Type.Object(
  { CASE_INSENSITIVE_ORDER: Type.Optional(Type.Any()) },
  { ref: 'String' },
)

export type String = Static<typeof StringSchema>

export const SupportInfoSchema = Type.Object(
  {
    supportEmailAddress: Type.Optional(
      Type.String({ description: 'The email address of the support' }),
    ),
    supportType: Type.Optional(Type.Any({ description: 'The type of support (a number)' })),
  },
  { ref: 'SupportInfo' },
)

export type SupportInfo = Static<typeof SupportInfoSchema>

export const UserEmailAddressSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'the email address' })),
    type: Type.Optional(Type.String({ description: 'the type of the email address' })),
  },
  { ref: 'UserEmailAddress' },
)

export type UserEmailAddress = Static<typeof UserEmailAddressSchema>

export const UserPhoneNumberSchema = Type.Object(
  {
    phoneNumber: Type.Optional(Type.String({ description: 'the phone number' })),
    type: Type.Optional(Type.String({ description: 'the type of the phone number' })),
  },
  { ref: 'UserPhoneNumber' },
)

export type UserPhoneNumber = Static<typeof UserPhoneNumberSchema>

export const UserSchema = Type.Object(
  {
    avatar: Type.Optional(Type.String({ description: 'The URL of the small avatar picture.' })),
    avatarLarge: Type.Optional(
      Type.String({ description: 'The URL of the large avatar picture.' }),
    ),
    company: Type.Optional(Type.String({ description: "The name of the user's company" })),
    department: Type.Optional(Type.String({ description: 'missing documentation' })),
    displayName: Type.Optional(Type.String({ description: "The user's display name" })),
    emailAddress: Type.Optional(
      Type.String({ description: 'The primary email address of the user' }),
    ),
    emailAddresses: Type.Optional(
      Type.Array(UserEmailAddressSchema, { description: 'additional email addresses of the user' }),
    ),
    firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
    jobTitle: Type.Optional(Type.String({ description: 'The job title of the user' })),
    lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the user. (E.g. en-US, de-DE)' }),
    ),
    phoneNumber: Type.Optional(
      Type.String({ description: 'provisioned phone number of the user' }),
    ),
    phoneNumbers: Type.Optional(
      Type.Array(UserPhoneNumberSchema, { description: 'additional phone numbers of the user' }),
    ),
    primaryTenantId: Type.Optional(Type.String({ description: 'The primary tenant id' })),
    secondaryEmailAddress: Type.Optional(
      Type.String({ description: 'The secondary email address' }),
    ),
    secondaryTenantId: Type.Optional(Type.String({ description: 'The secondary tenant id' })),
    userId: Type.Optional(Type.String({ description: 'The ID of the user' })),
    userState: Type.Optional(Type.String({ description: 'The state of the user, e.g. deleted' })),
    userType: Type.Optional(Type.String({ description: 'the type of the user' })),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const V2DistributedClientInfoSchema = Type.Object(
  {
    clientId: Type.Optional(Type.String({ description: 'The client id' })),
    clientVersion: Type.Optional(Type.String({ description: 'The version of the client' })),
    deviceSubtype: Type.Optional(Type.String({ description: 'The device sub type' })),
    deviceType: Type.Optional(Type.String({ description: 'The devicetype' })),
    hardwareModel: Type.Optional(Type.String({ description: 'The hardware model' })),
    homeNode: Type.Optional(Type.String({ description: 'The home node name' })),
    manufacturer: Type.Optional(Type.String({ description: 'The manufacturer' })),
    osVersion: Type.Optional(Type.String({ description: 'The version of the operating system' })),
    userId: Type.Optional(Type.String({ description: 'The user id' })),
  },
  { ref: 'V2DistributedClientInfo' },
)

export type V2DistributedClientInfo = Static<typeof V2DistributedClientInfoSchema>

export const WebHookSchema = Type.Object(
  {
    creationTime: Type.Optional(
      Type.Number({
        description:
          'The time when this WebHook was created. This does not necessary mean the time when an manifest file was created.',
      }),
    ),
    filter: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An optional list of filter parameters for this webhook.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The unique identifier for this webhook. Can be used later to unregister the webhook.',
      }),
    ),
    subscriptionIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The optional list of userids for which this webhook is subscribed, i.e. presence events for the user are forwarded to the WebHook callback URL.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'The type of a WebHook. This can either be MANUAL or EXTENSION. While manual WebHooks are only temporary and for development only use, permanent ones (EXTENSION) will bemanaged by the system.',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'The callback URL of this webhook.' })),
    userId: Type.Optional(
      Type.String({
        description:
          'The user ID for which this webhook is subscribed, i.e. events for this user are forwarded to the WebHook callback URL.',
      }),
    ),
  },
  { ref: 'WebHook' },
)

export type WebHook = Static<typeof WebHookSchema>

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
        toStandardSchemaV1(
          Type.Object({
            participants: Type.Array(Type.String({ maxLength: 6500 }), {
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
