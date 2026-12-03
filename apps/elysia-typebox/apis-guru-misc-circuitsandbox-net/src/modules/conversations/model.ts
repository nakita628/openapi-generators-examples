import { t, type UnwrapSchema } from 'elysia'
import {
  ConversationSchema,
  ConversationDetailsSchema,
  ConversationItemSchema,
  ConversationParticipantsListSchema,
  PinnedTopicSchema,
} from '../../components/schemas'

export const ConversationsModel = {
  getConversationsQuery: t.Object({
    modTime: t.Optional(t.Date()),
    direction: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: 'BEFORE' })),
    results: t.Optional(t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  getConversationsResponse200: t.Array(ConversationSchema),
  getConversationsByIdQuery: t.Object({ convIds: t.Array(t.String({ maxLength: 2048 })) }),
  getConversationsByIdResponse200: t.Array(ConversationSchema),
  getCommunityConversationsQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(['ALPHABETICALLY', 'RECENT_ACTIVITY', 'POPULARITY'], {
        default: 'ALPHABETICALLY',
      }),
    ),
    order: t.Optional(t.UnionEnum(['ASCENDING', 'DESCENDING'], { default: 'ASCENDING' })),
    includeOwn: t.Optional(t.Boolean({ default: false })),
    startIndex: t.Optional(t.Number({ format: 'int32', minimum: 0, maximum: 255, default: 0 })),
    results: t.Optional(t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  getCommunityConversationsResponse200: t.Array(ConversationSchema),
  createCommunityConversationBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 2048,
        description: 'An optional description for the community conversation',
      }),
    ),
    participants: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 2048 }), {
        description:
          'list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
      }),
    ),
    topic: t.String({
      maxLength: 2048,
      description:
        'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
    }),
  }),
  updateConversationCommunityParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  updateConversationCommunityBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 2048,
        description: 'An optional description for the community conversation',
      }),
    ),
    topic: t.Optional(
      t.String({
        maxLength: 2048,
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      }),
    ),
  }),
  joinCommunityConversationParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addParticipantCommunityParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addParticipantCommunityBody: t.Object({
    participants: t.ArrayQuery(t.String({ maxLength: 6500 }), {
      description:
        'The IDs or the unique email addresses of the Circuit users that should to be added.',
    }),
  }),
  removeParticipantCommunityParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  removeParticipantCommunityQuery: t.Object({
    participants: t.Array(t.String({ maxLength: 6500 })),
  }),
  getJoinDetailsMultipleQuery: t.Object({ convIds: t.Array(t.String({ maxLength: 2048 })) }),
  getJoinDetailsMultipleResponse200: t.Array(ConversationDetailsSchema),
  getDirectConversationQuery: t.Object({ participant: t.String({ maxLength: 2048 }) }),
  createDirectConversationBody: t.Object({
    participant: t.String({
      maxLength: 2048,
      description:
        'The participant that will be part of this conversation together with the creator, specified by the Circuit user ID or the unique email address',
    }),
  }),
  createGroupConversationBody: t.Object({
    participants: t.ArrayQuery(t.String({ maxLength: 2048 }), {
      description:
        'A list of participants that will be part of this conversation, specified by the Circuit user ID or the unique email address. At least one participant needs to be added',
    }),
    topic: t.Optional(
      t.String({
        maxLength: 2048,
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      }),
    ),
  }),
  updateConversationGroupParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  updateConversationGroupBody: t.Object({
    topic: t.Optional(
      t.String({
        maxLength: 2048,
        description:
          'An optional topic of the conversation. If not set the Circuit client will render the names of the participants as topic of the conversation (the first 4 names will be used)',
      }),
    ),
  }),
  addParticipantGroupParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addParticipantGroupBody: t.Object({
    participants: t.ArrayQuery(t.String({ maxLength: 6500 }), {
      description:
        'The IDs or the unique email addresses of the Circuit users that should to be added.',
    }),
  }),
  removeParticipantGroupParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  removeParticipantGroupQuery: t.Object({ participants: t.Array(t.String({ maxLength: 6500 })) }),
  getConversationsByLabelParams: t.Object({ labelId: t.String({ maxLength: 2048 }) }),
  getConversationsByLabelQuery: t.Object({
    nextPagePointer: t.Optional(t.String({ maxLength: 2048 })),
    pageSize: t.Optional(t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  getSingleConversationtemParams: t.Object({ itemId: t.String({ maxLength: 2048 }) }),
  moderateConversationParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  resolveInvitationTokenQuery: t.Object({ token: t.String({ maxLength: 2048 }) }),
  searchConversationsQuery: t.Object({
    term: t.String({ maxLength: 2048 }),
    includeItemIds: t.Optional(t.Boolean({ default: false })),
    scope: t.Optional(
      t.UnionEnum(
        [
          'FILES',
          'PEOPLE',
          'MEMBERS',
          'MESSAGES',
          'SENTBY',
          'ALL',
          'CONVERSATIONS',
          'LABEL',
          'FILTER',
        ],
        { default: 'ALL' },
      ),
    ),
  }),
  unmoderateConversationParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getConversationbyIdParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  archiveConversationParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  undoArchiveConversationParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getJoinDetailsParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addFavoriteParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  deleteFavoriteParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getConversationItemsParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getConversationItemsQuery: t.Object({
    modTime: t.Optional(t.Date()),
    direction: t.Optional(t.UnionEnum(['BEFORE', 'AFTER'], { default: 'BEFORE' })),
    results: t.Optional(t.Number({ format: 'int32', minimum: 1, maximum: 100, default: 25 })),
  }),
  getConversationItemsResponse200: t.Array(ConversationItemSchema),
  assignLabelParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  assignLabelBody: t.Object({
    label: t.String({ maxLength: 2048, description: 'The actual label ' }),
  }),
  unassignLabelParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    labelId: t.String({ maxLength: 2048 }),
  }),
  addTextItemParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addTextItemBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), {
        description: 'A comma separated list of attachment IDs from the file API.',
      }),
    ),
    content: t.Optional(
      t.String({
        maxLength: 16384,
        description: 'The actual content of the item, is mandatory unless an attachment is added',
      }),
    ),
    formMetaData: t.Optional(
      t.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
    ),
    subject: t.Optional(
      t.String({ maxLength: 255, description: 'The subject (headline) of the new text item' }),
    ),
  }),
  getFlagItemParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getFlagItemResponse200: t.Array(ConversationItemSchema),
  updateTextItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  updateTextItemBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 16000 }), {
        description: 'A comma separated list of attachment IDs from the file API.',
      }),
    ),
    content: t.Optional(
      t.String({ maxLength: 16384, description: 'The actual content of the item' }),
    ),
    formMetaData: t.Optional(
      t.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
    ),
    subject: t.Optional(
      t.String({ maxLength: 255, description: 'The subject (headline) of the new text item' }),
    ),
  }),
  addTextItemWithParentParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  addTextItemWithParentBody: t.Object({
    attachments: t.Optional(
      t.ArrayQuery(t.String({ maxLength: 4096 }), {
        description: 'A comma separated list of attachment IDs from the file API.',
      }),
    ),
    content: t.Optional(
      t.String({ maxLength: 16384, description: 'The actual content of the item' }),
    ),
    formMetaData: t.Optional(
      t.String({ maxLength: 32768, description: 'The form meta data of the new text item' }),
    ),
    subject: t.Optional(
      t.String({ maxLength: 255, description: 'The subject (headline) of the new text item' }),
    ),
  }),
  deleteTextItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  flagItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  flagItemBody: t.Object({
    itemCreationTime: t.Optional(
      t.String({ maxLength: 2048, description: 'The time when the item was created' }),
    ),
    parentId: t.Optional(t.String({ maxLength: 2048, description: "The ID of the item's parent" })),
  }),
  unFlagItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  likeItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  unlikeItemParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  addModeratorsParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  addModeratorsBody: t.Object({
    moderators: t.ArrayQuery(t.String({ maxLength: 6500 }), {
      description: 'The list of moderator ids to add ',
    }),
  }),
  removeModeratorsParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  removeModeratorsBody: t.Object({
    moderators: t.ArrayQuery(t.String({ maxLength: 6500 }), {
      description: 'The list of moderator ids to remove',
    }),
  }),
  getParticipantsByConvIdParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getParticipantsByConvIdQuery: t.Object({
    pageSize: t.Number({ format: 'int32', minimum: 1, maximum: 25 }),
    name: t.Optional(t.String({ maxLength: 2048 })),
    type: t.Optional(
      t.UnionEnum(['REGULAR', 'MODERATOR', 'GUEST', 'FORMER', 'BOT'], { default: 'REGULAR' }),
    ),
    searchPointer: t.Optional(t.String({ maxLength: 2048 })),
  }),
  getParticipantsByConvIdResponse200: t.Array(ConversationParticipantsListSchema),
  getPinnedConversationsParams: t.Object({ convId: t.String({ maxLength: 2048 }) }),
  getPinnedConversationsResponse200: t.Array(PinnedTopicSchema),
  pinAConversationParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
  unPinAConversationParams: t.Object({
    convId: t.String({ maxLength: 2048 }),
    itemId: t.String({ maxLength: 2048 }),
  }),
} as const

export type ConversationsModel = {
  [k in keyof typeof ConversationsModel]: UnwrapSchema<(typeof ConversationsModel)[k]>
}
