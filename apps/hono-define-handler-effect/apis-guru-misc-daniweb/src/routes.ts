import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApiPaginationSchema = Schema.Struct({
  limit: Schema.optionalKey(Schema.Number),
  offset: Schema.optionalKey(Schema.Number),
  total_records: Schema.optionalKey(Schema.Number),
})

export type ApiPagination = Schema.Schema.Type<typeof ApiPaginationSchema>

export const AppSchema = Schema.Struct({
  about: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot: Schema.optionalKey(Schema.String),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  id: Schema.Number,
  legal: Schema.optionalKey(
    Schema.Struct({
      privacy_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      tos_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
})

export type App = Schema.Schema.Type<typeof AppSchema>

export const BubbleSchema = Schema.Struct({
  about: Schema.optionalKey(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
  id: Schema.Number,
})

export type Bubble = Schema.Schema.Type<typeof BubbleSchema>

export const MemberSchema = Schema.Struct({
  id: Schema.Number,
  identity: Schema.optionalKey(
    Schema.Struct({
      avatar_uri: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      badge: Schema.optionalKey(Schema.String),
      profile_url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      username: Schema.optionalKey(Schema.String),
    }),
  ),
  location: Schema.optionalKey(Schema.Struct({ free_form: Schema.optionalKey(Schema.String) })),
  personal: Schema.optionalKey(
    Schema.Struct({
      about_me: Schema.optionalKey(Schema.String),
      birthday: Schema.optionalKey(Schema.String),
      interests: Schema.optionalKey(Schema.String),
      pc_specs: Schema.optionalKey(Schema.String),
    }),
  ),
  signature: Schema.optionalKey(
    Schema.Struct({
      parsed: Schema.optionalKey(Schema.String),
      raw: Schema.optionalKey(Schema.String),
    }),
  ),
  stats: Schema.optionalKey(
    Schema.Struct({
      answered_count: Schema.optionalKey(Schema.Number),
      endorsements_count: Schema.optionalKey(Schema.Number),
      posts_count: Schema.optionalKey(Schema.Number),
      reputation_count: Schema.optionalKey(Schema.Number),
    }),
  ),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const UserSchema = Schema.Struct({
  business_card: Schema.optionalKey(
    Schema.Struct({
      company_name: Schema.optionalKey(Schema.String),
      company_size: Schema.optionalKey(Schema.String),
      headline: Schema.optionalKey(Schema.String),
      industry: Schema.optionalKey(Schema.String),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      job_position: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  community_persona: Schema.optionalKey(MemberSchema),
  id: Schema.Number,
  profile: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Struct({
      available_status: Schema.optionalKey(Schema.Boolean),
      joined_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_activity_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      online_status: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type User = Schema.Schema.Type<typeof UserSchema>

type ConversationType = {
  first_message?: { author?: Schema.Schema.Type<typeof UserSchema>; timestamp?: string }
  id: number
  latest_message?: Schema.Schema.Type<typeof MessageSchema>
  user_a?: Schema.Schema.Type<typeof UserSchema>
  user_b?: Schema.Schema.Type<typeof UserSchema>
}

export const ConversationSchema: Schema.Codec<ConversationType, unknown> = Schema.Struct({
  first_message: Schema.optionalKey(
    Schema.Struct({
      author: Schema.optionalKey(UserSchema),
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.Number,
  latest_message: Schema.optionalKey(Schema.suspend(() => MessageSchema)),
  user_a: Schema.optionalKey(UserSchema),
  user_b: Schema.optionalKey(UserSchema),
})

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

type MessageType = {
  author?: Schema.Schema.Type<typeof UserSchema>
  conversation?: Schema.Schema.Type<typeof ConversationSchema>
  id: number
  last_seen?: { timestamp?: string; user?: Schema.Schema.Type<typeof UserSchema> }
  text?: { parsed?: string }
  timestamp?: string
}

export const MessageSchema: Schema.Codec<MessageType, unknown> = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  conversation: Schema.optionalKey(Schema.suspend(() => ConversationSchema)),
  id: Schema.Number,
  last_seen: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user: Schema.optionalKey(UserSchema),
    }),
  ),
  text: Schema.optionalKey(Schema.Struct({ parsed: Schema.optionalKey(Schema.String) })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteGroupsIDMemberships = Schema.Schema.Type<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

type GroupMessageType = {
  author?: Schema.Schema.Type<typeof UserSchema>
  group?: Schema.Schema.Type<typeof GroupSchema>
  id: number
  last_seen?: { timestamp?: string; user?: Schema.Schema.Type<typeof UserSchema> }
  moderated?: { deleted_status?: boolean }
  text?: { parsed?: string }
  timestamp?: string
}

export const GroupMessageSchema: Schema.Codec<GroupMessageType, unknown> = Schema.Struct({
  author: Schema.optionalKey(UserSchema),
  group: Schema.optionalKey(Schema.suspend(() => GroupSchema)),
  id: Schema.Number,
  last_seen: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      user: Schema.optionalKey(UserSchema),
    }),
  ),
  moderated: Schema.optionalKey(
    Schema.Struct({ deleted_status: Schema.optionalKey(Schema.Boolean) }),
  ),
  text: Schema.optionalKey(Schema.Struct({ parsed: Schema.optionalKey(Schema.String) })),
  timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type GroupMessage = Schema.Schema.Type<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string }
  id: number
  latest_message?: Schema.Schema.Type<typeof GroupMessageSchema>
  member_count?: number
  owner?: Schema.Schema.Type<typeof UserSchema>
  properties?: { description?: string; name?: string; privacy?: string; slug?: string }
}

export const GroupSchema: Schema.Codec<GroupType, unknown> = Schema.Struct({
  first_message: Schema.optionalKey(
    Schema.Struct({
      timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  id: Schema.Number,
  latest_message: Schema.optionalKey(Schema.suspend(() => GroupMessageSchema)),
  member_count: Schema.optionalKey(Schema.Number),
  owner: Schema.optionalKey(UserSchema),
  properties: Schema.optionalKey(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  status: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteGroupsMessagesID = Schema.Schema.Type<
  typeof EndpointDeleteGroupsMessagesIDSchema
>

export const EndpointDeletePositionsIDSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeletePositionsID = Schema.Schema.Type<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointDeleteWebhooksID = Schema.Schema.Type<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AppSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetApps = Schema.Schema.Type<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(AppSchema)),
})

export type EndpointGetAppsID = Schema.Schema.Type<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BubbleSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetAudiences = Schema.Schema.Type<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(BubbleSchema)),
})

export type EndpointGetAudiencesID = Schema.Schema.Type<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      conversations: Schema.optionalKey(Schema.Array(Schema.String)),
      locations: Schema.optionalKey(Schema.Array(Schema.String)),
      matches: Schema.optionalKey(Schema.Array(Schema.String)),
      people: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
})

export type EndpointGetAutocompletes = Schema.Schema.Type<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ConversationSchema)),
})

export type EndpointGetConversationsID = Schema.Schema.Type<typeof EndpointGetConversationsIDSchema>

export const EndpointGetConversationsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetConversationsIDMessages = Schema.Schema.Type<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived_status: Schema.optionalKey(Schema.Boolean),
        bubbled: Schema.optionalKey(
          Schema.Struct({ latest_message: Schema.optionalKey(MessageSchema) }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        earliest_unseen_message: Schema.optionalKey(MessageSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type EndpointGetConversationsIDStatuses = Schema.Schema.Type<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        archived_status: Schema.optionalKey(Schema.Boolean),
        bubbled: Schema.optionalKey(
          Schema.Struct({ latest_message: Schema.optionalKey(MessageSchema) }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        earliest_unseen_message: Schema.optionalKey(MessageSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetConversationsStatuses = Schema.Schema.Type<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroups = Schema.Schema.Type<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
})

export type EndpointGetGroupsID = Schema.Schema.Type<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group: Schema.optionalKey(GroupSchema),
        member: Schema.optionalKey(UserSchema),
        privileges: Schema.optionalKey(
          Schema.Struct({
            moderator: Schema.optionalKey(Schema.Boolean),
            owner: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsIDMemberships = Schema.Schema.Type<
  typeof EndpointGetGroupsIDMembershipsSchema
>

export const EndpointGetGroupsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsIDMessages = Schema.Schema.Type<
  typeof EndpointGetGroupsIDMessagesSchema
>

export const EndpointGetGroupsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        earliest_unseen_message: Schema.optionalKey(GroupMessageSchema),
        group: Schema.optionalKey(GroupSchema),
        membership_status: Schema.optionalKey(Schema.Boolean),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
})

export type EndpointGetGroupsIDStatuses = Schema.Schema.Type<
  typeof EndpointGetGroupsIDStatusesSchema
>

export const EndpointGetGroupsMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
})

export type EndpointGetGroupsMessagesID = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDSchema
>

export const GroupMessageDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  message: Schema.optionalKey(GroupMessageSchema),
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export type GroupMessageData = Schema.Schema.Type<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsMessagesIDMetadata = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetGroupsMessagesIDMetadataCollections = Schema.Schema.Type<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        earliest_unseen_message: Schema.optionalKey(GroupMessageSchema),
        group: Schema.optionalKey(GroupSchema),
        new_message_count: Schema.optionalKey(Schema.Number),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetGroupsStatuses = Schema.Schema.Type<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type EndpointGetIndustries = Schema.Schema.Type<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.String),
        emoticon: Schema.optionalKey(Schema.String),
        image: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
})

export type EndpointGetMarkdownEmoticons = Schema.Schema.Type<
  typeof EndpointGetMarkdownEmoticonsSchema
>

export const EndpointGetMessagesIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageSchema)),
})

export type EndpointGetMessagesID = Schema.Schema.Type<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  message: Schema.optionalKey(MessageSchema),
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
})

export type MessageData = Schema.Schema.Type<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(MessageDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetMessagesIDMetadata = Schema.Schema.Type<
  typeof EndpointGetMessagesIDMetadataSchema
>

export const EndpointGetMessagesIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetMessagesIDMetadataCollections = Schema.Schema.Type<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsers = Schema.Schema.Type<typeof EndpointGetUsersSchema>

export const MeSchema = Schema.Struct({
  business_card: Schema.optionalKey(
    Schema.Struct({
      company_name: Schema.optionalKey(Schema.String),
      company_size: Schema.optionalKey(Schema.String),
      headline: Schema.optionalKey(Schema.String),
      industry: Schema.optionalKey(Schema.String),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      job_position: Schema.optionalKey(Schema.String),
      summary: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(
        Schema.Struct({
          thumbshot_uri: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    }),
  ),
  community_persona: Schema.optionalKey(MemberSchema),
  id: Schema.Number,
  location: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(Schema.Number),
      ip_address: Schema.optionalKey(Schema.String),
      latitude: Schema.optionalKey(Schema.String),
      longitude: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
    }),
  ),
  matching: Schema.optionalKey(
    Schema.Struct({
      goals: Schema.optionalKey(Schema.Array(Schema.String)),
      interest_tags: Schema.optionalKey(Schema.Array(Schema.String)),
      location_importance: Schema.optionalKey(Schema.String),
      targeted_industry: Schema.optionalKey(Schema.String),
    }),
  ),
  profile: Schema.optionalKey(
    Schema.Struct({
      first_name: Schema.optionalKey(Schema.String),
      introduction: Schema.optionalKey(Schema.String),
      last_name: Schema.optionalKey(Schema.String),
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      email: Schema.optionalKey(Schema.String),
      email_verified: Schema.optionalKey(Schema.Boolean),
      notifications: Schema.optionalKey(Schema.String),
      timezone: Schema.optionalKey(Schema.Number),
    }),
  ),
  usage: Schema.optionalKey(
    Schema.Struct({
      available_status: Schema.optionalKey(Schema.Boolean),
      joined_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      last_activity_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      online_status: Schema.optionalKey(Schema.Boolean),
    }),
  ),
})

export type Me = Schema.Schema.Type<typeof MeSchema>

export const EndpointGetUsers2Schema = Schema.Struct({ data: Schema.optionalKey(MeSchema) })

export type EndpointGetUsers2 = Schema.Schema.Type<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserSchema)),
})

export type EndpointGetUsersID = Schema.Schema.Type<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupSchema)),
})

export type EndpointGetUsersIDGroups = Schema.Schema.Type<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersIDGroupsMessages = Schema.Schema.Type<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  content: Schema.optionalKey(
    Schema.Struct({
      key: Schema.optionalKey(Schema.String),
      value: Schema.optionalKey(Schema.String),
    }),
  ),
  id: Schema.Number,
  owner: Schema.optionalKey(UserSchema),
  settings: Schema.optionalKey(Schema.Struct({ privacy: Schema.optionalKey(Schema.String) })),
  status: Schema.optionalKey(
    Schema.Struct({
      last_updated_timestamp: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  user: Schema.optionalKey(UserSchema),
})

export type UserData = Schema.Schema.Type<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(UserDataSchema)),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersIDMetadata = Schema.Schema.Type<typeof EndpointGetUsersIDMetadataSchema>

export const EndpointGetUsersIDMetadataCollectionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type EndpointGetUsersIDMetadataCollections = Schema.Schema.Type<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  category: Schema.optionalKey(Schema.String),
  id: Schema.Number,
  organization: Schema.optionalKey(
    Schema.Struct({
      industry: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      size: Schema.optionalKey(Schema.String),
      ticker: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  role: Schema.optionalKey(
    Schema.Struct({
      end_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      summary: Schema.optionalKey(Schema.String),
      title: Schema.optionalKey(Schema.String),
    }),
  ),
  user: Schema.optionalKey(UserSchema),
})

export type Position = Schema.Schema.Type<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(PositionSchema)),
})

export type EndpointGetUsersIDPositions = Schema.Schema.Type<
  typeof EndpointGetUsersIDPositionsSchema
>

export const EndpointGetUsersIDSynergiesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        additional: Schema.optionalKey(
          Schema.Struct({
            metadata_count: Schema.optionalKey(Schema.Number),
            positions_count: Schema.optionalKey(Schema.Number),
          }),
        ),
        conversation: Schema.optionalKey(ConversationSchema),
        match: Schema.optionalKey(
          Schema.Struct({
            algorithmic_match: Schema.optionalKey(Schema.Boolean),
            complementary_goals: Schema.optionalKey(Schema.Array(Schema.String)),
            distance_away: Schema.optionalKey(
              Schema.Struct({
                miles: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isBetween({
                      minimum: -3.4028234663852886e38,
                      maximum: 3.4028234663852886e38,
                    }),
                  ),
                ),
              }),
            ),
            industry: Schema.optionalKey(
              Schema.Struct({
                complementary: Schema.optionalKey(Schema.Boolean),
                mutual_match: Schema.optionalKey(Schema.Boolean),
                similar: Schema.optionalKey(Schema.Boolean),
              }),
            ),
            mutual_connections: Schema.optionalKey(
              Schema.Struct({ count: Schema.optionalKey(Schema.Number) }),
            ),
            recommendation_strength: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        meet: Schema.optionalKey(
          Schema.Struct({
            payment: Schema.optionalKey(
              Schema.Struct({
                paypal: Schema.optionalKey(
                  Schema.Struct({
                    url: Schema.optionalKey(
                      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                    ),
                  }),
                ),
              }),
            ),
            price_usd: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        relationship: Schema.optionalKey(
          Schema.Struct({
            existing_bubbled_conversation: Schema.optionalKey(Schema.Boolean),
            existing_conversation: Schema.optionalKey(Schema.Boolean),
            muted: Schema.optionalKey(Schema.Boolean),
            skipped: Schema.optionalKey(Schema.Boolean),
          }),
        ),
      }),
    ),
  ),
})

export type EndpointGetUsersIDSynergies = Schema.Schema.Type<
  typeof EndpointGetUsersIDSynergiesSchema
>

export const EndpointGetUsersNearbySchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        distance_away: Schema.optionalKey(
          Schema.Struct({
            miles: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointGetUsersNearby = Schema.Schema.Type<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = Schema.Struct({
  app: Schema.optionalKey(AppSchema),
  event: Schema.optionalKey(Schema.Struct({ action: Schema.optionalKey(Schema.String) })),
  id: Schema.Number,
  name: Schema.optionalKey(Schema.String),
  object: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.Number),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  uri: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  user: Schema.optionalKey(UserSchema),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(WebhookSchema)),
})

export type EndpointGetWebhooks = Schema.Schema.Type<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      archived_status: Schema.optionalKey(Schema.Boolean),
      conversation: Schema.optionalKey(ConversationSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchConversationsIDStatuses = Schema.Schema.Type<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = Schema.Struct({
  data: Schema.optionalKey(GroupSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchGroupsID = Schema.Schema.Type<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        group: Schema.optionalKey(GroupSchema),
        member: Schema.optionalKey(UserSchema),
        privileges: Schema.optionalKey(
          Schema.Struct({ moderator: Schema.optionalKey(Schema.Boolean) }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchGroupsIDMemberships = Schema.Schema.Type<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = Schema.Struct({
  data: Schema.optionalKey(PositionSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchPositionsID = Schema.Schema.Type<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = Schema.Struct({
  data: Schema.optionalKey(MeSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchUsers = Schema.Schema.Type<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      relationship: Schema.optionalKey(
        Schema.Struct({
          muted: Schema.optionalKey(Schema.Boolean),
          skipped: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPatchUsersIDSynergies = Schema.Schema.Type<
  typeof EndpointPatchUsersIDSynergiesSchema
>

export const EndpointPostAudiencesIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      audience: Schema.optionalKey(Schema.Struct({ id: Schema.optionalKey(Schema.Number) })),
      member: Schema.optionalKey(UserSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostAudiencesIDMemberships = Schema.Schema.Type<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostConversationsIDMessages = Schema.Schema.Type<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        conversation_count: Schema.optionalKey(Schema.Number),
        conversation_id: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(MessageSchema),
        last_message: Schema.optionalKey(MessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsIDSchedules = Schema.Schema.Type<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(MessageSchema),
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsIDSearches = Schema.Schema.Type<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        conversation_count: Schema.optionalKey(Schema.Number),
        conversation_id: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(MessageSchema),
        last_message: Schema.optionalKey(MessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsSchedules = Schema.Schema.Type<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        message: Schema.optionalKey(MessageSchema),
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostConversationsSearches = Schema.Schema.Type<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = Schema.Struct({
  data: Schema.optionalKey(GroupSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroups = Schema.Schema.Type<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      group: Schema.optionalKey(GroupSchema),
      member: Schema.optionalKey(UserSchema),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsIDMemberships = Schema.Schema.Type<
  typeof EndpointPostGroupsIDMembershipsSchema
>

export const EndpointPostGroupsIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(GroupMessageSchema)),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsIDMessages = Schema.Schema.Type<
  typeof EndpointPostGroupsIDMessagesSchema
>

export const EndpointPostGroupsIDSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(GroupMessageSchema),
        group_count: Schema.optionalKey(Schema.Number),
        group_id: Schema.optionalKey(Schema.Number),
        last_message: Schema.optionalKey(GroupMessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsIDSchedules = Schema.Schema.Type<
  typeof EndpointPostGroupsIDSchedulesSchema
>

export const EndpointPostGroupsMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostGroupsMessagesIDMetadata = Schema.Schema.Type<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        message: Schema.optionalKey(GroupMessageSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsMessagesMetadataFilters = Schema.Schema.Type<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        author_count: Schema.optionalKey(Schema.Number),
        date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        first_message: Schema.optionalKey(GroupMessageSchema),
        group_count: Schema.optionalKey(Schema.Number),
        group_id: Schema.optionalKey(Schema.Number),
        last_message: Schema.optionalKey(GroupMessageSchema),
        message_count: Schema.optionalKey(Schema.Number),
        my_message_count: Schema.optionalKey(Schema.Number),
        navigation: Schema.optionalKey(
          Schema.Struct({
            earliest_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            next_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            previous_date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
          }),
        ),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostGroupsSchedules = Schema.Schema.Type<
  typeof EndpointPostGroupsSchedulesSchema
>

export const EndpointPostMarkdownSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      parsed: Schema.optionalKey(Schema.String),
      raw: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type EndpointPostMarkdown = Schema.Schema.Type<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostMessagesIDMetadata = Schema.Schema.Type<
  typeof EndpointPostMessagesIDMetadataSchema
>

export const EndpointPostMessagesMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        message: Schema.optionalKey(MessageSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostMessagesMetadataFilters = Schema.Schema.Type<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = Schema.Struct({
  data: Schema.optionalKey(PositionSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostPositions = Schema.Schema.Type<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersIDMessages = Schema.Schema.Type<
  typeof EndpointPostUsersIDMessagesSchema
>

export const EndpointPostUsersIDMetadataSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersIDMetadata = Schema.Schema.Type<
  typeof EndpointPostUsersIDMetadataSchema
>

export const EndpointPostUsersInvitesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      discovered: Schema.optionalKey(
        Schema.Struct({ users: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
      emailed: Schema.optionalKey(
        Schema.Struct({ emails: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      existing: Schema.optionalKey(
        Schema.Struct({ conversations: Schema.optionalKey(Schema.Array(UserSchema)) }),
      ),
      invalid: Schema.optionalKey(
        Schema.Struct({ emails: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    }),
  ),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostUsersInvites = Schema.Schema.Type<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        matched_metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Array(Schema.String)),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostUsersMetadataFilters = Schema.Schema.Type<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        relevance: Schema.optionalKey(
          Schema.Struct({
            score: Schema.optionalKey(
              Schema.Number.check(
                Schema.isBetween({
                  minimum: -3.4028234663852886e38,
                  maximum: 3.4028234663852886e38,
                }),
              ),
            ),
          }),
        ),
        user: Schema.optionalKey(UserSchema),
      }),
    ),
  ),
  pagination: Schema.optionalKey(ApiPaginationSchema),
})

export type EndpointPostUsersSearches = Schema.Schema.Type<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = Schema.Struct({
  data: Schema.optionalKey(WebhookSchema),
  success: Schema.optionalKey(Schema.Boolean),
})

export type EndpointPostWebhooks = Schema.Schema.Type<typeof EndpointPostWebhooksSchema>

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
      schema: Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        limit: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(50)),
        ),
        offset: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(0)),
        ),
        roll_up: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        sort: Schema.Literals(['asc', 'desc']).pipe(
          Schema.withDecodingDefault(Effect.succeed('desc')),
        ),
      }),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        date: Schema.optionalKey(Schema.String),
        gt_message_id: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        limit: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(50)),
        ),
        offset: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(0)),
        ),
        query: Schema.String,
      }),
    },
  },
  required: true,
}
export const PostGroupsMessagesMetadataFiltersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        limit: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(50)),
        ),
        metadata_0_key: Schema.optionalKey(Schema.String),
        'metadata_0_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
        metadata_1_key: Schema.optionalKey(Schema.String),
        'metadata_1_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
        metadata_2_key: Schema.optionalKey(Schema.String),
        'metadata_2_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
        offset: Schema.Number.check(Schema.isInt32()).pipe(
          Schema.withDecodingDefault(Effect.succeed(0)),
        ),
      }),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        metadata_0_key: Schema.optionalKey(Schema.String),
        metadata_0_privacy: Schema.optionalKey(
          Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
        ),
        'metadata_0_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
        metadata_1_key: Schema.optionalKey(Schema.String),
        metadata_1_privacy: Schema.optionalKey(
          Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
        ),
        'metadata_1_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
        metadata_2_key: Schema.optionalKey(Schema.String),
        metadata_2_privacy: Schema.optionalKey(
          Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
        ),
        'metadata_2_values[]': Schema.optionalKey(Schema.Array(Schema.String)),
      }),
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: Schema.Struct({
        category: Schema.Literals([
          'Experience',
          'Education',
          'Awards',
          'Affiliations',
          'Portfolio',
        ]),
        end_date: Schema.optionalKey(Schema.String),
        organization: Schema.String,
        organization_size: Schema.optionalKey(
          Schema.Literals([
            'Self-employed',
            '2 - 9 Employees',
            '10 - 49 Employees',
            '50 - 99 Employees',
            '100 - 499 Employees',
            '500 - 999 Employees',
            '1000 - 4999 Employees',
            '5000+ Employees',
            "Don't Know",
          ]),
        ),
        position: Schema.optionalKey(
          Schema.Literals([
            'Executive Management (C-level)',
            'VP-level Executive',
            'Manager / Director / Supervisor',
            'Systems Development',
            'Software Development',
            'Web Developer',
            'IT Consultant',
            'Technical Support',
            'Sales',
            'Other technology related',
            'Other non-technology related',
            'Student',
            'Retired',
          ]),
        ),
        role: Schema.String,
        start_date: Schema.String,
        summary: Schema.optionalKey(Schema.String),
        url: Schema.optionalKey(Schema.String),
      }),
    },
  },
  required: true,
}

export const getAppsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetAppsSchema),
})

export const getAppsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetAppsIDSchema),
})

export const getAudiencesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetAudiencesSchema),
})

export const getAudiencesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetAudiencesIDSchema),
})

export const postAudiencesIDMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostAudiencesIDMembershipsSchema),
})

export const getAutocompletesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(EndpointGetAutocompletesSchema),
})

export const postConversationsSchedulesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      roll_up: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostConversationsSchedulesSchema),
})

export const postConversationsSearchesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      gt_message_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      query: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostConversationsSearchesSchema),
})

export const getConversationsStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(
        Schema.Literals(['new', 'introductions', 'unreplied', 'notifications']),
      ),
      include_archived: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetConversationsStatusesSchema),
})

export const getConversationsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetConversationsIDSchema),
})

export const getConversationsIDMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      gt_message_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      exclude_self: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      date: Schema.optionalKey(Schema.String),
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      record_seen: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetConversationsIDMessagesSchema),
})

export const postConversationsIDMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      text_emoticons: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      text_raw: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostConversationsIDMessagesSchema),
})

export const postConversationsIDSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      roll_up: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostConversationsIDSchedulesSchema),
})

export const postConversationsIDSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      gt_message_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      query: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostConversationsIDSearchesSchema),
})

export const getConversationsIDStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetConversationsIDStatusesSchema),
})

export const patchConversationsIDStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      archived_status: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchConversationsIDStatusesSchema),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsSchema),
})

export const postGroupsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.String,
      name: Schema.String,
      passphrase: Schema.optionalKey(Schema.String),
      privacy: Schema.Literals(['Public', 'Unlisted', 'Private']),
      slug: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsSchema),
})

export const postGroupsMessagesMetadataFiltersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      metadata_0_key: Schema.optionalKey(Schema.String),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsMessagesMetadataFiltersSchema),
})

export const getGroupsMessagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsMessagesIDSchema),
})

export const deleteGroupsMessagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointDeleteGroupsMessagesIDSchema),
})

export const getGroupsMessagesIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsMessagesIDMetadataSchema),
})

export const postGroupsMessagesIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsMessagesIDMetadataSchema),
})

export const getGroupsMessagesIDMetadataCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsMessagesIDMetadataCollectionsSchema),
})

export const postGroupsSchedulesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      roll_up: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsSchedulesSchema),
})

export const getGroupsStatusesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      existing_membership: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsStatusesSchema),
})

export const getGroupsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsIDSchema),
})

export const patchGroupsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      passphrase: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.Literals(['Public', 'Unlisted', 'Private'])),
      slug: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchGroupsIDSchema),
})

export const getGroupsIDMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      moderators_only: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsIDMembershipsSchema),
})

export const postGroupsIDMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      passphrase: Schema.optionalKey(Schema.String),
      user_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsIDMembershipsSchema),
})

export const deleteGroupsIDMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointDeleteGroupsIDMembershipsSchema),
})

export const patchGroupsIDMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      moderator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      user_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32()),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchGroupsIDMembershipsSchema),
})

export const getGroupsIDMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      gt_message_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      exclude_self: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      include_deleted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      date: Schema.optionalKey(Schema.String),
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      record_seen: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsIDMessagesSchema),
})

export const postGroupsIDMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      text_emoticons: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      text_raw: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsIDMessagesSchema),
})

export const postGroupsIDSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      date: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      roll_up: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sort: Schema.Literals(['asc', 'desc']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('desc')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostGroupsIDSchedulesSchema),
})

export const getGroupsIDStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetGroupsIDStatusesSchema),
})

export const getIndustriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EndpointGetIndustriesSchema),
})

export const postMarkdownHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      text_emoticons: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      text_raw: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostMarkdownSchema),
})

export const getMarkdownEmoticonsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EndpointGetMarkdownEmoticonsSchema),
})

export const postMessagesMetadataFiltersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      metadata_0_key: Schema.optionalKey(Schema.String),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostMessagesMetadataFiltersSchema),
})

export const getMessagesIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetMessagesIDSchema),
})

export const getMessagesIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetMessagesIDMetadataSchema),
})

export const postMessagesIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostMessagesIDMetadataSchema),
})

export const getMessagesIDMetadataCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetMessagesIDMetadataCollectionsSchema),
})

export const postPositionsHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.Literals(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
      end_date: Schema.optionalKey(Schema.String),
      organization: Schema.String,
      organization_size: Schema.optionalKey(
        Schema.Literals([
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ]),
      ),
      position: Schema.optionalKey(
        Schema.Literals([
          'Executive Management (C-level)',
          'VP-level Executive',
          'Manager / Director / Supervisor',
          'Systems Development',
          'Software Development',
          'Web Developer',
          'IT Consultant',
          'Technical Support',
          'Sales',
          'Other technology related',
          'Other non-technology related',
          'Student',
          'Retired',
        ]),
      ),
      role: Schema.String,
      start_date: Schema.String,
      summary: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostPositionsSchema),
})

export const deletePositionsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointDeletePositionsIDSchema),
})

export const patchPositionsIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      category: Schema.Literals(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
      end_date: Schema.optionalKey(Schema.String),
      organization: Schema.String,
      organization_size: Schema.optionalKey(
        Schema.Literals([
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ]),
      ),
      position: Schema.optionalKey(
        Schema.Literals([
          'Executive Management (C-level)',
          'VP-level Executive',
          'Manager / Director / Supervisor',
          'Systems Development',
          'Software Development',
          'Web Developer',
          'IT Consultant',
          'Technical Support',
          'Sales',
          'Other technology related',
          'Other non-technology related',
          'Student',
          'Retired',
        ]),
      ),
      role: Schema.String,
      start_date: Schema.String,
      summary: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchPositionsIDSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['connections', 'matches', 'skipped', 'muted']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('connections')),
      ),
      order_by: Schema.Literals([
        'id',
        'last_activity',
        'first_name',
        'last_name',
        'industry',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersSchema),
})

export const postUsersInvitesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      csv: Schema.optionalKey(Schema.instanceOf(File)),
      'emails[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostUsersInvitesSchema),
})

export const postUsersMetadataFiltersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      metadata_0_key: Schema.optionalKey(Schema.String),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostUsersMetadataFiltersSchema),
})

export const getUsersNearbyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersNearbySchema),
})

export const postUsersSearchesHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      active_within_x_days: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'audience_ids[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ),
      ),
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      exclude_connections: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      exclude_matches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      exclude_muted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      exclude_skipped: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      geo_latitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      geo_longitude: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      geo_miles_away: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          ),
      ),
      group_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      location_city_query: Schema.optionalKey(Schema.String),
      location_city_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      location_country_query: Schema.optionalKey(Schema.String),
      location_country_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      location_region_query: Schema.optionalKey(Schema.String),
      location_region_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_query: Schema.optionalKey(Schema.String),
      metadata_0_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_query: Schema.optionalKey(Schema.String),
      metadata_1_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_query: Schema.optionalKey(Schema.String),
      metadata_2_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      position_organization_query: Schema.optionalKey(Schema.String),
      position_organization_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      position_role_query: Schema.optionalKey(Schema.String),
      position_role_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      position_summary_query: Schema.optionalKey(Schema.String),
      position_summary_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      profile_first_name_query: Schema.optionalKey(Schema.String),
      profile_first_name_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      profile_goals_query: Schema.optionalKey(Schema.String),
      profile_goals_weight: Schema.optionalKey(Schema.String),
      profile_headline_query: Schema.optionalKey(Schema.String),
      profile_headline_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      profile_industry_query: Schema.optionalKey(Schema.String),
      profile_industry_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      profile_last_name_query: Schema.optionalKey(Schema.String),
      profile_last_name_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      profile_pitch_query: Schema.optionalKey(Schema.String),
      profile_pitch_weight: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostUsersSearchesSchema),
})

export const getUsersIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDSchema),
})

export const getUsersIDGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDGroupsSchema),
})

export const getUsersIDGroupsMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDGroupsMessagesSchema),
})

export const postUsersIDMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      text_emoticons: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      text_raw: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostUsersIDMessagesSchema),
})

export const getUsersIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDMetadataSchema),
})

export const postUsersIDMetadataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      metadata_0_key: Schema.optionalKey(Schema.String),
      metadata_0_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_0_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_1_key: Schema.optionalKey(Schema.String),
      metadata_1_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_1_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      metadata_2_key: Schema.optionalKey(Schema.String),
      metadata_2_privacy: Schema.optionalKey(
        Schema.Literals(['Public', 'Private', 'Bubbled', 'User']),
      ),
      'metadata_2_values[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostUsersIDMetadataSchema),
})

export const getUsersIDMetadataCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDMetadataCollectionsSchema),
})

export const getUsersIDPositionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDPositionsSchema),
})

export const getUsersIDSynergiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointGetUsersIDSynergiesSchema),
})

export const patchUsersIDSynergiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      relationship_muted: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      relationship_skipped: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchUsersIDSynergiesSchema),
})

export const getUsersHandler2 = defineHandler({
  response: Schema.toStandardSchemaV1(EndpointGetUsersSchema),
})

export const patchUsersHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      company: Schema.optionalKey(Schema.String),
      company_size: Schema.optionalKey(
        Schema.Literals([
          'Self-employed',
          '2 - 9 Employees',
          '10 - 49 Employees',
          '50 - 99 Employees',
          '100 - 499 Employees',
          '500 - 999 Employees',
          '1000 - 4999 Employees',
          '5000+ Employees',
          "Don't Know",
        ]),
      ),
      first_name: Schema.optionalKey(Schema.String),
      'goals[]': Schema.optionalKey(
        Schema.Union([
          Schema.Literal('Find business partnerships'),
          Schema.Literal('Find prospective clients'),
          Schema.Literal('Hire employees'),
          Schema.Literal('Find a job'),
          Schema.Literal('Find a co-founder'),
          Schema.Literal('Receive mentorship from others'),
          Schema.Literal('Mentor others'),
        ]),
      ),
      headline: Schema.optionalKey(Schema.String),
      industry: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      introduction: Schema.optionalKey(Schema.String),
      job_position: Schema.optionalKey(
        Schema.Literals([
          'Executive Management (C-level)',
          'VP-level Executive',
          'Manager / Director / Supervisor',
          'Systems Development',
          'Software Development',
          'Web Developer',
          'IT Consultant',
          'Technical Support',
          'Sales',
          'Other technology related',
          'Other non-technology related',
          'Student',
          'Retired',
        ]),
      ),
      last_name: Schema.optionalKey(Schema.String),
      location_importance: Schema.optionalKey(Schema.Literals(['Yes', 'Somewhat', 'No'])),
      'match_tags[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      pitch: Schema.optionalKey(Schema.String),
      'tags[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      targeted_industry: Schema.optionalKey(
        Schema.Literals([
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
        ]),
      ),
      url: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPatchUsersSchema),
})

export const getWebhooksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(EndpointGetWebhooksSchema),
})

export const postWebhooksHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bubbled: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      event: Schema.Literals([
        'conversation_message',
        'conversation_seen',
        'group_update',
        'group_message',
        'group_seen',
        'user_online',
        'user_update',
      ]),
      name: Schema.String,
      object_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      uri: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointPostWebhooksSchema),
})

export const deleteWebhooksIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      ID: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
    }),
  ),
  response: Schema.toStandardSchemaV1(EndpointDeleteWebhooksIDSchema),
})
