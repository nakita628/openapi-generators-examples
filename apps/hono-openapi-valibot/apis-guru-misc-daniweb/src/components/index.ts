import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const ApiPaginationSchema = v.pipe(
  v.partial(v.object({ limit: v.number(), offset: v.number(), total_records: v.number() })),
  v.metadata({ ref: 'Api-pagination' }),
)

export type ApiPagination = v.InferOutput<typeof ApiPaginationSchema>

export const AppSchema = v.pipe(
  v.object({
    about: v.optional(
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          website: v.partial(v.object({ thumbshot: v.string(), url: v.pipe(v.string(), v.url()) })),
        }),
      ),
    ),
    id: v.number(),
    legal: v.optional(
      v.partial(
        v.object({
          privacy_url: v.pipe(v.string(), v.url()),
          tos_url: v.pipe(v.string(), v.url()),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'App' }),
)

export type App = v.InferOutput<typeof AppSchema>

export const BubbleSchema = v.pipe(
  v.object({ about: v.optional(v.partial(v.object({ name: v.string() }))), id: v.number() }),
  v.metadata({ ref: 'Bubble' }),
)

export type Bubble = v.InferOutput<typeof BubbleSchema>

export const MemberSchema = v.pipe(
  v.object({
    id: v.number(),
    identity: v.optional(
      v.partial(
        v.object({
          avatar_uri: v.pipe(v.string(), v.url()),
          badge: v.string(),
          profile_url: v.pipe(v.string(), v.url()),
          username: v.string(),
        }),
      ),
    ),
    location: v.optional(v.partial(v.object({ free_form: v.string() }))),
    personal: v.optional(
      v.partial(
        v.object({
          about_me: v.string(),
          birthday: v.string(),
          interests: v.string(),
          pc_specs: v.string(),
        }),
      ),
    ),
    signature: v.optional(v.partial(v.object({ parsed: v.string(), raw: v.string() }))),
    stats: v.optional(
      v.partial(
        v.object({
          answered_count: v.number(),
          endorsements_count: v.number(),
          posts_count: v.number(),
          reputation_count: v.number(),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const UserSchema = v.pipe(
  v.object({
    business_card: v.optional(
      v.partial(
        v.object({
          company_name: v.string(),
          company_size: v.string(),
          headline: v.string(),
          industry: v.string(),
          interest_tags: v.array(v.string()),
          job_position: v.string(),
          summary: v.string(),
          website: v.partial(
            v.object({
              thumbshot_uri: v.pipe(v.string(), v.url()),
              url: v.pipe(v.string(), v.url()),
            }),
          ),
        }),
      ),
    ),
    community_persona: v.optional(MemberSchema),
    id: v.number(),
    profile: v.optional(v.partial(v.object({ first_name: v.string(), last_name: v.string() }))),
    usage: v.optional(
      v.partial(
        v.object({
          available_status: v.boolean(),
          joined_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_activity_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          online_status: v.boolean(),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

type ConversationType = {
  first_message?:
    | { author?: v.InferOutput<typeof UserSchema> | undefined; timestamp?: string | undefined }
    | undefined
  id: number
  latest_message?: v.InferOutput<typeof MessageSchema> | undefined
  user_a?: v.InferOutput<typeof UserSchema> | undefined
  user_b?: v.InferOutput<typeof UserSchema> | undefined
}

export const ConversationSchema: v.GenericSchema<ConversationType> = v.pipe(
  v.object({
    first_message: v.optional(
      v.partial(
        v.object({
          author: UserSchema,
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    id: v.number(),
    latest_message: v.optional(v.lazy(() => MessageSchema)),
    user_a: v.optional(UserSchema),
    user_b: v.optional(UserSchema),
  }),
  v.metadata({ ref: 'Conversation' }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

type MessageType = {
  author?: v.InferOutput<typeof UserSchema> | undefined
  conversation?: v.InferOutput<typeof ConversationSchema> | undefined
  id: number
  last_seen?:
    | { timestamp?: string | undefined; user?: v.InferOutput<typeof UserSchema> | undefined }
    | undefined
  text?: { parsed?: string | undefined } | undefined
  timestamp?: string | undefined
}

export const MessageSchema: v.GenericSchema<MessageType> = v.pipe(
  v.object({
    author: v.optional(UserSchema),
    conversation: v.optional(v.lazy(() => ConversationSchema)),
    id: v.number(),
    last_seen: v.optional(
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user: UserSchema,
        }),
      ),
    ),
    text: v.optional(v.partial(v.object({ parsed: v.string() }))),
    timestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = v.pipe(
  v.partial(v.object({ success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-delete-groups-ID-memberships' }),
)

export type EndpointDeleteGroupsIDMemberships = v.InferOutput<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

type GroupMessageType = {
  author?: v.InferOutput<typeof UserSchema> | undefined
  group?: v.InferOutput<typeof GroupSchema> | undefined
  id: number
  last_seen?:
    | { timestamp?: string | undefined; user?: v.InferOutput<typeof UserSchema> | undefined }
    | undefined
  moderated?: { deleted_status?: boolean | undefined } | undefined
  text?: { parsed?: string | undefined } | undefined
  timestamp?: string | undefined
}

export const GroupMessageSchema: v.GenericSchema<GroupMessageType> = v.pipe(
  v.object({
    author: v.optional(UserSchema),
    group: v.optional(v.lazy(() => GroupSchema)),
    id: v.number(),
    last_seen: v.optional(
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          user: UserSchema,
        }),
      ),
    ),
    moderated: v.optional(v.partial(v.object({ deleted_status: v.boolean() }))),
    text: v.optional(v.partial(v.object({ parsed: v.string() }))),
    timestamp: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'Group_message' }),
)

export type GroupMessage = v.InferOutput<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string | undefined } | undefined
  id: number
  latest_message?: v.InferOutput<typeof GroupMessageSchema> | undefined
  member_count?: number | undefined
  owner?: v.InferOutput<typeof UserSchema> | undefined
  properties?:
    | {
        description?: string | undefined
        name?: string | undefined
        privacy?: string | undefined
        slug?: string | undefined
      }
    | undefined
}

export const GroupSchema: v.GenericSchema<GroupType> = v.pipe(
  v.object({
    first_message: v.optional(
      v.partial(
        v.object({
          timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    id: v.number(),
    latest_message: v.optional(v.lazy(() => GroupMessageSchema)),
    member_count: v.optional(v.number()),
    owner: v.optional(UserSchema),
    properties: v.optional(
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          privacy: v.string(),
          slug: v.string(),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Group' }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageSchema), status: v.boolean() })),
  v.metadata({ ref: 'Endpoint-delete-groups-messages-ID' }),
)

export type EndpointDeleteGroupsMessagesID = v.InferOutput<
  typeof EndpointDeleteGroupsMessagesIDSchema
>

export const EndpointDeletePositionsIDSchema = v.pipe(
  v.partial(v.object({ success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-delete-positions-ID' }),
)

export type EndpointDeletePositionsID = v.InferOutput<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = v.pipe(
  v.partial(v.object({ success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-delete-webhooks-ID' }),
)

export type EndpointDeleteWebhooksID = v.InferOutput<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = v.pipe(
  v.partial(v.object({ data: v.array(AppSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-apps' }),
)

export type EndpointGetApps = v.InferOutput<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(AppSchema) })),
  v.metadata({ ref: 'Endpoint-get-apps-ID' }),
)

export type EndpointGetAppsID = v.InferOutput<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = v.pipe(
  v.partial(v.object({ data: v.array(BubbleSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-audiences' }),
)

export type EndpointGetAudiences = v.InferOutput<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(BubbleSchema) })),
  v.metadata({ ref: 'Endpoint-get-audiences-ID' }),
)

export type EndpointGetAudiencesID = v.InferOutput<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          conversations: v.array(v.string()),
          locations: v.array(v.string()),
          matches: v.array(v.string()),
          people: v.array(v.string()),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-autocompletes' }),
)

export type EndpointGetAutocompletes = v.InferOutput<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(ConversationSchema) })),
  v.metadata({ ref: 'Endpoint-get-conversations-ID' }),
)

export type EndpointGetConversationsID = v.InferOutput<typeof EndpointGetConversationsIDSchema>

export const EndpointGetConversationsIDMessagesSchema = v.pipe(
  v.partial(v.object({ data: v.array(MessageSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-conversations-ID-messages' }),
)

export type EndpointGetConversationsIDMessages = v.InferOutput<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            archived_status: v.boolean(),
            bubbled: v.partial(v.object({ latest_message: MessageSchema })),
            conversation: ConversationSchema,
            earliest_unseen_message: MessageSchema,
            new_message_count: v.number(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-conversations-ID-statuses' }),
)

export type EndpointGetConversationsIDStatuses = v.InferOutput<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            archived_status: v.boolean(),
            bubbled: v.partial(v.object({ latest_message: MessageSchema })),
            conversation: ConversationSchema,
            earliest_unseen_message: MessageSchema,
            new_message_count: v.number(),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-conversations-statuses' }),
)

export type EndpointGetConversationsStatuses = v.InferOutput<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-groups' }),
)

export type EndpointGetGroups = v.InferOutput<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupSchema) })),
  v.metadata({ ref: 'Endpoint-get-groups-ID' }),
)

export type EndpointGetGroupsID = v.InferOutput<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            group: GroupSchema,
            member: UserSchema,
            privileges: v.partial(v.object({ moderator: v.boolean(), owner: v.boolean() })),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-groups-ID-memberships' }),
)

export type EndpointGetGroupsIDMemberships = v.InferOutput<
  typeof EndpointGetGroupsIDMembershipsSchema
>

export const EndpointGetGroupsIDMessagesSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-groups-ID-messages' }),
)

export type EndpointGetGroupsIDMessages = v.InferOutput<typeof EndpointGetGroupsIDMessagesSchema>

export const EndpointGetGroupsIDStatusesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            earliest_unseen_message: GroupMessageSchema,
            group: GroupSchema,
            membership_status: v.boolean(),
            new_message_count: v.number(),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-groups-ID-statuses' }),
)

export type EndpointGetGroupsIDStatuses = v.InferOutput<typeof EndpointGetGroupsIDStatusesSchema>

export const EndpointGetGroupsMessagesIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageSchema) })),
  v.metadata({ ref: 'Endpoint-get-groups-messages-ID' }),
)

export type EndpointGetGroupsMessagesID = v.InferOutput<typeof EndpointGetGroupsMessagesIDSchema>

export const GroupMessageDataSchema = v.pipe(
  v.object({
    app: v.optional(AppSchema),
    content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
    id: v.number(),
    message: v.optional(GroupMessageSchema),
    owner: v.optional(UserSchema),
    settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
    status: v.optional(
      v.partial(
        v.object({
          last_updated_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Group_message_data' }),
)

export type GroupMessageData = v.InferOutput<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageDataSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-groups-messages-ID-metadata' }),
)

export type EndpointGetGroupsMessagesIDMetadata = v.InferOutput<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())) })),
  v.metadata({ ref: 'Endpoint-get-groups-messages-ID-metadata-collections' }),
)

export type EndpointGetGroupsMessagesIDMetadataCollections = v.InferOutput<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            earliest_unseen_message: GroupMessageSchema,
            group: GroupSchema,
            new_message_count: v.number(),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-groups-statuses' }),
)

export type EndpointGetGroupsStatuses = v.InferOutput<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = v.pipe(
  v.partial(v.object({ data: v.array(v.string()) })),
  v.metadata({ ref: 'Endpoint-get-industries' }),
)

export type EndpointGetIndustries = v.InferOutput<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(v.object({ alt: v.string(), emoticon: v.string(), image: v.string() })),
      ),
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-markdown-emoticons' }),
)

export type EndpointGetMarkdownEmoticons = v.InferOutput<typeof EndpointGetMarkdownEmoticonsSchema>

export const EndpointGetMessagesIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(MessageSchema) })),
  v.metadata({ ref: 'Endpoint-get-messages-ID' }),
)

export type EndpointGetMessagesID = v.InferOutput<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = v.pipe(
  v.object({
    app: v.optional(AppSchema),
    content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
    id: v.number(),
    message: v.optional(MessageSchema),
    owner: v.optional(UserSchema),
    settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
    status: v.optional(
      v.partial(
        v.object({
          last_updated_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Message_data' }),
)

export type MessageData = v.InferOutput<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.array(MessageDataSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-messages-ID-metadata' }),
)

export type EndpointGetMessagesIDMetadata = v.InferOutput<
  typeof EndpointGetMessagesIDMetadataSchema
>

export const EndpointGetMessagesIDMetadataCollectionsSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())) })),
  v.metadata({ ref: 'Endpoint-get-messages-ID-metadata-collections' }),
)

export type EndpointGetMessagesIDMetadataCollections = v.InferOutput<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = v.pipe(
  v.partial(v.object({ data: v.array(UserSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-users' }),
)

export type EndpointGetUsers = v.InferOutput<typeof EndpointGetUsersSchema>

export const MeSchema = v.pipe(
  v.object({
    business_card: v.optional(
      v.partial(
        v.object({
          company_name: v.string(),
          company_size: v.string(),
          headline: v.string(),
          industry: v.string(),
          interest_tags: v.array(v.string()),
          job_position: v.string(),
          summary: v.string(),
          website: v.partial(
            v.object({
              thumbshot_uri: v.pipe(v.string(), v.url()),
              url: v.pipe(v.string(), v.url()),
            }),
          ),
        }),
      ),
    ),
    community_persona: v.optional(MemberSchema),
    id: v.number(),
    location: v.optional(
      v.partial(
        v.object({
          city: v.string(),
          country: v.number(),
          ip_address: v.string(),
          latitude: v.string(),
          longitude: v.string(),
          region: v.string(),
        }),
      ),
    ),
    matching: v.optional(
      v.partial(
        v.object({
          goals: v.array(v.string()),
          interest_tags: v.array(v.string()),
          location_importance: v.string(),
          targeted_industry: v.string(),
        }),
      ),
    ),
    profile: v.optional(
      v.partial(
        v.object({ first_name: v.string(), introduction: v.string(), last_name: v.string() }),
      ),
    ),
    settings: v.optional(
      v.partial(
        v.object({
          email: v.string(),
          email_verified: v.boolean(),
          notifications: v.string(),
          timezone: v.number(),
        }),
      ),
    ),
    usage: v.optional(
      v.partial(
        v.object({
          available_status: v.boolean(),
          joined_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          last_activity_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          online_status: v.boolean(),
        }),
      ),
    ),
  }),
  v.metadata({ ref: 'Me' }),
)

export type Me = v.InferOutput<typeof MeSchema>

export const EndpointGetUsers2Schema = v.pipe(
  v.partial(v.object({ data: MeSchema })),
  v.metadata({ ref: 'Endpoint-get-users--' }),
)

export type EndpointGetUsers2 = v.InferOutput<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = v.pipe(
  v.partial(v.object({ data: v.array(UserSchema) })),
  v.metadata({ ref: 'Endpoint-get-users-ID' }),
)

export type EndpointGetUsersID = v.InferOutput<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupSchema) })),
  v.metadata({ ref: 'Endpoint-get-users-ID-groups' }),
)

export type EndpointGetUsersIDGroups = v.InferOutput<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-users-ID-groups-messages' }),
)

export type EndpointGetUsersIDGroupsMessages = v.InferOutput<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = v.pipe(
  v.object({
    app: v.optional(AppSchema),
    content: v.optional(v.partial(v.object({ key: v.string(), value: v.string() }))),
    id: v.number(),
    owner: v.optional(UserSchema),
    settings: v.optional(v.partial(v.object({ privacy: v.string() }))),
    status: v.optional(
      v.partial(
        v.object({
          last_updated_timestamp: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    user: v.optional(UserSchema),
  }),
  v.metadata({ ref: 'User_data' }),
)

export type UserData = v.InferOutput<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.array(UserDataSchema), pagination: ApiPaginationSchema })),
  v.metadata({ ref: 'Endpoint-get-users-ID-metadata' }),
)

export type EndpointGetUsersIDMetadata = v.InferOutput<typeof EndpointGetUsersIDMetadataSchema>

export const EndpointGetUsersIDMetadataCollectionsSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())) })),
  v.metadata({ ref: 'Endpoint-get-users-ID-metadata-collections' }),
)

export type EndpointGetUsersIDMetadataCollections = v.InferOutput<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = v.pipe(
  v.object({
    app: v.optional(AppSchema),
    category: v.optional(v.string()),
    id: v.number(),
    organization: v.optional(
      v.partial(
        v.object({
          industry: v.string(),
          name: v.string(),
          size: v.string(),
          ticker: v.string(),
          type: v.string(),
          url: v.pipe(v.string(), v.url()),
        }),
      ),
    ),
    role: v.optional(
      v.partial(
        v.object({
          end_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          start_date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          summary: v.string(),
          title: v.string(),
        }),
      ),
    ),
    user: v.optional(UserSchema),
  }),
  v.metadata({ ref: 'Position' }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = v.pipe(
  v.partial(v.object({ data: v.array(PositionSchema) })),
  v.metadata({ ref: 'Endpoint-get-users-ID-positions' }),
)

export type EndpointGetUsersIDPositions = v.InferOutput<typeof EndpointGetUsersIDPositionsSchema>

export const EndpointGetUsersIDSynergiesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            additional: v.partial(
              v.object({ metadata_count: v.number(), positions_count: v.number() }),
            ),
            conversation: ConversationSchema,
            match: v.partial(
              v.object({
                algorithmic_match: v.boolean(),
                complementary_goals: v.array(v.string()),
                distance_away: v.partial(
                  v.object({
                    miles: v.pipe(
                      v.number(),
                      v.minValue(-3.4028234663852886e38),
                      v.maxValue(3.4028234663852886e38),
                    ),
                  }),
                ),
                industry: v.partial(
                  v.object({
                    complementary: v.boolean(),
                    mutual_match: v.boolean(),
                    similar: v.boolean(),
                  }),
                ),
                mutual_connections: v.partial(v.object({ count: v.number() })),
                recommendation_strength: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
            meet: v.partial(
              v.object({
                payment: v.partial(
                  v.object({ paypal: v.partial(v.object({ url: v.pipe(v.string(), v.url()) })) }),
                ),
                price_usd: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
            relationship: v.partial(
              v.object({
                existing_bubbled_conversation: v.boolean(),
                existing_conversation: v.boolean(),
                muted: v.boolean(),
                skipped: v.boolean(),
              }),
            ),
          }),
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-users-ID-synergies' }),
)

export type EndpointGetUsersIDSynergies = v.InferOutput<typeof EndpointGetUsersIDSynergiesSchema>

export const EndpointGetUsersNearbySchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            distance_away: v.partial(
              v.object({
                miles: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
            user: UserSchema,
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-get-users-nearby' }),
)

export type EndpointGetUsersNearby = v.InferOutput<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = v.pipe(
  v.object({
    app: v.optional(AppSchema),
    event: v.optional(v.partial(v.object({ action: v.string() }))),
    id: v.number(),
    name: v.optional(v.string()),
    object: v.optional(v.partial(v.object({ id: v.number(), type: v.string() }))),
    uri: v.optional(v.pipe(v.string(), v.url())),
    user: v.optional(UserSchema),
  }),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = v.pipe(
  v.partial(v.object({ data: v.array(WebhookSchema) })),
  v.metadata({ ref: 'Endpoint-get-webhooks' }),
)

export type EndpointGetWebhooks = v.InferOutput<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ archived_status: v.boolean(), conversation: ConversationSchema })),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-patch-conversations-ID-statuses' }),
)

export type EndpointPatchConversationsIDStatuses = v.InferOutput<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = v.pipe(
  v.partial(v.object({ data: GroupSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-patch-groups-ID' }),
)

export type EndpointPatchGroupsID = v.InferOutput<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            group: GroupSchema,
            member: UserSchema,
            privileges: v.partial(v.object({ moderator: v.boolean() })),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-patch-groups-ID-memberships' }),
)

export type EndpointPatchGroupsIDMemberships = v.InferOutput<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = v.pipe(
  v.partial(v.object({ data: PositionSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-patch-positions-ID' }),
)

export type EndpointPatchPositionsID = v.InferOutput<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = v.pipe(
  v.partial(v.object({ data: MeSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-patch-users--' }),
)

export type EndpointPatchUsers = v.InferOutput<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          relationship: v.partial(v.object({ muted: v.boolean(), skipped: v.boolean() })),
        }),
      ),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-patch-users-ID-synergies' }),
)

export type EndpointPatchUsersIDSynergies = v.InferOutput<
  typeof EndpointPatchUsersIDSynergiesSchema
>

export const EndpointPostAudiencesIDMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({ audience: v.partial(v.object({ id: v.number() })), member: UserSchema }),
      ),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-audiences-ID-memberships' }),
)

export type EndpointPostAudiencesIDMemberships = v.InferOutput<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = v.pipe(
  v.partial(v.object({ data: MessageSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-conversations-ID-messages' }),
)

export type EndpointPostConversationsIDMessages = v.InferOutput<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            author_count: v.number(),
            conversation_count: v.number(),
            conversation_id: v.number(),
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            first_message: MessageSchema,
            last_message: MessageSchema,
            message_count: v.number(),
            my_message_count: v.number(),
            navigation: v.partial(
              v.object({
                earliest_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                next_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                previous_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-conversations-ID-schedules' }),
)

export type EndpointPostConversationsIDSchedules = v.InferOutput<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            message: MessageSchema,
            relevance: v.partial(
              v.object({
                score: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-conversations-ID-searches' }),
)

export type EndpointPostConversationsIDSearches = v.InferOutput<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            author_count: v.number(),
            conversation_count: v.number(),
            conversation_id: v.number(),
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            first_message: MessageSchema,
            last_message: MessageSchema,
            message_count: v.number(),
            my_message_count: v.number(),
            navigation: v.partial(
              v.object({
                earliest_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                next_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                previous_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-conversations-schedules' }),
)

export type EndpointPostConversationsSchedules = v.InferOutput<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            message: MessageSchema,
            relevance: v.partial(
              v.object({
                score: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-conversations-searches' }),
)

export type EndpointPostConversationsSearches = v.InferOutput<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = v.pipe(
  v.partial(v.object({ data: GroupSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-groups' }),
)

export type EndpointPostGroups = v.InferOutput<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ group: GroupSchema, member: UserSchema })),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-groups-ID-memberships' }),
)

export type EndpointPostGroupsIDMemberships = v.InferOutput<
  typeof EndpointPostGroupsIDMembershipsSchema
>

export const EndpointPostGroupsIDMessagesSchema = v.pipe(
  v.partial(v.object({ data: v.array(GroupMessageSchema), success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-groups-ID-messages' }),
)

export type EndpointPostGroupsIDMessages = v.InferOutput<typeof EndpointPostGroupsIDMessagesSchema>

export const EndpointPostGroupsIDSchedulesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            author_count: v.number(),
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            first_message: GroupMessageSchema,
            group_count: v.number(),
            group_id: v.number(),
            last_message: GroupMessageSchema,
            message_count: v.number(),
            my_message_count: v.number(),
            navigation: v.partial(
              v.object({
                earliest_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                next_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                previous_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-groups-ID-schedules' }),
)

export type EndpointPostGroupsIDSchedules = v.InferOutput<
  typeof EndpointPostGroupsIDSchedulesSchema
>

export const EndpointPostGroupsMessagesIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-groups-messages-ID-metadata' }),
)

export type EndpointPostGroupsMessagesIDMetadata = v.InferOutput<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            matched_metadata: v.record(v.string(), v.array(v.string())),
            message: GroupMessageSchema,
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-groups-messages-metadata-filters' }),
)

export type EndpointPostGroupsMessagesMetadataFilters = v.InferOutput<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            author_count: v.number(),
            date: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
            first_message: GroupMessageSchema,
            group_count: v.number(),
            group_id: v.number(),
            last_message: GroupMessageSchema,
            message_count: v.number(),
            my_message_count: v.number(),
            navigation: v.partial(
              v.object({
                earliest_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                next_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                previous_date: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-groups-schedules' }),
)

export type EndpointPostGroupsSchedules = v.InferOutput<typeof EndpointPostGroupsSchedulesSchema>

export const EndpointPostMarkdownSchema = v.pipe(
  v.partial(v.object({ data: v.partial(v.object({ parsed: v.string(), raw: v.string() })) })),
  v.metadata({ ref: 'Endpoint-post-markdown' }),
)

export type EndpointPostMarkdown = v.InferOutput<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-messages-ID-metadata' }),
)

export type EndpointPostMessagesIDMetadata = v.InferOutput<
  typeof EndpointPostMessagesIDMetadataSchema
>

export const EndpointPostMessagesMetadataFiltersSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            matched_metadata: v.record(v.string(), v.array(v.string())),
            message: MessageSchema,
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-messages-metadata-filters' }),
)

export type EndpointPostMessagesMetadataFilters = v.InferOutput<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = v.pipe(
  v.partial(v.object({ data: PositionSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-positions' }),
)

export type EndpointPostPositions = v.InferOutput<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = v.pipe(
  v.partial(v.object({ data: MessageSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-users-ID-messages' }),
)

export type EndpointPostUsersIDMessages = v.InferOutput<typeof EndpointPostUsersIDMessagesSchema>

export const EndpointPostUsersIDMetadataSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())), success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-users-ID-metadata' }),
)

export type EndpointPostUsersIDMetadata = v.InferOutput<typeof EndpointPostUsersIDMetadataSchema>

export const EndpointPostUsersInvitesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          discovered: v.partial(v.object({ users: v.array(UserSchema) })),
          emailed: v.partial(v.object({ emails: v.array(v.string()) })),
          existing: v.partial(v.object({ conversations: v.array(UserSchema) })),
          invalid: v.partial(v.object({ emails: v.array(v.string()) })),
        }),
      ),
      success: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-users-invites' }),
)

export type EndpointPostUsersInvites = v.InferOutput<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            matched_metadata: v.record(v.string(), v.array(v.string())),
            user: UserSchema,
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-users-metadata-filters' }),
)

export type EndpointPostUsersMetadataFilters = v.InferOutput<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(
        v.partial(
          v.object({
            relevance: v.partial(
              v.object({
                score: v.pipe(
                  v.number(),
                  v.minValue(-3.4028234663852886e38),
                  v.maxValue(3.4028234663852886e38),
                ),
              }),
            ),
            user: UserSchema,
          }),
        ),
      ),
      pagination: ApiPaginationSchema,
    }),
  ),
  v.metadata({ ref: 'Endpoint-post-users-searches' }),
)

export type EndpointPostUsersSearches = v.InferOutput<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = v.pipe(
  v.partial(v.object({ data: WebhookSchema, success: v.boolean() })),
  v.metadata({ ref: 'Endpoint-post-webhooks' }),
)

export type EndpointPostWebhooks = v.InferOutput<typeof EndpointPostWebhooksSchema>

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
        v.object({
          date: v.optional(v.string()),
          limit: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            50,
          ),
          offset: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          roll_up: v.optional(v.boolean(), false),
          sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        }),
      ),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        v.object({
          date: v.optional(v.string()),
          gt_message_id: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          ),
          limit: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            50,
          ),
          offset: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
          query: v.string(),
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
        v.object({
          limit: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            50,
          ),
          metadata_0_key: v.optional(v.string()),
          'metadata_0_values[]': v.optional(v.array(v.string())),
          metadata_1_key: v.optional(v.string()),
          'metadata_1_values[]': v.optional(v.array(v.string())),
          metadata_2_key: v.optional(v.string()),
          'metadata_2_values[]': v.optional(v.array(v.string())),
          offset: v.optional(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            0,
          ),
        }),
      ),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        v.partial(
          v.object({
            metadata_0_key: v.string(),
            metadata_0_privacy: v.picklist(['Public', 'Private', 'Bubbled', 'User']),
            'metadata_0_values[]': v.array(v.string()),
            metadata_1_key: v.string(),
            metadata_1_privacy: v.picklist(['Public', 'Private', 'Bubbled', 'User']),
            'metadata_1_values[]': v.array(v.string()),
            metadata_2_key: v.string(),
            metadata_2_privacy: v.picklist(['Public', 'Private', 'Bubbled', 'User']),
            'metadata_2_values[]': v.array(v.string()),
          }),
        ),
      ),
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        v.object({
          category: v.picklist(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
          end_date: v.optional(v.string()),
          organization: v.string(),
          organization_size: v.optional(
            v.picklist([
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
          position: v.optional(
            v.picklist([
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
          role: v.string(),
          start_date: v.string(),
          summary: v.optional(v.string()),
          url: v.optional(v.string()),
        }),
      ),
    },
  },
  required: true,
}
