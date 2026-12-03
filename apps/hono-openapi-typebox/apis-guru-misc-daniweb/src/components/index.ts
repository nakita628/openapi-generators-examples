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

export const ApiPaginationSchema = Type.Object(
  {
    limit: Type.Optional(Type.Number()),
    offset: Type.Optional(Type.Number()),
    total_records: Type.Optional(Type.Number()),
  },
  { ref: 'Api-pagination' },
)

export type ApiPagination = Static<typeof ApiPaginationSchema>

export const AppSchema = Type.Object(
  {
    about: Type.Optional(
      Type.Object({
        description: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        website: Type.Optional(
          Type.Object({
            thumbshot: Type.Optional(Type.String()),
            url: Type.Optional(Type.String({ format: 'uri' })),
          }),
        ),
      }),
    ),
    id: Type.Number(),
    legal: Type.Optional(
      Type.Object({
        privacy_url: Type.Optional(Type.String({ format: 'uri' })),
        tos_url: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
  },
  { ref: 'App' },
)

export type App = Static<typeof AppSchema>

export const BubbleSchema = Type.Object(
  { about: Type.Optional(Type.Object({ name: Type.Optional(Type.String()) })), id: Type.Number() },
  { ref: 'Bubble' },
)

export type Bubble = Static<typeof BubbleSchema>

export const MemberSchema = Type.Object(
  {
    id: Type.Number(),
    identity: Type.Optional(
      Type.Object({
        avatar_uri: Type.Optional(Type.String({ format: 'uri' })),
        badge: Type.Optional(Type.String()),
        profile_url: Type.Optional(Type.String({ format: 'uri' })),
        username: Type.Optional(Type.String()),
      }),
    ),
    location: Type.Optional(Type.Object({ free_form: Type.Optional(Type.String()) })),
    personal: Type.Optional(
      Type.Object({
        about_me: Type.Optional(Type.String()),
        birthday: Type.Optional(Type.String()),
        interests: Type.Optional(Type.String()),
        pc_specs: Type.Optional(Type.String()),
      }),
    ),
    signature: Type.Optional(
      Type.Object({ parsed: Type.Optional(Type.String()), raw: Type.Optional(Type.String()) }),
    ),
    stats: Type.Optional(
      Type.Object({
        answered_count: Type.Optional(Type.Number()),
        endorsements_count: Type.Optional(Type.Number()),
        posts_count: Type.Optional(Type.Number()),
        reputation_count: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const UserSchema = Type.Object(
  {
    business_card: Type.Optional(
      Type.Object({
        company_name: Type.Optional(Type.String()),
        company_size: Type.Optional(Type.String()),
        headline: Type.Optional(Type.String()),
        industry: Type.Optional(Type.String()),
        interest_tags: Type.Optional(Type.Array(Type.String())),
        job_position: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        website: Type.Optional(
          Type.Object({
            thumbshot_uri: Type.Optional(Type.String({ format: 'uri' })),
            url: Type.Optional(Type.String({ format: 'uri' })),
          }),
        ),
      }),
    ),
    community_persona: Type.Optional(MemberSchema),
    id: Type.Number(),
    profile: Type.Optional(
      Type.Object({
        first_name: Type.Optional(Type.String()),
        last_name: Type.Optional(Type.String()),
      }),
    ),
    usage: Type.Optional(
      Type.Object({
        available_status: Type.Optional(Type.Boolean()),
        joined_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        last_activity_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        online_status: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const ConversationSchema = Type.Cyclic(
  {
    MessageSchema: Type.Object({
      author: Type.Optional(UserSchema),
      conversation: Type.Optional(Type.Ref('ConversationSchema')),
      id: Type.Number(),
      last_seen: Type.Optional(
        Type.Object({
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          user: Type.Optional(UserSchema),
        }),
      ),
      text: Type.Optional(Type.Object({ parsed: Type.Optional(Type.String()) })),
      timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    ConversationSchema: Type.Object({
      first_message: Type.Optional(
        Type.Object({
          author: Type.Optional(UserSchema),
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
      id: Type.Number(),
      latest_message: Type.Optional(Type.Ref('MessageSchema')),
      user_a: Type.Optional(UserSchema),
      user_b: Type.Optional(UserSchema),
    }),
  },
  'ConversationSchema',
  { ref: 'Conversation' },
)

export type Conversation = Static<typeof ConversationSchema>

export const MessageSchema = Type.Cyclic(
  {
    ConversationSchema: Type.Object({
      first_message: Type.Optional(
        Type.Object({
          author: Type.Optional(UserSchema),
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        }),
      ),
      id: Type.Number(),
      latest_message: Type.Optional(Type.Ref('MessageSchema')),
      user_a: Type.Optional(UserSchema),
      user_b: Type.Optional(UserSchema),
    }),
    MessageSchema: Type.Object({
      author: Type.Optional(UserSchema),
      conversation: Type.Optional(Type.Ref('ConversationSchema')),
      id: Type.Number(),
      last_seen: Type.Optional(
        Type.Object({
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          user: Type.Optional(UserSchema),
        }),
      ),
      text: Type.Optional(Type.Object({ parsed: Type.Optional(Type.String()) })),
      timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  },
  'MessageSchema',
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-delete-groups-ID-memberships' },
)

export type EndpointDeleteGroupsIDMemberships = Static<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

export const GroupMessageSchema = Type.Cyclic(
  {
    GroupSchema: Type.Object({
      first_message: Type.Optional(
        Type.Object({ timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
      id: Type.Number(),
      latest_message: Type.Optional(Type.Ref('GroupMessageSchema')),
      member_count: Type.Optional(Type.Number()),
      owner: Type.Optional(UserSchema),
      properties: Type.Optional(
        Type.Object({
          description: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          privacy: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    }),
    GroupMessageSchema: Type.Object({
      author: Type.Optional(UserSchema),
      group: Type.Optional(Type.Ref('GroupSchema')),
      id: Type.Number(),
      last_seen: Type.Optional(
        Type.Object({
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          user: Type.Optional(UserSchema),
        }),
      ),
      moderated: Type.Optional(Type.Object({ deleted_status: Type.Optional(Type.Boolean()) })),
      text: Type.Optional(Type.Object({ parsed: Type.Optional(Type.String()) })),
      timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    }),
  },
  'GroupMessageSchema',
  { ref: 'Group_message' },
)

export type GroupMessage = Static<typeof GroupMessageSchema>

export const GroupSchema = Type.Cyclic(
  {
    GroupMessageSchema: Type.Object({
      author: Type.Optional(UserSchema),
      group: Type.Optional(Type.Ref('GroupSchema')),
      id: Type.Number(),
      last_seen: Type.Optional(
        Type.Object({
          timestamp: Type.Optional(Type.String({ format: 'date-time' })),
          user: Type.Optional(UserSchema),
        }),
      ),
      moderated: Type.Optional(Type.Object({ deleted_status: Type.Optional(Type.Boolean()) })),
      text: Type.Optional(Type.Object({ parsed: Type.Optional(Type.String()) })),
      timestamp: Type.Optional(Type.String({ format: 'date-time' })),
    }),
    GroupSchema: Type.Object({
      first_message: Type.Optional(
        Type.Object({ timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
      ),
      id: Type.Number(),
      latest_message: Type.Optional(Type.Ref('GroupMessageSchema')),
      member_count: Type.Optional(Type.Number()),
      owner: Type.Optional(UserSchema),
      properties: Type.Optional(
        Type.Object({
          description: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          privacy: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
        }),
      ),
    }),
  },
  'GroupSchema',
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupMessageSchema)), status: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-delete-groups-messages-ID' },
)

export type EndpointDeleteGroupsMessagesID = Static<typeof EndpointDeleteGroupsMessagesIDSchema>

export const EndpointDeletePositionsIDSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-delete-positions-ID' },
)

export type EndpointDeletePositionsID = Static<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-delete-webhooks-ID' },
)

export type EndpointDeleteWebhooksID = Static<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = Type.Object(
  { data: Type.Optional(Type.Array(AppSchema)), pagination: Type.Optional(ApiPaginationSchema) },
  { ref: 'Endpoint-get-apps' },
)

export type EndpointGetApps = Static<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(AppSchema)) },
  { ref: 'Endpoint-get-apps-ID' },
)

export type EndpointGetAppsID = Static<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = Type.Object(
  { data: Type.Optional(Type.Array(BubbleSchema)), pagination: Type.Optional(ApiPaginationSchema) },
  { ref: 'Endpoint-get-audiences' },
)

export type EndpointGetAudiences = Static<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(BubbleSchema)) },
  { ref: 'Endpoint-get-audiences-ID' },
)

export type EndpointGetAudiencesID = Static<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        conversations: Type.Optional(Type.Array(Type.String())),
        locations: Type.Optional(Type.Array(Type.String())),
        matches: Type.Optional(Type.Array(Type.String())),
        people: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  },
  { ref: 'Endpoint-get-autocompletes' },
)

export type EndpointGetAutocompletes = Static<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(ConversationSchema)) },
  { ref: 'Endpoint-get-conversations-ID' },
)

export type EndpointGetConversationsID = Static<typeof EndpointGetConversationsIDSchema>

export const EndpointGetConversationsIDMessagesSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MessageSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-conversations-ID-messages' },
)

export type EndpointGetConversationsIDMessages = Static<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          archived_status: Type.Optional(Type.Boolean()),
          bubbled: Type.Optional(Type.Object({ latest_message: Type.Optional(MessageSchema) })),
          conversation: Type.Optional(ConversationSchema),
          earliest_unseen_message: Type.Optional(MessageSchema),
          new_message_count: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'Endpoint-get-conversations-ID-statuses' },
)

export type EndpointGetConversationsIDStatuses = Static<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          archived_status: Type.Optional(Type.Boolean()),
          bubbled: Type.Optional(Type.Object({ latest_message: Type.Optional(MessageSchema) })),
          conversation: Type.Optional(ConversationSchema),
          earliest_unseen_message: Type.Optional(MessageSchema),
          new_message_count: Type.Optional(Type.Number()),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-conversations-statuses' },
)

export type EndpointGetConversationsStatuses = Static<typeof EndpointGetConversationsStatusesSchema>

export const EndpointGetGroupsSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupSchema)), pagination: Type.Optional(ApiPaginationSchema) },
  { ref: 'Endpoint-get-groups' },
)

export type EndpointGetGroups = Static<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupSchema)) },
  { ref: 'Endpoint-get-groups-ID' },
)

export type EndpointGetGroupsID = Static<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          group: Type.Optional(GroupSchema),
          member: Type.Optional(UserSchema),
          privileges: Type.Optional(
            Type.Object({
              moderator: Type.Optional(Type.Boolean()),
              owner: Type.Optional(Type.Boolean()),
            }),
          ),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-groups-ID-memberships' },
)

export type EndpointGetGroupsIDMemberships = Static<typeof EndpointGetGroupsIDMembershipsSchema>

export const EndpointGetGroupsIDMessagesSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GroupMessageSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-groups-ID-messages' },
)

export type EndpointGetGroupsIDMessages = Static<typeof EndpointGetGroupsIDMessagesSchema>

export const EndpointGetGroupsIDStatusesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          earliest_unseen_message: Type.Optional(GroupMessageSchema),
          group: Type.Optional(GroupSchema),
          membership_status: Type.Optional(Type.Boolean()),
          new_message_count: Type.Optional(Type.Number()),
        }),
      ),
    ),
  },
  { ref: 'Endpoint-get-groups-ID-statuses' },
)

export type EndpointGetGroupsIDStatuses = Static<typeof EndpointGetGroupsIDStatusesSchema>

export const EndpointGetGroupsMessagesIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupMessageSchema)) },
  { ref: 'Endpoint-get-groups-messages-ID' },
)

export type EndpointGetGroupsMessagesID = Static<typeof EndpointGetGroupsMessagesIDSchema>

export const GroupMessageDataSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    content: Type.Optional(
      Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
    ),
    id: Type.Number(),
    message: Type.Optional(GroupMessageSchema),
    owner: Type.Optional(UserSchema),
    settings: Type.Optional(Type.Object({ privacy: Type.Optional(Type.String()) })),
    status: Type.Optional(
      Type.Object({ last_updated_timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
  },
  { ref: 'Group_message_data' },
)

export type GroupMessageData = Static<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GroupMessageDataSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-groups-messages-ID-metadata' },
)

export type EndpointGetGroupsMessagesIDMetadata = Static<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = Type.Object(
  { data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))) },
  { ref: 'Endpoint-get-groups-messages-ID-metadata-collections' },
)

export type EndpointGetGroupsMessagesIDMetadataCollections = Static<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          earliest_unseen_message: Type.Optional(GroupMessageSchema),
          group: Type.Optional(GroupSchema),
          new_message_count: Type.Optional(Type.Number()),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-groups-statuses' },
)

export type EndpointGetGroupsStatuses = Static<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = Type.Object(
  { data: Type.Optional(Type.Array(Type.String())) },
  { ref: 'Endpoint-get-industries' },
)

export type EndpointGetIndustries = Static<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          alt: Type.Optional(Type.String()),
          emoticon: Type.Optional(Type.String()),
          image: Type.Optional(Type.String()),
        }),
      ),
    ),
  },
  { ref: 'Endpoint-get-markdown-emoticons' },
)

export type EndpointGetMarkdownEmoticons = Static<typeof EndpointGetMarkdownEmoticonsSchema>

export const EndpointGetMessagesIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(MessageSchema)) },
  { ref: 'Endpoint-get-messages-ID' },
)

export type EndpointGetMessagesID = Static<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    content: Type.Optional(
      Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
    ),
    id: Type.Number(),
    message: Type.Optional(MessageSchema),
    owner: Type.Optional(UserSchema),
    settings: Type.Optional(Type.Object({ privacy: Type.Optional(Type.String()) })),
    status: Type.Optional(
      Type.Object({ last_updated_timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
  },
  { ref: 'Message_data' },
)

export type MessageData = Static<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(MessageDataSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-messages-ID-metadata' },
)

export type EndpointGetMessagesIDMetadata = Static<typeof EndpointGetMessagesIDMetadataSchema>

export const EndpointGetMessagesIDMetadataCollectionsSchema = Type.Object(
  { data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))) },
  { ref: 'Endpoint-get-messages-ID-metadata-collections' },
)

export type EndpointGetMessagesIDMetadataCollections = Static<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = Type.Object(
  { data: Type.Optional(Type.Array(UserSchema)), pagination: Type.Optional(ApiPaginationSchema) },
  { ref: 'Endpoint-get-users' },
)

export type EndpointGetUsers = Static<typeof EndpointGetUsersSchema>

export const MeSchema = Type.Object(
  {
    business_card: Type.Optional(
      Type.Object({
        company_name: Type.Optional(Type.String()),
        company_size: Type.Optional(Type.String()),
        headline: Type.Optional(Type.String()),
        industry: Type.Optional(Type.String()),
        interest_tags: Type.Optional(Type.Array(Type.String())),
        job_position: Type.Optional(Type.String()),
        summary: Type.Optional(Type.String()),
        website: Type.Optional(
          Type.Object({
            thumbshot_uri: Type.Optional(Type.String({ format: 'uri' })),
            url: Type.Optional(Type.String({ format: 'uri' })),
          }),
        ),
      }),
    ),
    community_persona: Type.Optional(MemberSchema),
    id: Type.Number(),
    location: Type.Optional(
      Type.Object({
        city: Type.Optional(Type.String()),
        country: Type.Optional(Type.Number()),
        ip_address: Type.Optional(Type.String()),
        latitude: Type.Optional(Type.String()),
        longitude: Type.Optional(Type.String()),
        region: Type.Optional(Type.String()),
      }),
    ),
    matching: Type.Optional(
      Type.Object({
        goals: Type.Optional(Type.Array(Type.String())),
        interest_tags: Type.Optional(Type.Array(Type.String())),
        location_importance: Type.Optional(Type.String()),
        targeted_industry: Type.Optional(Type.String()),
      }),
    ),
    profile: Type.Optional(
      Type.Object({
        first_name: Type.Optional(Type.String()),
        introduction: Type.Optional(Type.String()),
        last_name: Type.Optional(Type.String()),
      }),
    ),
    settings: Type.Optional(
      Type.Object({
        email: Type.Optional(Type.String()),
        email_verified: Type.Optional(Type.Boolean()),
        notifications: Type.Optional(Type.String()),
        timezone: Type.Optional(Type.Number()),
      }),
    ),
    usage: Type.Optional(
      Type.Object({
        available_status: Type.Optional(Type.Boolean()),
        joined_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        last_activity_timestamp: Type.Optional(Type.String({ format: 'date-time' })),
        online_status: Type.Optional(Type.Boolean()),
      }),
    ),
  },
  { ref: 'Me' },
)

export type Me = Static<typeof MeSchema>

export const EndpointGetUsers2Schema = Type.Object(
  { data: Type.Optional(MeSchema) },
  { ref: 'Endpoint-get-users--' },
)

export type EndpointGetUsers2 = Static<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = Type.Object(
  { data: Type.Optional(Type.Array(UserSchema)) },
  { ref: 'Endpoint-get-users-ID' },
)

export type EndpointGetUsersID = Static<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupSchema)) },
  { ref: 'Endpoint-get-users-ID-groups' },
)

export type EndpointGetUsersIDGroups = Static<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(GroupMessageSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-users-ID-groups-messages' },
)

export type EndpointGetUsersIDGroupsMessages = Static<typeof EndpointGetUsersIDGroupsMessagesSchema>

export const UserDataSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    content: Type.Optional(
      Type.Object({ key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
    ),
    id: Type.Number(),
    owner: Type.Optional(UserSchema),
    settings: Type.Optional(Type.Object({ privacy: Type.Optional(Type.String()) })),
    status: Type.Optional(
      Type.Object({ last_updated_timestamp: Type.Optional(Type.String({ format: 'date-time' })) }),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'User_data' },
)

export type UserData = Static<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserDataSchema)),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-users-ID-metadata' },
)

export type EndpointGetUsersIDMetadata = Static<typeof EndpointGetUsersIDMetadataSchema>

export const EndpointGetUsersIDMetadataCollectionsSchema = Type.Object(
  { data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))) },
  { ref: 'Endpoint-get-users-ID-metadata-collections' },
)

export type EndpointGetUsersIDMetadataCollections = Static<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    category: Type.Optional(Type.String()),
    id: Type.Number(),
    organization: Type.Optional(
      Type.Object({
        industry: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        size: Type.Optional(Type.String()),
        ticker: Type.Optional(Type.String()),
        type: Type.Optional(Type.String()),
        url: Type.Optional(Type.String({ format: 'uri' })),
      }),
    ),
    role: Type.Optional(
      Type.Object({
        end_date: Type.Optional(Type.String({ format: 'date' })),
        start_date: Type.Optional(Type.String({ format: 'date' })),
        summary: Type.Optional(Type.String()),
        title: Type.Optional(Type.String()),
      }),
    ),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Position' },
)

export type Position = Static<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = Type.Object(
  { data: Type.Optional(Type.Array(PositionSchema)) },
  { ref: 'Endpoint-get-users-ID-positions' },
)

export type EndpointGetUsersIDPositions = Static<typeof EndpointGetUsersIDPositionsSchema>

export const EndpointGetUsersIDSynergiesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          additional: Type.Optional(
            Type.Object({
              metadata_count: Type.Optional(Type.Number()),
              positions_count: Type.Optional(Type.Number()),
            }),
          ),
          conversation: Type.Optional(ConversationSchema),
          match: Type.Optional(
            Type.Object({
              algorithmic_match: Type.Optional(Type.Boolean()),
              complementary_goals: Type.Optional(Type.Array(Type.String())),
              distance_away: Type.Optional(Type.Object({ miles: Type.Optional(Type.Number()) })),
              industry: Type.Optional(
                Type.Object({
                  complementary: Type.Optional(Type.Boolean()),
                  mutual_match: Type.Optional(Type.Boolean()),
                  similar: Type.Optional(Type.Boolean()),
                }),
              ),
              mutual_connections: Type.Optional(
                Type.Object({ count: Type.Optional(Type.Number()) }),
              ),
              recommendation_strength: Type.Optional(Type.Number()),
            }),
          ),
          meet: Type.Optional(
            Type.Object({
              payment: Type.Optional(
                Type.Object({
                  paypal: Type.Optional(
                    Type.Object({ url: Type.Optional(Type.String({ format: 'uri' })) }),
                  ),
                }),
              ),
              price_usd: Type.Optional(Type.Number()),
            }),
          ),
          relationship: Type.Optional(
            Type.Object({
              existing_bubbled_conversation: Type.Optional(Type.Boolean()),
              existing_conversation: Type.Optional(Type.Boolean()),
              muted: Type.Optional(Type.Boolean()),
              skipped: Type.Optional(Type.Boolean()),
            }),
          ),
        }),
      ),
    ),
  },
  { ref: 'Endpoint-get-users-ID-synergies' },
)

export type EndpointGetUsersIDSynergies = Static<typeof EndpointGetUsersIDSynergiesSchema>

export const EndpointGetUsersNearbySchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          distance_away: Type.Optional(Type.Object({ miles: Type.Optional(Type.Number()) })),
          user: Type.Optional(UserSchema),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-get-users-nearby' },
)

export type EndpointGetUsersNearby = Static<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = Type.Object(
  {
    app: Type.Optional(AppSchema),
    event: Type.Optional(Type.Object({ action: Type.Optional(Type.String()) })),
    id: Type.Number(),
    name: Type.Optional(Type.String()),
    object: Type.Optional(
      Type.Object({ id: Type.Optional(Type.Number()), type: Type.Optional(Type.String()) }),
    ),
    uri: Type.Optional(Type.String({ format: 'uri' })),
    user: Type.Optional(UserSchema),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = Type.Object(
  { data: Type.Optional(Type.Array(WebhookSchema)) },
  { ref: 'Endpoint-get-webhooks' },
)

export type EndpointGetWebhooks = Static<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        archived_status: Type.Optional(Type.Boolean()),
        conversation: Type.Optional(ConversationSchema),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-patch-conversations-ID-statuses' },
)

export type EndpointPatchConversationsIDStatuses = Static<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = Type.Object(
  { data: Type.Optional(GroupSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-patch-groups-ID' },
)

export type EndpointPatchGroupsID = Static<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          group: Type.Optional(GroupSchema),
          member: Type.Optional(UserSchema),
          privileges: Type.Optional(Type.Object({ moderator: Type.Optional(Type.Boolean()) })),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-patch-groups-ID-memberships' },
)

export type EndpointPatchGroupsIDMemberships = Static<typeof EndpointPatchGroupsIDMembershipsSchema>

export const EndpointPatchPositionsIDSchema = Type.Object(
  { data: Type.Optional(PositionSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-patch-positions-ID' },
)

export type EndpointPatchPositionsID = Static<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = Type.Object(
  { data: Type.Optional(MeSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-patch-users--' },
)

export type EndpointPatchUsers = Static<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        relationship: Type.Optional(
          Type.Object({
            muted: Type.Optional(Type.Boolean()),
            skipped: Type.Optional(Type.Boolean()),
          }),
        ),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-patch-users-ID-synergies' },
)

export type EndpointPatchUsersIDSynergies = Static<typeof EndpointPatchUsersIDSynergiesSchema>

export const EndpointPostAudiencesIDMembershipsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        audience: Type.Optional(Type.Object({ id: Type.Optional(Type.Number()) })),
        member: Type.Optional(UserSchema),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-audiences-ID-memberships' },
)

export type EndpointPostAudiencesIDMemberships = Static<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = Type.Object(
  { data: Type.Optional(MessageSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-conversations-ID-messages' },
)

export type EndpointPostConversationsIDMessages = Static<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          author_count: Type.Optional(Type.Number()),
          conversation_count: Type.Optional(Type.Number()),
          conversation_id: Type.Optional(Type.Number()),
          date: Type.Optional(Type.String({ format: 'date' })),
          first_message: Type.Optional(MessageSchema),
          last_message: Type.Optional(MessageSchema),
          message_count: Type.Optional(Type.Number()),
          my_message_count: Type.Optional(Type.Number()),
          navigation: Type.Optional(
            Type.Object({
              earliest_date: Type.Optional(Type.String({ format: 'date' })),
              next_date: Type.Optional(Type.String({ format: 'date' })),
              previous_date: Type.Optional(Type.String({ format: 'date' })),
            }),
          ),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-conversations-ID-schedules' },
)

export type EndpointPostConversationsIDSchedules = Static<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          message: Type.Optional(MessageSchema),
          relevance: Type.Optional(Type.Object({ score: Type.Optional(Type.Number()) })),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-conversations-ID-searches' },
)

export type EndpointPostConversationsIDSearches = Static<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          author_count: Type.Optional(Type.Number()),
          conversation_count: Type.Optional(Type.Number()),
          conversation_id: Type.Optional(Type.Number()),
          date: Type.Optional(Type.String({ format: 'date' })),
          first_message: Type.Optional(MessageSchema),
          last_message: Type.Optional(MessageSchema),
          message_count: Type.Optional(Type.Number()),
          my_message_count: Type.Optional(Type.Number()),
          navigation: Type.Optional(
            Type.Object({
              earliest_date: Type.Optional(Type.String({ format: 'date' })),
              next_date: Type.Optional(Type.String({ format: 'date' })),
              previous_date: Type.Optional(Type.String({ format: 'date' })),
            }),
          ),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-conversations-schedules' },
)

export type EndpointPostConversationsSchedules = Static<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          message: Type.Optional(MessageSchema),
          relevance: Type.Optional(Type.Object({ score: Type.Optional(Type.Number()) })),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-conversations-searches' },
)

export type EndpointPostConversationsSearches = Static<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = Type.Object(
  { data: Type.Optional(GroupSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-groups' },
)

export type EndpointPostGroups = Static<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({ group: Type.Optional(GroupSchema), member: Type.Optional(UserSchema) }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-groups-ID-memberships' },
)

export type EndpointPostGroupsIDMemberships = Static<typeof EndpointPostGroupsIDMembershipsSchema>

export const EndpointPostGroupsIDMessagesSchema = Type.Object(
  { data: Type.Optional(Type.Array(GroupMessageSchema)), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-groups-ID-messages' },
)

export type EndpointPostGroupsIDMessages = Static<typeof EndpointPostGroupsIDMessagesSchema>

export const EndpointPostGroupsIDSchedulesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          author_count: Type.Optional(Type.Number()),
          date: Type.Optional(Type.String({ format: 'date' })),
          first_message: Type.Optional(GroupMessageSchema),
          group_count: Type.Optional(Type.Number()),
          group_id: Type.Optional(Type.Number()),
          last_message: Type.Optional(GroupMessageSchema),
          message_count: Type.Optional(Type.Number()),
          my_message_count: Type.Optional(Type.Number()),
          navigation: Type.Optional(
            Type.Object({
              earliest_date: Type.Optional(Type.String({ format: 'date' })),
              next_date: Type.Optional(Type.String({ format: 'date' })),
              previous_date: Type.Optional(Type.String({ format: 'date' })),
            }),
          ),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-groups-ID-schedules' },
)

export type EndpointPostGroupsIDSchedules = Static<typeof EndpointPostGroupsIDSchedulesSchema>

export const EndpointPostGroupsMessagesIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-groups-messages-ID-metadata' },
)

export type EndpointPostGroupsMessagesIDMetadata = Static<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          matched_metadata: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
          message: Type.Optional(GroupMessageSchema),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-groups-messages-metadata-filters' },
)

export type EndpointPostGroupsMessagesMetadataFilters = Static<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          author_count: Type.Optional(Type.Number()),
          date: Type.Optional(Type.String({ format: 'date' })),
          first_message: Type.Optional(GroupMessageSchema),
          group_count: Type.Optional(Type.Number()),
          group_id: Type.Optional(Type.Number()),
          last_message: Type.Optional(GroupMessageSchema),
          message_count: Type.Optional(Type.Number()),
          my_message_count: Type.Optional(Type.Number()),
          navigation: Type.Optional(
            Type.Object({
              earliest_date: Type.Optional(Type.String({ format: 'date' })),
              next_date: Type.Optional(Type.String({ format: 'date' })),
              previous_date: Type.Optional(Type.String({ format: 'date' })),
            }),
          ),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-groups-schedules' },
)

export type EndpointPostGroupsSchedules = Static<typeof EndpointPostGroupsSchedulesSchema>

export const EndpointPostMarkdownSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({ parsed: Type.Optional(Type.String()), raw: Type.Optional(Type.String()) }),
    ),
  },
  { ref: 'Endpoint-post-markdown' },
)

export type EndpointPostMarkdown = Static<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-messages-ID-metadata' },
)

export type EndpointPostMessagesIDMetadata = Static<typeof EndpointPostMessagesIDMetadataSchema>

export const EndpointPostMessagesMetadataFiltersSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          matched_metadata: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
          message: Type.Optional(MessageSchema),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-messages-metadata-filters' },
)

export type EndpointPostMessagesMetadataFilters = Static<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = Type.Object(
  { data: Type.Optional(PositionSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-positions' },
)

export type EndpointPostPositions = Static<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = Type.Object(
  { data: Type.Optional(MessageSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-users-ID-messages' },
)

export type EndpointPostUsersIDMessages = Static<typeof EndpointPostUsersIDMessagesSchema>

export const EndpointPostUsersIDMetadataSchema = Type.Object(
  {
    data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-users-ID-metadata' },
)

export type EndpointPostUsersIDMetadata = Static<typeof EndpointPostUsersIDMetadataSchema>

export const EndpointPostUsersInvitesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        discovered: Type.Optional(Type.Object({ users: Type.Optional(Type.Array(UserSchema)) })),
        emailed: Type.Optional(Type.Object({ emails: Type.Optional(Type.Array(Type.String())) })),
        existing: Type.Optional(
          Type.Object({ conversations: Type.Optional(Type.Array(UserSchema)) }),
        ),
        invalid: Type.Optional(Type.Object({ emails: Type.Optional(Type.Array(Type.String())) })),
      }),
    ),
    success: Type.Optional(Type.Boolean()),
  },
  { ref: 'Endpoint-post-users-invites' },
)

export type EndpointPostUsersInvites = Static<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          matched_metadata: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
          user: Type.Optional(UserSchema),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-users-metadata-filters' },
)

export type EndpointPostUsersMetadataFilters = Static<typeof EndpointPostUsersMetadataFiltersSchema>

export const EndpointPostUsersSearchesSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          relevance: Type.Optional(Type.Object({ score: Type.Optional(Type.Number()) })),
          user: Type.Optional(UserSchema),
        }),
      ),
    ),
    pagination: Type.Optional(ApiPaginationSchema),
  },
  { ref: 'Endpoint-post-users-searches' },
)

export type EndpointPostUsersSearches = Static<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = Type.Object(
  { data: Type.Optional(WebhookSchema), success: Type.Optional(Type.Boolean()) },
  { ref: 'Endpoint-post-webhooks' },
)

export type EndpointPostWebhooks = Static<typeof EndpointPostWebhooksSchema>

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
        toStandardSchemaV1(
          Type.Object({
            date: Type.Optional(Type.String()),
            limit: Type.Optional(Type.Integer({ default: 50 })),
            offset: Type.Optional(Type.Integer({ default: 0 })),
            roll_up: Type.Optional(Type.Boolean({ default: false })),
            sort: Type.Optional(
              Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
            ),
          }),
        ),
      ),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            date: Type.Optional(Type.String()),
            gt_message_id: Type.Optional(Type.Integer()),
            limit: Type.Optional(Type.Integer({ default: 50 })),
            offset: Type.Optional(Type.Integer({ default: 0 })),
            query: Type.String(),
          }),
        ),
      ),
    },
  },
  required: true,
}
export const PostGroupsMessagesMetadataFiltersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            limit: Type.Optional(Type.Integer({ default: 50 })),
            metadata_0_key: Type.Optional(Type.String()),
            'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
            metadata_1_key: Type.Optional(Type.String()),
            'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
            metadata_2_key: Type.Optional(Type.String()),
            'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
            offset: Type.Optional(Type.Integer({ default: 0 })),
          }),
        ),
      ),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            metadata_0_key: Type.Optional(Type.String()),
            metadata_0_privacy: Type.Optional(
              Type.Union([
                Type.Literal('Public'),
                Type.Literal('Private'),
                Type.Literal('Bubbled'),
                Type.Literal('User'),
              ]),
            ),
            'metadata_0_values[]': Type.Optional(Type.Array(Type.String())),
            metadata_1_key: Type.Optional(Type.String()),
            metadata_1_privacy: Type.Optional(
              Type.Union([
                Type.Literal('Public'),
                Type.Literal('Private'),
                Type.Literal('Bubbled'),
                Type.Literal('User'),
              ]),
            ),
            'metadata_1_values[]': Type.Optional(Type.Array(Type.String())),
            metadata_2_key: Type.Optional(Type.String()),
            metadata_2_privacy: Type.Optional(
              Type.Union([
                Type.Literal('Public'),
                Type.Literal('Private'),
                Type.Literal('Bubbled'),
                Type.Literal('User'),
              ]),
            ),
            'metadata_2_values[]': Type.Optional(Type.Array(Type.String())),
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
        toStandardSchemaV1(
          Type.Object({
            category: Type.Union([
              Type.Literal('Experience'),
              Type.Literal('Education'),
              Type.Literal('Awards'),
              Type.Literal('Affiliations'),
              Type.Literal('Portfolio'),
            ]),
            end_date: Type.Optional(Type.String()),
            organization: Type.String(),
            organization_size: Type.Optional(
              Type.Union([
                Type.Literal('Self-employed'),
                Type.Literal('2 - 9 Employees'),
                Type.Literal('10 - 49 Employees'),
                Type.Literal('50 - 99 Employees'),
                Type.Literal('100 - 499 Employees'),
                Type.Literal('500 - 999 Employees'),
                Type.Literal('1000 - 4999 Employees'),
                Type.Literal('5000+ Employees'),
                Type.Literal("Don't Know"),
              ]),
            ),
            position: Type.Optional(
              Type.Union([
                Type.Literal('Executive Management (C-level)'),
                Type.Literal('VP-level Executive'),
                Type.Literal('Manager / Director / Supervisor'),
                Type.Literal('Systems Development'),
                Type.Literal('Software Development'),
                Type.Literal('Web Developer'),
                Type.Literal('IT Consultant'),
                Type.Literal('Technical Support'),
                Type.Literal('Sales'),
                Type.Literal('Other technology related'),
                Type.Literal('Other non-technology related'),
                Type.Literal('Student'),
                Type.Literal('Retired'),
              ]),
            ),
            role: Type.String(),
            start_date: Type.String(),
            summary: Type.Optional(Type.String()),
            url: Type.Optional(Type.String()),
          }),
        ),
      ),
    },
  },
  required: true,
}
