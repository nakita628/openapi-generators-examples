import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ApiPaginationSchema = z.object({
  limit: z.number().exactOptional(),
  offset: z.number().exactOptional(),
  total_records: z.number().exactOptional(),
})

export type ApiPagination = z.infer<typeof ApiPaginationSchema>

export const AppSchema = z.object({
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

export type App = z.infer<typeof AppSchema>

export const BubbleSchema = z.object({
  about: z.object({ name: z.string().exactOptional() }).exactOptional(),
  id: z.number(),
})

export type Bubble = z.infer<typeof BubbleSchema>

export const MemberSchema = z.object({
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

export type Member = z.infer<typeof MemberSchema>

export const UserSchema = z.object({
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

export type User = z.infer<typeof UserSchema>

type ConversationType = {
  first_message?: { author?: z.infer<typeof UserSchema>; timestamp?: string }
  id: number
  latest_message?: z.infer<typeof MessageSchema>
  user_a?: z.infer<typeof UserSchema>
  user_b?: z.infer<typeof UserSchema>
}

export const ConversationSchema: z.ZodType<ConversationType> = z.object({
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

export type Conversation = z.infer<typeof ConversationSchema>

type MessageType = {
  author?: z.infer<typeof UserSchema>
  conversation?: z.infer<typeof ConversationSchema>
  id: number
  last_seen?: { timestamp?: string; user?: z.infer<typeof UserSchema> }
  text?: { parsed?: string }
  timestamp?: string
}

export const MessageSchema: z.ZodType<MessageType> = z.object({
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

export type Message = z.infer<typeof MessageSchema>

export const EndpointDeleteGroupsIDMembershipsSchema = z.object({
  success: z.boolean().exactOptional(),
})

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

export const GroupMessageSchema: z.ZodType<GroupMessageType> = z.object({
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

export type GroupMessage = z.infer<typeof GroupMessageSchema>

type GroupType = {
  first_message?: { timestamp?: string }
  id: number
  latest_message?: z.infer<typeof GroupMessageSchema>
  member_count?: number
  owner?: z.infer<typeof UserSchema>
  properties?: { description?: string; name?: string; privacy?: string; slug?: string }
}

export const GroupSchema: z.ZodType<GroupType> = z.object({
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

export type Group = z.infer<typeof GroupSchema>

export const EndpointDeleteGroupsMessagesIDSchema = z.object({
  data: z.array(GroupMessageSchema).exactOptional(),
  status: z.boolean().exactOptional(),
})

export type EndpointDeleteGroupsMessagesID = z.infer<typeof EndpointDeleteGroupsMessagesIDSchema>

export const EndpointDeletePositionsIDSchema = z.object({ success: z.boolean().exactOptional() })

export type EndpointDeletePositionsID = z.infer<typeof EndpointDeletePositionsIDSchema>

export const EndpointDeleteWebhooksIDSchema = z.object({ success: z.boolean().exactOptional() })

export type EndpointDeleteWebhooksID = z.infer<typeof EndpointDeleteWebhooksIDSchema>

export const EndpointGetAppsSchema = z.object({
  data: z.array(AppSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetApps = z.infer<typeof EndpointGetAppsSchema>

export const EndpointGetAppsIDSchema = z.object({ data: z.array(AppSchema).exactOptional() })

export type EndpointGetAppsID = z.infer<typeof EndpointGetAppsIDSchema>

export const EndpointGetAudiencesSchema = z.object({
  data: z.array(BubbleSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetAudiences = z.infer<typeof EndpointGetAudiencesSchema>

export const EndpointGetAudiencesIDSchema = z.object({
  data: z.array(BubbleSchema).exactOptional(),
})

export type EndpointGetAudiencesID = z.infer<typeof EndpointGetAudiencesIDSchema>

export const EndpointGetAutocompletesSchema = z.object({
  data: z
    .object({
      conversations: z.array(z.string()).exactOptional(),
      locations: z.array(z.string()).exactOptional(),
      matches: z.array(z.string()).exactOptional(),
      people: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
})

export type EndpointGetAutocompletes = z.infer<typeof EndpointGetAutocompletesSchema>

export const EndpointGetConversationsIDSchema = z.object({
  data: z.array(ConversationSchema).exactOptional(),
})

export type EndpointGetConversationsID = z.infer<typeof EndpointGetConversationsIDSchema>

export const EndpointGetConversationsIDMessagesSchema = z.object({
  data: z.array(MessageSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetConversationsIDMessages = z.infer<
  typeof EndpointGetConversationsIDMessagesSchema
>

export const EndpointGetConversationsIDStatusesSchema = z.object({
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

export type EndpointGetConversationsIDStatuses = z.infer<
  typeof EndpointGetConversationsIDStatusesSchema
>

export const EndpointGetConversationsStatusesSchema = z.object({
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

export type EndpointGetConversationsStatuses = z.infer<
  typeof EndpointGetConversationsStatusesSchema
>

export const EndpointGetGroupsSchema = z.object({
  data: z.array(GroupSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetGroups = z.infer<typeof EndpointGetGroupsSchema>

export const EndpointGetGroupsIDSchema = z.object({ data: z.array(GroupSchema).exactOptional() })

export type EndpointGetGroupsID = z.infer<typeof EndpointGetGroupsIDSchema>

export const EndpointGetGroupsIDMembershipsSchema = z.object({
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

export type EndpointGetGroupsIDMemberships = z.infer<typeof EndpointGetGroupsIDMembershipsSchema>

export const EndpointGetGroupsIDMessagesSchema = z.object({
  data: z.array(GroupMessageSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetGroupsIDMessages = z.infer<typeof EndpointGetGroupsIDMessagesSchema>

export const EndpointGetGroupsIDStatusesSchema = z.object({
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

export type EndpointGetGroupsIDStatuses = z.infer<typeof EndpointGetGroupsIDStatusesSchema>

export const EndpointGetGroupsMessagesIDSchema = z.object({
  data: z.array(GroupMessageSchema).exactOptional(),
})

export type EndpointGetGroupsMessagesID = z.infer<typeof EndpointGetGroupsMessagesIDSchema>

export const GroupMessageDataSchema = z.object({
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

export type GroupMessageData = z.infer<typeof GroupMessageDataSchema>

export const EndpointGetGroupsMessagesIDMetadataSchema = z.object({
  data: z.array(GroupMessageDataSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetGroupsMessagesIDMetadata = z.infer<
  typeof EndpointGetGroupsMessagesIDMetadataSchema
>

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type EndpointGetGroupsMessagesIDMetadataCollections = z.infer<
  typeof EndpointGetGroupsMessagesIDMetadataCollectionsSchema
>

export const EndpointGetGroupsStatusesSchema = z.object({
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

export type EndpointGetGroupsStatuses = z.infer<typeof EndpointGetGroupsStatusesSchema>

export const EndpointGetIndustriesSchema = z.object({ data: z.array(z.string()).exactOptional() })

export type EndpointGetIndustries = z.infer<typeof EndpointGetIndustriesSchema>

export const EndpointGetMarkdownEmoticonsSchema = z.object({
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

export type EndpointGetMarkdownEmoticons = z.infer<typeof EndpointGetMarkdownEmoticonsSchema>

export const EndpointGetMessagesIDSchema = z.object({
  data: z.array(MessageSchema).exactOptional(),
})

export type EndpointGetMessagesID = z.infer<typeof EndpointGetMessagesIDSchema>

export const MessageDataSchema = z.object({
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

export type MessageData = z.infer<typeof MessageDataSchema>

export const EndpointGetMessagesIDMetadataSchema = z.object({
  data: z.array(MessageDataSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetMessagesIDMetadata = z.infer<typeof EndpointGetMessagesIDMetadataSchema>

export const EndpointGetMessagesIDMetadataCollectionsSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type EndpointGetMessagesIDMetadataCollections = z.infer<
  typeof EndpointGetMessagesIDMetadataCollectionsSchema
>

export const EndpointGetUsersSchema = z.object({
  data: z.array(UserSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetUsers = z.infer<typeof EndpointGetUsersSchema>

export const MeSchema = z.object({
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

export type Me = z.infer<typeof MeSchema>

export const EndpointGetUsers2Schema = z.object({ data: MeSchema.exactOptional() })

export type EndpointGetUsers2 = z.infer<typeof EndpointGetUsers2Schema>

export const EndpointGetUsersIDSchema = z.object({ data: z.array(UserSchema).exactOptional() })

export type EndpointGetUsersID = z.infer<typeof EndpointGetUsersIDSchema>

export const EndpointGetUsersIDGroupsSchema = z.object({
  data: z.array(GroupSchema).exactOptional(),
})

export type EndpointGetUsersIDGroups = z.infer<typeof EndpointGetUsersIDGroupsSchema>

export const EndpointGetUsersIDGroupsMessagesSchema = z.object({
  data: z.array(GroupMessageSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetUsersIDGroupsMessages = z.infer<
  typeof EndpointGetUsersIDGroupsMessagesSchema
>

export const UserDataSchema = z.object({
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

export type UserData = z.infer<typeof UserDataSchema>

export const EndpointGetUsersIDMetadataSchema = z.object({
  data: z.array(UserDataSchema).exactOptional(),
  pagination: ApiPaginationSchema.exactOptional(),
})

export type EndpointGetUsersIDMetadata = z.infer<typeof EndpointGetUsersIDMetadataSchema>

export const EndpointGetUsersIDMetadataCollectionsSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type EndpointGetUsersIDMetadataCollections = z.infer<
  typeof EndpointGetUsersIDMetadataCollectionsSchema
>

export const PositionSchema = z.object({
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

export type Position = z.infer<typeof PositionSchema>

export const EndpointGetUsersIDPositionsSchema = z.object({
  data: z.array(PositionSchema).exactOptional(),
})

export type EndpointGetUsersIDPositions = z.infer<typeof EndpointGetUsersIDPositionsSchema>

export const EndpointGetUsersIDSynergiesSchema = z.object({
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

export type EndpointGetUsersIDSynergies = z.infer<typeof EndpointGetUsersIDSynergiesSchema>

export const EndpointGetUsersNearbySchema = z.object({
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

export type EndpointGetUsersNearby = z.infer<typeof EndpointGetUsersNearbySchema>

export const WebhookSchema = z.object({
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

export type Webhook = z.infer<typeof WebhookSchema>

export const EndpointGetWebhooksSchema = z.object({ data: z.array(WebhookSchema).exactOptional() })

export type EndpointGetWebhooks = z.infer<typeof EndpointGetWebhooksSchema>

export const EndpointPatchConversationsIDStatusesSchema = z.object({
  data: z
    .object({
      archived_status: z.boolean().exactOptional(),
      conversation: ConversationSchema.exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPatchConversationsIDStatuses = z.infer<
  typeof EndpointPatchConversationsIDStatusesSchema
>

export const EndpointPatchGroupsIDSchema = z.object({
  data: GroupSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPatchGroupsID = z.infer<typeof EndpointPatchGroupsIDSchema>

export const EndpointPatchGroupsIDMembershipsSchema = z.object({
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

export type EndpointPatchGroupsIDMemberships = z.infer<
  typeof EndpointPatchGroupsIDMembershipsSchema
>

export const EndpointPatchPositionsIDSchema = z.object({
  data: PositionSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPatchPositionsID = z.infer<typeof EndpointPatchPositionsIDSchema>

export const EndpointPatchUsersSchema = z.object({
  data: MeSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPatchUsers = z.infer<typeof EndpointPatchUsersSchema>

export const EndpointPatchUsersIDSynergiesSchema = z.object({
  data: z
    .object({
      relationship: z
        .object({ muted: z.boolean().exactOptional(), skipped: z.boolean().exactOptional() })
        .exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPatchUsersIDSynergies = z.infer<typeof EndpointPatchUsersIDSynergiesSchema>

export const EndpointPostAudiencesIDMembershipsSchema = z.object({
  data: z
    .object({
      audience: z.object({ id: z.number().exactOptional() }).exactOptional(),
      member: UserSchema.exactOptional(),
    })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostAudiencesIDMemberships = z.infer<
  typeof EndpointPostAudiencesIDMembershipsSchema
>

export const EndpointPostConversationsIDMessagesSchema = z.object({
  data: MessageSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostConversationsIDMessages = z.infer<
  typeof EndpointPostConversationsIDMessagesSchema
>

export const EndpointPostConversationsIDSchedulesSchema = z.object({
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

export type EndpointPostConversationsIDSchedules = z.infer<
  typeof EndpointPostConversationsIDSchedulesSchema
>

export const EndpointPostConversationsIDSearchesSchema = z.object({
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

export type EndpointPostConversationsIDSearches = z.infer<
  typeof EndpointPostConversationsIDSearchesSchema
>

export const EndpointPostConversationsSchedulesSchema = z.object({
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

export type EndpointPostConversationsSchedules = z.infer<
  typeof EndpointPostConversationsSchedulesSchema
>

export const EndpointPostConversationsSearchesSchema = z.object({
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

export type EndpointPostConversationsSearches = z.infer<
  typeof EndpointPostConversationsSearchesSchema
>

export const EndpointPostGroupsSchema = z.object({
  data: GroupSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostGroups = z.infer<typeof EndpointPostGroupsSchema>

export const EndpointPostGroupsIDMembershipsSchema = z.object({
  data: z
    .object({ group: GroupSchema.exactOptional(), member: UserSchema.exactOptional() })
    .exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostGroupsIDMemberships = z.infer<typeof EndpointPostGroupsIDMembershipsSchema>

export const EndpointPostGroupsIDMessagesSchema = z.object({
  data: z.array(GroupMessageSchema).exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostGroupsIDMessages = z.infer<typeof EndpointPostGroupsIDMessagesSchema>

export const EndpointPostGroupsIDSchedulesSchema = z.object({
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

export type EndpointPostGroupsIDSchedules = z.infer<typeof EndpointPostGroupsIDSchedulesSchema>

export const EndpointPostGroupsMessagesIDMetadataSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostGroupsMessagesIDMetadata = z.infer<
  typeof EndpointPostGroupsMessagesIDMetadataSchema
>

export const EndpointPostGroupsMessagesMetadataFiltersSchema = z.object({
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

export type EndpointPostGroupsMessagesMetadataFilters = z.infer<
  typeof EndpointPostGroupsMessagesMetadataFiltersSchema
>

export const EndpointPostGroupsSchedulesSchema = z.object({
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

export type EndpointPostGroupsSchedules = z.infer<typeof EndpointPostGroupsSchedulesSchema>

export const EndpointPostMarkdownSchema = z.object({
  data: z
    .object({ parsed: z.string().exactOptional(), raw: z.string().exactOptional() })
    .exactOptional(),
})

export type EndpointPostMarkdown = z.infer<typeof EndpointPostMarkdownSchema>

export const EndpointPostMessagesIDMetadataSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostMessagesIDMetadata = z.infer<typeof EndpointPostMessagesIDMetadataSchema>

export const EndpointPostMessagesMetadataFiltersSchema = z.object({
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

export type EndpointPostMessagesMetadataFilters = z.infer<
  typeof EndpointPostMessagesMetadataFiltersSchema
>

export const EndpointPostPositionsSchema = z.object({
  data: PositionSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostPositions = z.infer<typeof EndpointPostPositionsSchema>

export const EndpointPostUsersIDMessagesSchema = z.object({
  data: MessageSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostUsersIDMessages = z.infer<typeof EndpointPostUsersIDMessagesSchema>

export const EndpointPostUsersIDMetadataSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
  success: z.boolean().exactOptional(),
})

export type EndpointPostUsersIDMetadata = z.infer<typeof EndpointPostUsersIDMetadataSchema>

export const EndpointPostUsersInvitesSchema = z.object({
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

export type EndpointPostUsersInvites = z.infer<typeof EndpointPostUsersInvitesSchema>

export const EndpointPostUsersMetadataFiltersSchema = z.object({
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

export type EndpointPostUsersMetadataFilters = z.infer<
  typeof EndpointPostUsersMetadataFiltersSchema
>

export const EndpointPostUsersSearchesSchema = z.object({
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

export type EndpointPostUsersSearches = z.infer<typeof EndpointPostUsersSearchesSchema>

export const EndpointPostWebhooksSchema = z.object({
  data: WebhookSchema.exactOptional(),
  success: z.boolean().exactOptional(),
})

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
      schema: z.object({
        date: z.string().exactOptional(),
        limit: z.int32().default(50).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        roll_up: z.boolean().default(false).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    },
  },
}
export const PostConversationsSearchesRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        date: z.string().exactOptional(),
        gt_message_id: z.int32().exactOptional(),
        limit: z.int32().default(50).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
        query: z.string(),
      }),
    },
  },
  required: true,
}
export const PostGroupsMessagesMetadataFiltersRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
        limit: z.int32().default(50).exactOptional(),
        metadata_0_key: z.string().exactOptional(),
        'metadata_0_values[]': z.array(z.string()).exactOptional(),
        metadata_1_key: z.string().exactOptional(),
        'metadata_1_values[]': z.array(z.string()).exactOptional(),
        metadata_2_key: z.string().exactOptional(),
        'metadata_2_values[]': z.array(z.string()).exactOptional(),
        offset: z.int32().default(0).exactOptional(),
      }),
    },
  },
}
export const PostGroupsMessagesIdMetadataRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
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
    },
  },
}
export const PostPositionsRequestBody = {
  content: {
    'multipart/form-data': {
      schema: z.object({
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
    },
  },
  required: true,
}

export const getAppsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetAppsSchema,
})

export const getAppsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetAppsIDSchema,
})

export const getAudiencesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetAudiencesSchema,
})

export const getAudiencesIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetAudiencesIDSchema,
})

export const postAudiencesIDMembershipsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointPostAudiencesIDMembershipsSchema,
})

export const getAutocompletesHandler = defineHandler({
  query: z.object({ query: z.string().exactOptional() }),
  response: EndpointGetAutocompletesSchema,
})

export const postConversationsSchedulesHandler = defineHandler({
  form: z.object({
    date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    roll_up: z.stringbool().default(false).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: EndpointPostConversationsSchedulesSchema,
})

export const postConversationsSearchesHandler = defineHandler({
  form: z.object({
    date: z.string().exactOptional(),
    gt_message_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    query: z.string(),
  }),
  response: EndpointPostConversationsSearchesSchema,
})

export const getConversationsStatusesHandler = defineHandler({
  query: z.object({
    filter: z.enum(['new', 'introductions', 'unreplied', 'notifications']).exactOptional(),
    include_archived: z.stringbool().default(false).exactOptional(),
    bubbled: z.stringbool().default(false).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetConversationsStatusesSchema,
})

export const getConversationsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetConversationsIDSchema,
})

export const getConversationsIDMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    gt_message_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    exclude_self: z.stringbool().default(false).exactOptional(),
    date: z.string().exactOptional(),
    bubbled: z.stringbool().default(false).exactOptional(),
    record_seen: z.stringbool().default(false).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetConversationsIDMessagesSchema,
})

export const postConversationsIDMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    bubbled: z.stringbool().default(false).exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    text_emoticons: z.stringbool().default(false).exactOptional(),
    text_raw: z.string(),
  }),
  response: EndpointPostConversationsIDMessagesSchema,
})

export const postConversationsIDSchedulesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  form: z.object({
    date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    roll_up: z.stringbool().default(false).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: EndpointPostConversationsIDSchedulesSchema,
})

export const postConversationsIDSearchesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  form: z.object({
    date: z.string().exactOptional(),
    gt_message_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    query: z.string(),
  }),
  response: EndpointPostConversationsIDSearchesSchema,
})

export const getConversationsIDStatusesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetConversationsIDStatusesSchema,
})

export const patchConversationsIDStatusesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({ archived_status: z.stringbool() }),
  response: EndpointPatchConversationsIDStatusesSchema,
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetGroupsSchema,
})

export const postGroupsHandler = defineHandler({
  form: z.object({
    description: z.string(),
    name: z.string(),
    passphrase: z.string().exactOptional(),
    privacy: z.enum(['Public', 'Unlisted', 'Private']),
    slug: z.string(),
  }),
  response: EndpointPostGroupsSchema,
})

export const postGroupsMessagesMetadataFiltersHandler = defineHandler({
  form: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: EndpointPostGroupsMessagesMetadataFiltersSchema,
})

export const getGroupsMessagesIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetGroupsMessagesIDSchema,
})

export const deleteGroupsMessagesIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointDeleteGroupsMessagesIDSchema,
})

export const getGroupsMessagesIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetGroupsMessagesIDMetadataSchema,
})

export const postGroupsMessagesIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EndpointPostGroupsMessagesIDMetadataSchema,
})

export const getGroupsMessagesIDMetadataCollectionsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointGetGroupsMessagesIDMetadataCollectionsSchema,
})

export const postGroupsSchedulesHandler = defineHandler({
  form: z.object({
    date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    roll_up: z.stringbool().default(false).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: EndpointPostGroupsSchedulesSchema,
})

export const getGroupsStatusesHandler = defineHandler({
  query: z.object({
    existing_membership: z.stringbool().default(false).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetGroupsStatusesSchema,
})

export const getGroupsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetGroupsIDSchema,
})

export const patchGroupsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    passphrase: z.string().exactOptional(),
    privacy: z.enum(['Public', 'Unlisted', 'Private']).exactOptional(),
    slug: z.string().exactOptional(),
  }),
  response: EndpointPatchGroupsIDSchema,
})

export const getGroupsIDMembershipsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  query: z.object({
    moderators_only: z.stringbool().default(false).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: EndpointGetGroupsIDMembershipsSchema,
})

export const postGroupsIDMembershipsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    passphrase: z.string().exactOptional(),
    user_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: EndpointPostGroupsIDMembershipsSchema,
})

export const deleteGroupsIDMembershipsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointDeleteGroupsIDMembershipsSchema,
})

export const patchGroupsIDMembershipsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    moderator: z.stringbool().default(false).exactOptional(),
    user_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32(),
    ),
  }),
  response: EndpointPatchGroupsIDMembershipsSchema,
})

export const getGroupsIDMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    gt_message_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    exclude_self: z.stringbool().default(false).exactOptional(),
    include_deleted: z.stringbool().default(false).exactOptional(),
    date: z.string().exactOptional(),
    bubbled: z.stringbool().default(false).exactOptional(),
    record_seen: z.stringbool().default(false).exactOptional(),
    timeout: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetGroupsIDMessagesSchema,
})

export const postGroupsIDMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    text_emoticons: z.stringbool().default(false).exactOptional(),
    text_raw: z.string(),
  }),
  response: EndpointPostGroupsIDMessagesSchema,
})

export const postGroupsIDSchedulesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  form: z.object({
    date: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    roll_up: z.stringbool().default(false).exactOptional(),
    sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
  }),
  response: EndpointPostGroupsIDSchedulesSchema,
})

export const getGroupsIDStatusesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetGroupsIDStatusesSchema,
})

export const getIndustriesHandler = defineHandler({ response: EndpointGetIndustriesSchema })

export const postMarkdownHandler = defineHandler({
  form: z.object({
    text_emoticons: z.stringbool().default(false).exactOptional(),
    text_raw: z.string(),
  }),
  response: EndpointPostMarkdownSchema,
})

export const getMarkdownEmoticonsHandler = defineHandler({
  response: EndpointGetMarkdownEmoticonsSchema,
})

export const postMessagesMetadataFiltersHandler = defineHandler({
  form: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: EndpointPostMessagesMetadataFiltersSchema,
})

export const getMessagesIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetMessagesIDSchema,
})

export const getMessagesIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetMessagesIDMetadataSchema,
})

export const postMessagesIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EndpointPostMessagesIDMetadataSchema,
})

export const getMessagesIDMetadataCollectionsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointGetMessagesIDMetadataCollectionsSchema,
})

export const postPositionsHandler = defineHandler({
  form: z.object({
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
  response: EndpointPostPositionsSchema,
})

export const deletePositionsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointDeletePositionsIDSchema,
})

export const patchPositionsIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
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
  response: EndpointPatchPositionsIDSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    filter: z
      .enum(['connections', 'matches', 'skipped', 'muted'])
      .default('connections')
      .exactOptional(),
    order_by: z
      .enum(['id', 'last_activity', 'first_name', 'last_name', 'industry'])
      .default('id')
      .exactOptional(),
    bubbled: z.stringbool().default(false).exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetUsersSchema,
})

export const postUsersInvitesHandler = defineHandler({
  form: z.object({
    csv: z.file().exactOptional(),
    'emails[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EndpointPostUsersInvitesSchema,
})

export const postUsersMetadataFiltersHandler = defineHandler({
  form: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
  }),
  response: EndpointPostUsersMetadataFiltersSchema,
})

export const getUsersNearbyHandler = defineHandler({
  query: z.object({
    latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetUsersNearbySchema,
})

export const postUsersSearchesHandler = defineHandler({
  form: z.object({
    active_within_x_days: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'audience_ids[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          ),
        ),
      )
      .exactOptional(),
    bubbled: z.stringbool().default(false).exactOptional(),
    exclude_connections: z.stringbool().default(false).exactOptional(),
    exclude_matches: z.stringbool().default(false).exactOptional(),
    exclude_muted: z.stringbool().default(false).exactOptional(),
    exclude_skipped: z.stringbool().default(false).exactOptional(),
    geo_latitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    geo_longitude: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    geo_miles_away: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32(),
      )
      .exactOptional(),
    group_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    location_city_query: z.string().exactOptional(),
    location_city_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    location_country_query: z.string().exactOptional(),
    location_country_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    location_region_query: z.string().exactOptional(),
    location_region_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    metadata_0_query: z.string().exactOptional(),
    metadata_0_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_query: z.string().exactOptional(),
    metadata_1_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_query: z.string().exactOptional(),
    metadata_2_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    position_organization_query: z.string().exactOptional(),
    position_organization_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    position_role_query: z.string().exactOptional(),
    position_role_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    position_summary_query: z.string().exactOptional(),
    position_summary_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    profile_first_name_query: z.string().exactOptional(),
    profile_first_name_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    profile_goals_query: z.string().exactOptional(),
    profile_goals_weight: z.string().exactOptional(),
    profile_headline_query: z.string().exactOptional(),
    profile_headline_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    profile_industry_query: z.string().exactOptional(),
    profile_industry_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    profile_last_name_query: z.string().exactOptional(),
    profile_last_name_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    profile_pitch_query: z.string().exactOptional(),
    profile_pitch_weight: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: EndpointPostUsersSearchesSchema,
})

export const getUsersIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetUsersIDSchema,
})

export const getUsersIDGroupsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointGetUsersIDGroupsSchema,
})

export const getUsersIDGroupsMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetUsersIDGroupsMessagesSchema,
})

export const postUsersIDMessagesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    bubbled: z.stringbool().default(false).exactOptional(),
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    text_emoticons: z.stringbool().default(false).exactOptional(),
    text_raw: z.string().exactOptional(),
  }),
  response: EndpointPostUsersIDMessagesSchema,
})

export const getUsersIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
  }),
  response: EndpointGetUsersIDMetadataSchema,
})

export const postUsersIDMetadataHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    metadata_0_key: z.string().exactOptional(),
    metadata_0_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_0_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_1_key: z.string().exactOptional(),
    metadata_1_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_1_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    metadata_2_key: z.string().exactOptional(),
    metadata_2_privacy: z.enum(['Public', 'Private', 'Bubbled', 'User']).exactOptional(),
    'metadata_2_values[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: EndpointPostUsersIDMetadataSchema,
})

export const getUsersIDMetadataCollectionsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointGetUsersIDMetadataCollectionsSchema,
})

export const getUsersIDPositionsHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  query: z.object({ bubbled: z.stringbool().default(false).exactOptional() }),
  response: EndpointGetUsersIDPositionsSchema,
})

export const getUsersIDSynergiesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1),
          ),
        )
        .max(100),
    ),
  }),
  response: EndpointGetUsersIDSynergiesSchema,
})

export const patchUsersIDSynergiesHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  form: z.object({
    relationship_muted: z.stringbool().exactOptional(),
    relationship_skipped: z.stringbool().exactOptional(),
  }),
  response: EndpointPatchUsersIDSynergiesSchema,
})

export const getUsersHandler2 = defineHandler({ response: EndpointGetUsersSchema })

export const patchUsersHandler = defineHandler({
  form: z.object({
    company: z.string().exactOptional(),
    company_size: z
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
    first_name: z.string().exactOptional(),
    'goals[]': z
      .union([
        z.literal('Find business partnerships'),
        z.literal('Find prospective clients'),
        z.literal('Hire employees'),
        z.literal('Find a job'),
        z.literal('Find a co-founder'),
        z.literal('Receive mentorship from others'),
        z.literal('Mentor others'),
      ])
      .exactOptional(),
    headline: z.string().exactOptional(),
    industry: z
      .enum([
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
      ])
      .exactOptional(),
    introduction: z.string().exactOptional(),
    job_position: z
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
    last_name: z.string().exactOptional(),
    location_importance: z.enum(['Yes', 'Somewhat', 'No']).exactOptional(),
    'match_tags[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    pitch: z.string().exactOptional(),
    'tags[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    targeted_industry: z
      .enum([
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
      ])
      .exactOptional(),
    url: z.string().exactOptional(),
  }),
  response: EndpointPatchUsersSchema,
})

export const getWebhooksHandler = defineHandler({ response: EndpointGetWebhooksSchema })

export const postWebhooksHandler = defineHandler({
  form: z.object({
    bubbled: z.stringbool().default(false).exactOptional(),
    event: z.enum([
      'conversation_message',
      'conversation_seen',
      'group_update',
      'group_message',
      'group_seen',
      'user_online',
      'user_update',
    ]),
    name: z.string(),
    object_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    uri: z.string(),
  }),
  response: EndpointPostWebhooksSchema,
})

export const deleteWebhooksIDHandler = defineHandler({
  param: z.object({
    ID: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1),
    ),
  }),
  response: EndpointDeleteWebhooksIDSchema,
})
