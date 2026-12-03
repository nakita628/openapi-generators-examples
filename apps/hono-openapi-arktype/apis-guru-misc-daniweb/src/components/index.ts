import { resolver } from 'hono-openapi'
import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ApiPaginationSchema = type({
  'limit?': 'number',
  'offset?': 'number',
  'total_records?': 'number',
}).configure({ ref: 'Api-pagination' })

export type ApiPagination = typeof ApiPaginationSchema.infer

export const AppSchema = type({
  'about?': type({
    'description?': 'string',
    'name?': 'string',
    'website?': type({ 'thumbshot?': 'string', 'url?': 'string.url' }),
  }),
  id: 'number',
  'legal?': type({ 'privacy_url?': 'string.url', 'tos_url?': 'string.url' }),
}).configure({ ref: 'App' })

export type App = typeof AppSchema.infer

export const BubbleSchema = type({ 'about?': type({ 'name?': 'string' }), id: 'number' }).configure(
  { ref: 'Bubble' },
)

export type Bubble = typeof BubbleSchema.infer

export const MemberSchema = type({
  id: 'number',
  'identity?': type({
    'avatar_uri?': 'string.url',
    'badge?': 'string',
    'profile_url?': 'string.url',
    'username?': 'string',
  }),
  'location?': type({ 'free_form?': 'string' }),
  'personal?': type({
    'about_me?': 'string',
    'birthday?': 'string',
    'interests?': 'string',
    'pc_specs?': 'string',
  }),
  'signature?': type({ 'parsed?': 'string', 'raw?': 'string' }),
  'stats?': type({
    'answered_count?': 'number',
    'endorsements_count?': 'number',
    'posts_count?': 'number',
    'reputation_count?': 'number',
  }),
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const UserSchema = type({
  'business_card?': type({
    'company_name?': 'string',
    'company_size?': 'string',
    'headline?': 'string',
    'industry?': 'string',
    'interest_tags?': 'string[]',
    'job_position?': 'string',
    'summary?': 'string',
    'website?': type({ 'thumbshot_uri?': 'string.url', 'url?': 'string.url' }),
  }),
  'community_persona?': MemberSchema,
  id: 'number',
  'profile?': type({ 'first_name?': 'string', 'last_name?': 'string' }),
  'usage?': type({
    'available_status?': 'boolean',
    'joined_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_activity_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'online_status?': 'boolean',
  }),
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const ConversationSchema = scope({
  UserSchema: UserSchema,
  MessageSchema: {
    'author?': 'UserSchema',
    'conversation?': 'ConversationSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  ConversationSchema: {
    'first_message?': {
      'author?': 'UserSchema',
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'MessageSchema',
    'user_a?': 'UserSchema',
    'user_b?': 'UserSchema',
  },
})
  .export()
  .ConversationSchema.configure({ ref: 'Conversation' })

export type Conversation = typeof ConversationSchema.infer

export const MessageSchema = scope({
  UserSchema: UserSchema,
  MessageSchema: {
    'author?': 'UserSchema',
    'conversation?': 'ConversationSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
  ConversationSchema: {
    'first_message?': {
      'author?': 'UserSchema',
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'MessageSchema',
    'user_a?': 'UserSchema',
    'user_b?': 'UserSchema',
  },
})
  .export()
  .MessageSchema.configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const EndpointDeleteGroupsIDMembershipsSchema = type({ 'success?': 'boolean' }).configure({
  ref: 'Endpoint-delete-groups-ID-memberships',
})

export type EndpointDeleteGroupsIDMemberships = typeof EndpointDeleteGroupsIDMembershipsSchema.infer

export const GroupMessageSchema = scope({
  UserSchema: UserSchema,
  GroupSchema: {
    'first_message?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'GroupMessageSchema',
    'member_count?': 'number',
    'owner?': 'UserSchema',
    'properties?': {
      'description?': 'string',
      'name?': 'string',
      'privacy?': 'string',
      'slug?': 'string',
    },
  },
  GroupMessageSchema: {
    'author?': 'UserSchema',
    'group?': 'GroupSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'moderated?': { 'deleted_status?': 'boolean' },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
})
  .export()
  .GroupMessageSchema.configure({ ref: 'Group_message' })

export type GroupMessage = typeof GroupMessageSchema.infer

export const GroupSchema = scope({
  UserSchema: UserSchema,
  GroupSchema: {
    'first_message?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    },
    id: 'number',
    'latest_message?': 'GroupMessageSchema',
    'member_count?': 'number',
    'owner?': 'UserSchema',
    'properties?': {
      'description?': 'string',
      'name?': 'string',
      'privacy?': 'string',
      'slug?': 'string',
    },
  },
  GroupMessageSchema: {
    'author?': 'UserSchema',
    'group?': 'GroupSchema',
    id: 'number',
    'last_seen?': {
      'timestamp?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'user?': 'UserSchema',
    },
    'moderated?': { 'deleted_status?': 'boolean' },
    'text?': { 'parsed?': 'string' },
    'timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  },
})
  .export()
  .GroupSchema.configure({ ref: 'Group' })

export type Group = typeof GroupSchema.infer

export const EndpointDeleteGroupsMessagesIDSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'status?': 'boolean',
}).configure({ ref: 'Endpoint-delete-groups-messages-ID' })

export type EndpointDeleteGroupsMessagesID = typeof EndpointDeleteGroupsMessagesIDSchema.infer

export const EndpointDeletePositionsIDSchema = type({ 'success?': 'boolean' }).configure({
  ref: 'Endpoint-delete-positions-ID',
})

export type EndpointDeletePositionsID = typeof EndpointDeletePositionsIDSchema.infer

export const EndpointDeleteWebhooksIDSchema = type({ 'success?': 'boolean' }).configure({
  ref: 'Endpoint-delete-webhooks-ID',
})

export type EndpointDeleteWebhooksID = typeof EndpointDeleteWebhooksIDSchema.infer

export const EndpointGetAppsSchema = type({
  'data?': type(AppSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-apps' })

export type EndpointGetApps = typeof EndpointGetAppsSchema.infer

export const EndpointGetAppsIDSchema = type({ 'data?': type(AppSchema).array() }).configure({
  ref: 'Endpoint-get-apps-ID',
})

export type EndpointGetAppsID = typeof EndpointGetAppsIDSchema.infer

export const EndpointGetAudiencesSchema = type({
  'data?': type(BubbleSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-audiences' })

export type EndpointGetAudiences = typeof EndpointGetAudiencesSchema.infer

export const EndpointGetAudiencesIDSchema = type({ 'data?': type(BubbleSchema).array() }).configure(
  { ref: 'Endpoint-get-audiences-ID' },
)

export type EndpointGetAudiencesID = typeof EndpointGetAudiencesIDSchema.infer

export const EndpointGetAutocompletesSchema = type({
  'data?': type({
    'conversations?': 'string[]',
    'locations?': 'string[]',
    'matches?': 'string[]',
    'people?': 'string[]',
  }),
}).configure({ ref: 'Endpoint-get-autocompletes' })

export type EndpointGetAutocompletes = typeof EndpointGetAutocompletesSchema.infer

export const EndpointGetConversationsIDSchema = type({
  'data?': type(ConversationSchema).array(),
}).configure({ ref: 'Endpoint-get-conversations-ID' })

export type EndpointGetConversationsID = typeof EndpointGetConversationsIDSchema.infer

export const EndpointGetConversationsIDMessagesSchema = type({
  'data?': type(MessageSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-conversations-ID-messages' })

export type EndpointGetConversationsIDMessages =
  typeof EndpointGetConversationsIDMessagesSchema.infer

export const EndpointGetConversationsIDStatusesSchema = type({
  'data?': type(
    type({
      'archived_status?': 'boolean',
      'bubbled?': type({ 'latest_message?': MessageSchema }),
      'conversation?': ConversationSchema,
      'earliest_unseen_message?': MessageSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
}).configure({ ref: 'Endpoint-get-conversations-ID-statuses' })

export type EndpointGetConversationsIDStatuses =
  typeof EndpointGetConversationsIDStatusesSchema.infer

export const EndpointGetConversationsStatusesSchema = type({
  'data?': type(
    type({
      'archived_status?': 'boolean',
      'bubbled?': type({ 'latest_message?': MessageSchema }),
      'conversation?': ConversationSchema,
      'earliest_unseen_message?': MessageSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-conversations-statuses' })

export type EndpointGetConversationsStatuses = typeof EndpointGetConversationsStatusesSchema.infer

export const EndpointGetGroupsSchema = type({
  'data?': type(GroupSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-groups' })

export type EndpointGetGroups = typeof EndpointGetGroupsSchema.infer

export const EndpointGetGroupsIDSchema = type({ 'data?': type(GroupSchema).array() }).configure({
  ref: 'Endpoint-get-groups-ID',
})

export type EndpointGetGroupsID = typeof EndpointGetGroupsIDSchema.infer

export const EndpointGetGroupsIDMembershipsSchema = type({
  'data?': type(
    type({
      'group?': GroupSchema,
      'member?': UserSchema,
      'privileges?': type({ 'moderator?': 'boolean', 'owner?': 'boolean' }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-groups-ID-memberships' })

export type EndpointGetGroupsIDMemberships = typeof EndpointGetGroupsIDMembershipsSchema.infer

export const EndpointGetGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-groups-ID-messages' })

export type EndpointGetGroupsIDMessages = typeof EndpointGetGroupsIDMessagesSchema.infer

export const EndpointGetGroupsIDStatusesSchema = type({
  'data?': type(
    type({
      'earliest_unseen_message?': GroupMessageSchema,
      'group?': GroupSchema,
      'membership_status?': 'boolean',
      'new_message_count?': 'number',
    }),
  ).array(),
}).configure({ ref: 'Endpoint-get-groups-ID-statuses' })

export type EndpointGetGroupsIDStatuses = typeof EndpointGetGroupsIDStatusesSchema.infer

export const EndpointGetGroupsMessagesIDSchema = type({
  'data?': type(GroupMessageSchema).array(),
}).configure({ ref: 'Endpoint-get-groups-messages-ID' })

export type EndpointGetGroupsMessagesID = typeof EndpointGetGroupsMessagesIDSchema.infer

export const GroupMessageDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'message?': GroupMessageSchema,
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
}).configure({ ref: 'Group_message_data' })

export type GroupMessageData = typeof GroupMessageDataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataSchema = type({
  'data?': type(GroupMessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-groups-messages-ID-metadata' })

export type EndpointGetGroupsMessagesIDMetadata =
  typeof EndpointGetGroupsMessagesIDMetadataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
}).configure({ ref: 'Endpoint-get-groups-messages-ID-metadata-collections' })

export type EndpointGetGroupsMessagesIDMetadataCollections =
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema.infer

export const EndpointGetGroupsStatusesSchema = type({
  'data?': type(
    type({
      'earliest_unseen_message?': GroupMessageSchema,
      'group?': GroupSchema,
      'new_message_count?': 'number',
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-groups-statuses' })

export type EndpointGetGroupsStatuses = typeof EndpointGetGroupsStatusesSchema.infer

export const EndpointGetIndustriesSchema = type({ 'data?': 'string[]' }).configure({
  ref: 'Endpoint-get-industries',
})

export type EndpointGetIndustries = typeof EndpointGetIndustriesSchema.infer

export const EndpointGetMarkdownEmoticonsSchema = type({
  'data?': type(type({ 'alt?': 'string', 'emoticon?': 'string', 'image?': 'string' })).array(),
}).configure({ ref: 'Endpoint-get-markdown-emoticons' })

export type EndpointGetMarkdownEmoticons = typeof EndpointGetMarkdownEmoticonsSchema.infer

export const EndpointGetMessagesIDSchema = type({ 'data?': type(MessageSchema).array() }).configure(
  { ref: 'Endpoint-get-messages-ID' },
)

export type EndpointGetMessagesID = typeof EndpointGetMessagesIDSchema.infer

export const MessageDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'message?': MessageSchema,
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
}).configure({ ref: 'Message_data' })

export type MessageData = typeof MessageDataSchema.infer

export const EndpointGetMessagesIDMetadataSchema = type({
  'data?': type(MessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-messages-ID-metadata' })

export type EndpointGetMessagesIDMetadata = typeof EndpointGetMessagesIDMetadataSchema.infer

export const EndpointGetMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
}).configure({ ref: 'Endpoint-get-messages-ID-metadata-collections' })

export type EndpointGetMessagesIDMetadataCollections =
  typeof EndpointGetMessagesIDMetadataCollectionsSchema.infer

export const EndpointGetUsersSchema = type({
  'data?': type(UserSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-users' })

export type EndpointGetUsers = typeof EndpointGetUsersSchema.infer

export const MeSchema = type({
  'business_card?': type({
    'company_name?': 'string',
    'company_size?': 'string',
    'headline?': 'string',
    'industry?': 'string',
    'interest_tags?': 'string[]',
    'job_position?': 'string',
    'summary?': 'string',
    'website?': type({ 'thumbshot_uri?': 'string.url', 'url?': 'string.url' }),
  }),
  'community_persona?': MemberSchema,
  id: 'number',
  'location?': type({
    'city?': 'string',
    'country?': 'number',
    'ip_address?': 'string',
    'latitude?': 'string',
    'longitude?': 'string',
    'region?': 'string',
  }),
  'matching?': type({
    'goals?': 'string[]',
    'interest_tags?': 'string[]',
    'location_importance?': 'string',
    'targeted_industry?': 'string',
  }),
  'profile?': type({ 'first_name?': 'string', 'introduction?': 'string', 'last_name?': 'string' }),
  'settings?': type({
    'email?': 'string',
    'email_verified?': 'boolean',
    'notifications?': 'string',
    'timezone?': 'number',
  }),
  'usage?': type({
    'available_status?': 'boolean',
    'joined_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'last_activity_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'online_status?': 'boolean',
  }),
}).configure({ ref: 'Me' })

export type Me = typeof MeSchema.infer

export const EndpointGetUsers2Schema = type({ 'data?': MeSchema }).configure({
  ref: 'Endpoint-get-users--',
})

export type EndpointGetUsers2 = typeof EndpointGetUsers2Schema.infer

export const EndpointGetUsersIDSchema = type({ 'data?': type(UserSchema).array() }).configure({
  ref: 'Endpoint-get-users-ID',
})

export type EndpointGetUsersID = typeof EndpointGetUsersIDSchema.infer

export const EndpointGetUsersIDGroupsSchema = type({
  'data?': type(GroupSchema).array(),
}).configure({ ref: 'Endpoint-get-users-ID-groups' })

export type EndpointGetUsersIDGroups = typeof EndpointGetUsersIDGroupsSchema.infer

export const EndpointGetUsersIDGroupsMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-users-ID-groups-messages' })

export type EndpointGetUsersIDGroupsMessages = typeof EndpointGetUsersIDGroupsMessagesSchema.infer

export const UserDataSchema = type({
  'app?': AppSchema,
  'content?': type({ 'key?': 'string', 'value?': 'string' }),
  id: 'number',
  'owner?': UserSchema,
  'settings?': type({ 'privacy?': 'string' }),
  'status?': type({
    'last_updated_timestamp?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  'user?': UserSchema,
}).configure({ ref: 'User_data' })

export type UserData = typeof UserDataSchema.infer

export const EndpointGetUsersIDMetadataSchema = type({
  'data?': type(UserDataSchema).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-users-ID-metadata' })

export type EndpointGetUsersIDMetadata = typeof EndpointGetUsersIDMetadataSchema.infer

export const EndpointGetUsersIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
}).configure({ ref: 'Endpoint-get-users-ID-metadata-collections' })

export type EndpointGetUsersIDMetadataCollections =
  typeof EndpointGetUsersIDMetadataCollectionsSchema.infer

export const PositionSchema = type({
  'app?': AppSchema,
  'category?': 'string',
  id: 'number',
  'organization?': type({
    'industry?': 'string',
    'name?': 'string',
    'size?': 'string',
    'ticker?': 'string',
    'type?': 'string',
    'url?': 'string.url',
  }),
  'role?': type({
    'end_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'start_date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'summary?': 'string',
    'title?': 'string',
  }),
  'user?': UserSchema,
}).configure({ ref: 'Position' })

export type Position = typeof PositionSchema.infer

export const EndpointGetUsersIDPositionsSchema = type({
  'data?': type(PositionSchema).array(),
}).configure({ ref: 'Endpoint-get-users-ID-positions' })

export type EndpointGetUsersIDPositions = typeof EndpointGetUsersIDPositionsSchema.infer

export const EndpointGetUsersIDSynergiesSchema = type({
  'data?': type(
    type({
      'additional?': type({ 'metadata_count?': 'number', 'positions_count?': 'number' }),
      'conversation?': ConversationSchema,
      'match?': type({
        'algorithmic_match?': 'boolean',
        'complementary_goals?': 'string[]',
        'distance_away?': type({
          'miles?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        }),
        'industry?': type({
          'complementary?': 'boolean',
          'mutual_match?': 'boolean',
          'similar?': 'boolean',
        }),
        'mutual_connections?': type({ 'count?': 'number' }),
        'recommendation_strength?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
      }),
      'meet?': type({
        'payment?': type({ 'paypal?': type({ 'url?': 'string.url' }) }),
        'price_usd?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'relationship?': type({
        'existing_bubbled_conversation?': 'boolean',
        'existing_conversation?': 'boolean',
        'muted?': 'boolean',
        'skipped?': 'boolean',
      }),
    }),
  ).array(),
}).configure({ ref: 'Endpoint-get-users-ID-synergies' })

export type EndpointGetUsersIDSynergies = typeof EndpointGetUsersIDSynergiesSchema.infer

export const EndpointGetUsersNearbySchema = type({
  'data?': type(
    type({
      'distance_away?': type({
        'miles?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'user?': UserSchema,
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-get-users-nearby' })

export type EndpointGetUsersNearby = typeof EndpointGetUsersNearbySchema.infer

export const WebhookSchema = type({
  'app?': AppSchema,
  'event?': type({ 'action?': 'string' }),
  id: 'number',
  'name?': 'string',
  'object?': type({ 'id?': 'number', 'type?': 'string' }),
  'uri?': 'string.url',
  'user?': UserSchema,
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const EndpointGetWebhooksSchema = type({ 'data?': type(WebhookSchema).array() }).configure({
  ref: 'Endpoint-get-webhooks',
})

export type EndpointGetWebhooks = typeof EndpointGetWebhooksSchema.infer

export const EndpointPatchConversationsIDStatusesSchema = type({
  'data?': type({ 'archived_status?': 'boolean', 'conversation?': ConversationSchema }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-conversations-ID-statuses' })

export type EndpointPatchConversationsIDStatuses =
  typeof EndpointPatchConversationsIDStatusesSchema.infer

export const EndpointPatchGroupsIDSchema = type({
  'data?': GroupSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-groups-ID' })

export type EndpointPatchGroupsID = typeof EndpointPatchGroupsIDSchema.infer

export const EndpointPatchGroupsIDMembershipsSchema = type({
  'data?': type(
    type({
      'group?': GroupSchema,
      'member?': UserSchema,
      'privileges?': type({ 'moderator?': 'boolean' }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-groups-ID-memberships' })

export type EndpointPatchGroupsIDMemberships = typeof EndpointPatchGroupsIDMembershipsSchema.infer

export const EndpointPatchPositionsIDSchema = type({
  'data?': PositionSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-positions-ID' })

export type EndpointPatchPositionsID = typeof EndpointPatchPositionsIDSchema.infer

export const EndpointPatchUsersSchema = type({
  'data?': MeSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-users--' })

export type EndpointPatchUsers = typeof EndpointPatchUsersSchema.infer

export const EndpointPatchUsersIDSynergiesSchema = type({
  'data?': type({ 'relationship?': type({ 'muted?': 'boolean', 'skipped?': 'boolean' }) }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-patch-users-ID-synergies' })

export type EndpointPatchUsersIDSynergies = typeof EndpointPatchUsersIDSynergiesSchema.infer

export const EndpointPostAudiencesIDMembershipsSchema = type({
  'data?': type({ 'audience?': type({ 'id?': 'number' }), 'member?': UserSchema }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-audiences-ID-memberships' })

export type EndpointPostAudiencesIDMemberships =
  typeof EndpointPostAudiencesIDMembershipsSchema.infer

export const EndpointPostConversationsIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-conversations-ID-messages' })

export type EndpointPostConversationsIDMessages =
  typeof EndpointPostConversationsIDMessagesSchema.infer

export const EndpointPostConversationsIDSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'conversation_count?': 'number',
      'conversation_id?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': MessageSchema,
      'last_message?': MessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-conversations-ID-schedules' })

export type EndpointPostConversationsIDSchedules =
  typeof EndpointPostConversationsIDSchedulesSchema.infer

export const EndpointPostConversationsIDSearchesSchema = type({
  'data?': type(
    type({
      'message?': MessageSchema,
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-conversations-ID-searches' })

export type EndpointPostConversationsIDSearches =
  typeof EndpointPostConversationsIDSearchesSchema.infer

export const EndpointPostConversationsSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'conversation_count?': 'number',
      'conversation_id?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': MessageSchema,
      'last_message?': MessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-conversations-schedules' })

export type EndpointPostConversationsSchedules =
  typeof EndpointPostConversationsSchedulesSchema.infer

export const EndpointPostConversationsSearchesSchema = type({
  'data?': type(
    type({
      'message?': MessageSchema,
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-conversations-searches' })

export type EndpointPostConversationsSearches = typeof EndpointPostConversationsSearchesSchema.infer

export const EndpointPostGroupsSchema = type({
  'data?': GroupSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-groups' })

export type EndpointPostGroups = typeof EndpointPostGroupsSchema.infer

export const EndpointPostGroupsIDMembershipsSchema = type({
  'data?': type({ 'group?': GroupSchema, 'member?': UserSchema }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-groups-ID-memberships' })

export type EndpointPostGroupsIDMemberships = typeof EndpointPostGroupsIDMembershipsSchema.infer

export const EndpointPostGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-groups-ID-messages' })

export type EndpointPostGroupsIDMessages = typeof EndpointPostGroupsIDMessagesSchema.infer

export const EndpointPostGroupsIDSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': GroupMessageSchema,
      'group_count?': 'number',
      'group_id?': 'number',
      'last_message?': GroupMessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-groups-ID-schedules' })

export type EndpointPostGroupsIDSchedules = typeof EndpointPostGroupsIDSchedulesSchema.infer

export const EndpointPostGroupsMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-groups-messages-ID-metadata' })

export type EndpointPostGroupsMessagesIDMetadata =
  typeof EndpointPostGroupsMessagesIDMetadataSchema.infer

export const EndpointPostGroupsMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': GroupMessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-groups-messages-metadata-filters' })

export type EndpointPostGroupsMessagesMetadataFilters =
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema.infer

export const EndpointPostGroupsSchedulesSchema = type({
  'data?': type(
    type({
      'author_count?': 'number',
      'date?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'first_message?': GroupMessageSchema,
      'group_count?': 'number',
      'group_id?': 'number',
      'last_message?': GroupMessageSchema,
      'message_count?': 'number',
      'my_message_count?': 'number',
      'navigation?': type({
        'earliest_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'next_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'previous_date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-groups-schedules' })

export type EndpointPostGroupsSchedules = typeof EndpointPostGroupsSchedulesSchema.infer

export const EndpointPostMarkdownSchema = type({
  'data?': type({ 'parsed?': 'string', 'raw?': 'string' }),
}).configure({ ref: 'Endpoint-post-markdown' })

export type EndpointPostMarkdown = typeof EndpointPostMarkdownSchema.infer

export const EndpointPostMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-messages-ID-metadata' })

export type EndpointPostMessagesIDMetadata = typeof EndpointPostMessagesIDMetadataSchema.infer

export const EndpointPostMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': MessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-messages-metadata-filters' })

export type EndpointPostMessagesMetadataFilters =
  typeof EndpointPostMessagesMetadataFiltersSchema.infer

export const EndpointPostPositionsSchema = type({
  'data?': PositionSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-positions' })

export type EndpointPostPositions = typeof EndpointPostPositionsSchema.infer

export const EndpointPostUsersIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-users-ID-messages' })

export type EndpointPostUsersIDMessages = typeof EndpointPostUsersIDMessagesSchema.infer

export const EndpointPostUsersIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-users-ID-metadata' })

export type EndpointPostUsersIDMetadata = typeof EndpointPostUsersIDMetadataSchema.infer

export const EndpointPostUsersInvitesSchema = type({
  'data?': type({
    'discovered?': type({ 'users?': type(UserSchema).array() }),
    'emailed?': type({ 'emails?': 'string[]' }),
    'existing?': type({ 'conversations?': type(UserSchema).array() }),
    'invalid?': type({ 'emails?': 'string[]' }),
  }),
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-users-invites' })

export type EndpointPostUsersInvites = typeof EndpointPostUsersInvitesSchema.infer

export const EndpointPostUsersMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'user?': UserSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-users-metadata-filters' })

export type EndpointPostUsersMetadataFilters = typeof EndpointPostUsersMetadataFiltersSchema.infer

export const EndpointPostUsersSearchesSchema = type({
  'data?': type(
    type({
      'relevance?': type({
        'score?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
      'user?': UserSchema,
    }),
  ).array(),
  'pagination?': ApiPaginationSchema,
}).configure({ ref: 'Endpoint-post-users-searches' })

export type EndpointPostUsersSearches = typeof EndpointPostUsersSearchesSchema.infer

export const EndpointPostWebhooksSchema = type({
  'data?': WebhookSchema,
  'success?': 'boolean',
}).configure({ ref: 'Endpoint-post-webhooks' })

export type EndpointPostWebhooks = typeof EndpointPostWebhooksSchema.infer

export const ExplicitFlowSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://www.daniweb.com/connect/oauth/auth',
      scopes: {
        basic: '*Originally missing*',
        conversations_read: 'Access your DaniWeb conversations',
        conversations_write: 'Manage your DaniWeb conversations',
        groups_read: 'Access your DaniWeb groups',
        groups_write: 'Manage your DaniWeb groups',
        profile_read: 'Access your DaniWeb user profile',
        profile_write: 'Manage your DaniWeb user profile',
      },
      tokenUrl: 'https://www.daniweb.com/connect/oauth/access_token',
    },
  },
  type: 'oauth2',
}
export const ImplicitFlowSecurityScheme = {
  flows: {
    implicit: {
      authorizationUrl: 'https://www.daniweb.com/connect/oauth/auth',
      scopes: {
        basic: '*Originally missing*',
        conversations_read: 'Access your DaniWeb conversations',
        conversations_write: 'Manage your DaniWeb conversations',
        groups_read: 'Access your DaniWeb groups',
        groups_write: 'Manage your DaniWeb groups',
        profile_read: 'Access your DaniWeb user profile',
        profile_write: 'Manage your DaniWeb user profile',
      },
    },
  },
  type: 'oauth2',
}

export const PostConversationsSchedulesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'date?': 'string',
          'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'roll_up?': 'boolean',
          'sort?': "'asc' | 'desc'",
        }),
      ),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'date?': 'string',
          'gt_message_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          query: 'string',
        }),
      ),
    },
  },
  required: true,
}
export const PostGroupsMessagesMetadataFiltersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'metadata_0_key?': 'string',
          'metadata_0_values[]?': 'string[]',
          'metadata_1_key?': 'string',
          'metadata_1_values[]?': 'string[]',
          'metadata_2_key?': 'string',
          'metadata_2_values[]?': 'string[]',
          'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }),
      ),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          'metadata_0_key?': 'string',
          'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
          'metadata_0_values[]?': 'string[]',
          'metadata_1_key?': 'string',
          'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
          'metadata_1_values[]?': 'string[]',
          'metadata_2_key?': 'string',
          'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
          'metadata_2_values[]?': 'string[]',
        }),
      ),
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        type({
          category: "'Experience' | 'Education' | 'Awards' | 'Affiliations' | 'Portfolio'",
          'end_date?': 'string',
          organization: 'string',
          'organization_size?': type.enumerated(
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ),
          'position?':
            "'Executive Management (C-level)' | 'VP-level Executive' | 'Manager / Director / Supervisor' | 'Systems Development' | 'Software Development' | 'Web Developer' | 'IT Consultant' | 'Technical Support' | 'Sales' | 'Other technology related' | 'Other non-technology related' | 'Student' | 'Retired'",
          role: 'string',
          start_date: 'string',
          'summary?': 'string',
          'url?': 'string',
        }),
      ),
    },
  },
  required: true,
}
