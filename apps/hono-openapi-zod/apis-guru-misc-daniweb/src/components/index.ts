import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ApiPaginationSchema = z
  .object({
    limit: z.number().exactOptional(),
    offset: z.number().exactOptional(),
    total_records: z.number().exactOptional(),
  })
  .meta({ ref: 'Api-pagination' })

export type ApiPagination = z.infer<typeof ApiPaginationSchema>

export const AppSchema = z
  .object({
    about: z
      .object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        website: z
          .object({ thumbshot: z.string().exactOptional(), url: z.url().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    id: z.number(),
    legal: z
      .object({ privacy_url: z.url().exactOptional(), tos_url: z.url().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'App' })

export type App = z.infer<typeof AppSchema>

export const BubbleSchema = z
  .object({ about: z.object({ name: z.string().exactOptional() }).exactOptional(), id: z.number() })
  .meta({ ref: 'Bubble' })

export type Bubble = z.infer<typeof BubbleSchema>

export const MemberSchema = z
  .object({
    id: z.number(),
    identity: z
      .object({
        avatar_uri: z.url().exactOptional(),
        badge: z.string().exactOptional(),
        profile_url: z.url().exactOptional(),
        username: z.string().exactOptional(),
      })
      .exactOptional(),
    location: z.object({ free_form: z.string().exactOptional() }).exactOptional(),
    personal: z
      .object({
        about_me: z.string().exactOptional(),
        birthday: z.string().exactOptional(),
        interests: z.string().exactOptional(),
        pc_specs: z.string().exactOptional(),
      })
      .exactOptional(),
    signature: z
      .object({ parsed: z.string().exactOptional(), raw: z.string().exactOptional() })
      .exactOptional(),
    stats: z
      .object({
        answered_count: z.number().exactOptional(),
        endorsements_count: z.number().exactOptional(),
        posts_count: z.number().exactOptional(),
        reputation_count: z.number().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const UserSchema = z
  .object({
    business_card: z
      .object({
        company_name: z.string().exactOptional(),
        company_size: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        industry: z.string().exactOptional(),
        interest_tags: z.array(z.string()).exactOptional(),
        job_position: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        website: z
          .object({ thumbshot_uri: z.url().exactOptional(), url: z.url().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    community_persona: MemberSchema.exactOptional(),
    id: z.number(),
    profile: z
      .object({ first_name: z.string().exactOptional(), last_name: z.string().exactOptional() })
      .exactOptional(),
    usage: z
      .object({
        available_status: z.boolean().exactOptional(),
        joined_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        last_activity_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        online_status: z.boolean().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

type ConversationType = {
  first_message?: { author?: z.infer<typeof UserSchema>; timestamp?: string }
  id: number
  latest_message?: z.infer<typeof MessageSchema>
  user_a?: z.infer<typeof UserSchema>
  user_b?: z.infer<typeof UserSchema>
}

export const ConversationSchema: z.ZodType<ConversationType> = z
  .object({
    first_message: z
      .object({
        author: UserSchema.exactOptional(),
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    id: z.number(),
    latest_message: z.lazy(() => MessageSchema).exactOptional(),
    user_a: UserSchema.exactOptional(),
    user_b: UserSchema.exactOptional(),
  })
  .meta({ ref: 'Conversation' })

export type Conversation = z.infer<typeof ConversationSchema>

type MessageType = {
  author?: z.infer<typeof UserSchema>
  conversation?: z.infer<typeof ConversationSchema>
  id: number
  last_seen?: { timestamp?: string; user?: z.infer<typeof UserSchema> }
  text?: { parsed?: string }
  timestamp?: string
}

export const MessageSchema: z.ZodType<MessageType> = z
  .object({
    author: UserSchema.exactOptional(),
    conversation: z.lazy(() => ConversationSchema).exactOptional(),
    id: z.number(),
    last_seen: z
      .object({
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        user: UserSchema.exactOptional(),
      })
      .exactOptional(),
    text: z.object({ parsed: z.string().exactOptional() }).exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = z
  .object({ success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-delete-groups-ID-memberships' })

export type EndpointDeleteGroupsIDMemberships = z.infer<
  typeof EndpointDeleteGroupsIDMembershipsSchema
>

type GroupMessageType = {
  author?: z.infer<typeof UserSchema>
  group?: z.infer<typeof GroupSchema>
  id: number
  last_seen?: { timestamp?: string; user?: z.infer<typeof UserSchema> }
  moderated?: { deleted_status?: boolean }
  text?: { parsed?: string }
  timestamp?: string
}

export const GroupMessageSchema: z.ZodType<GroupMessageType> = z
  .object({
    author: UserSchema.exactOptional(),
    group: z.lazy(() => GroupSchema).exactOptional(),
    id: z.number(),
    last_seen: z
      .object({
        timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        user: UserSchema.exactOptional(),
      })
      .exactOptional(),
    moderated: z.object({ deleted_status: z.boolean().exactOptional() }).exactOptional(),
    text: z.object({ parsed: z.string().exactOptional() }).exactOptional(),
    timestamp: z.iso.datetime({ offset: true }).exactOptional(),
  })
  .meta({ ref: 'Group_message' })

export type GroupMessage = z.infer<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string }
  id: number
  latest_message?: z.infer<typeof GroupMessageSchema>
  member_count?: number
  owner?: z.infer<typeof UserSchema>
  properties?: { description?: string; name?: string; privacy?: string; slug?: string }
}

export const GroupSchema: z.ZodType<GroupType> = z
  .object({
    first_message: z
      .object({ timestamp: z.iso.datetime({ offset: true }).exactOptional() })
      .exactOptional(),
    id: z.number(),
    latest_message: z.lazy(() => GroupMessageSchema).exactOptional(),
    member_count: z.number().exactOptional(),
    owner: UserSchema.exactOptional(),
    properties: z
      .object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        privacy: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Group' })

export type Group = z.infer<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = z
  .object({
    data: z.array(GroupMessageSchema).exactOptional(),
    status: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-delete-groups-messages-ID' })

export type EndpointDeleteGroupsMessagesID = z.infer<typeof EndpointDeleteGroupsMessagesIDSchema>

export const EndpointDeletePositionsIDSchema = z
  .object({ success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-delete-positions-ID' })

export type EndpointDeletePositionsID = z.infer<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = z
  .object({ success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-delete-webhooks-ID' })

export type EndpointDeleteWebhooksID = z.infer<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = z
  .object({
    data: z.array(AppSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-apps' })

export type EndpointGetApps = z.infer<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = z
  .object({ data: z.array(AppSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-apps-ID' })

export type EndpointGetAppsID = z.infer<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = z
  .object({
    data: z.array(BubbleSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-audiences' })

export type EndpointGetAudiences = z.infer<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = z
  .object({ data: z.array(BubbleSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-audiences-ID' })

export type EndpointGetAudiencesID = z.infer<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = z
  .object({
    data: z
      .object({
        conversations: z.array(z.string()).exactOptional(),
        locations: z.array(z.string()).exactOptional(),
        matches: z.array(z.string()).exactOptional(),
        people: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-autocompletes' })

export type EndpointGetAutocompletes = z.infer<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = z
  .object({ data: z.array(ConversationSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-conversations-ID' })

export type EndpointGetConversationsID = z.infer<typeof EndpointGetConversationsIDSchema>

export const EndpointGetConversationsIDMessagesSchema = z
  .object({
    data: z.array(MessageSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-conversations-ID-messages' })

export type EndpointGetConversationsIDMessages = z.infer<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = z
  .object({
    data: z
      .array(
        z.object({
          archived_status: z.boolean().exactOptional(),
          bubbled: z.object({ latest_message: MessageSchema.exactOptional() }).exactOptional(),
          conversation: ConversationSchema.exactOptional(),
          earliest_unseen_message: MessageSchema.exactOptional(),
          new_message_count: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-conversations-ID-statuses' })

export type EndpointGetConversationsIDStatuses = z.infer<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = z
  .object({
    data: z
      .array(
        z.object({
          archived_status: z.boolean().exactOptional(),
          bubbled: z.object({ latest_message: MessageSchema.exactOptional() }).exactOptional(),
          conversation: ConversationSchema.exactOptional(),
          earliest_unseen_message: MessageSchema.exactOptional(),
          new_message_count: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-conversations-statuses' })

export type EndpointGetConversationsStatuses = z.infer<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = z
  .object({
    data: z.array(GroupSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups' })

export type EndpointGetGroups = z.infer<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = z
  .object({ data: z.array(GroupSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-groups-ID' })

export type EndpointGetGroupsID = z.infer<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = z
  .object({
    data: z
      .array(
        z.object({
          group: GroupSchema.exactOptional(),
          member: UserSchema.exactOptional(),
          privileges: z
            .object({ moderator: z.boolean().exactOptional(), owner: z.boolean().exactOptional() })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups-ID-memberships' })

export type EndpointGetGroupsIDMemberships = z.infer<typeof EndpointGetGroupsIDMembershipsSchema>

export const EndpointGetGroupsIDMessagesSchema = z
  .object({
    data: z.array(GroupMessageSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups-ID-messages' })

export type EndpointGetGroupsIDMessages = z.infer<typeof EndpointGetGroupsIDMessagesSchema>

export const EndpointGetGroupsIDStatusesSchema = z
  .object({
    data: z
      .array(
        z.object({
          earliest_unseen_message: GroupMessageSchema.exactOptional(),
          group: GroupSchema.exactOptional(),
          membership_status: z.boolean().exactOptional(),
          new_message_count: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups-ID-statuses' })

export type EndpointGetGroupsIDStatuses = z.infer<typeof EndpointGetGroupsIDStatusesSchema>

export const EndpointGetGroupsMessagesIDSchema = z
  .object({ data: z.array(GroupMessageSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-groups-messages-ID' })

export type EndpointGetGroupsMessagesID = z.infer<typeof EndpointGetGroupsMessagesIDSchema>

export const GroupMessageDataSchema = z
  .object({
    app: AppSchema.exactOptional(),
    content: z
      .object({ key: z.string().exactOptional(), value: z.string().exactOptional() })
      .exactOptional(),
    id: z.number(),
    message: GroupMessageSchema.exactOptional(),
    owner: UserSchema.exactOptional(),
    settings: z.object({ privacy: z.string().exactOptional() }).exactOptional(),
    status: z
      .object({ last_updated_timestamp: z.iso.datetime({ offset: true }).exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Group_message_data' })

export type GroupMessageData = z.infer<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = z
  .object({
    data: z.array(GroupMessageDataSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups-messages-ID-metadata' })

export type EndpointGetGroupsMessagesIDMetadata = z.infer<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = z
  .object({ data: z.record(z.string(), z.array(z.string())).exactOptional() })
  .meta({ ref: 'Endpoint-get-groups-messages-ID-metadata-collections' })

export type EndpointGetGroupsMessagesIDMetadataCollections = z.infer<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = z
  .object({
    data: z
      .array(
        z.object({
          earliest_unseen_message: GroupMessageSchema.exactOptional(),
          group: GroupSchema.exactOptional(),
          new_message_count: z.number().exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-groups-statuses' })

export type EndpointGetGroupsStatuses = z.infer<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = z
  .object({ data: z.array(z.string()).exactOptional() })
  .meta({ ref: 'Endpoint-get-industries' })

export type EndpointGetIndustries = z.infer<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = z
  .object({
    data: z
      .array(
        z.object({
          alt: z.string().exactOptional(),
          emoticon: z.string().exactOptional(),
          image: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-markdown-emoticons' })

export type EndpointGetMarkdownEmoticons = z.infer<typeof EndpointGetMarkdownEmoticonsSchema>

export const EndpointGetMessagesIDSchema = z
  .object({ data: z.array(MessageSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-messages-ID' })

export type EndpointGetMessagesID = z.infer<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = z
  .object({
    app: AppSchema.exactOptional(),
    content: z
      .object({ key: z.string().exactOptional(), value: z.string().exactOptional() })
      .exactOptional(),
    id: z.number(),
    message: MessageSchema.exactOptional(),
    owner: UserSchema.exactOptional(),
    settings: z.object({ privacy: z.string().exactOptional() }).exactOptional(),
    status: z
      .object({ last_updated_timestamp: z.iso.datetime({ offset: true }).exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Message_data' })

export type MessageData = z.infer<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = z
  .object({
    data: z.array(MessageDataSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-messages-ID-metadata' })

export type EndpointGetMessagesIDMetadata = z.infer<typeof EndpointGetMessagesIDMetadataSchema>

export const EndpointGetMessagesIDMetadataCollectionsSchema = z
  .object({ data: z.record(z.string(), z.array(z.string())).exactOptional() })
  .meta({ ref: 'Endpoint-get-messages-ID-metadata-collections' })

export type EndpointGetMessagesIDMetadataCollections = z.infer<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = z
  .object({
    data: z.array(UserSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-users' })

export type EndpointGetUsers = z.infer<typeof EndpointGetUsersSchema>

export const MeSchema = z
  .object({
    business_card: z
      .object({
        company_name: z.string().exactOptional(),
        company_size: z.string().exactOptional(),
        headline: z.string().exactOptional(),
        industry: z.string().exactOptional(),
        interest_tags: z.array(z.string()).exactOptional(),
        job_position: z.string().exactOptional(),
        summary: z.string().exactOptional(),
        website: z
          .object({ thumbshot_uri: z.url().exactOptional(), url: z.url().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    community_persona: MemberSchema.exactOptional(),
    id: z.number(),
    location: z
      .object({
        city: z.string().exactOptional(),
        country: z.number().exactOptional(),
        ip_address: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        region: z.string().exactOptional(),
      })
      .exactOptional(),
    matching: z
      .object({
        goals: z.array(z.string()).exactOptional(),
        interest_tags: z.array(z.string()).exactOptional(),
        location_importance: z.string().exactOptional(),
        targeted_industry: z.string().exactOptional(),
      })
      .exactOptional(),
    profile: z
      .object({
        first_name: z.string().exactOptional(),
        introduction: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
      })
      .exactOptional(),
    settings: z
      .object({
        email: z.string().exactOptional(),
        email_verified: z.boolean().exactOptional(),
        notifications: z.string().exactOptional(),
        timezone: z.number().exactOptional(),
      })
      .exactOptional(),
    usage: z
      .object({
        available_status: z.boolean().exactOptional(),
        joined_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        last_activity_timestamp: z.iso.datetime({ offset: true }).exactOptional(),
        online_status: z.boolean().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Me' })

export type Me = z.infer<typeof MeSchema>

export const EndpointGetUsers2Schema = z
  .object({ data: MeSchema.exactOptional() })
  .meta({ ref: 'Endpoint-get-users--' })

export type EndpointGetUsers2 = z.infer<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = z
  .object({ data: z.array(UserSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-users-ID' })

export type EndpointGetUsersID = z.infer<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = z
  .object({ data: z.array(GroupSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-users-ID-groups' })

export type EndpointGetUsersIDGroups = z.infer<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = z
  .object({
    data: z.array(GroupMessageSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-users-ID-groups-messages' })

export type EndpointGetUsersIDGroupsMessages = z.infer<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = z
  .object({
    app: AppSchema.exactOptional(),
    content: z
      .object({ key: z.string().exactOptional(), value: z.string().exactOptional() })
      .exactOptional(),
    id: z.number(),
    owner: UserSchema.exactOptional(),
    settings: z.object({ privacy: z.string().exactOptional() }).exactOptional(),
    status: z
      .object({ last_updated_timestamp: z.iso.datetime({ offset: true }).exactOptional() })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ ref: 'User_data' })

export type UserData = z.infer<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = z
  .object({
    data: z.array(UserDataSchema).exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-users-ID-metadata' })

export type EndpointGetUsersIDMetadata = z.infer<typeof EndpointGetUsersIDMetadataSchema>

export const EndpointGetUsersIDMetadataCollectionsSchema = z
  .object({ data: z.record(z.string(), z.array(z.string())).exactOptional() })
  .meta({ ref: 'Endpoint-get-users-ID-metadata-collections' })

export type EndpointGetUsersIDMetadataCollections = z.infer<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = z
  .object({
    app: AppSchema.exactOptional(),
    category: z.string().exactOptional(),
    id: z.number(),
    organization: z
      .object({
        industry: z.string().exactOptional(),
        name: z.string().exactOptional(),
        size: z.string().exactOptional(),
        ticker: z.string().exactOptional(),
        type: z.string().exactOptional(),
        url: z.url().exactOptional(),
      })
      .exactOptional(),
    role: z
      .object({
        end_date: z.iso.date().exactOptional(),
        start_date: z.iso.date().exactOptional(),
        summary: z.string().exactOptional(),
        title: z.string().exactOptional(),
      })
      .exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ ref: 'Position' })

export type Position = z.infer<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = z
  .object({ data: z.array(PositionSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-users-ID-positions' })

export type EndpointGetUsersIDPositions = z.infer<typeof EndpointGetUsersIDPositionsSchema>

export const EndpointGetUsersIDSynergiesSchema = z
  .object({
    data: z
      .array(
        z.object({
          additional: z
            .object({
              metadata_count: z.number().exactOptional(),
              positions_count: z.number().exactOptional(),
            })
            .exactOptional(),
          conversation: ConversationSchema.exactOptional(),
          match: z
            .object({
              algorithmic_match: z.boolean().exactOptional(),
              complementary_goals: z.array(z.string()).exactOptional(),
              distance_away: z.object({ miles: z.float32().exactOptional() }).exactOptional(),
              industry: z
                .object({
                  complementary: z.boolean().exactOptional(),
                  mutual_match: z.boolean().exactOptional(),
                  similar: z.boolean().exactOptional(),
                })
                .exactOptional(),
              mutual_connections: z.object({ count: z.number().exactOptional() }).exactOptional(),
              recommendation_strength: z.float32().exactOptional(),
            })
            .exactOptional(),
          meet: z
            .object({
              payment: z
                .object({ paypal: z.object({ url: z.url().exactOptional() }).exactOptional() })
                .exactOptional(),
              price_usd: z.float32().exactOptional(),
            })
            .exactOptional(),
          relationship: z
            .object({
              existing_bubbled_conversation: z.boolean().exactOptional(),
              existing_conversation: z.boolean().exactOptional(),
              muted: z.boolean().exactOptional(),
              skipped: z.boolean().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-users-ID-synergies' })

export type EndpointGetUsersIDSynergies = z.infer<typeof EndpointGetUsersIDSynergiesSchema>

export const EndpointGetUsersNearbySchema = z
  .object({
    data: z
      .array(
        z.object({
          distance_away: z.object({ miles: z.float32().exactOptional() }).exactOptional(),
          user: UserSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-get-users-nearby' })

export type EndpointGetUsersNearby = z.infer<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = z
  .object({
    app: AppSchema.exactOptional(),
    event: z.object({ action: z.string().exactOptional() }).exactOptional(),
    id: z.number(),
    name: z.string().exactOptional(),
    object: z
      .object({ id: z.number().exactOptional(), type: z.string().exactOptional() })
      .exactOptional(),
    uri: z.url().exactOptional(),
    user: UserSchema.exactOptional(),
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = z
  .object({ data: z.array(WebhookSchema).exactOptional() })
  .meta({ ref: 'Endpoint-get-webhooks' })

export type EndpointGetWebhooks = z.infer<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = z
  .object({
    data: z
      .object({
        archived_status: z.boolean().exactOptional(),
        conversation: ConversationSchema.exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-patch-conversations-ID-statuses' })

export type EndpointPatchConversationsIDStatuses = z.infer<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = z
  .object({ data: GroupSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-patch-groups-ID' })

export type EndpointPatchGroupsID = z.infer<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = z
  .object({
    data: z
      .array(
        z.object({
          group: GroupSchema.exactOptional(),
          member: UserSchema.exactOptional(),
          privileges: z.object({ moderator: z.boolean().exactOptional() }).exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-patch-groups-ID-memberships' })

export type EndpointPatchGroupsIDMemberships = z.infer<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = z
  .object({ data: PositionSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-patch-positions-ID' })

export type EndpointPatchPositionsID = z.infer<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = z
  .object({ data: MeSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-patch-users--' })

export type EndpointPatchUsers = z.infer<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = z
  .object({
    data: z
      .object({
        relationship: z
          .object({ muted: z.boolean().exactOptional(), skipped: z.boolean().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-patch-users-ID-synergies' })

export type EndpointPatchUsersIDSynergies = z.infer<typeof EndpointPatchUsersIDSynergiesSchema>

export const EndpointPostAudiencesIDMembershipsSchema = z
  .object({
    data: z
      .object({
        audience: z.object({ id: z.number().exactOptional() }).exactOptional(),
        member: UserSchema.exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-audiences-ID-memberships' })

export type EndpointPostAudiencesIDMemberships = z.infer<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = z
  .object({ data: MessageSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-post-conversations-ID-messages' })

export type EndpointPostConversationsIDMessages = z.infer<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = z
  .object({
    data: z
      .array(
        z.object({
          author_count: z.number().exactOptional(),
          conversation_count: z.number().exactOptional(),
          conversation_id: z.number().exactOptional(),
          date: z.iso.date().exactOptional(),
          first_message: MessageSchema.exactOptional(),
          last_message: MessageSchema.exactOptional(),
          message_count: z.number().exactOptional(),
          my_message_count: z.number().exactOptional(),
          navigation: z
            .object({
              earliest_date: z.iso.date().exactOptional(),
              next_date: z.iso.date().exactOptional(),
              previous_date: z.iso.date().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-conversations-ID-schedules' })

export type EndpointPostConversationsIDSchedules = z.infer<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = z
  .object({
    data: z
      .array(
        z.object({
          message: MessageSchema.exactOptional(),
          relevance: z.object({ score: z.float32().exactOptional() }).exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-conversations-ID-searches' })

export type EndpointPostConversationsIDSearches = z.infer<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = z
  .object({
    data: z
      .array(
        z.object({
          author_count: z.number().exactOptional(),
          conversation_count: z.number().exactOptional(),
          conversation_id: z.number().exactOptional(),
          date: z.iso.date().exactOptional(),
          first_message: MessageSchema.exactOptional(),
          last_message: MessageSchema.exactOptional(),
          message_count: z.number().exactOptional(),
          my_message_count: z.number().exactOptional(),
          navigation: z
            .object({
              earliest_date: z.iso.date().exactOptional(),
              next_date: z.iso.date().exactOptional(),
              previous_date: z.iso.date().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-conversations-schedules' })

export type EndpointPostConversationsSchedules = z.infer<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = z
  .object({
    data: z
      .array(
        z.object({
          message: MessageSchema.exactOptional(),
          relevance: z.object({ score: z.float32().exactOptional() }).exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-conversations-searches' })

export type EndpointPostConversationsSearches = z.infer<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = z
  .object({ data: GroupSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-post-groups' })

export type EndpointPostGroups = z.infer<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = z
  .object({
    data: z
      .object({ group: GroupSchema.exactOptional(), member: UserSchema.exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-ID-memberships' })

export type EndpointPostGroupsIDMemberships = z.infer<typeof EndpointPostGroupsIDMembershipsSchema>

export const EndpointPostGroupsIDMessagesSchema = z
  .object({
    data: z.array(GroupMessageSchema).exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-ID-messages' })

export type EndpointPostGroupsIDMessages = z.infer<typeof EndpointPostGroupsIDMessagesSchema>

export const EndpointPostGroupsIDSchedulesSchema = z
  .object({
    data: z
      .array(
        z.object({
          author_count: z.number().exactOptional(),
          date: z.iso.date().exactOptional(),
          first_message: GroupMessageSchema.exactOptional(),
          group_count: z.number().exactOptional(),
          group_id: z.number().exactOptional(),
          last_message: GroupMessageSchema.exactOptional(),
          message_count: z.number().exactOptional(),
          my_message_count: z.number().exactOptional(),
          navigation: z
            .object({
              earliest_date: z.iso.date().exactOptional(),
              next_date: z.iso.date().exactOptional(),
              previous_date: z.iso.date().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-ID-schedules' })

export type EndpointPostGroupsIDSchedules = z.infer<typeof EndpointPostGroupsIDSchedulesSchema>

export const EndpointPostGroupsMessagesIDMetadataSchema = z
  .object({
    data: z.record(z.string(), z.array(z.string())).exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-messages-ID-metadata' })

export type EndpointPostGroupsMessagesIDMetadata = z.infer<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = z
  .object({
    data: z
      .array(
        z.object({
          matched_metadata: z.record(z.string(), z.array(z.string())).exactOptional(),
          message: GroupMessageSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-messages-metadata-filters' })

export type EndpointPostGroupsMessagesMetadataFilters = z.infer<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = z
  .object({
    data: z
      .array(
        z.object({
          author_count: z.number().exactOptional(),
          date: z.iso.date().exactOptional(),
          first_message: GroupMessageSchema.exactOptional(),
          group_count: z.number().exactOptional(),
          group_id: z.number().exactOptional(),
          last_message: GroupMessageSchema.exactOptional(),
          message_count: z.number().exactOptional(),
          my_message_count: z.number().exactOptional(),
          navigation: z
            .object({
              earliest_date: z.iso.date().exactOptional(),
              next_date: z.iso.date().exactOptional(),
              previous_date: z.iso.date().exactOptional(),
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-groups-schedules' })

export type EndpointPostGroupsSchedules = z.infer<typeof EndpointPostGroupsSchedulesSchema>

export const EndpointPostMarkdownSchema = z
  .object({
    data: z
      .object({ parsed: z.string().exactOptional(), raw: z.string().exactOptional() })
      .exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-markdown' })

export type EndpointPostMarkdown = z.infer<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = z
  .object({
    data: z.record(z.string(), z.array(z.string())).exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-messages-ID-metadata' })

export type EndpointPostMessagesIDMetadata = z.infer<typeof EndpointPostMessagesIDMetadataSchema>

export const EndpointPostMessagesMetadataFiltersSchema = z
  .object({
    data: z
      .array(
        z.object({
          matched_metadata: z.record(z.string(), z.array(z.string())).exactOptional(),
          message: MessageSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-messages-metadata-filters' })

export type EndpointPostMessagesMetadataFilters = z.infer<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = z
  .object({ data: PositionSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-post-positions' })

export type EndpointPostPositions = z.infer<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = z
  .object({ data: MessageSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-post-users-ID-messages' })

export type EndpointPostUsersIDMessages = z.infer<typeof EndpointPostUsersIDMessagesSchema>

export const EndpointPostUsersIDMetadataSchema = z
  .object({
    data: z.record(z.string(), z.array(z.string())).exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-users-ID-metadata' })

export type EndpointPostUsersIDMetadata = z.infer<typeof EndpointPostUsersIDMetadataSchema>

export const EndpointPostUsersInvitesSchema = z
  .object({
    data: z
      .object({
        discovered: z.object({ users: z.array(UserSchema).exactOptional() }).exactOptional(),
        emailed: z.object({ emails: z.array(z.string()).exactOptional() }).exactOptional(),
        existing: z.object({ conversations: z.array(UserSchema).exactOptional() }).exactOptional(),
        invalid: z.object({ emails: z.array(z.string()).exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-users-invites' })

export type EndpointPostUsersInvites = z.infer<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = z
  .object({
    data: z
      .array(
        z.object({
          matched_metadata: z.record(z.string(), z.array(z.string())).exactOptional(),
          user: UserSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-users-metadata-filters' })

export type EndpointPostUsersMetadataFilters = z.infer<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = z
  .object({
    data: z
      .array(
        z.object({
          relevance: z.object({ score: z.float32().exactOptional() }).exactOptional(),
          user: UserSchema.exactOptional(),
        }),
      )
      .exactOptional(),
    pagination: ApiPaginationSchema.exactOptional(),
  })
  .meta({ ref: 'Endpoint-post-users-searches' })

export type EndpointPostUsersSearches = z.infer<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = z
  .object({ data: WebhookSchema.exactOptional(), success: z.boolean().exactOptional() })
  .meta({ ref: 'Endpoint-post-webhooks' })

export type EndpointPostWebhooks = z.infer<typeof EndpointPostWebhooksSchema>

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
        z.object({
          date: z.string().exactOptional(),
          limit: z.int32().default(50).exactOptional(),
          offset: z.int32().default(0).exactOptional(),
          roll_up: z.boolean().default(false).exactOptional(),
          sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        }),
      ),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          date: z.string().exactOptional(),
          gt_message_id: z.int32().exactOptional(),
          limit: z.int32().default(50).exactOptional(),
          offset: z.int32().default(0).exactOptional(),
          query: z.string(),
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
        z.object({
          limit: z.int32().default(50).exactOptional(),
          metadata_0_key: z.string().exactOptional(),
          'metadata_0_values[]': z.array(z.string()).exactOptional(),
          metadata_1_key: z.string().exactOptional(),
          'metadata_1_values[]': z.array(z.string()).exactOptional(),
          metadata_2_key: z.string().exactOptional(),
          'metadata_2_values[]': z.array(z.string()).exactOptional(),
          offset: z.int32().default(0).exactOptional(),
        }),
      ),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          metadata_0_key: z.string().exactOptional(),
          metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
          'metadata_0_values[]': z.array(z.string()).exactOptional(),
          metadata_1_key: z.string().exactOptional(),
          metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
          'metadata_1_values[]': z.array(z.string()).exactOptional(),
          metadata_2_key: z.string().exactOptional(),
          metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
          'metadata_2_values[]': z.array(z.string()).exactOptional(),
        }),
      ),
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: resolver(
        z.object({
          category: z.enum(['Experience', 'Education', 'Awards', 'Affiliations', 'Portfolio']),
          end_date: z.string().exactOptional(),
          organization: z.string(),
          organization_size: z
            .enum([
              'Self-employed',
              '2 - 9 Employees',
              '10 - 49 Employees',
              '50 - 99 Employees',
              '100 - 499 Employees',
              '500 - 999 Employees',
              '1000 - 4999 Employees',
              '5000+ Employees',
              "Don't Know",
            ])
            .exactOptional(),
          position: z
            .enum([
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
            ])
            .exactOptional(),
          role: z.string(),
          start_date: z.string(),
          summary: z.string().exactOptional(),
          url: z.string().exactOptional(),
        }),
      ),
    },
  },
  required: true,
}
