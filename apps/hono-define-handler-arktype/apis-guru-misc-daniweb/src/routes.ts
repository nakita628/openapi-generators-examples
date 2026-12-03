import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ApiPaginationSchema = type({
  'limit?': 'number',
  'offset?': 'number',
  'total_records?': 'number',
})

export type ApiPagination = typeof ApiPaginationSchema.infer

export const AppSchema = type({
  'about?': type({
    'description?': 'string',
    'name?': 'string',
    'website?': type({ 'thumbshot?': 'string', 'url?': 'string.url' }),
  }),
  id: 'number',
  'legal?': type({ 'privacy_url?': 'string.url', 'tos_url?': 'string.url' }),
})

export type App = typeof AppSchema.infer

export const BubbleSchema = type({ 'about?': type({ 'name?': 'string' }), id: 'number' })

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
})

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
})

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
}).export().ConversationSchema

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
}).export().MessageSchema

export type Message = typeof MessageSchema.infer

export const EndpointDeleteGroupsIDMembershipsSchema = type({ 'success?': 'boolean' })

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
}).export().GroupMessageSchema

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
}).export().GroupSchema

export type Group = typeof GroupSchema.infer

export const EndpointDeleteGroupsMessagesIDSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'status?': 'boolean',
})

export type EndpointDeleteGroupsMessagesID = typeof EndpointDeleteGroupsMessagesIDSchema.infer

export const EndpointDeletePositionsIDSchema = type({ 'success?': 'boolean' })

export type EndpointDeletePositionsID = typeof EndpointDeletePositionsIDSchema.infer

export const EndpointDeleteWebhooksIDSchema = type({ 'success?': 'boolean' })

export type EndpointDeleteWebhooksID = typeof EndpointDeleteWebhooksIDSchema.infer

export const EndpointGetAppsSchema = type({
  'data?': type(AppSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetApps = typeof EndpointGetAppsSchema.infer

export const EndpointGetAppsIDSchema = type({ 'data?': type(AppSchema).array() })

export type EndpointGetAppsID = typeof EndpointGetAppsIDSchema.infer

export const EndpointGetAudiencesSchema = type({
  'data?': type(BubbleSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetAudiences = typeof EndpointGetAudiencesSchema.infer

export const EndpointGetAudiencesIDSchema = type({ 'data?': type(BubbleSchema).array() })

export type EndpointGetAudiencesID = typeof EndpointGetAudiencesIDSchema.infer

export const EndpointGetAutocompletesSchema = type({
  'data?': type({
    'conversations?': 'string[]',
    'locations?': 'string[]',
    'matches?': 'string[]',
    'people?': 'string[]',
  }),
})

export type EndpointGetAutocompletes = typeof EndpointGetAutocompletesSchema.infer

export const EndpointGetConversationsIDSchema = type({ 'data?': type(ConversationSchema).array() })

export type EndpointGetConversationsID = typeof EndpointGetConversationsIDSchema.infer

export const EndpointGetConversationsIDMessagesSchema = type({
  'data?': type(MessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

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
})

export type EndpointGetConversationsStatuses = typeof EndpointGetConversationsStatusesSchema.infer

export const EndpointGetGroupsSchema = type({
  'data?': type(GroupSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroups = typeof EndpointGetGroupsSchema.infer

export const EndpointGetGroupsIDSchema = type({ 'data?': type(GroupSchema).array() })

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
})

export type EndpointGetGroupsIDMemberships = typeof EndpointGetGroupsIDMembershipsSchema.infer

export const EndpointGetGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

export type EndpointGetGroupsIDStatuses = typeof EndpointGetGroupsIDStatusesSchema.infer

export const EndpointGetGroupsMessagesIDSchema = type({ 'data?': type(GroupMessageSchema).array() })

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
})

export type GroupMessageData = typeof GroupMessageDataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataSchema = type({
  'data?': type(GroupMessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetGroupsMessagesIDMetadata =
  typeof EndpointGetGroupsMessagesIDMetadataSchema.infer

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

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
})

export type EndpointGetGroupsStatuses = typeof EndpointGetGroupsStatusesSchema.infer

export const EndpointGetIndustriesSchema = type({ 'data?': 'string[]' })

export type EndpointGetIndustries = typeof EndpointGetIndustriesSchema.infer

export const EndpointGetMarkdownEmoticonsSchema = type({
  'data?': type(type({ 'alt?': 'string', 'emoticon?': 'string', 'image?': 'string' })).array(),
})

export type EndpointGetMarkdownEmoticons = typeof EndpointGetMarkdownEmoticonsSchema.infer

export const EndpointGetMessagesIDSchema = type({ 'data?': type(MessageSchema).array() })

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
})

export type MessageData = typeof MessageDataSchema.infer

export const EndpointGetMessagesIDMetadataSchema = type({
  'data?': type(MessageDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetMessagesIDMetadata = typeof EndpointGetMessagesIDMetadataSchema.infer

export const EndpointGetMessagesIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type EndpointGetMessagesIDMetadataCollections =
  typeof EndpointGetMessagesIDMetadataCollectionsSchema.infer

export const EndpointGetUsersSchema = type({
  'data?': type(UserSchema).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

export type Me = typeof MeSchema.infer

export const EndpointGetUsers2Schema = type({ 'data?': MeSchema })

export type EndpointGetUsers2 = typeof EndpointGetUsers2Schema.infer

export const EndpointGetUsersIDSchema = type({ 'data?': type(UserSchema).array() })

export type EndpointGetUsersID = typeof EndpointGetUsersIDSchema.infer

export const EndpointGetUsersIDGroupsSchema = type({ 'data?': type(GroupSchema).array() })

export type EndpointGetUsersIDGroups = typeof EndpointGetUsersIDGroupsSchema.infer

export const EndpointGetUsersIDGroupsMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

export type UserData = typeof UserDataSchema.infer

export const EndpointGetUsersIDMetadataSchema = type({
  'data?': type(UserDataSchema).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointGetUsersIDMetadata = typeof EndpointGetUsersIDMetadataSchema.infer

export const EndpointGetUsersIDMetadataCollectionsSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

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
})

export type Position = typeof PositionSchema.infer

export const EndpointGetUsersIDPositionsSchema = type({ 'data?': type(PositionSchema).array() })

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
})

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
})

export type EndpointGetUsersNearby = typeof EndpointGetUsersNearbySchema.infer

export const WebhookSchema = type({
  'app?': AppSchema,
  'event?': type({ 'action?': 'string' }),
  id: 'number',
  'name?': 'string',
  'object?': type({ 'id?': 'number', 'type?': 'string' }),
  'uri?': 'string.url',
  'user?': UserSchema,
})

export type Webhook = typeof WebhookSchema.infer

export const EndpointGetWebhooksSchema = type({ 'data?': type(WebhookSchema).array() })

export type EndpointGetWebhooks = typeof EndpointGetWebhooksSchema.infer

export const EndpointPatchConversationsIDStatusesSchema = type({
  'data?': type({ 'archived_status?': 'boolean', 'conversation?': ConversationSchema }),
  'success?': 'boolean',
})

export type EndpointPatchConversationsIDStatuses =
  typeof EndpointPatchConversationsIDStatusesSchema.infer

export const EndpointPatchGroupsIDSchema = type({ 'data?': GroupSchema, 'success?': 'boolean' })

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
})

export type EndpointPatchGroupsIDMemberships = typeof EndpointPatchGroupsIDMembershipsSchema.infer

export const EndpointPatchPositionsIDSchema = type({
  'data?': PositionSchema,
  'success?': 'boolean',
})

export type EndpointPatchPositionsID = typeof EndpointPatchPositionsIDSchema.infer

export const EndpointPatchUsersSchema = type({ 'data?': MeSchema, 'success?': 'boolean' })

export type EndpointPatchUsers = typeof EndpointPatchUsersSchema.infer

export const EndpointPatchUsersIDSynergiesSchema = type({
  'data?': type({ 'relationship?': type({ 'muted?': 'boolean', 'skipped?': 'boolean' }) }),
  'success?': 'boolean',
})

export type EndpointPatchUsersIDSynergies = typeof EndpointPatchUsersIDSynergiesSchema.infer

export const EndpointPostAudiencesIDMembershipsSchema = type({
  'data?': type({ 'audience?': type({ 'id?': 'number' }), 'member?': UserSchema }),
  'success?': 'boolean',
})

export type EndpointPostAudiencesIDMemberships =
  typeof EndpointPostAudiencesIDMembershipsSchema.infer

export const EndpointPostConversationsIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
})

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
})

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
})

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
})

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
})

export type EndpointPostConversationsSearches = typeof EndpointPostConversationsSearchesSchema.infer

export const EndpointPostGroupsSchema = type({ 'data?': GroupSchema, 'success?': 'boolean' })

export type EndpointPostGroups = typeof EndpointPostGroupsSchema.infer

export const EndpointPostGroupsIDMembershipsSchema = type({
  'data?': type({ 'group?': GroupSchema, 'member?': UserSchema }),
  'success?': 'boolean',
})

export type EndpointPostGroupsIDMemberships = typeof EndpointPostGroupsIDMembershipsSchema.infer

export const EndpointPostGroupsIDMessagesSchema = type({
  'data?': type(GroupMessageSchema).array(),
  'success?': 'boolean',
})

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
})

export type EndpointPostGroupsIDSchedules = typeof EndpointPostGroupsIDSchedulesSchema.infer

export const EndpointPostGroupsMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostGroupsMessagesIDMetadata =
  typeof EndpointPostGroupsMessagesIDMetadataSchema.infer

export const EndpointPostGroupsMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': GroupMessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

export type EndpointPostGroupsSchedules = typeof EndpointPostGroupsSchedulesSchema.infer

export const EndpointPostMarkdownSchema = type({
  'data?': type({ 'parsed?': 'string', 'raw?': 'string' }),
})

export type EndpointPostMarkdown = typeof EndpointPostMarkdownSchema.infer

export const EndpointPostMessagesIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostMessagesIDMetadata = typeof EndpointPostMessagesIDMetadataSchema.infer

export const EndpointPostMessagesMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'message?': MessageSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

export type EndpointPostMessagesMetadataFilters =
  typeof EndpointPostMessagesMetadataFiltersSchema.infer

export const EndpointPostPositionsSchema = type({ 'data?': PositionSchema, 'success?': 'boolean' })

export type EndpointPostPositions = typeof EndpointPostPositionsSchema.infer

export const EndpointPostUsersIDMessagesSchema = type({
  'data?': MessageSchema,
  'success?': 'boolean',
})

export type EndpointPostUsersIDMessages = typeof EndpointPostUsersIDMessagesSchema.infer

export const EndpointPostUsersIDMetadataSchema = type({
  'data?': type({ '[string]': 'string[]' }),
  'success?': 'boolean',
})

export type EndpointPostUsersIDMetadata = typeof EndpointPostUsersIDMetadataSchema.infer

export const EndpointPostUsersInvitesSchema = type({
  'data?': type({
    'discovered?': type({ 'users?': type(UserSchema).array() }),
    'emailed?': type({ 'emails?': 'string[]' }),
    'existing?': type({ 'conversations?': type(UserSchema).array() }),
    'invalid?': type({ 'emails?': 'string[]' }),
  }),
  'success?': 'boolean',
})

export type EndpointPostUsersInvites = typeof EndpointPostUsersInvitesSchema.infer

export const EndpointPostUsersMetadataFiltersSchema = type({
  'data?': type(
    type({ 'matched_metadata?': type({ '[string]': 'string[]' }), 'user?': UserSchema }),
  ).array(),
  'pagination?': ApiPaginationSchema,
})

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
})

export type EndpointPostUsersSearches = typeof EndpointPostUsersSearchesSchema.infer

export const EndpointPostWebhooksSchema = type({ 'data?': WebhookSchema, 'success?': 'boolean' })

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
      schema: type({
        'date?': 'string',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'roll_up?': 'boolean',
        'sort?': "'asc' | 'desc'",
      }),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'date?': 'string',
        'gt_message_id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        query: 'string',
      }),
    },
  },
  required: true,
}
export const PostGroupsMessagesMetadataFiltersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'metadata_0_key?': 'string',
        'metadata_0_values[]?': 'string[]',
        'metadata_1_key?': 'string',
        'metadata_1_values[]?': 'string[]',
        'metadata_2_key?': 'string',
        'metadata_2_values[]?': 'string[]',
        'offset?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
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
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: type({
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
    },
  },
  required: true,
}

export const getAppsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetAppsSchema['~standard'] },
})

export const getAppsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetAppsIDSchema['~standard'] },
})

export const getAudiencesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetAudiencesSchema['~standard'] },
})

export const getAudiencesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetAudiencesIDSchema['~standard'] },
})

export const postAudiencesIDMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostAudiencesIDMembershipsSchema['~standard'] },
})

export const getAutocompletesHandler = defineHandler({
  query: { '~standard': type({ 'query?': 'string' })['~standard'] },
  response: { '~standard': EndpointGetAutocompletesSchema['~standard'] },
})

export const postConversationsSchedulesHandler = defineHandler({
  form: {
    '~standard': type({
      'date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': EndpointPostConversationsSchedulesSchema['~standard'] },
})

export const postConversationsSearchesHandler = defineHandler({
  form: {
    '~standard': type({
      'date?': 'string',
      'gt_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      query: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostConversationsSearchesSchema['~standard'] },
})

export const getConversationsStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': "'new' | 'introductions' | 'unreplied' | 'notifications'",
      'include_archived?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetConversationsStatusesSchema['~standard'] },
})

export const getConversationsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetConversationsIDSchema['~standard'] },
})

export const getConversationsIDMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'gt_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'exclude_self?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': 'string',
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'record_seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetConversationsIDMessagesSchema['~standard'] },
})

export const postConversationsIDMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      text_raw: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostConversationsIDMessagesSchema['~standard'] },
})

export const postConversationsIDSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': EndpointPostConversationsIDSchedulesSchema['~standard'] },
})

export const postConversationsIDSearchesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'date?': 'string',
      'gt_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      query: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostConversationsIDSearchesSchema['~standard'] },
})

export const getConversationsIDStatusesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetConversationsIDStatusesSchema['~standard'] },
})

export const patchConversationsIDStatusesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      archived_status: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointPatchConversationsIDStatusesSchema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsSchema['~standard'] },
})

export const postGroupsHandler = defineHandler({
  form: {
    '~standard': type({
      description: 'string',
      name: 'string',
      'passphrase?': 'string',
      privacy: "'Public' | 'Unlisted' | 'Private'",
      slug: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsSchema['~standard'] },
})

export const postGroupsMessagesMetadataFiltersHandler = defineHandler({
  form: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_0_key?': 'string',
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsMessagesMetadataFiltersSchema['~standard'] },
})

export const getGroupsMessagesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsMessagesIDSchema['~standard'] },
})

export const deleteGroupsMessagesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointDeleteGroupsMessagesIDSchema['~standard'] },
})

export const getGroupsMessagesIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsMessagesIDMetadataSchema['~standard'] },
})

export const postGroupsMessagesIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsMessagesIDMetadataSchema['~standard'] },
})

export const getGroupsMessagesIDMetadataCollectionsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsMessagesIDMetadataCollectionsSchema['~standard'] },
})

export const postGroupsSchedulesHandler = defineHandler({
  form: {
    '~standard': type({
      'date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsSchedulesSchema['~standard'] },
})

export const getGroupsStatusesHandler = defineHandler({
  query: {
    '~standard': type({
      'existing_membership?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsStatusesSchema['~standard'] },
})

export const getGroupsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsIDSchema['~standard'] },
})

export const patchGroupsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'description?': 'string',
      'name?': 'string',
      'passphrase?': 'string',
      'privacy?': "'Public' | 'Unlisted' | 'Private'",
      'slug?': 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPatchGroupsIDSchema['~standard'] },
})

export const getGroupsIDMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'moderators_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsIDMembershipsSchema['~standard'] },
})

export const postGroupsIDMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'passphrase?': 'string',
      'user_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsIDMembershipsSchema['~standard'] },
})

export const deleteGroupsIDMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointDeleteGroupsIDMembershipsSchema['~standard'] },
})

export const patchGroupsIDMembershipsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'moderator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      user_id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPatchGroupsIDMembershipsSchema['~standard'] },
})

export const getGroupsIDMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'gt_message_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'exclude_self?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_deleted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'date?': 'string',
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'record_seen?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsIDMessagesSchema['~standard'] },
})

export const postGroupsIDMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      text_raw: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsIDMessagesSchema['~standard'] },
})

export const postGroupsIDSchedulesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'date?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'roll_up?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort?': "'asc' | 'desc'",
    })['~standard'],
  },
  response: { '~standard': EndpointPostGroupsIDSchedulesSchema['~standard'] },
})

export const getGroupsIDStatusesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetGroupsIDStatusesSchema['~standard'] },
})

export const getIndustriesHandler = defineHandler({
  response: { '~standard': EndpointGetIndustriesSchema['~standard'] },
})

export const postMarkdownHandler = defineHandler({
  form: {
    '~standard': type({
      'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      text_raw: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostMarkdownSchema['~standard'] },
})

export const getMarkdownEmoticonsHandler = defineHandler({
  response: { '~standard': EndpointGetMarkdownEmoticonsSchema['~standard'] },
})

export const postMessagesMetadataFiltersHandler = defineHandler({
  form: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_0_key?': 'string',
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostMessagesMetadataFiltersSchema['~standard'] },
})

export const getMessagesIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetMessagesIDSchema['~standard'] },
})

export const getMessagesIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetMessagesIDMetadataSchema['~standard'] },
})

export const postMessagesIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostMessagesIDMetadataSchema['~standard'] },
})

export const getMessagesIDMetadataCollectionsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetMessagesIDMetadataCollectionsSchema['~standard'] },
})

export const postPositionsHandler = defineHandler({
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': EndpointPostPositionsSchema['~standard'] },
})

export const deletePositionsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointDeletePositionsIDSchema['~standard'] },
})

export const patchPositionsIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': EndpointPatchPositionsIDSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': "'connections' | 'matches' | 'skipped' | 'muted'",
      'order_by?': "'id' | 'last_activity' | 'first_name' | 'last_name' | 'industry'",
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersSchema['~standard'] },
})

export const postUsersInvitesHandler = defineHandler({
  form: {
    '~standard': type({
      'csv?': 'File',
      'emails[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostUsersInvitesSchema['~standard'] },
})

export const postUsersMetadataFiltersHandler = defineHandler({
  form: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_0_key?': 'string',
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostUsersMetadataFiltersSchema['~standard'] },
})

export const getUsersNearbyHandler = defineHandler({
  query: {
    '~standard': type({
      'latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersNearbySchema['~standard'] },
})

export const postUsersSearchesHandler = defineHandler({
  form: {
    '~standard': type({
      'active_within_x_days?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'audience_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        ).array(),
      ),
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_connections?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_matches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_muted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'exclude_skipped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'geo_latitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'geo_longitude?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'geo_miles_away?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'group_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'location_city_query?': 'string',
      'location_city_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'location_country_query?': 'string',
      'location_country_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'location_region_query?': 'string',
      'location_region_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_0_key?': 'string',
      'metadata_0_query?': 'string',
      'metadata_0_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_1_key?': 'string',
      'metadata_1_query?': 'string',
      'metadata_1_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'metadata_2_key?': 'string',
      'metadata_2_query?': 'string',
      'metadata_2_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'position_organization_query?': 'string',
      'position_organization_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'position_role_query?': 'string',
      'position_role_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'position_summary_query?': 'string',
      'position_summary_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'profile_first_name_query?': 'string',
      'profile_first_name_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'profile_goals_query?': 'string',
      'profile_goals_weight?': 'string',
      'profile_headline_query?': 'string',
      'profile_headline_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'profile_industry_query?': 'string',
      'profile_industry_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'profile_last_name_query?': 'string',
      'profile_last_name_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'profile_pitch_query?': 'string',
      'profile_pitch_weight?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostUsersSearchesSchema['~standard'] },
})

export const getUsersIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDSchema['~standard'] },
})

export const getUsersIDGroupsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDGroupsSchema['~standard'] },
})

export const getUsersIDGroupsMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDGroupsMessagesSchema['~standard'] },
})

export const postUsersIDMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'text_emoticons?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'text_raw?': 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostUsersIDMessagesSchema['~standard'] },
})

export const getUsersIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDMetadataSchema['~standard'] },
})

export const postUsersIDMetadataHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'metadata_0_key?': 'string',
      'metadata_0_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_0_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_1_key?': 'string',
      'metadata_1_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_1_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'metadata_2_key?': 'string',
      'metadata_2_privacy?': "'Public' | 'Private' | 'Bubbled' | 'User'",
      'metadata_2_values[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EndpointPostUsersIDMetadataSchema['~standard'] },
})

export const getUsersIDMetadataCollectionsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDMetadataCollectionsSchema['~standard'] },
})

export const getUsersIDPositionsHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDPositionsSchema['~standard'] },
})

export const getUsersIDSynergiesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to(
                'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
              ),
          ).array(),
        ).and(type('unknown[] <= 100')),
      ),
    })['~standard'],
  },
  response: { '~standard': EndpointGetUsersIDSynergiesSchema['~standard'] },
})

export const patchUsersIDSynergiesHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'relationship_muted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'relationship_skipped?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': EndpointPatchUsersIDSynergiesSchema['~standard'] },
})

export const getUsersHandler2 = defineHandler({
  response: { '~standard': EndpointGetUsersSchema['~standard'] },
})

export const patchUsersHandler = defineHandler({
  form: {
    '~standard': type({
      'company?': 'string',
      'company_size?': type.enumerated(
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
      'first_name?': 'string',
      'goals[]?':
        "'Find business partnerships' | 'Find prospective clients' | 'Hire employees' | 'Find a job' | 'Find a co-founder' | 'Receive mentorship from others' | 'Mentor others'",
      'headline?': 'string',
      'industry?': type.enumerated(
        'Accounting',
        'Airlines/Aviation',
        'Alternative Dispute Resolution',
        'Alternative Medicine',
        'Animation',
        'Apparel & Fashion',
        'Architecture & Planning',
        'Arts and Crafts',
        'Automotive',
        'Aviation & Aerospace',
        'Banking',
        'Biotechnology',
        'Broadcast Media',
        'Building Materials',
        'Business Supplies and Equipment',
        'Capital Markets',
        'Chemicals',
        'Civic & Social Organization',
        'Civil Engineering',
        'Commercial Real Estate',
        'Computer & Network Security',
        'Computer Games',
        'Computer Hardware',
        'Computer Networking',
        'Computer Software',
        'Construction',
        'Consumer Electronics',
        'Consumer Goods',
        'Consumer Services',
        'Cosmetics',
        'Dairy',
        'Defense & Space',
        'Design',
        'E-Learning',
        'Education Management',
        'Electrical/Electronic Manufacturing',
        'Entertainment',
        'Environmental Services',
        'Events Services',
        'Executive Office',
        'Facilities Services',
        'Farming',
        'Financial Services',
        'Fine Art',
        'Fishery',
        'Food & Beverages',
        'Food Production',
        'Fund-Raising',
        'Furniture',
        'Gambling & Casinos',
        'Glass, Ceramics & Concrete',
        'Government Administration',
        'Government Relations',
        'Graphic Design',
        'Health, Wellness and Fitness',
        'Higher Education',
        'Hospital & Health Care',
        'Hospitality',
        'Human Resources',
        'Import and Export',
        'Individual & Family Services',
        'Industrial Automation',
        'Information Services',
        'Information Technology and Services',
        'Insurance',
        'International Affairs',
        'International Trade and Development',
        'Internet',
        'Investment Banking',
        'Investment Management',
        'Judiciary',
        'Law Enforcement',
        'Law Practice',
        'Legal Services',
        'Legislative Office',
        'Leisure, Travel & Tourism',
        'Libraries',
        'Logistics and Supply Chain',
        'Luxury Goods & Jewelry',
        'Machinery',
        'Management Consulting',
        'Maritime',
        'Market Research',
        'Marketing and Advertising',
        'Mechanical or Industrial Engineering',
        'Media Production',
        'Medical Devices',
        'Medical Practice',
        'Mental Health Care',
        'Military',
        'Mining & Metals',
        'Motion Pictures and Film',
        'Museums and Institutions',
        'Music',
        'Nanotechnology',
        'Newspapers',
        'Non-Profit Organization Management',
        'Oil & Energy',
        'Online Media',
        'Outsourcing/Offshoring',
        'Package/Freight Delivery',
        'Packaging and Containers',
        'Paper & Forest Products',
        'Performing Arts',
        'Pharmaceuticals',
        'Philanthropy',
        'Photography',
        'Plastics',
        'Political Organization',
        'Primary/Secondary Education',
        'Printing',
        'Professional Training & Coaching',
        'Program Development',
        'Public Policy',
        'Public Relations and Communications',
        'Public Safety',
        'Publishing',
        'Railroad Manufacture',
        'Ranching',
        'Real Estate',
        'Recreational Facilities and Services',
        'Religious Institutions',
        'Renewables & Environment',
        'Research',
        'Restaurants',
        'Retail',
        'Security and Investigations',
        'Semiconductors',
        'Shipbuilding',
        'Sporting Goods',
        'Sports',
        'Staffing and Recruiting',
        'Supermarkets',
        'Telecommunications',
        'Textiles',
        'Think Tanks',
        'Tobacco',
        'Translation and Localization',
        'Transportation/Trucking/Railroad',
        'Utilities',
        'Venture Capital & Private Equity',
        'Veterinary',
        'Warehousing',
        'Wholesale',
        'Wine and Spirits',
        'Wireless',
        'Writing and Editing',
      ),
      'introduction?': 'string',
      'job_position?':
        "'Executive Management (C-level)' | 'VP-level Executive' | 'Manager / Director / Supervisor' | 'Systems Development' | 'Software Development' | 'Web Developer' | 'IT Consultant' | 'Technical Support' | 'Sales' | 'Other technology related' | 'Other non-technology related' | 'Student' | 'Retired'",
      'last_name?': 'string',
      'location_importance?': "'Yes' | 'Somewhat' | 'No'",
      'match_tags[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'pitch?': 'string',
      'tags[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'targeted_industry?': type.enumerated(
        'Accounting',
        'Airlines/Aviation',
        'Alternative Dispute Resolution',
        'Alternative Medicine',
        'Animation',
        'Apparel & Fashion',
        'Architecture & Planning',
        'Arts and Crafts',
        'Automotive',
        'Aviation & Aerospace',
        'Banking',
        'Biotechnology',
        'Broadcast Media',
        'Building Materials',
        'Business Supplies and Equipment',
        'Capital Markets',
        'Chemicals',
        'Civic & Social Organization',
        'Civil Engineering',
        'Commercial Real Estate',
        'Computer & Network Security',
        'Computer Games',
        'Computer Hardware',
        'Computer Networking',
        'Computer Software',
        'Construction',
        'Consumer Electronics',
        'Consumer Goods',
        'Consumer Services',
        'Cosmetics',
        'Dairy',
        'Defense & Space',
        'Design',
        'E-Learning',
        'Education Management',
        'Electrical/Electronic Manufacturing',
        'Entertainment',
        'Environmental Services',
        'Events Services',
        'Executive Office',
        'Facilities Services',
        'Farming',
        'Financial Services',
        'Fine Art',
        'Fishery',
        'Food & Beverages',
        'Food Production',
        'Fund-Raising',
        'Furniture',
        'Gambling & Casinos',
        'Glass, Ceramics & Concrete',
        'Government Administration',
        'Government Relations',
        'Graphic Design',
        'Health, Wellness and Fitness',
        'Higher Education',
        'Hospital & Health Care',
        'Hospitality',
        'Human Resources',
        'Import and Export',
        'Individual & Family Services',
        'Industrial Automation',
        'Information Services',
        'Information Technology and Services',
        'Insurance',
        'International Affairs',
        'International Trade and Development',
        'Internet',
        'Investment Banking',
        'Investment Management',
        'Judiciary',
        'Law Enforcement',
        'Law Practice',
        'Legal Services',
        'Legislative Office',
        'Leisure, Travel & Tourism',
        'Libraries',
        'Logistics and Supply Chain',
        'Luxury Goods & Jewelry',
        'Machinery',
        'Management Consulting',
        'Maritime',
        'Market Research',
        'Marketing and Advertising',
        'Mechanical or Industrial Engineering',
        'Media Production',
        'Medical Devices',
        'Medical Practice',
        'Mental Health Care',
        'Military',
        'Mining & Metals',
        'Motion Pictures and Film',
        'Museums and Institutions',
        'Music',
        'Nanotechnology',
        'Newspapers',
        'Non-Profit Organization Management',
        'Oil & Energy',
        'Online Media',
        'Outsourcing/Offshoring',
        'Package/Freight Delivery',
        'Packaging and Containers',
        'Paper & Forest Products',
        'Performing Arts',
        'Pharmaceuticals',
        'Philanthropy',
        'Photography',
        'Plastics',
        'Political Organization',
        'Primary/Secondary Education',
        'Printing',
        'Professional Training & Coaching',
        'Program Development',
        'Public Policy',
        'Public Relations and Communications',
        'Public Safety',
        'Publishing',
        'Railroad Manufacture',
        'Ranching',
        'Real Estate',
        'Recreational Facilities and Services',
        'Religious Institutions',
        'Renewables & Environment',
        'Research',
        'Restaurants',
        'Retail',
        'Security and Investigations',
        'Semiconductors',
        'Shipbuilding',
        'Sporting Goods',
        'Sports',
        'Staffing and Recruiting',
        'Supermarkets',
        'Telecommunications',
        'Textiles',
        'Think Tanks',
        'Tobacco',
        'Translation and Localization',
        'Transportation/Trucking/Railroad',
        'Utilities',
        'Venture Capital & Private Equity',
        'Veterinary',
        'Warehousing',
        'Wholesale',
        'Wine and Spirits',
        'Wireless',
        'Writing and Editing',
      ),
      'url?': 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPatchUsersSchema['~standard'] },
})

export const getWebhooksHandler = defineHandler({
  response: { '~standard': EndpointGetWebhooksSchema['~standard'] },
})

export const postWebhooksHandler = defineHandler({
  form: {
    '~standard': type({
      'bubbled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      event:
        "'conversation_message' | 'conversation_seen' | 'group_update' | 'group_message' | 'group_seen' | 'user_online' | 'user_update'",
      name: 'string',
      'object_id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      uri: 'string',
    })['~standard'],
  },
  response: { '~standard': EndpointPostWebhooksSchema['~standard'] },
})

export const deleteWebhooksIDHandler = defineHandler({
  param: {
    '~standard': type({
      ID: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
    })['~standard'],
  },
  response: { '~standard': EndpointDeleteWebhooksIDSchema['~standard'] },
})
