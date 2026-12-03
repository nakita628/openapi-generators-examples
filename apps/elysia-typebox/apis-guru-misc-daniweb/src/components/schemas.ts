import { t } from 'elysia'

export const ApiPaginationSchema = t.Object({
  limit: t.Optional(t.Number({ format: 'int32' })),
  offset: t.Optional(t.Number({ format: 'int32' })),
  total_records: t.Optional(t.Number({ format: 'int32' })),
})

export const AppSchema = t.Object({
  about: t.Optional(
    t.Object({
      description: t.Optional(t.String()),
      name: t.Optional(t.String()),
      website: t.Optional(
        t.Object({
          thumbshot: t.Optional(t.String()),
          url: t.Optional(t.String({ format: 'uri' })),
        }),
      ),
    }),
  ),
  id: t.Number({ format: 'int32' }),
  legal: t.Optional(
    t.Object({
      privacy_url: t.Optional(t.String({ format: 'uri' })),
      tos_url: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
})

export const BubbleSchema = t.Object({
  about: t.Optional(t.Object({ name: t.Optional(t.String()) })),
  id: t.Number({ format: 'int32' }),
})

export const MemberSchema = t.Object({
  id: t.Number({ format: 'int32' }),
  identity: t.Optional(
    t.Object({
      avatar_uri: t.Optional(t.String({ format: 'uri' })),
      badge: t.Optional(t.String()),
      profile_url: t.Optional(t.String({ format: 'uri' })),
      username: t.Optional(t.String()),
    }),
  ),
  location: t.Optional(t.Object({ free_form: t.Optional(t.String()) })),
  personal: t.Optional(
    t.Object({
      about_me: t.Optional(t.String()),
      birthday: t.Optional(t.String()),
      interests: t.Optional(t.String()),
      pc_specs: t.Optional(t.String()),
    }),
  ),
  signature: t.Optional(t.Object({ parsed: t.Optional(t.String()), raw: t.Optional(t.String()) })),
  stats: t.Optional(
    t.Object({
      answered_count: t.Optional(t.Number({ format: 'int32' })),
      endorsements_count: t.Optional(t.Number({ format: 'int32' })),
      posts_count: t.Optional(t.Number({ format: 'int32' })),
      reputation_count: t.Optional(t.Number({ format: 'int32' })),
    }),
  ),
})

export const UserSchema = t.Object({
  business_card: t.Optional(
    t.Object({
      company_name: t.Optional(t.String()),
      company_size: t.Optional(t.String()),
      headline: t.Optional(t.String()),
      industry: t.Optional(t.String()),
      interest_tags: t.Optional(t.Array(t.String())),
      job_position: t.Optional(t.String()),
      summary: t.Optional(t.String()),
      website: t.Optional(
        t.Object({
          thumbshot_uri: t.Optional(t.String({ format: 'uri' })),
          url: t.Optional(t.String({ format: 'uri' })),
        }),
      ),
    }),
  ),
  community_persona: t.Optional(MemberSchema),
  id: t.Number({ format: 'int32' }),
  profile: t.Optional(
    t.Object({ first_name: t.Optional(t.String()), last_name: t.Optional(t.String()) }),
  ),
  usage: t.Optional(
    t.Object({
      available_status: t.Optional(t.Boolean()),
      joined_timestamp: t.Optional(t.Date()),
      last_activity_timestamp: t.Optional(t.Date()),
      online_status: t.Optional(t.Boolean()),
    }),
  ),
})

export const ConversationSchema = t.Recursive((Self) =>
  t.Object({
    first_message: t.Optional(
      t.Object({ author: t.Optional(UserSchema), timestamp: t.Optional(t.Date()) }),
    ),
    id: t.Number({ format: 'int32' }),
    latest_message: t.Optional(
      t.Object({
        author: t.Optional(UserSchema),
        conversation: t.Optional(Self),
        id: t.Number({ format: 'int32' }),
        last_seen: t.Optional(
          t.Object({ timestamp: t.Optional(t.Date()), user: t.Optional(UserSchema) }),
        ),
        text: t.Optional(t.Object({ parsed: t.Optional(t.String()) })),
        timestamp: t.Optional(t.Date()),
      }),
    ),
    user_a: t.Optional(UserSchema),
    user_b: t.Optional(UserSchema),
  }),
)

export const MessageSchema = t.Object({
  author: t.Optional(UserSchema),
  conversation: t.Optional(ConversationSchema),
  id: t.Number({ format: 'int32' }),
  last_seen: t.Optional(
    t.Object({ timestamp: t.Optional(t.Date()), user: t.Optional(UserSchema) }),
  ),
  text: t.Optional(t.Object({ parsed: t.Optional(t.String()) })),
  timestamp: t.Optional(t.Date()),
})

export const EndpointDeleteGroupsIDMembershipsSchema = t.Object({
  success: t.Optional(t.Boolean()),
})

export const GroupSchema = t.Recursive((Self) =>
  t.Object({
    first_message: t.Optional(t.Object({ timestamp: t.Optional(t.Date()) })),
    id: t.Number({ format: 'int32' }),
    latest_message: t.Optional(
      t.Object({
        author: t.Optional(UserSchema),
        group: t.Optional(Self),
        id: t.Number({ format: 'int32' }),
        last_seen: t.Optional(
          t.Object({ timestamp: t.Optional(t.Date()), user: t.Optional(UserSchema) }),
        ),
        moderated: t.Optional(t.Object({ deleted_status: t.Optional(t.Boolean()) })),
        text: t.Optional(t.Object({ parsed: t.Optional(t.String()) })),
        timestamp: t.Optional(t.Date()),
      }),
    ),
    member_count: t.Optional(t.Number({ format: 'int32' })),
    owner: t.Optional(UserSchema),
    properties: t.Optional(
      t.Object({
        description: t.Optional(t.String()),
        name: t.Optional(t.String()),
        privacy: t.Optional(t.String()),
        slug: t.Optional(t.String()),
      }),
    ),
  }),
)

export const GroupMessageSchema = t.Object({
  author: t.Optional(UserSchema),
  group: t.Optional(GroupSchema),
  id: t.Number({ format: 'int32' }),
  last_seen: t.Optional(
    t.Object({ timestamp: t.Optional(t.Date()), user: t.Optional(UserSchema) }),
  ),
  moderated: t.Optional(t.Object({ deleted_status: t.Optional(t.Boolean()) })),
  text: t.Optional(t.Object({ parsed: t.Optional(t.String()) })),
  timestamp: t.Optional(t.Date()),
})

export const EndpointDeleteGroupsMessagesIDSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageSchema)),
  status: t.Optional(t.Boolean()),
})

export const EndpointDeletePositionsIDSchema = t.Object({ success: t.Optional(t.Boolean()) })

export const EndpointDeleteWebhooksIDSchema = t.Object({ success: t.Optional(t.Boolean()) })

export const EndpointGetAppsSchema = t.Object({
  data: t.Optional(t.Array(AppSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetAppsIDSchema = t.Object({ data: t.Optional(t.Array(AppSchema)) })

export const EndpointGetAudiencesSchema = t.Object({
  data: t.Optional(t.Array(BubbleSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetAudiencesIDSchema = t.Object({ data: t.Optional(t.Array(BubbleSchema)) })

export const EndpointGetAutocompletesSchema = t.Object({
  data: t.Optional(
    t.Object({
      conversations: t.Optional(t.Array(t.String())),
      locations: t.Optional(t.Array(t.String())),
      matches: t.Optional(t.Array(t.String())),
      people: t.Optional(t.Array(t.String())),
    }),
  ),
})

export const EndpointGetConversationsIDSchema = t.Object({
  data: t.Optional(t.Array(ConversationSchema)),
})

export const EndpointGetConversationsIDMessagesSchema = t.Object({
  data: t.Optional(t.Array(MessageSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetConversationsIDStatusesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        archived_status: t.Optional(t.Boolean()),
        bubbled: t.Optional(t.Object({ latest_message: t.Optional(MessageSchema) })),
        conversation: t.Optional(ConversationSchema),
        earliest_unseen_message: t.Optional(MessageSchema),
        new_message_count: t.Optional(t.Number({ format: 'int32' })),
      }),
    ),
  ),
})

export const EndpointGetConversationsStatusesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        archived_status: t.Optional(t.Boolean()),
        bubbled: t.Optional(t.Object({ latest_message: t.Optional(MessageSchema) })),
        conversation: t.Optional(ConversationSchema),
        earliest_unseen_message: t.Optional(MessageSchema),
        new_message_count: t.Optional(t.Number({ format: 'int32' })),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetGroupsSchema = t.Object({
  data: t.Optional(t.Array(GroupSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetGroupsIDSchema = t.Object({ data: t.Optional(t.Array(GroupSchema)) })

export const EndpointGetGroupsIDMembershipsSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        group: t.Optional(GroupSchema),
        member: t.Optional(UserSchema),
        privileges: t.Optional(
          t.Object({ moderator: t.Optional(t.Boolean()), owner: t.Optional(t.Boolean()) }),
        ),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetGroupsIDMessagesSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetGroupsIDStatusesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        earliest_unseen_message: t.Optional(GroupMessageSchema),
        group: t.Optional(GroupSchema),
        membership_status: t.Optional(t.Boolean()),
        new_message_count: t.Optional(t.Number({ format: 'int32' })),
      }),
    ),
  ),
})

export const EndpointGetGroupsMessagesIDSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageSchema)),
})

export const GroupMessageDataSchema = t.Object({
  app: t.Optional(AppSchema),
  content: t.Optional(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  id: t.Number({ format: 'int32' }),
  message: t.Optional(GroupMessageSchema),
  owner: t.Optional(UserSchema),
  settings: t.Optional(t.Object({ privacy: t.Optional(t.String()) })),
  status: t.Optional(t.Object({ last_updated_timestamp: t.Optional(t.Date()) })),
})

export const EndpointGetGroupsMessagesIDMetadataSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageDataSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetGroupsMessagesIDMetadataCollectionsSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const EndpointGetGroupsStatusesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        earliest_unseen_message: t.Optional(GroupMessageSchema),
        group: t.Optional(GroupSchema),
        new_message_count: t.Optional(t.Number({ format: 'int32' })),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetIndustriesSchema = t.Object({ data: t.Optional(t.Array(t.String())) })

export const EndpointGetMarkdownEmoticonsSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        alt: t.Optional(t.String()),
        emoticon: t.Optional(t.String()),
        image: t.Optional(t.String()),
      }),
    ),
  ),
})

export const EndpointGetMessagesIDSchema = t.Object({ data: t.Optional(t.Array(MessageSchema)) })

export const MessageDataSchema = t.Object({
  app: t.Optional(AppSchema),
  content: t.Optional(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  id: t.Number({ format: 'int32' }),
  message: t.Optional(MessageSchema),
  owner: t.Optional(UserSchema),
  settings: t.Optional(t.Object({ privacy: t.Optional(t.String()) })),
  status: t.Optional(t.Object({ last_updated_timestamp: t.Optional(t.Date()) })),
})

export const EndpointGetMessagesIDMetadataSchema = t.Object({
  data: t.Optional(t.Array(MessageDataSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetMessagesIDMetadataCollectionsSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const EndpointGetUsersSchema = t.Object({
  data: t.Optional(t.Array(UserSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const MeSchema = t.Object({
  business_card: t.Optional(
    t.Object({
      company_name: t.Optional(t.String()),
      company_size: t.Optional(t.String()),
      headline: t.Optional(t.String()),
      industry: t.Optional(t.String()),
      interest_tags: t.Optional(t.Array(t.String())),
      job_position: t.Optional(t.String()),
      summary: t.Optional(t.String()),
      website: t.Optional(
        t.Object({
          thumbshot_uri: t.Optional(t.String({ format: 'uri' })),
          url: t.Optional(t.String({ format: 'uri' })),
        }),
      ),
    }),
  ),
  community_persona: t.Optional(MemberSchema),
  id: t.Number({ format: 'int32' }),
  location: t.Optional(
    t.Object({
      city: t.Optional(t.String()),
      country: t.Optional(t.Number({ format: 'int32' })),
      ip_address: t.Optional(t.String()),
      latitude: t.Optional(t.String()),
      longitude: t.Optional(t.String()),
      region: t.Optional(t.String()),
    }),
  ),
  matching: t.Optional(
    t.Object({
      goals: t.Optional(t.Array(t.String())),
      interest_tags: t.Optional(t.Array(t.String())),
      location_importance: t.Optional(t.String()),
      targeted_industry: t.Optional(t.String()),
    }),
  ),
  profile: t.Optional(
    t.Object({
      first_name: t.Optional(t.String()),
      introduction: t.Optional(t.String()),
      last_name: t.Optional(t.String()),
    }),
  ),
  settings: t.Optional(
    t.Object({
      email: t.Optional(t.String()),
      email_verified: t.Optional(t.Boolean()),
      notifications: t.Optional(t.String()),
      timezone: t.Optional(t.Number({ format: 'int32' })),
    }),
  ),
  usage: t.Optional(
    t.Object({
      available_status: t.Optional(t.Boolean()),
      joined_timestamp: t.Optional(t.Date()),
      last_activity_timestamp: t.Optional(t.Date()),
      online_status: t.Optional(t.Boolean()),
    }),
  ),
})

export const EndpointGetUsers2Schema = t.Object({ data: t.Optional(MeSchema) })

export const EndpointGetUsersIDSchema = t.Object({ data: t.Optional(t.Array(UserSchema)) })

export const EndpointGetUsersIDGroupsSchema = t.Object({ data: t.Optional(t.Array(GroupSchema)) })

export const EndpointGetUsersIDGroupsMessagesSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const UserDataSchema = t.Object({
  app: t.Optional(AppSchema),
  content: t.Optional(t.Object({ key: t.Optional(t.String()), value: t.Optional(t.String()) })),
  id: t.Number({ format: 'int32' }),
  owner: t.Optional(UserSchema),
  settings: t.Optional(t.Object({ privacy: t.Optional(t.String()) })),
  status: t.Optional(t.Object({ last_updated_timestamp: t.Optional(t.Date()) })),
  user: t.Optional(UserSchema),
})

export const EndpointGetUsersIDMetadataSchema = t.Object({
  data: t.Optional(t.Array(UserDataSchema)),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointGetUsersIDMetadataCollectionsSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const PositionSchema = t.Object({
  app: t.Optional(AppSchema),
  category: t.Optional(t.String()),
  id: t.Number({ format: 'int32' }),
  organization: t.Optional(
    t.Object({
      industry: t.Optional(t.String()),
      name: t.Optional(t.String()),
      size: t.Optional(t.String()),
      ticker: t.Optional(t.String()),
      type: t.Optional(t.String()),
      url: t.Optional(t.String({ format: 'uri' })),
    }),
  ),
  role: t.Optional(
    t.Object({
      end_date: t.Optional(t.Date()),
      start_date: t.Optional(t.Date()),
      summary: t.Optional(t.String()),
      title: t.Optional(t.String()),
    }),
  ),
  user: t.Optional(UserSchema),
})

export const EndpointGetUsersIDPositionsSchema = t.Object({
  data: t.Optional(t.Array(PositionSchema)),
})

export const EndpointGetUsersIDSynergiesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        additional: t.Optional(
          t.Object({
            metadata_count: t.Optional(t.Number({ format: 'int32' })),
            positions_count: t.Optional(t.Number({ format: 'int32' })),
          }),
        ),
        conversation: t.Optional(ConversationSchema),
        match: t.Optional(
          t.Object({
            algorithmic_match: t.Optional(t.Boolean()),
            complementary_goals: t.Optional(t.Array(t.String())),
            distance_away: t.Optional(
              t.Object({ miles: t.Optional(t.Number({ format: 'float' })) }),
            ),
            industry: t.Optional(
              t.Object({
                complementary: t.Optional(t.Boolean()),
                mutual_match: t.Optional(t.Boolean()),
                similar: t.Optional(t.Boolean()),
              }),
            ),
            mutual_connections: t.Optional(
              t.Object({ count: t.Optional(t.Number({ format: 'int32' })) }),
            ),
            recommendation_strength: t.Optional(t.Number({ format: 'float' })),
          }),
        ),
        meet: t.Optional(
          t.Object({
            payment: t.Optional(
              t.Object({
                paypal: t.Optional(t.Object({ url: t.Optional(t.String({ format: 'uri' })) })),
              }),
            ),
            price_usd: t.Optional(t.Number({ format: 'float' })),
          }),
        ),
        relationship: t.Optional(
          t.Object({
            existing_bubbled_conversation: t.Optional(t.Boolean()),
            existing_conversation: t.Optional(t.Boolean()),
            muted: t.Optional(t.Boolean()),
            skipped: t.Optional(t.Boolean()),
          }),
        ),
      }),
    ),
  ),
})

export const EndpointGetUsersNearbySchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        distance_away: t.Optional(t.Object({ miles: t.Optional(t.Number({ format: 'float' })) })),
        user: t.Optional(UserSchema),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const WebhookSchema = t.Object({
  app: t.Optional(AppSchema),
  event: t.Optional(t.Object({ action: t.Optional(t.String()) })),
  id: t.Number({ format: 'int32' }),
  name: t.Optional(t.String()),
  object: t.Optional(
    t.Object({ id: t.Optional(t.Number({ format: 'int32' })), type: t.Optional(t.String()) }),
  ),
  uri: t.Optional(t.String({ format: 'uri' })),
  user: t.Optional(UserSchema),
})

export const EndpointGetWebhooksSchema = t.Object({ data: t.Optional(t.Array(WebhookSchema)) })

export const EndpointPatchConversationsIDStatusesSchema = t.Object({
  data: t.Optional(
    t.Object({
      archived_status: t.Optional(t.Boolean()),
      conversation: t.Optional(ConversationSchema),
    }),
  ),
  success: t.Optional(t.Boolean()),
})

export const EndpointPatchGroupsIDSchema = t.Object({
  data: t.Optional(GroupSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPatchGroupsIDMembershipsSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        group: t.Optional(GroupSchema),
        member: t.Optional(UserSchema),
        privileges: t.Optional(t.Object({ moderator: t.Optional(t.Boolean()) })),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPatchPositionsIDSchema = t.Object({
  data: t.Optional(PositionSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPatchUsersSchema = t.Object({
  data: t.Optional(MeSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPatchUsersIDSynergiesSchema = t.Object({
  data: t.Optional(
    t.Object({
      relationship: t.Optional(
        t.Object({ muted: t.Optional(t.Boolean()), skipped: t.Optional(t.Boolean()) }),
      ),
    }),
  ),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostAudiencesIDMembershipsSchema = t.Object({
  data: t.Optional(
    t.Object({
      audience: t.Optional(t.Object({ id: t.Optional(t.Number({ format: 'int32' })) })),
      member: t.Optional(UserSchema),
    }),
  ),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostConversationsIDMessagesSchema = t.Object({
  data: t.Optional(MessageSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostConversationsIDSchedulesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        author_count: t.Optional(t.Number({ format: 'int32' })),
        conversation_count: t.Optional(t.Number({ format: 'int32' })),
        conversation_id: t.Optional(t.Number({ format: 'int32' })),
        date: t.Optional(t.Date()),
        first_message: t.Optional(MessageSchema),
        last_message: t.Optional(MessageSchema),
        message_count: t.Optional(t.Number({ format: 'int32' })),
        my_message_count: t.Optional(t.Number({ format: 'int32' })),
        navigation: t.Optional(
          t.Object({
            earliest_date: t.Optional(t.Date()),
            next_date: t.Optional(t.Date()),
            previous_date: t.Optional(t.Date()),
          }),
        ),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostConversationsIDSearchesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        message: t.Optional(MessageSchema),
        relevance: t.Optional(t.Object({ score: t.Optional(t.Number({ format: 'float' })) })),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostConversationsSchedulesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        author_count: t.Optional(t.Number({ format: 'int32' })),
        conversation_count: t.Optional(t.Number({ format: 'int32' })),
        conversation_id: t.Optional(t.Number({ format: 'int32' })),
        date: t.Optional(t.Date()),
        first_message: t.Optional(MessageSchema),
        last_message: t.Optional(MessageSchema),
        message_count: t.Optional(t.Number({ format: 'int32' })),
        my_message_count: t.Optional(t.Number({ format: 'int32' })),
        navigation: t.Optional(
          t.Object({
            earliest_date: t.Optional(t.Date()),
            next_date: t.Optional(t.Date()),
            previous_date: t.Optional(t.Date()),
          }),
        ),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostConversationsSearchesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        message: t.Optional(MessageSchema),
        relevance: t.Optional(t.Object({ score: t.Optional(t.Number({ format: 'float' })) })),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostGroupsSchema = t.Object({
  data: t.Optional(GroupSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostGroupsIDMembershipsSchema = t.Object({
  data: t.Optional(t.Object({ group: t.Optional(GroupSchema), member: t.Optional(UserSchema) })),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostGroupsIDMessagesSchema = t.Object({
  data: t.Optional(t.Array(GroupMessageSchema)),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostGroupsIDSchedulesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        author_count: t.Optional(t.Number({ format: 'int32' })),
        date: t.Optional(t.Date()),
        first_message: t.Optional(GroupMessageSchema),
        group_count: t.Optional(t.Number({ format: 'int32' })),
        group_id: t.Optional(t.Number({ format: 'int32' })),
        last_message: t.Optional(GroupMessageSchema),
        message_count: t.Optional(t.Number({ format: 'int32' })),
        my_message_count: t.Optional(t.Number({ format: 'int32' })),
        navigation: t.Optional(
          t.Object({
            earliest_date: t.Optional(t.Date()),
            next_date: t.Optional(t.Date()),
            previous_date: t.Optional(t.Date()),
          }),
        ),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostGroupsMessagesIDMetadataSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostGroupsMessagesMetadataFiltersSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        matched_metadata: t.Optional(t.Record(t.String(), t.Array(t.String()))),
        message: t.Optional(GroupMessageSchema),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostGroupsSchedulesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        author_count: t.Optional(t.Number({ format: 'int32' })),
        date: t.Optional(t.Date()),
        first_message: t.Optional(GroupMessageSchema),
        group_count: t.Optional(t.Number({ format: 'int32' })),
        group_id: t.Optional(t.Number({ format: 'int32' })),
        last_message: t.Optional(GroupMessageSchema),
        message_count: t.Optional(t.Number({ format: 'int32' })),
        my_message_count: t.Optional(t.Number({ format: 'int32' })),
        navigation: t.Optional(
          t.Object({
            earliest_date: t.Optional(t.Date()),
            next_date: t.Optional(t.Date()),
            previous_date: t.Optional(t.Date()),
          }),
        ),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostMarkdownSchema = t.Object({
  data: t.Optional(t.Object({ parsed: t.Optional(t.String()), raw: t.Optional(t.String()) })),
})

export const EndpointPostMessagesIDMetadataSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostMessagesMetadataFiltersSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        matched_metadata: t.Optional(t.Record(t.String(), t.Array(t.String()))),
        message: t.Optional(MessageSchema),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostPositionsSchema = t.Object({
  data: t.Optional(PositionSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostUsersIDMessagesSchema = t.Object({
  data: t.Optional(MessageSchema),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostUsersIDMetadataSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostUsersInvitesSchema = t.Object({
  data: t.Optional(
    t.Object({
      discovered: t.Optional(t.Object({ users: t.Optional(t.Array(UserSchema)) })),
      emailed: t.Optional(t.Object({ emails: t.Optional(t.Array(t.String())) })),
      existing: t.Optional(t.Object({ conversations: t.Optional(t.Array(UserSchema)) })),
      invalid: t.Optional(t.Object({ emails: t.Optional(t.Array(t.String())) })),
    }),
  ),
  success: t.Optional(t.Boolean()),
})

export const EndpointPostUsersMetadataFiltersSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        matched_metadata: t.Optional(t.Record(t.String(), t.Array(t.String()))),
        user: t.Optional(UserSchema),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostUsersSearchesSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        relevance: t.Optional(t.Object({ score: t.Optional(t.Number({ format: 'float' })) })),
        user: t.Optional(UserSchema),
      }),
    ),
  ),
  pagination: t.Optional(ApiPaginationSchema),
})

export const EndpointPostWebhooksSchema = t.Object({
  data: t.Optional(WebhookSchema),
  success: t.Optional(t.Boolean()),
})
