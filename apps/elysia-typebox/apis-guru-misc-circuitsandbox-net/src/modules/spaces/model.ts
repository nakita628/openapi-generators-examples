import { t, type UnwrapSchema } from 'elysia'
import {
  AddParticipantsSearchResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantsSearchResultLargeSchema,
  SpacePinnedTopicSchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
} from '../../components/schemas'

export const SpacesModel = {
  getSpacesQuery: t.Object({
    timestamp: t.Optional(t.Date()),
    numberOfResults: t.Optional(t.Number({ format: 'int32', minimum: 0, maximum: 255 })),
  }),
  createSpaceBody: t.Object({
    accessModeType: t.UnionEnum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL'], {
      description: 'Access mode',
      default: 'INTERNAL_ONLY',
    }),
    description: t.Optional(t.String({ maxLength: 2048, description: 'description of the space' })),
    largePictureBase64: t.Optional(t.String({ maxLength: 256000, description: 'large picture' })),
    name: t.String({ maxLength: 2048, description: 'name of the space' }),
    role: t.UnionEnum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'], {
      description: 'role',
      default: 'AUTHOR',
    }),
    smallPictureBase64: t.Optional(t.String({ maxLength: 256000, description: 'small picture' })),
    status: t.UnionEnum(['ENABLED', 'DISABLED'], { description: 'status', default: 'ENABLED' }),
    tags: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'tags of the space' }),
    ),
    type: t.UnionEnum(['OPEN', 'CLOSED', 'SECRET'], { description: 'type', default: 'SECRET' }),
  }),
  getDirectoryQuery: t.Object({
    sortBy: t.UnionEnum(['LAST_CONTENT', 'NAME', 'NUMBER_OF_USERS', 'CREATION_DATE'], {
      default: 'LAST_CONTENT',
    }),
    sortOrder: t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: 'ASCENDING' }),
    filter: t.UnionEnum(['NONE', 'JOINED', 'REQUESTED', 'OPEN', 'CLOSED', 'NOT_JOINED_REQUESTED'], {
      default: 'NONE',
    }),
    query: t.Optional(t.String({ maxLength: 2048 })),
    pagePointer: t.Optional(t.String({ maxLength: 2048 })),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  existsSpaceNameParams: t.Object({ name: t.String({ maxLength: 2048 }) }),
  flagSpaceItemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  getFlaggedItemsQuery: t.Object({
    searchDirection: t.UnionEnum(['BEFORE', 'AFTER'], { default: 'BEFORE' }),
    timestamp: t.Date(),
    searchPointer: t.Optional(t.String({ maxLength: 2048 })),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  getSpacesByIdsQuery: t.Object({ ids: t.Array(t.String({ maxLength: 2048 })) }),
  deleteSpaceItemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  likeSpaceItemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  getLikesParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  getLikesQuery: t.Object({
    searchPointer: t.Optional(t.String({ maxLength: 2048 })),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  addRecentSpaceSearchBody: t.Object({
    endTime: t.Optional(t.Date({ description: 'The end time.' })),
    scope: t.UnionEnum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE'], {
      description: 'The scope of the search.',
      default: undefined,
    }),
    searchTerm: t.String({ maxLength: 2048, description: 'The term to search for.' }),
    startTime: t.Optional(t.Date({ description: 'The start time.' })),
  }),
  cancelSpaceSearchParams: t.Object({ searchId: t.String({ maxLength: 2048 }) }),
  startBasicSpacesSearchQuery: t.Object({
    scope: t.UnionEnum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE'], {
      default: undefined,
    }),
    searchTerm: t.String({ maxLength: 2048 }),
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
    prioritySpaces: t.Optional(t.Array(t.String({ maxLength: 2048 }))),
  }),
  startDetailedSpaceSearchQuery: t.Object({
    scope: t.UnionEnum(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE'], {
      default: undefined,
    }),
    searchTerm: t.String({ maxLength: 2048 }),
    startTime: t.Optional(t.Date()),
    endTime: t.Optional(t.Date()),
    spaceId: t.String({ maxLength: 2048 }),
    searchId: t.Optional(t.String({ maxLength: 2048 })),
  }),
  startDetailedSpaceSearchResponse200: t.Array(SpaceSearchResultDetailedBackSchema),
  updateTopicTagsParams: t.Object({ topicId: t.String({ maxLength: 2048 }) }),
  updateTopicTagsBody: t.Object({
    tags: t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'The tags to update' }),
  }),
  unflagSpaceItemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  unlikeSpaceItemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  updateSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  updateSpaceBody: t.Object({
    accessModeType: t.Optional(
      t.UnionEnum(['INTERNAL_ONLY', 'INTERNAL_EXTERNAL', 'NO_CHANGE'], {
        description: 'Access mode',
        default: 'NO_CHANGE',
      }),
    ),
    description: t.Optional(t.String({ maxLength: 2048, description: 'description of the space' })),
    largePictureBase64: t.Optional(t.String({ maxLength: 256000, description: 'large picture' })),
    name: t.Optional(t.String({ maxLength: 2048, description: 'name of the space' })),
    ownerId: t.Optional(t.String({ maxLength: 2048, description: 'ownerid of the space' })),
    role: t.Optional(
      t.UnionEnum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER', 'NO_CHANGE'], {
        description: 'role',
        default: 'NO_CHANGE',
      }),
    ),
    smallPictureBase64: t.Optional(t.String({ maxLength: 256000, description: 'small picture' })),
    status: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], { description: 'status', default: 'ENABLED' }),
    ),
    tags: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'tags of the space' }),
    ),
    type: t.Optional(
      t.UnionEnum(['OPEN', 'CLOSED', 'SECRET', 'NO_CHANGE'], {
        description: 'type',
        default: 'NO_CHANGE',
      }),
    ),
  }),
  deleteSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  joinSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  assignLabelsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  assignLabelsBody: t.Object({
    labels: t.ArrayQuery(t.String({ maxLength: 2048 }), {
      description: 'The labels to assign to the space',
    }),
  }),
  assignLabelsResponse200: t.Array(LabelIdsSchema),
  unassignLabelsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  unassignLabelsBody: t.Object({
    labelIds: t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'missing documentation' }),
  }),
  unassignLabelsResponse200: t.Array(LabelIdsSchema),
  leaveSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  addParticipantsToSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  addParticipantsToSpaceBody: t.Object({
    role: t.UnionEnum(['DEFAULT', 'MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'], {
      description: 'The name of the role of the participant',
      default: 'DEFAULT',
    }),
    userId: t.ArrayQuery(t.String({ maxLength: 2048 }), {
      description: 'The user id of the participant',
    }),
  }),
  addParticipantsToSpaceResponse200: t.Array(ParticipantAddResultSchema),
  v2RemoveParticipantsFromSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  v2RemoveParticipantsFromSpaceBody: t.Object({
    userIds: t.ArrayQuery(t.String({ maxLength: 2048 }), {
      description: 'The ids of the participants to remove ',
    }),
  }),
  getSpaceParticipantsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  getSpaceParticipantsQuery: t.Object({
    sortBy: t.UnionEnum(['DISPLAY_NAME', 'NAME', 'FIRST_NAME'], { default: 'NAME' }),
    sortOrder: t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: 'ASCENDING' }),
    filterType: t.UnionEnum(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE'], { default: undefined }),
    filterValue: t.Optional(t.String({ maxLength: 2048 })),
    query: t.Optional(t.String({ maxLength: 2048 })),
    searchPointer: t.Optional(t.String({ maxLength: 2048 })),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  getPendingParticipantsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  getPendingParticipantsQuery: t.Object({
    searchPointer: t.Optional(t.String({ maxLength: 2048 })),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  getPinnedTopicsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  getPinnedTopicsResponse200: t.Array(SpacePinnedTopicSchema),
  searchParticipantsToAddParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  searchParticipantsToAddQuery: t.Object({ query: t.String({ maxLength: 2048 }) }),
  searchParticipantsToAddResponse200: t.Array(AddParticipantsSearchResultSchema),
  searchSpaceParticipantsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  searchSpaceParticipantsQuery: t.Object({ query: t.String({ maxLength: 2048 }) }),
  searchSpaceParticipantsResponse200: t.Array(ParticipantsSearchResultLargeSchema),
  updateReadTimestampParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  updateReadTimestampBody: t.Object({ timestamp: t.Date({ description: 'The new timestamp' }) }),
  updateParticipantInSpaceParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  updateParticipantInSpaceBody: t.Object({
    role: t.UnionEnum(['MODERATOR', 'AUTHOR', 'PARTICIPANT', 'READER'], {
      description: 'updated role of participant',
      default: undefined,
    }),
    userId: t.String({ maxLength: 2048, description: 'The id of the participant to update' }),
  }),
  getParticipantsImportDataParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  requestSpaceAccesParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  requestSpaceAccesBody: t.Object({
    reason: t.Optional(
      t.String({ maxLength: 2048, description: 'Reason why the Access has been requested' }),
    ),
  }),
  denySpaceAccesParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    participantId: t.String({ maxLength: 2048 }),
  }),
  denySpaceAccesBody: t.Object({
    reason: t.Optional(
      t.String({ maxLength: 2048, description: 'Reason why the request has been denied' }),
    ),
  }),
  grantSpaceAccesParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    participantId: t.String({ maxLength: 2048 }),
  }),
  createSpaceTopicParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  createSpaceTopicBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), { description: 'the attached files' }),
    ),
    complex: t.Optional(t.BooleanString({ description: 'complex or not' })),
    content: t.Optional(t.String({ maxLength: 200000, description: 'The content of this topic' })),
    contentTags: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'the content tags' }),
    ),
    formMetaData: t.Optional(t.String({ maxLength: 2048, description: 'The formMetaData' })),
    mentionedUser: t.Optional(
      t.String({ maxLength: 2048, description: 'A list of mentioned users' }),
    ),
    subject: t.String({ maxLength: 2048, description: 'The subject of the topic' }),
    tags: t.Optional(t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'the tags' })),
  }),
  v2GetTopicWithRepliesParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    topicId: t.String({ maxLength: 2048 }),
  }),
  v2GetTopicWithRepliesQuery: t.Object({
    numberOfReplies: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  updateSpaceTopicParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    topicId: t.String({ maxLength: 2048 }),
  }),
  updateSpaceTopicBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), { description: 'the attached files' }),
    ),
    complex: t.Optional(t.BooleanString({ description: 'complex or not' })),
    content: t.Optional(t.String({ maxLength: 200000, description: 'content of the topic' })),
    contentTags: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'the content tags' }),
    ),
    formMetaData: t.Optional(t.String({ maxLength: 2048, description: 'formMetaData to update' })),
    mentionedUsers: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'the updated mentioned users' }),
    ),
    subject: t.Optional(t.String({ maxLength: 2048, description: 'the subject of the topic' })),
    tags: t.Optional(t.ArrayQuery(t.String({ maxLength: 2048 }), { description: 'the tags' })),
  }),
  getSpaceRepliesParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    topicId: t.String({ maxLength: 2048 }),
  }),
  getSpaceRepliesQuery: t.Object({
    searchDirection: t.UnionEnum(['BEFORE', 'AFTER'], { default: 'BEFORE' }),
    timestamp: t.Optional(t.Date()),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  createReplyParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    topicId: t.String({ maxLength: 2048 }),
  }),
  createReplyBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), { description: 'the attached files' }),
    ),
    complex: t.Optional(t.BooleanString({ description: 'complex or not' })),
    content: t.Optional(t.String({ maxLength: 200000, description: 'Content of the reply' })),
    formMetaData: t.Optional(
      t.String({ maxLength: 2048, description: 'formMetaData used in the reply' }),
    ),
    mentionedUser: t.Optional(
      t.String({ maxLength: 2048, description: 'the user mentioned in the reply' }),
    ),
  }),
  updateSpaceReplyParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    topicId: t.String({ maxLength: 2048 }),
    replyId: t.String({ maxLength: 2048 }),
  }),
  updateSpaceReplyBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), { description: 'the attached files' }),
    ),
    complex: t.Optional(t.BooleanString({ description: 'complex or not' })),
    content: t.Optional(t.String({ maxLength: 200000, description: 'the content of the reply' })),
    formMetaData: t.Optional(
      t.String({ maxLength: 2048, description: 'formMetaData of the reply' }),
    ),
    mentionedUsers: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), {
        description: 'the mentioned users in the reply',
      }),
    ),
  }),
  getSpaceTopicsParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  getSpaceTopicsQuery: t.Object({
    searchDirection: t.UnionEnum(['BEFORE', 'AFTER'], { default: 'BEFORE' }),
    timestamp: t.Optional(t.Date()),
    numberOfResults: t.Optional(
      t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 25 }),
    ),
  }),
  getSpaceTopicsResponse200: t.Array(SpaceTopicSchema),
  v2UpdateWelcomeBoxContentParams: t.Object({
    spaceId: t.String({ maxLength: 2048 }),
    content: t.String({ maxLength: 2048 }),
  }),
  v2UpdateWelcomeBoxContentBody: t.Object({
    displayWelcomeBox: t.Optional(
      t.BooleanString({ description: 'True, false, default:false', default: false }),
    ),
  }),
  pinTopicParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
  pinTopicBody: t.Object({
    position: t.Numeric({
      format: 'int32',
      minimum: 0,
      maximum: 255,
      description: 'The position to pin to',
    }),
  }),
  unpinTopicParams: t.Object({ spaceId: t.String({ maxLength: 2048 }) }),
} as const

export type SpacesModel = { [k in keyof typeof SpacesModel]: UnwrapSchema<(typeof SpacesModel)[k]> }
