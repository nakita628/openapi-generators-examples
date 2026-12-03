import { t } from 'elysia'

export const UserSchema = t.Object(
  {
    __typename: t.String({ example: 'User', description: 'The typename of the schema.' }),
    avatar: t.Optional(
      t.Union([t.String({ description: 'A URL for the avatar of the user.' }), t.Null()]),
    ),
    created_at: t.Optional(
      t.Union([
        t.Date({ description: 'The creation date of the user from your system.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([t.String({ description: 'The primary email address for the user.' }), t.Null()]),
    ),
    id: t.String({ description: 'The unique identifier of the user.' }),
    name: t.Optional(t.Union([t.String({ description: 'Display name of the user.' }), t.Null()])),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        t.Null(),
      ]),
    ),
    timezone: t.Optional(
      t.Union([
        t.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({ description: 'The timestamp when the resource was last updated.' }),
  },
  {
    example: {
      __typename: 'User',
      created_at: null,
      email: 'ian.malcolm@chaos.theory',
      id: 'user_id',
      name: 'Dr. Ian Malcolm',
      updated_at: '2024-05-22T12:00:00Z',
    },
    title: 'User',
    description:
      'A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier.',
  },
)

export const ObjectSchema = t.Object(
  {
    __typename: t.String({ example: 'Object', description: 'The typename of the schema.' }),
    collection: t.String({ description: 'The collection this object belongs to.' }),
    created_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the resource was created.' }), t.Null()]),
    ),
    id: t.String({ description: 'Unique identifier for the object.' }),
    properties: t.Optional(
      t.Object({}, { description: 'The custom properties associated with the object.' }),
    ),
    updated_at: t.Date({ description: 'The timestamp when the resource was last updated.' }),
  },
  {
    example: {
      __typename: 'Object',
      collection: 'assets',
      created_at: null,
      id: 'specimen_25',
      properties: {
        classification: 'Theropod',
        config: { biz: 'baz', foo: 'bar' },
        name: 'Velociraptor',
        status: 'contained',
      },
      updated_at: '2024-05-22T12:00:00Z',
    },
    title: 'Object',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  },
)

export const RecipientSchema = t.Union([UserSchema, ObjectSchema], {
  example: {
    __typename: 'User',
    avatar: null,
    created_at: null,
    email: 'jane@ingen.net',
    id: 'jane',
    name: 'Jane Doe',
    phone_number: null,
    timezone: null,
    updated_at: '2024-05-22T12:00:00Z',
  },
  title: 'Recipient',
  description: 'A recipient of a notification, which is either a user or an object.',
})

export const ActivitySchema = t.Object(
  {
    __typename: t.Optional(
      t.String({ example: 'Activity', description: 'The typename of the schema.' }),
    ),
    actor: t.Optional(
      t.Union([RecipientSchema, t.Unknown()], {
        description: 'The actor who performed the activity.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'The workflow trigger `data` payload associated with the activity.' },
        ),
        t.Null(),
      ]),
    ),
    id: t.Optional(
      t.String({
        example: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
        description: 'Unique identifier for the activity.',
      }),
    ),
    inserted_at: t.Optional(t.Date({ description: 'Timestamp when the activity was created.' })),
    recipient: t.Optional(RecipientSchema),
    updated_at: t.Optional(
      t.Date({ description: 'Timestamp when the activity was last updated.' }),
    ),
  },
  {
    example: {
      __typename: 'Activity',
      actor: null,
      data: { foo: 'bar' },
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2024-01-01T00:00:00Z',
      recipient: {
        __typename: 'User',
        avatar: null,
        created_at: null,
        email: 'jane@ingen.net',
        id: 'jane',
        name: 'Jane Doe',
        phone_number: null,
        timezone: null,
        updated_at: '2024-05-22T12:00:00Z',
      },
      updated_at: '2024-01-01T00:00:00Z',
    },
    title: 'Activity',
    description:
      'An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity.',
  },
)

export const MessageInAppFeedContentBlockSchema = t.Object(
  {
    content: t.String({ description: 'The content of the block in a message in an app feed.' }),
    name: t.String({ description: 'The name of the block in a message in an app feed.' }),
    rendered: t.String({ description: 'The rendered HTML version of the content.' }),
    type: t.UnionEnum(['markdown', 'text'], {
      description: 'The type of block in a message in an app feed.',
      default: undefined,
    }),
  },
  {
    example: {
      content: 'This is a message in an app feed',
      name: 'body',
      rendered: '<p>This is a message in an app feed</p>',
      type: 'markdown',
    },
    title: 'MessageInAppFeedContentBlock',
    description: 'A block in a message in an app feed.',
  },
)

export const MessageInAppFeedButtonSetBlockSchema = t.Object(
  {
    buttons: t.Array(
      t.Object(
        {
          action: t.String({ description: 'The action to take when the button is clicked.' }),
          label: t.String({ description: 'The label of the button.' }),
          name: t.String({ description: 'The name of the button.' }),
        },
        { description: 'A button in an in app feed message.' },
      ),
      { description: 'A list of buttons in an in app feed message.' },
    ),
    name: t.String({ description: 'The name of the button set in a message in an app feed.' }),
    type: t.Literal('button_set', {
      description: 'The type of block in a message in an app feed.',
    }),
  },
  {
    example: {
      buttons: [{ action: 'action_1', label: 'Action 1', name: 'primary' }],
      name: 'actions',
      type: 'button_set',
    },
    title: 'MessageInAppFeedButtonSetBlock',
    description: 'A button set block in a message in an app feed.',
  },
)

export const InAppFeedItemSchema = t.Object(
  {
    __typename: t.String({ example: 'FeedItem', description: 'The typename of the schema.' }),
    activities: t.Array(ActivitySchema, {
      description: 'List of activities associated with this feed item.',
    }),
    actors: t.Array(RecipientSchema, {
      description: 'List of actors associated with this feed item.',
    }),
    archived_at: t.Optional(
      t.Union([t.String({ description: 'Timestamp when the feed item was archived.' }), t.Null()]),
    ),
    blocks: t.Array(
      t.Union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema], {
        description: 'A content block for the feed, can be content or a button set.',
      }),
      { description: 'Content blocks that make up the feed item.' },
    ),
    clicked_at: t.Optional(
      t.Union([t.String({ description: 'Timestamp when the feed item was clicked.' }), t.Null()]),
    ),
    data: t.Union([
      t.Object({}, { description: 'Additional data associated with the feed item.' }),
      t.Null(),
    ]),
    id: t.String({
      example: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      description: 'Unique identifier for the feed.',
    }),
    inserted_at: t.String({ description: 'Timestamp when the resource was created.' }),
    interacted_at: t.Optional(
      t.Union([
        t.String({ description: 'Timestamp when the feed item was interacted with.' }),
        t.Null(),
      ]),
    ),
    link_clicked_at: t.Optional(
      t.Union([
        t.String({ description: 'Timestamp when a link within the feed item was clicked.' }),
        t.Null(),
      ]),
    ),
    read_at: t.Optional(
      t.Union([
        t.String({ description: 'Timestamp when the feed item was marked as read.' }),
        t.Null(),
      ]),
    ),
    seen_at: t.Optional(
      t.Union([
        t.String({ description: 'Timestamp when the feed item was marked as seen.' }),
        t.Null(),
      ]),
    ),
    source: t.Object(
      {
        __typename: t.String({ example: 'Workflow', description: 'The typename of the schema.' }),
        categories: t.Array(t.String(), { description: 'Categories this workflow belongs to.' }),
        key: t.String({ description: 'The key of the workflow.' }),
        version_id: t.String({ format: 'uuid', description: 'The workflow version ID.' }),
      },
      { description: 'Source information for the feed item.' },
    ),
    tenant: t.Union([
      t.String({ description: 'Tenant ID that the feed item belongs to.' }),
      t.Null(),
    ]),
    total_activities: t.Integer({
      maximum: 9007199254740991,
      example: 10,
      description: 'Total number of activities related to this feed item.',
    }),
    total_actors: t.Integer({
      maximum: 9007199254740991,
      example: 5,
      description: 'Total number of actors related to this feed item.',
    }),
    updated_at: t.String({ description: 'The timestamp when the resource was last updated.' }),
  },
  {
    example: {
      __typename: 'FeedItem',
      activities: [
        {
          __typename: 'Activity',
          actor: null,
          data: { foo: 'bar' },
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2024-01-01T00:00:00Z',
          recipient: {
            __typename: 'User',
            avatar: null,
            created_at: null,
            email: 'jane@ingen.net',
            id: 'jane',
            name: 'Jane Doe',
            phone_number: null,
            timezone: null,
            updated_at: '2024-05-22T12:00:00Z',
          },
          updated_at: '2024-01-01T00:00:00Z',
        },
      ],
      actors: [
        {
          __typename: 'User',
          avatar: null,
          created_at: null,
          email: 'jane@ingen.net',
          id: 'jane',
          name: 'Jane Doe',
          phone_number: null,
          timezone: null,
          updated_at: '2024-05-22T12:00:00Z',
        },
      ],
      blocks: [
        {
          content: 'This is a message in an app feed',
          name: 'body',
          rendered: '<p>This is a message in an app feed</p>',
          type: 'markdown',
        },
      ],
      data: { foo: 'bar' },
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2021-01-01T00:00:00Z',
      source: {
        __typename: 'Workflow',
        categories: ['collaboration'],
        key: 'my_source',
        version_id: '123e4567-e89b-12d3-a456-426614174000',
      },
      tenant: 'acme_corp',
      total_activities: 10,
      total_actors: 5,
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'InAppFeedItem',
    description: "An in-app feed message in a user's feed.",
  },
)

export const PageInfoSchema = t.Object(
  {
    __typename: t.String({ example: 'PageInfo', description: 'The typename of the schema.' }),
    after: t.Optional(
      t.Union([t.String({ description: 'The cursor to fetch entries after.' }), t.Null()]),
    ),
    before: t.Optional(
      t.Union([t.String({ description: 'The cursor to fetch entries before.' }), t.Null()]),
    ),
    page_size: t.Integer({
      maximum: 9007199254740991,
      description: 'The number of items per page (defaults to 50).',
    }),
  },
  {
    example: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    title: 'PageInfo',
    description: 'Pagination information for a list of resources.',
  },
)

export const UserInAppFeedResponseSchema = t.Object(
  {
    entries: t.Array(InAppFeedItemSchema, {
      description: "The list of feed items in the user's feed.",
    }),
    meta: t.Object(
      {
        __typename: t.String({
          example: 'FeedMetadata',
          description: 'The typename of the schema.',
        }),
        total_count: t.Integer({
          maximum: 9007199254740991,
          example: 100,
          description: "The total number of feed items in the user's feed.",
        }),
        unread_count: t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: "The number of unread feed items in the user's feed.",
        }),
        unseen_count: t.Integer({
          maximum: 9007199254740991,
          example: 5,
          description: "The number of unseen feed items in the user's feed.",
        }),
      },
      {
        example: {
          __typename: 'FeedMetadata',
          total_count: 100,
          unread_count: 10,
          unseen_count: 5,
        },
        description: "The metadata for the user's feed.",
      },
    ),
    page_info: PageInfoSchema,
    vars: t.Object({}, { description: 'Additional variables for the feed item.' }),
  },
  {
    example: {
      entries: [
        {
          __typename: 'FeedItem',
          activities: [
            {
              __typename: 'Activity',
              actor: null,
              data: { foo: 'bar' },
              id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
              inserted_at: '2024-01-01T00:00:00Z',
              recipient: {
                __typename: 'User',
                avatar: null,
                created_at: null,
                email: 'jane@ingen.net',
                id: 'jane',
                name: 'Jane Doe',
                phone_number: null,
                timezone: null,
                updated_at: '2024-05-22T12:00:00Z',
              },
              updated_at: '2024-01-01T00:00:00Z',
            },
          ],
          actors: [
            {
              __typename: 'User',
              avatar: null,
              created_at: null,
              email: 'jane@ingen.net',
              id: 'jane',
              name: 'Jane Doe',
              phone_number: null,
              timezone: null,
              updated_at: '2024-05-22T12:00:00Z',
            },
          ],
          blocks: [
            {
              content: 'This is a message in an app feed',
              name: 'body',
              rendered: '<p>This is a message in an app feed</p>',
              type: 'markdown',
            },
          ],
          data: { foo: 'bar' },
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2021-01-01T00:00:00Z',
          source: {
            __typename: 'Workflow',
            categories: ['collaboration'],
            key: 'my_source',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          tenant: 'acme_corp',
          total_activities: 10,
          total_actors: 5,
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      meta: { __typename: 'FeedMetadata', total_count: 100, unread_count: 10, unseen_count: 5 },
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
      vars: { foo: 'bar' },
    },
    title: 'UserInAppFeedResponse',
    description: 'A paginated list of feed items.',
  },
)

export const ConditionSchema = t.Object(
  {
    argument: t.Union([
      t.String({
        example: 'some_property',
        description: 'The argument value to compare against in the condition.',
      }),
      t.Null(),
    ]),
    operator: t.UnionEnum(
      [
        'equal_to',
        'not_equal_to',
        'greater_than',
        'less_than',
        'greater_than_or_equal_to',
        'less_than_or_equal_to',
        'contains',
        'not_contains',
        'empty',
        'not_empty',
        'exists',
        'not_exists',
        'contains_all',
        'not_contains_all',
        'is_timestamp',
        'is_not_timestamp',
        'is_timestamp_on_or_after',
        'is_timestamp_before',
        'is_timestamp_on_or_after_date',
        'is_timestamp_before_date',
        'is_timestamp_between',
        'is_between',
        'is_audience_member',
        'is_not_audience_member',
      ],
      {
        example: 'equal_to',
        description: 'The operator to use in the condition evaluation.',
        default: undefined,
      },
    ),
    variable: t.String({
      example: 'recipient.property',
      description: 'The variable to be evaluated in the condition.',
    }),
  },
  {
    example: { argument: 'frog_genome', operator: 'contains', variable: 'specimen.dna_sequence' },
    title: 'Condition',
    description: 'A condition to be evaluated.',
  },
)

export const PreferenceSetChannelTypeSettingSchema = t.Object(
  {
    conditions: t.Array(ConditionSchema, {
      description: 'A list of conditions to apply to a channel type.',
    }),
  },
  {
    example: {
      conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
    },
    title: 'PreferenceSetChannelTypeSetting',
    description:
      'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
  },
)

export const PreferenceSetChannelTypesSchema = t.Object(
  {
    chat: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    email: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    http: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    in_app_feed: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    push: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    sms: t.Optional(
      t.Union([t.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
  },
  {
    example: {
      email: true,
      sms: {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    },
    title: 'PreferenceSetChannelTypes',
    description: 'Channel type preferences.',
  },
)

export const PreferenceSetChannelSettingSchema = t.Object(
  {
    conditions: t.Array(ConditionSchema, {
      description: 'A list of conditions to apply to a specific channel.',
    }),
  },
  {
    example: {
      conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
    },
    title: 'PreferenceSetChannelSetting',
    description:
      'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
  },
)

export const PreferenceSetChannelsSchema = t.Record(
  t.String(),
  t.Union([t.Boolean(), PreferenceSetChannelSettingSchema], {
    description:
      'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
  }),
  {
    example: {
      '2f641633-95d3-4555-9222-9f1eb7888a80': {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
      'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
    },
    title: 'PreferenceSetChannels',
    description: 'Channel preferences.',
  },
)

export const PreferenceSetWorkflowCategorySettingSchema = t.Union(
  [
    t.Boolean({ example: false }),
    t.Object(
      {
        channel_types: t.Optional(
          t.Union([PreferenceSetChannelTypesSchema, t.Unknown()], {
            description:
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
          }),
        ),
        channels: t.Optional(
          t.Union([PreferenceSetChannelsSchema, t.Unknown()], {
            description:
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
          }),
        ),
        conditions: t.Optional(
          t.Union([
            t.Array(ConditionSchema, {
              description: 'A list of conditions to apply to a channel type.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        example: {
          channel_types: { email: false },
          channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
          conditions: null,
        },
        title: 'PreferenceSetWorkflowCategorySettingObject',
        description:
          'The settings object for a workflow or category, where you can specify channel types or conditions.',
      },
    ),
  ],
  {
    example: {
      channel_types: { email: false },
      channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
    },
    title: 'PreferenceSetWorkflowCategorySetting',
    description: 'Workflow or category preferences within a preference set',
  },
)

export const PreferenceSetCommercialSubscribedSettingSchema = t.Object(
  {
    conditions: t.Array(ConditionSchema, {
      description: 'A list of conditions to apply to the commercial subscribed preference.',
    }),
  },
  {
    example: {
      conditions: [
        {
          argument: 'false',
          operator: 'not_equal_to',
          variable: 'tenant.settings.preferences.commercial_subscribed',
        },
      ],
    },
    title: 'PreferenceSetCommercialSubscribedSetting',
    description:
      'A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply.',
  },
)

export const PreferenceSetRequestSchema = t.Object(
  {
    __persistence_strategy__: t.Optional(
      t.UnionEnum(['merge', 'replace'], {
        description:
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        default: undefined,
      }),
    ),
    categories: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: { marketing: { channel_types: { email: false } }, transactional: true },
            title: 'PreferenceSetRequestCategories',
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: t.Optional(
      t.Union([PreferenceSetChannelTypesSchema, t.Unknown()], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: t.Optional(
      t.Union([PreferenceSetChannelsSchema, t.Unknown()], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: t.Optional(
      t.Union([t.Boolean(), PreferenceSetCommercialSubscribedSettingSchema, t.Unknown()], {
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      }),
    ),
    workflows: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: {
              'dinosaurs-loose': { channel_types: { email: false, sms: true } },
              'welcome-sequence': true,
            },
            title: 'PreferenceSetRequestWorkflows',
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    example: {
      __persistence_strategy__: 'merge',
      categories: { marketing: false, transactional: { channel_types: { email: false } } },
      channel_types: { email: true },
      channels: {
        '2f641633-95d3-4555-9222-9f1eb7888a80': {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
        'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
      },
      commercial_subscribed: true,
      workflows: { 'dinosaurs-loose': { channel_types: { email: false } } },
    },
    title: 'PreferenceSetRequest',
    description: 'A request to set a preference set for a recipient.',
  },
)

export const ChannelsForSlackProviderResponseSchema = t.Object(
  {
    next_cursor: t.Union([
      t.String({
        description:
          'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
      }),
      t.Null(),
    ]),
    slack_channels: t.Array(
      t.Object(
        {
          context_team_id: t.String({
            description: 'The team ID that the Slack channel belongs to.',
          }),
          id: t.String({ description: 'A Slack channel ID from the Slack provider.' }),
          is_im: t.Boolean({ description: 'Whether the Slack channel is an IM channel.' }),
          is_private: t.Boolean({ description: 'Whether the Slack channel is private.' }),
          name: t.String({ description: 'Slack channel name.' }),
        },
        { description: 'A Slack channel.' },
      ),
      { description: 'List of Slack channels.' },
    ),
  },
  {
    example: {
      next_cursor: null,
      slack_channels: [
        {
          context_team_id: 'T01234567890',
          id: 'C01234567890',
          is_im: false,
          is_private: false,
          name: 'general',
        },
      ],
    },
    title: 'ChannelsForSlackProviderResponse',
    description: 'The response from a Slack provider request, containing a list of channels.',
  },
)

export const AudienceMemberSchema = t.Object(
  {
    __typename: t.String({ example: 'AudienceMember', description: 'The typename of the schema.' }),
    added_at: t.Date({
      example: '2025-01-01T00:00:00Z',
      description: 'Timestamp when the resource was created.',
    }),
    tenant: t.Optional(
      t.Union([
        t.String({ example: 'acme_corp', description: 'The unique identifier for the tenant.' }),
        t.Null(),
      ]),
    ),
    user: UserSchema,
    user_id: t.String({ example: 'user_123', description: 'The unique identifier of the user.' }),
  },
  {
    example: {
      __typename: 'AudienceMember',
      added_at: '1993-06-10T14:30:00Z',
      tenant: 'ingen_isla_nublar',
      user: {
        __typename: 'User',
        created_at: null,
        email: 'alan.grant@dig.site.mt',
        id: 'dr_grant',
        name: 'Dr. Alan Grant',
        updated_at: '1993-06-09T08:15:00Z',
      },
      user_id: 'dr_grant',
    },
    title: 'AudienceMember',
    description: 'An audience member.',
  },
)

export const SubscriptionSchema = t.Object(
  {
    __typename: t.String({ example: 'Subscription', description: 'The typename of the schema.' }),
    inserted_at: t.Date({
      example: '2021-01-01T00:00:00Z',
      description: 'Timestamp when the resource was created.',
    }),
    object: ObjectSchema,
    properties: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'The custom properties associated with the subscription relationship.' },
        ),
        t.Null(),
      ]),
    ),
    recipient: RecipientSchema,
    updated_at: t.Date({
      example: '2021-01-01T00:00:00Z',
      description: 'The timestamp when the resource was last updated.',
    }),
  },
  {
    example: {
      __typename: 'Subscription',
      inserted_at: '2021-01-01T00:00:00Z',
      object: {
        __typename: 'Object',
        collection: 'assets',
        created_at: null,
        id: 'specimen_25',
        properties: {
          classification: 'Theropod',
          config: { biz: 'baz', foo: 'bar' },
          name: 'Velociraptor',
          status: 'contained',
        },
        updated_at: '2024-05-22T12:00:00Z',
      },
      recipient: {
        __typename: 'User',
        avatar: null,
        created_at: null,
        email: 'jane@ingen.net',
        id: 'jane',
        name: 'Jane Doe',
        phone_number: null,
        timezone: null,
        updated_at: '2024-05-22T12:00:00Z',
      },
      updated_at: '2021-01-01T00:00:00Z',
    },
    title: 'Subscription',
    description: 'A subscription object.',
  },
)

export const RecipientReferenceSchema = t.Union(
  [
    t.String({
      example: 'user_123',
      title: 'UserReference',
      description: 'The ID of the user which is used as the reference for the recipient.',
    }),
    t.Object(
      {
        collection: t.Optional(
          t.String({
            example: 'projects',
            description: 'The collection the recipient object belongs to.',
          }),
        ),
        id: t.Optional(
          t.String({
            example: 'project_123',
            description: 'An identifier for the recipient object.',
          }),
        ),
      },
      {
        example: { collection: 'projects', id: 'project_123' },
        title: 'ObjectReference',
        description: 'A reference to a recipient object.',
      },
    ),
  ],
  {
    example: 'user_123',
    title: 'RecipientReference',
    description:
      'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
  },
)

export const PushChannelDataTokensOnlySchema = t.Object(
  {
    tokens: t.Array(
      t.String({ description: 'The device token to send the push notification to.' }),
      { description: 'A list of push channel tokens.' },
    ),
  },
  {
    example: { tokens: ['push_token_1', 'push_token_2'] },
    title: 'PushChannelDataTokensOnly',
    description: 'Push channel data.',
  },
)

export const PushChannelDataDevicesOnlySchema = t.Object(
  {
    devices: t.Array(
      t.Object({
        locale: t.Optional(
          t.Union([
            t.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            t.Null(),
          ]),
        ),
        timezone: t.Optional(
          t.Union([
            t.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            t.Null(),
          ]),
        ),
        token: t.String({ description: 'The device token to send the push notification to.' }),
      }),
      {
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      },
    ),
  },
  {
    example: {
      devices: [{ locale: 'en-US', timezone: 'America/Los_Angeles', token: 'push_token_1' }],
    },
    title: 'PushChannelDataDevicesOnly',
    description: 'Push channel data.',
  },
)

export const AWSSNSPushChannelDataTargetARNsOnlySchema = t.Object(
  {
    target_arns: t.Array(
      t.String({
        description:
          'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
      {
        example: [
          'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
        ],
        description:
          'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      },
    ),
  },
  {
    example: {
      target_arns: [
        'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
      ],
    },
    title: 'AWSSNSPushChannelDataTargetARNsOnly',
    description: 'AWS SNS push channel data.',
  },
)

export const AWSSNSPushChannelDataDevicesOnlySchema = t.Object(
  {
    devices: t.Array(
      t.Object({
        locale: t.Optional(
          t.Union([
            t.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            t.Null(),
          ]),
        ),
        target_arn: t.String({
          description:
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        }),
        timezone: t.Optional(
          t.Union([
            t.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            t.Null(),
          ]),
        ),
      }),
      {
        description:
          'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      },
    ),
  },
  {
    example: {
      devices: [
        {
          locale: 'en-US',
          target_arn:
            'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
          timezone: 'America/Los_Angeles',
        },
      ],
    },
    title: 'AWSSNSPushChannelDataDevicesOnly',
    description: 'AWS SNS push channel data.',
  },
)

export const OneSignalChannelDataPlayerIdsOnlySchema = t.Object(
  {
    player_ids: t.Array(t.String({ format: 'uuid', description: 'OneSignal player ID.' }), {
      example: ['123e4567-e89b-12d3-a456-426614174000'],
      description: 'A list of OneSignal player IDs.',
    }),
  },
  {
    example: { player_ids: ['123e4567-e89b-12d3-a456-426614174000'] },
    title: 'OneSignalChannelDataPlayerIdsOnly',
    description: 'OneSignal channel data.',
  },
)

export const SlackTokenConnectionSchema = t.Object(
  {
    access_token: t.Optional(
      t.Union([
        t.String({ example: 'xoxb-1234567890', description: 'A Slack access token.' }),
        t.Null(),
      ]),
    ),
    channel_id: t.Optional(
      t.Union([
        t.String({
          example: 'C01234567890',
          description: 'A Slack channel ID from the Slack provider.',
        }),
        t.Null(),
      ]),
    ),
    channel_name: t.Optional(
      t.Union([t.String({ example: 'team-alerts', description: 'Slack channel name.' }), t.Null()]),
    ),
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
    user_id: t.Optional(
      t.Union([
        t.String({
          example: 'U01234567890',
          description: 'A Slack user ID from the Slack provider.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      access_token: 'xoxb-1234567890',
      channel_id: 'C01234567890',
      channel_name: 'team-alerts',
      knock_tenant_id: 'starfleet',
      user_id: 'U01234567890',
    },
    title: 'SlackTokenConnection',
    description: 'A Slack connection token.',
  },
)

export const SlackIncomingWebhookConnectionSchema = t.Object(
  {
    incoming_webhook: t.Object(
      {
        url: t.String({
          example: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
          description: 'The URL of the incoming webhook for a Slack connection.',
        }),
      },
      { description: 'A Slack connection incoming webhook.' },
    ),
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      incoming_webhook: {
        url: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
      },
      knock_tenant_id: 'starfleet',
    },
    title: 'SlackIncomingWebhookConnection',
    description: 'A Slack connection incoming webhook.',
  },
)

export const SlackChannelDataSchema = t.Object(
  {
    connections: t.Array(
      t.Union([SlackTokenConnectionSchema, SlackIncomingWebhookConnectionSchema], {
        description: 'A Slack connection, either an access token or an incoming webhook',
      }),
      { description: 'List of Slack channel connections.' },
    ),
    token: t.Optional(
      t.Union([
        t.Object(
          {
            access_token: t.Union([
              t.String({ example: 'xoxb-1234567890', description: 'A Slack access token.' }),
              t.Null(),
            ]),
          },
          {
            example: { access_token: 'xoxb-1234567890' },
            title: 'SlackChannelDataTokenObject',
            description: 'A Slack connection token.',
          },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      connections: [
        {
          access_token: 'xoxb-1234567890',
          channel_id: 'C01234567890',
          channel_name: 'team-alerts',
          knock_tenant_id: 'starfleet',
          user_id: 'U01234567890',
        },
      ],
      token: { access_token: 'xoxb-1234567890' },
    },
    title: 'SlackChannelData',
    description: 'Slack channel data.',
  },
)

export const MsTeamsTokenConnectionSchema = t.Object(
  {
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
    ms_teams_channel_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Microsoft Teams channel ID.' }), t.Null()]),
    ),
    ms_teams_team_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Microsoft Teams team ID.' }), t.Null()]),
    ),
    ms_teams_tenant_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Microsoft Teams tenant ID.' }), t.Null()]),
    ),
    ms_teams_user_id: t.Optional(
      t.Union([t.String({ format: 'uuid', description: 'Microsoft Teams user ID.' }), t.Null()]),
    ),
  },
  {
    example: {
      knock_tenant_id: 'starfleet',
      ms_teams_channel_id: '123e4567-e89b-12d3-a456-426614174000',
      ms_teams_team_id: '123e4567-e89b-12d3-a456-426614174000',
      ms_teams_tenant_id: null,
      ms_teams_user_id: null,
    },
    title: 'MsTeamsTokenConnection',
    description: 'Microsoft Teams token connection.',
  },
)

export const MsTeamsIncomingWebhookConnectionSchema = t.Object(
  {
    incoming_webhook: t.Object(
      {
        url: t.String({
          example: 'https://example.com/webhook',
          description: 'Microsoft Teams incoming webhook URL.',
        }),
      },
      { description: 'Microsoft Teams incoming webhook.' },
    ),
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      incoming_webhook: { url: 'https://example.com/webhook' },
      knock_tenant_id: 'starfleet',
    },
    title: 'MsTeamsIncomingWebhookConnection',
    description: 'Microsoft Teams incoming webhook connection.',
  },
)

export const MsTeamsChannelDataSchema = t.Object(
  {
    connections: t.Array(
      t.Union([MsTeamsTokenConnectionSchema, MsTeamsIncomingWebhookConnectionSchema]),
      { description: 'List of Microsoft Teams connections.' },
    ),
    ms_teams_tenant_id: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          example: '123e4567-e89b-12d3-a456-426614174000',
          description: 'Microsoft Teams tenant ID.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      connections: [
        {
          knock_tenant_id: 'starfleet',
          ms_teams_channel_id: '123e4567-e89b-12d3-a456-426614174000',
          ms_teams_team_id: '123e4567-e89b-12d3-a456-426614174000',
          ms_teams_tenant_id: null,
          ms_teams_user_id: null,
        },
      ],
      ms_teams_tenant_id: null,
    },
    title: 'MsTeamsChannelData',
    description: 'Microsoft Teams channel data.',
  },
)

export const DiscordChannelConnectionSchema = t.Object(
  {
    channel_id: t.String({ example: '123456789012345678', description: 'Discord channel ID.' }),
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { channel_id: '123456789012345678', knock_tenant_id: 'starfleet' },
    title: 'DiscordChannelConnection',
    description: 'Discord channel connection.',
  },
)

export const DiscordIncomingWebhookConnectionSchema = t.Object(
  {
    incoming_webhook: t.Object(
      {
        url: t.String({
          example: 'https://example.com/webhook',
          description: 'Incoming webhook URL.',
        }),
      },
      { description: 'Discord incoming webhook object.' },
    ),
    knock_tenant_id: t.Optional(
      t.Union([
        t.String({
          example: 'starfleet',
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      incoming_webhook: { url: 'https://example.com/webhook' },
      knock_tenant_id: 'starfleet',
    },
    title: 'DiscordIncomingWebhookConnection',
    description: 'Discord incoming webhook connection.',
  },
)

export const DiscordChannelDataSchema = t.Object(
  {
    connections: t.Array(
      t.Union([DiscordChannelConnectionSchema, DiscordIncomingWebhookConnectionSchema], {
        description:
          'Discord channel connection, either a channel connection or an incoming webhook connection.',
      }),
      { description: 'List of Discord channel connections.' },
    ),
  },
  {
    example: { connections: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] },
    title: 'DiscordChannelData',
    description: 'Discord channel data.',
  },
)

export const InlineChannelDataRequestSchema = t.Record(
  t.String(),
  t.Union(
    [
      PushChannelDataTokensOnlySchema,
      PushChannelDataDevicesOnlySchema,
      AWSSNSPushChannelDataTargetARNsOnlySchema,
      AWSSNSPushChannelDataDevicesOnlySchema,
      OneSignalChannelDataPlayerIdsOnlySchema,
      SlackChannelDataSchema,
      MsTeamsChannelDataSchema,
      DiscordChannelDataSchema,
    ],
    { description: 'Channel data for a given channel type.' },
  ),
  {
    example: { '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_xxx'] } },
    title: 'InlineChannelDataRequest',
    description: 'A request to set channel data for a type of channel inline.',
  },
)

export const InlinePreferenceSetRequestSchema = t.Record(t.String(), PreferenceSetRequestSchema, {
  example: {
    default: {
      categories: { transactional: { channel_types: { email: false } } },
      channel_types: { email: true },
    },
  },
  title: 'InlinePreferenceSetRequest',
  description:
    'Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them.',
})

export const TenantRequestSchema = t.Object(
  {
    channel_data: t.Optional(
      t.Union([t.Unknown(), InlineChannelDataRequestSchema], {
        description: 'The channel data for the tenant.',
      }),
    ),
    id: t.String({ description: 'The unique identifier for the tenant.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the tenant.' }), t.Null()]),
    ),
    preferences: t.Optional(
      t.Union([t.Unknown(), InlinePreferenceSetRequestSchema], {
        description: 'The preferences for the tenant.',
      }),
    ),
    settings: t.Optional(
      t.Object(
        {
          branding: t.Optional(
            t.Object(
              {
                dark_icon_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                    }),
                    t.Null(),
                  ]),
                ),
                dark_logo_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                    }),
                    t.Null(),
                  ]),
                ),
                dark_primary_color: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                    }),
                    t.Null(),
                  ]),
                ),
                dark_primary_color_contrast: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                    }),
                    t.Null(),
                  ]),
                ),
                icon_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    t.Null(),
                  ]),
                ),
                logo_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    t.Null(),
                  ]),
                ),
                primary_color: t.Optional(
                  t.Union([
                    t.String({
                      description: 'The primary color for the tenant, provided as a hex value.',
                    }),
                    t.Null(),
                  ]),
                ),
                primary_color_contrast: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The primary color contrast for the tenant, provided as a hex value.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'The branding for the tenant.' },
            ),
          ),
          preference_set: t.Optional(
            t.Union([t.Unknown(), PreferenceSetRequestSchema], {
              description:
                'The preference set for the tenant. Used to override the default preference set.',
            }),
          ),
        },
        { description: 'The settings for the tenant. Includes branding and preference set.' },
      ),
    ),
  },
  {
    example: {
      id: 'tenant_123',
      name: 'ACME Corp, Inc.',
      settings: {
        branding: {
          dark_icon_url: 'https://example.com/icon_dark.png',
          dark_logo_url: 'https://example.com/logo_dark.png',
          dark_primary_color: '#FFFFFF',
          dark_primary_color_contrast: '#000000',
          icon_url: 'https://example.com/icon.png',
          logo_url: 'https://example.com/logo.png',
          primary_color: '#000000',
          primary_color_contrast: '#FFFFFF',
        },
      },
    },
    title: 'TenantRequest',
    description:
      'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  },
)

export const InlineTenantRequestSchema = t.Union(
  [t.String({ description: 'The unique identifier for the tenant.' }), TenantRequestSchema],
  {
    example: { id: 'tenant_1', name: 'Acme Corp, Inc.' },
    title: 'InlineTenantRequest',
    description: 'An request to set a tenant inline.',
  },
)

export const ScheduleRepeatRuleSchema = t.Object(
  {
    __typename: t.Optional(
      t.String({ example: 'ScheduleRepeat', description: 'The typename of the schema.' }),
    ),
    day_of_month: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The day of the month to repeat the schedule.',
        }),
        t.Null(),
      ]),
    ),
    days: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'], {
            description: 'An identifier for a day of the week.',
            default: undefined,
          }),
          {
            example: ['mon', 'tue', 'wed', 'thu', 'fri'],
            description: 'The days of the week to repeat the schedule.',
          },
        ),
        t.Null(),
      ]),
    ),
    frequency: t.UnionEnum(['daily', 'weekly', 'monthly', 'hourly'], {
      example: 'daily',
      description: 'The frequency of the schedule.',
      default: undefined,
    }),
    hours: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'The hour of the day to repeat the schedule.',
        }),
        t.Null(),
      ]),
    ),
    interval: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description: 'The interval of the schedule.',
        default: 1,
      }),
    ),
    minutes: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          example: 0,
          description: 'The minute of the hour to repeat the schedule.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      __typename: 'ScheduleRepeat',
      day_of_month: null,
      days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
      frequency: 'daily',
      hours: null,
      interval: 1,
      minutes: null,
    },
    title: 'ScheduleRepeatRule',
    description: 'The repeat rule for the schedule.',
  },
)

export const ScheduleSchema = t.Object(
  {
    __typename: t.Optional(
      t.String({ example: 'Schedule', description: 'The typename of the schema.' }),
    ),
    actor: t.Optional(
      t.Union([RecipientSchema, t.Unknown()], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({ format: 'uuid', description: 'Unique identifier for the schedule.' }),
    inserted_at: t.Date({ description: 'Timestamp when the resource was created.' }),
    last_occurrence_at: t.Optional(
      t.Union([t.Date({ description: 'The last occurrence of the schedule.' }), t.Null()]),
    ),
    next_occurrence_at: t.Optional(
      t.Union([t.Date({ description: 'The next occurrence of the schedule.' }), t.Null()]),
    ),
    recipient: RecipientSchema,
    repeats: t.Array(ScheduleRepeatRuleSchema, {
      description: 'The repeat rule for the schedule.',
    }),
    tenant: t.Optional(
      t.Union([
        t.String({
          description:
            'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({ description: 'The timestamp when the resource was last updated.' }),
    workflow: t.String({ description: 'The workflow the schedule is applied to.' }),
  },
  {
    example: {
      __typename: 'Schedule',
      actor: null,
      data: null,
      id: '123e4567-e89b-12d3-a456-426614174000',
      inserted_at: '2021-01-01T00:00:00Z',
      last_occurrence_at: null,
      next_occurrence_at: null,
      recipient: {
        __typename: 'User',
        avatar: null,
        created_at: null,
        email: 'jane@ingen.net',
        id: 'jane',
        name: 'Jane Doe',
        phone_number: null,
        timezone: null,
        updated_at: '2024-05-22T12:00:00Z',
      },
      repeats: [
        {
          __typename: 'ScheduleRepeat',
          day_of_month: null,
          days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
          frequency: 'daily',
          hours: null,
          interval: 1,
          minutes: null,
        },
      ],
      tenant: null,
      updated_at: '2021-01-01T00:00:00Z',
      workflow: 'workflow_123',
    },
    title: 'Schedule',
    description: 'A schedule represents a recurring workflow execution.',
  },
)

export const SchedulesResponseSchema = t.Array(ScheduleSchema, {
  example: [
    {
      __typename: 'Schedule',
      actor: null,
      data: null,
      id: '123e4567-e89b-12d3-a456-426614174000',
      inserted_at: '2021-01-01T00:00:00Z',
      last_occurrence_at: null,
      next_occurrence_at: null,
      recipient: {
        __typename: 'User',
        avatar: null,
        created_at: null,
        email: 'jane@ingen.net',
        id: 'jane',
        name: 'Jane Doe',
        phone_number: null,
        timezone: null,
        updated_at: '2024-05-22T12:00:00Z',
      },
      repeats: [
        {
          __typename: 'ScheduleRepeat',
          day_of_month: null,
          days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
          frequency: 'daily',
          hours: null,
          interval: 1,
          minutes: null,
        },
      ],
      tenant: null,
      updated_at: '2021-01-01T00:00:00Z',
      workflow: 'workflow_123',
    },
  ],
  title: 'SchedulesResponse',
  description: 'A list of schedules.',
})

export const PreferenceSetSchema = t.Object(
  {
    categories: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: { marketing: { channel_types: { email: false } } },
            title: 'PreferenceSetCategories',
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: t.Optional(
      t.Union([PreferenceSetChannelTypesSchema, t.Unknown()], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: t.Optional(
      t.Union([PreferenceSetChannelsSchema, t.Unknown()], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: t.Optional(
      t.Union([t.Boolean(), PreferenceSetCommercialSubscribedSettingSchema, t.Unknown()], {
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      }),
    ),
    id: t.String({ example: 'default', description: 'Unique identifier for the preference set.' }),
    workflows: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: { 'dinosaurs-loose': { channel_types: { email: false } } },
            title: 'PreferenceSetWorkflows',
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    example: {
      categories: { marketing: false, transactional: { channel_types: { email: false } } },
      channel_types: {
        email: true,
        push: false,
        sms: {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
      },
      commercial_subscribed: true,
      id: 'default',
      workflows: null,
    },
    title: 'PreferenceSet',
    description:
      'A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets.',
  },
)

export const TenantSchema = t.Object(
  {
    __typename: t.String({ example: 'Tenant', description: 'The typename of the schema.' }),
    id: t.String({ description: 'The unique identifier for the tenant.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the tenant.' }), t.Null()]),
    ),
    settings: t.Optional(
      t.Union([
        t.Object(
          {
            branding: t.Optional(
              t.Union([
                t.Object(
                  {
                    dark_icon_url: t.Optional(
                      t.Union([
                        t.String({
                          format: 'uri',
                          example: 'https://example.com/trex_silhouette_icon_dark.png',
                          description:
                            'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    dark_logo_url: t.Optional(
                      t.Union([
                        t.String({
                          format: 'uri',
                          example: 'https://example.com/amber_fossil_logo_dark.png',
                          description:
                            'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    dark_primary_color: t.Optional(
                      t.Union([
                        t.String({
                          example: '#FFFFFF',
                          description:
                            'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    dark_primary_color_contrast: t.Optional(
                      t.Union([
                        t.String({
                          example: '#000000',
                          description:
                            'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    icon_url: t.Optional(
                      t.Union([
                        t.String({
                          format: 'uri',
                          example: 'https://example.com/trex_silhouette_icon.png',
                          description:
                            'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    logo_url: t.Optional(
                      t.Union([
                        t.String({
                          format: 'uri',
                          example: 'https://example.com/amber_fossil_logo.png',
                          description:
                            'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    primary_color: t.Optional(
                      t.Union([
                        t.String({
                          example: '#DF1A22',
                          description: 'The primary color for the tenant, provided as a hex value.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    primary_color_contrast: t.Optional(
                      t.Union([
                        t.String({
                          example: '#FFDE00',
                          description:
                            'The primary color contrast for the tenant, provided as a hex value.',
                        }),
                        t.Null(),
                      ]),
                    ),
                  },
                  { description: 'The branding for the tenant.' },
                ),
                t.Null(),
              ]),
            ),
            preference_set: t.Optional(
              t.Union([PreferenceSetSchema, t.Unknown()], {
                description:
                  'The preference set for the tenant. Used to override the default preference set.',
              }),
            ),
          },
          { description: 'The settings for the tenant. Includes branding and preference set.' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      __typename: 'Tenant',
      id: 'tenant_jp123',
      name: 'Jurassic Park',
      settings: {
        branding: {
          dark_icon_url: 'https://example.com/trex_silhouette_icon_dark.png',
          dark_logo_url: 'https://example.com/amber_fossil_logo_dark.png',
          dark_primary_color: '#FFFFFF',
          dark_primary_color_contrast: '#000000',
          icon_url: 'https://example.com/trex_silhouette_icon.png',
          logo_url: 'https://example.com/amber_fossil_logo.png',
          primary_color: '#DF1A22',
          primary_color_contrast: '#FFDE00',
        },
        preference_set: {
          categories: { safety: { channel_types: { email: true, push: true } } },
          channel_types: { email: true, in_app_feed: true, push: true },
          id: 'default',
          workflows: { park_alert: { channel_types: { email: true, push: true } } },
        },
      },
    },
    title: 'Tenant',
    description: 'A tenant entity.',
  },
)

export const ListUserPreferenceSetsResponseSchema = t.Array(PreferenceSetSchema, {
  example: [
    {
      categories: { marketing: false, transactional: { channel_types: { email: false } } },
      channel_types: {
        email: true,
        push: false,
        sms: {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
      },
      commercial_subscribed: true,
      id: 'default',
      workflows: null,
    },
  ],
  title: 'ListUserPreferenceSetsResponse',
  description: 'A list of preference sets for the user.',
})

export const PreferenceCenterSignedUrlResponseSchema = t.Object(
  {
    token: t.String({
      example: 'eyJhbGciOiJIUzI1NiJ9...',
      description:
        'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
    }),
    url: t.String({
      example: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...',
      description: 'The full URL to the preference center for the user.',
    }),
  },
  {
    example: {
      token: 'eyJhbGciOiJIUzI1NiJ9...',
      url: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...',
    },
    title: 'PreferenceCenterSignedUrlResponse',
    description: 'A signed preference center URL and token for a user.',
  },
)

export const CancelWorkflowRequestSchema = t.Object(
  {
    cancellation_key: t.String({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
    recipients: t.Optional(
      t.Union([
        t.Array(RecipientReferenceSchema, {
          description:
            'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { cancellation_key: 'cancel-workflow-123', recipients: ['jhammond'] },
    title: 'CancelWorkflowRequest',
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  },
)

export const GuidesResponseSchema = t.Object(
  {
    entries: t.Array(
      t.Object({
        __typename: t.Optional(t.String({ description: 'The typename of the schema.' })),
        activation_url_patterns: t.Optional(
          t.Array(
            t.Object({
              directive: t.Optional(
                t.String({ description: "The directive for the URL pattern ('allow' or 'block')" }),
              ),
              pathname: t.Optional(
                t.String({
                  description: 'The pathname pattern to match (supports wildcards like /*)',
                }),
              ),
              search: t.Optional(t.String({ description: 'The search query params to match' })),
            }),
            {
              description:
                "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
            },
          ),
        ),
        activation_url_rules: t.Optional(
          t.Array(
            t.Object({
              argument: t.Optional(t.String({ description: 'The value to compare against' })),
              directive: t.Optional(
                t.String({ description: "The directive for the URL rule ('allow' or 'block')" }),
              ),
              operator: t.Optional(
                t.String({ description: "The comparison operator ('contains' or 'equal_to')" }),
              ),
              variable: t.Optional(
                t.String({ description: "The variable to evaluate ('pathname')" }),
              ),
            }),
            {
              description:
                "A list of URL rules to evaluate user's current location to activate the guide, if matched",
            },
          ),
        ),
        active: t.Optional(t.Boolean({ description: 'Whether the guide is active.' })),
        bypass_global_group_limit: t.Optional(t.Boolean()),
        channel_id: t.Optional(t.String({ format: 'uuid' })),
        dashboard_url: t.Optional(
          t.String({ description: 'URL to this guide in the Knock dashboard' }),
        ),
        id: t.Optional(
          t.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
        ),
        inserted_at: t.Optional(t.Date()),
        key: t.Optional(t.String({ description: 'The key of the guide.' })),
        semver: t.Optional(t.String()),
        steps: t.Optional(
          t.Array(
            t.Object({
              content: t.Optional(t.Object({})),
              message: t.Optional(
                t.Object({
                  archived_at: t.Optional(t.Union([t.Date(), t.Null()])),
                  id: t.Optional(t.Union([t.String(), t.Null()])),
                  interacted_at: t.Optional(t.Union([t.Date(), t.Null()])),
                  link_clicked_at: t.Optional(t.Union([t.Date(), t.Null()])),
                  read_at: t.Optional(t.Union([t.Date(), t.Null()])),
                  seen_at: t.Optional(t.Union([t.Date(), t.Null()])),
                }),
              ),
              ref: t.Optional(t.String()),
              schema_key: t.Optional(t.String()),
              schema_semver: t.Optional(t.String()),
              schema_variant_key: t.Optional(t.String()),
            }),
          ),
        ),
        type: t.Optional(t.String({ description: 'The type of the guide.' })),
        updated_at: t.Optional(t.Date()),
      }),
      { description: 'A list of guides.' },
    ),
    guide_group_display_logs: t.Record(t.String(), t.Date(), {
      description: 'A map of guide group keys to their last display timestamps.',
    }),
    guide_groups: t.Array(
      t.Object({
        __typename: t.Optional(t.String()),
        display_interval: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        display_sequence: t.Optional(t.Array(t.String())),
        inserted_at: t.Optional(t.Date()),
        key: t.Optional(t.String()),
        updated_at: t.Optional(t.Date()),
      }),
      { description: 'A list of guide groups with their display sequences and intervals.' },
    ),
    ineligible_guides: t.Array(
      t.Object({
        key: t.String({ description: "The guide's key identifier" }),
        message: t.String({ description: 'Human-readable explanation of ineligibility' }),
        reason: t.UnionEnum(
          [
            'guide_not_active',
            'marked_as_archived',
            'target_conditions_not_met',
            'not_in_target_audience',
          ],
          { description: 'Reason code for ineligibility', default: undefined },
        ),
      }),
      { description: 'Markers for guides the user is not eligible to see.' },
    ),
  },
  {
    example: {
      entries: [
        {
          __typename: 'Guide',
          activation_url_patterns: [],
          activation_url_rules: [
            {
              argument: '/workflows',
              directive: 'allow',
              operator: 'contains',
              variable: 'pathname',
            },
            { argument: '/guides', directive: 'allow', operator: 'equal_to', variable: 'pathname' },
          ],
          active: true,
          bypass_global_group_limit: false,
          channel_id: '51b92f90-1504-4fda-95c1-495a3883bc4d',
          dashboard_url: 'https://dashboard.knock.app/~/guides/nps-survey',
          id: '53595157-2fac-4a17-8dd7-e6603e32cb3a',
          inserted_at: '2025-09-30T14:54:44.217756Z',
          key: 'nps-survey',
          semver: '0.0.3',
          steps: [
            {
              content: { companyName: 'Knock', showFeedbackSection: true, showThanksToast: true },
              message: {
                archived_at: null,
                id: '33hjnKRKNx9ISRlixVBjhpkh28J',
                interacted_at: '2025-10-07T15:10:59.291Z',
                link_clicked_at: null,
                read_at: '2025-10-07T15:10:59.291Z',
                seen_at: '2025-10-06T18:46:03.210Z',
              },
              ref: 'step_1',
              schema_key: 'nps-survey',
              schema_semver: '0.0.3',
              schema_variant_key: 'default',
            },
          ],
          type: 'nps-survey',
          updated_at: '2025-10-03T17:46:53.653663Z',
        },
        {
          __typename: 'Guide',
          activation_url_patterns: [
            { directive: 'allow', pathname: '/dairy/*' },
            { directive: 'allow', pathname: '/produce', search: 'role=admin' },
            { directive: 'allow', pathname: '/' },
          ],
          activation_url_rules: [],
          active: true,
          bypass_global_group_limit: false,
          channel_id: '51b92f90-1504-4fda-95c1-495a3883bc4d',
          dashboard_url: 'https://dashboard.knock.app/~/guides/changelog-card',
          id: '4fc4503e-ef8b-473a-ae07-14800639d30c',
          inserted_at: '2025-10-07T19:41:06.215233Z',
          key: 'changelog-card',
          semver: '0.0.3',
          steps: [
            {
              content: {
                body: 'Lorem ipsum',
                dismissible: false,
                eyebrowText: 'New in Knock',
                image: {
                  action: '',
                  alt: '',
                  url: 'https://bhoite.com/img/sculptures/2024/lander-r2/lander-r2.jpg',
                },
                link: 'https://dashboard.knock.app/knock/development/guides/changelog-card/editor',
                title: 'Changelog card',
              },
              message: {
                archived_at: null,
                id: null,
                interacted_at: null,
                link_clicked_at: null,
                read_at: null,
                seen_at: null,
              },
              ref: 'step_1',
              schema_key: 'changelog-card',
              schema_semver: '0.0.3',
              schema_variant_key: 'default',
            },
          ],
          type: 'changelog-card',
          updated_at: '2025-10-07T20:39:52.410146Z',
        },
      ],
      guide_group_display_logs: { default: '2025-08-16T00:47:14.025Z' },
      guide_groups: [
        {
          __typename: 'GuideGroup',
          display_interval: 3600,
          display_sequence: ['nps-survey', 'changelog-card'],
          inserted_at: '2025-07-24T21:06:27.394627Z',
          key: 'default',
          updated_at: '2025-10-07T20:39:52.465400Z',
        },
      ],
      ineligible_guides: [
        {
          key: 'onboarding-tour',
          message: 'User has archived this guide already',
          reason: 'marked_as_archived',
        },
        {
          key: 'premium-feature',
          message: 'User is not a member of the target audience',
          reason: 'not_in_target_audience',
        },
      ],
    },
    title: 'GuidesResponse',
    description: 'A response for a list of guides.',
  },
)

export const InlineIdentifyUserRequestSchema = t.Object(
  {
    avatar: t.Optional(
      t.Union([t.String({ description: 'A URL for the avatar of the user.' }), t.Null()]),
    ),
    channel_data: t.Optional(t.Union([InlineChannelDataRequestSchema, t.Null()])),
    created_at: t.Optional(
      t.Union([
        t.Date({ description: 'The creation date of the user from your system.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([t.String({ description: 'The primary email address for the user.' }), t.Null()]),
    ),
    id: t.String({ description: 'The unique identifier of the user.' }),
    locale: t.Optional(
      t.Union([
        t.String({
          description:
            'The locale of the user. Used for [message localization](/concepts/translations).',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Display name of the user.' }), t.Null()])),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        t.Null(),
      ]),
    ),
    preferences: t.Optional(t.Union([InlinePreferenceSetRequestSchema, t.Null()])),
    timezone: t.Optional(
      t.Union([
        t.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      channel_data: { '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_123'] } },
      email: 'jane@ingen.net',
      id: 'user_1',
      name: 'Jane Doe',
      preferences: {
        default: {
          channel_types: { email: true },
          workflows: { 'dinosaurs-loose': { channel_types: { email: true } } },
        },
      },
      timezone: 'America/New_York',
    },
    title: 'InlineIdentifyUserRequest',
    description:
      "A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified.",
  },
)

export const MessageSmsContentSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessageSmsContent',
      description: 'The typename of the schema.',
    }),
    body: t.String({ description: 'The content body of the SMS message.' }),
    to: t.String({ description: 'The phone number the SMS was sent to.' }),
  },
  {
    example: {
      __typename: 'MessageSmsContent',
      body: 'ALERT: Security systems offline in Sector B. Evacuate immediately. Proceed to emergency bunker. DO NOT attempt to approach the paddocks. Response team dispatched.',
      to: '+15553982647',
    },
    title: 'MessageSmsContent',
    description: 'The content of an SMS message.',
  },
)

export const PreferenceSetRequestCategoriesSchema = t.Record(
  t.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    example: { marketing: { channel_types: { email: false } }, transactional: true },
    title: 'PreferenceSetRequestCategories',
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
  },
)

export const PreferenceSetWorkflowCategorySettingObjectSchema = t.Object(
  {
    channel_types: t.Optional(
      t.Union([PreferenceSetChannelTypesSchema, t.Unknown()], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: t.Optional(
      t.Union([PreferenceSetChannelsSchema, t.Unknown()], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    conditions: t.Optional(
      t.Union([
        t.Array(ConditionSchema, {
          description: 'A list of conditions to apply to a channel type.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      channel_types: { email: false },
      channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
      conditions: null,
    },
    title: 'PreferenceSetWorkflowCategorySettingObject',
    description:
      'The settings object for a workflow or category, where you can specify channel types or conditions.',
  },
)

export const InlineIdentifyObjectRequestSchema = t.Object(
  {
    channel_data: t.Optional(
      t.Union([InlineChannelDataRequestSchema, t.Unknown()], {
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      }),
    ),
    collection: t.String({ description: 'The collection this object belongs to.' }),
    created_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the resource was created.' }), t.Null()]),
    ),
    id: t.String({ description: 'Unique identifier for the object.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the object.' }), t.Null()]),
    ),
    preferences: t.Optional(
      t.Union([InlinePreferenceSetRequestSchema, t.Unknown()], {
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      }),
    ),
  },
  {
    example: { collection: 'projects', id: 'project_1', name: 'My project' },
    title: 'InlineIdentifyObjectRequest',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  },
)

export const TeamsForMsTeamsProviderResponseSchema = t.Object(
  {
    ms_teams_teams: t.Array(
      t.Object({
        description: t.Optional(
          t.Union([t.String({ description: 'Microsoft Teams team description.' }), t.Null()]),
        ),
        displayName: t.String({ description: 'Microsoft Teams team display name.' }),
        id: t.String({ description: 'Microsoft Teams team ID.' }),
      }),
      { description: 'List of Microsoft Teams teams.' },
    ),
    skip_token: t.Union([
      t.String({
        description:
          '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      ms_teams_teams: [{ displayName: 'Engineering Team', id: 'team-id-1' }],
      skip_token: 'token-for-next-page',
    },
    title: 'TeamsForMsTeamsProviderResponse',
    description:
      'The response from a Microsoft Teams provider request, containing a list of teams.',
  },
)

export const SlackChannelDataTokenObjectSchema = t.Union([
  t.Object(
    {
      access_token: t.Union([
        t.String({ example: 'xoxb-1234567890', description: 'A Slack access token.' }),
        t.Null(),
      ]),
    },
    {
      example: { access_token: 'xoxb-1234567890' },
      title: 'SlackChannelDataTokenObject',
      description: 'A Slack connection token.',
    },
  ),
  t.Null(),
])

export const PreferenceCenterConfigRowSchema = t.Object(
  {
    channel_types: t.Optional(
      t.Union([
        t.Array(
          t.UnionEnum(
            [
              'email',
              'in_app',
              'in_app_feed',
              'in_app_guide',
              'sms',
              'push',
              'chat',
              'http',
              'log',
              'deferred_log',
            ],
            { default: undefined },
          ),
          {
            example: ['email', 'sms'],
            description:
              'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
          },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.String({
        example: 'Opt out of receiving comment and reply notifications',
        description: 'A description shown below the preference row name.',
      }),
    ),
    identifier: t.Optional(
      t.Union([
        t.String({
          example: 'new-project-mentions',
          description:
            'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
        }),
        t.Null(),
      ]),
    ),
    name: t.String({
      example: 'Comments and replies',
      description: 'The display name of the preference row.',
    }),
    type: t.UnionEnum(
      ['workflow', 'channel', 'category', 'channel_types', 'commercial_subscribed'],
      {
        description:
          'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
        default: undefined,
      },
    ),
  },
  {
    example: {
      channel_types: [],
      description: 'Opt out of receiving comment and reply notifications',
      identifier: 'comments',
      name: 'Comments and replies',
      type: 'category',
    },
    title: 'PreferenceCenterConfigRow',
    description: 'A preference row in the preference center configuration.',
  },
)

export const PreferenceCenterConfigDataSchema = t.Object(
  {
    body: t.String({
      example: 'Choose which notifications you want to receive.',
      description: 'The body text displayed below the title.',
    }),
    rows: t.Array(PreferenceCenterConfigRowSchema, {
      description: 'An ordered list of rows to display in the preference center.',
    }),
    show_account_name: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the account name should be displayed in the preference center.',
      }),
    ),
    title: t.String({
      example: 'Notification preferences',
      description: 'The title displayed at the top of the preference center.',
    }),
  },
  {
    example: {
      body: 'Choose which notifications you want to receive.',
      rows: [
        {
          channel_types: [],
          description: 'Opt out of receiving comment and reply notifications',
          identifier: 'comments',
          name: 'Comments and replies',
          type: 'category',
        },
      ],
      show_account_name: true,
      title: 'Notification preferences',
    },
    title: 'PreferenceCenterConfigData',
    description: 'The preference center configuration data containing the rows to display.',
  },
)

export const BulkIdentifyUsersRequestSchema = t.Object(
  { users: t.Array(InlineIdentifyUserRequestSchema, { description: 'A list of users.' }) },
  {
    example: {
      users: [
        { email: 'jane@ingen.net', id: 'user_1', name: 'Jane Doe', timezone: 'America/New_York' },
      ],
    },
    title: 'BulkIdentifyUsersRequest',
    description: 'A request to identify a list of users.',
  },
)

export const MergeUserRequestSchema = t.Object(
  { from_user_id: t.String({ description: 'The user ID to merge from.' }) },
  {
    example: { from_user_id: 'user_1' },
    title: 'MergeUserRequest',
    description: 'A set of parameters to merge one user into another.',
  },
)

export const RecipientRequestSchema = t.Union(
  [
    t.String({
      example: 'user_123',
      title: 'UserRecipient',
      description: 'The ID of the user which is used as the reference for the recipient.',
    }),
    InlineIdentifyUserRequestSchema,
    InlineIdentifyObjectRequestSchema,
  ],
  {
    example: { id: 'user_1' },
    title: 'RecipientRequest',
    description:
      'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
  },
)

export const CreateSchedulesRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientRequestSchema, t.Unknown()], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
          },
        ),
        t.Null(),
      ]),
    ),
    ending_at: t.Optional(
      t.Union([t.Date({ description: 'The ending date and time for the schedule.' }), t.Null()]),
    ),
    recipients: t.Array(RecipientRequestSchema, {
      description: 'The recipients to set the schedule for. Limited to 100 recipients per request.',
    }),
    repeats: t.Optional(
      t.Array(ScheduleRepeatRuleSchema, { description: 'The repeat rule for the schedule.' }),
    ),
    scheduled_at: t.Optional(
      t.Union([t.Date({ description: 'The starting date and time for the schedule.' }), t.Null()]),
    ),
    tenant: t.Optional(
      t.Union([InlineTenantRequestSchema, t.Unknown()], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
    workflow: t.String({ description: 'The key of the workflow.' }),
  },
  {
    example: {
      data: { key: 'value' },
      ending_at: null,
      recipients: ['user_123'],
      repeats: [
        {
          __typename: 'ScheduleRepeat',
          day_of_month: null,
          days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
          frequency: 'daily',
          hours: null,
          interval: 1,
          minutes: null,
        },
      ],
      scheduled_at: null,
      tenant: 'acme_corp',
      workflow: 'comment-created',
    },
    title: 'CreateSchedulesRequest',
    description: 'A request to create a schedule.',
  },
)

export const MessageEventSchema = t.Object(
  {
    __typename: t.String({ example: 'MessageEvent', description: 'The typename of the schema.' }),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'The data associated with the message event. Only present for some event types.',
          },
        ),
        t.Null(),
      ]),
    ),
    id: t.String({
      example: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      description: 'The unique identifier for the message event.',
    }),
    inserted_at: t.Date({
      example: '2021-01-01T00:00:00Z',
      description: 'Timestamp when the event was created.',
    }),
    recipient: RecipientReferenceSchema,
    type: t.UnionEnum(
      [
        'message.created',
        'message.queued',
        'message.sent',
        'message.not_sent',
        'message.delivered',
        'message.delivery_attempted',
        'message.undelivered',
        'message.bounced',
        'message.complaint',
        'message.read',
        'message.unread',
        'message.seen',
        'message.unseen',
        'message.archived',
        'message.unarchived',
        'message.interacted',
        'message.link_clicked',
      ],
      {
        example: 'message.sent',
        description: 'The type of event that occurred.',
        default: undefined,
      },
    ),
  },
  {
    example: {
      __typename: 'MessageEvent',
      data: null,
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2021-01-01T00:00:00Z',
      recipient: 'user_123',
      type: 'message.sent',
    },
    title: 'MessageEvent',
    description:
      'A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes.',
  },
)

export const BulkUpsertSubscriptionsRequestSchema = t.Object(
  {
    subscriptions: t.Array(
      t.Object(
        {
          id: t.String({ description: 'Unique identifier for the object.' }),
          properties: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    'The custom properties associated with the subscription relationship.',
                },
              ),
              t.Null(),
            ]),
          ),
          recipients: t.Array(RecipientRequestSchema, {
            description:
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          }),
        },
        {
          description: 'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
        },
      ),
      { description: 'A nested list of subscriptions.' },
    ),
  },
  {
    example: {
      subscriptions: [{ id: 'project-1', properties: null, recipients: [{ id: 'user_1' }] }],
    },
    title: 'BulkUpsertSubscriptionsRequest',
    description:
      'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  },
)

export const MessageInteractedRequestSchema = t.Object(
  {
    metadata: t.Optional(
      t.Object({}, { example: { key: 'value' }, description: 'Metadata about the interaction.' }),
    ),
  },
  {
    example: { metadata: { key: 'value' } },
    title: 'MessageInteractedRequest',
    description: 'A request to mark a message as interacted with.',
  },
)

export const ListUsersResponseSchema = t.Object(
  {
    entries: t.Optional(t.Array(UserSchema, { description: 'A list of users.' })),
    page_info: t.Optional(PageInfoSchema),
  },
  {
    example: {
      entries: [
        {
          __typename: 'User',
          created_at: null,
          email: 'ian.malcolm@chaos.theory',
          id: 'user_id',
          name: 'Dr. Ian Malcolm',
          updated_at: '2024-05-22T12:00:00Z',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListUsersResponse',
    description: 'A paginated list of users.',
  },
)

export const PreferenceSetCategoriesSchema = t.Record(
  t.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    example: { marketing: { channel_types: { email: false } } },
    title: 'PreferenceSetCategories',
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
  },
)

export const MessageSchema = t.Object(
  {
    __typename: t.String({ example: 'Message', description: 'The typename of the schema.' }),
    actors: t.Optional(
      t.Array(RecipientReferenceSchema, {
        description:
          'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
      }),
    ),
    archived_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the message was archived.' }), t.Null()]),
    ),
    channel: t.Optional(
      t.Object(
        {
          created_at: t.Date({ description: 'The timestamp of when the channel was created.' }),
          id: t.String({ description: 'The unique identifier for the channel.' }),
          key: t.Optional(
            t.Union([
              t.String({
                description:
                  'Unique identifier for the channel within a project (immutable once created).',
              }),
              t.Null(),
            ]),
          ),
          name: t.Optional(
            t.Union([
              t.String({ description: 'The human-readable name of the channel.' }),
              t.Null(),
            ]),
          ),
          provider: t.String({
            description: 'The ID of the provider that this channel uses to deliver messages.',
          }),
          type: t.UnionEnum(
            ['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'],
            {
              description: 'The type of channel, determining what kind of messages it can send.',
              default: undefined,
            },
          ),
          updated_at: t.Date({
            description: 'The timestamp of when the channel was last updated.',
          }),
        },
        {
          example: {
            created_at: '2021-01-01T00:00:00Z',
            id: '01234567-89ab-cdef-0123-456789abcdef',
            key: 'my-sendgrid-channel',
            name: 'My Sendgrid Channel',
            provider: 'sendgrid',
            type: 'email',
            updated_at: '2021-01-01T00:00:00Z',
          },
          description: 'A configured channel, which is a way to route messages to a provider.',
        },
      ),
    ),
    channel_id: t.String({
      format: 'uuid',
      description: 'Deprecated, use channel.id instead.',
      deprecated: true,
    }),
    clicked_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the message was clicked.' }), t.Null()]),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
          },
        ),
        t.Null(),
      ]),
    ),
    engagement_statuses: t.Array(
      t.UnionEnum(['seen', 'read', 'interacted', 'link_clicked', 'archived'], {
        description:
          'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
        default: undefined,
      }),
      { example: ['read', 'seen'], description: 'A list of engagement statuses.' },
    ),
    id: t.String({ description: 'The unique identifier for the message.' }),
    inserted_at: t.Date({ description: 'Timestamp when the resource was created.' }),
    interacted_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp when the message was interacted with.' }),
        t.Null(),
      ]),
    ),
    link_clicked_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp when a link in the message was clicked.' }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            example: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
            description: 'The metadata associated with the message.',
          },
        ),
        t.Null(),
      ]),
    ),
    read_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the message was read.' }), t.Null()]),
    ),
    recipient: RecipientReferenceSchema,
    recipient_snapshot: t.Optional(
      t.Union([
        t.Object(
          {
            channel_id: t.Optional(
              t.Union([
                t.String({
                  description: 'The chat channel the message was delivered to (chat channels)',
                }),
                t.Null(),
              ]),
            ),
            email: t.Optional(
              t.Union([
                t.String({
                  description: 'The email address the message was delivered to (email channels)',
                }),
                t.Null(),
              ]),
            ),
            name: t.Optional(
              t.Union([
                t.String({ description: 'The recipient name at send time (email channels)' }),
                t.Null(),
              ]),
            ),
            user_id: t.Optional(
              t.Union([
                t.String({
                  description: 'The chat user the message was direct-messaged to (chat channels)',
                }),
                t.Null(),
              ]),
            ),
            via_incoming_webhook: t.Optional(
              t.Union([
                t.Boolean({
                  description: 'Whether the chat message was delivered via an incoming webhook',
                }),
                t.Null(),
              ]),
            ),
          },
          {
            description:
              'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
          },
        ),
        t.Null(),
      ]),
    ),
    scheduled_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp when the message was scheduled to be sent.' }),
        t.Null(),
      ]),
    ),
    seen_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the message was seen.' }), t.Null()]),
    ),
    source: t.Object(
      {
        __typename: t.String({ example: 'NotificationSource' }),
        branch_path: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                branch_id: t.String({ format: 'uuid', description: 'The ID of the branch taken.' }),
                step_ref: t.String({ description: 'The reference of the branching step.' }),
                step_type: t.String({ description: 'The type of the branching step.' }),
              }),
              {
                description:
                  'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
              },
            ),
            t.Null(),
          ]),
        ),
        categories: t.Array(t.String(), {
          description: 'The categories associated with the message.',
        }),
        key: t.String({
          description: 'The key of the workflow or guide that triggered the message.',
        }),
        step_ref: t.Optional(
          t.Union([
            t.String({
              description:
                'The step reference for the step in the workflow that generated the message.',
            }),
            t.Null(),
          ]),
        ),
        type: t.Optional(
          t.UnionEnum(['broadcast', 'workflow', 'guide'], {
            description: 'Whether this message was generated from a workflow, broadcast, or guide.',
            default: undefined,
          }),
        ),
        version_id: t.String({
          format: 'uuid',
          description: 'The ID of the version of the workflow or guide that triggered the message.',
        }),
        workflow_recipient_run_id: t.Optional(
          t.Union([
            t.String({
              format: 'uuid',
              description:
                'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
            }),
            t.Null(),
          ]),
        ),
        workflow_run_id: t.Optional(
          t.Union([
            t.String({
              format: 'uuid',
              description:
                'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
            }),
            t.Null(),
          ]),
        ),
      },
      {
        example: {
          __typename: 'NotificationSource',
          branch_path: [
            {
              branch_id: '123e4567-e89b-12d3-a456-426614174000',
              step_ref: 'experiment',
              step_type: 'random_cohort',
            },
          ],
          categories: ['collaboration'],
          key: 'comment-created',
          step_ref: 'email_step_1',
          version_id: '123e4567-e89b-12d3-a456-426614174000',
          workflow_recipient_run_id: '456e7890-a12b-34c5-d678-456789012345',
          workflow_run_id: '987e6543-e21c-34b5-c678-987654321000',
        },
        description: 'The workflow or guide that triggered the message.',
      },
    ),
    status: t.UnionEnum(
      ['queued', 'sent', 'delivered', 'delivery_attempted', 'undelivered', 'not_sent', 'bounced'],
      { example: 'sent', description: 'The message delivery status.', default: undefined },
    ),
    tenant: t.Optional(
      t.Union([
        t.String({
          description:
            'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
        }),
        t.Null(),
      ]),
    ),
    updated_at: t.Date({ description: 'The timestamp when the resource was last updated.' }),
    workflow: t.Optional(
      t.Union([
        t.String({
          description: 'The key of the workflow that generated the message.',
          deprecated: true,
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      __typename: 'Message',
      actors: ['mr_arnold', 'mr_muldoon'],
      archived_at: null,
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      clicked_at: null,
      data: {
        affected_areas: ['visitor_center', 'raptor_pen', 'trex_paddock'],
        attraction_id: 'paddock_rex_01',
        evacuation_protocol: 'active',
        message: 'Life finds a way',
        severity: 'critical',
        system_status: 'fences_failing',
      },
      engagement_statuses: ['read', 'seen'],
      id: '2w3YUpTTOxuDvZFji8OMsKrG176',
      inserted_at: '1993-06-11T21:15:00Z',
      interacted_at: null,
      link_clicked_at: null,
      metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
      read_at: '1993-06-11T21:30:00Z',
      recipient: 'dr_grant',
      recipient_snapshot: { email: 'user@example.com', name: 'John Doe' },
      scheduled_at: null,
      seen_at: '1993-06-11T21:29:45Z',
      source: {
        __typename: 'NotificationSource',
        branch_path: [
          {
            branch_id: '123e4567-e89b-12d3-a456-426614174000',
            step_ref: 'experiment',
            step_type: 'random_cohort',
          },
        ],
        categories: ['security', 'emergency'],
        key: 'security-breach-alert',
        step_ref: 'alert_step_1',
        version_id: '123e4567-e89b-12d3-a456-426614174000',
        workflow_recipient_run_id: 'def01234-a56b-78c9-d012-345678901bcd',
        workflow_run_id: '789e0123-f45a-67b8-c901-234567890abc',
      },
      status: 'sent',
      tenant: 'ingen_isla_nublar',
      updated_at: '1993-06-11T21:30:05Z',
      workflow: 'security-breach-alert',
    },
    title: 'Message',
    description:
      'Represents a single message that was generated by a workflow for a given channel.',
  },
)

export const ListMessagesResponseSchema = t.Object(
  {
    items: t.Array(MessageSchema, { description: 'A list of messages.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      items: [
        {
          __typename: 'Message',
          actors: ['mr_arnold', 'mr_muldoon'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: {
            affected_areas: ['visitor_center', 'raptor_pen', 'trex_paddock'],
            attraction_id: 'paddock_rex_01',
            evacuation_protocol: 'active',
            message: 'Life finds a way',
            severity: 'critical',
            system_status: 'fences_failing',
          },
          engagement_statuses: ['read', 'seen'],
          id: '2w3YUpTTOxuDvZFji8OMsKrG176',
          inserted_at: '1993-06-11T21:15:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: '1993-06-11T21:30:00Z',
          recipient: 'dr_grant',
          recipient_snapshot: { email: 'user@example.com', name: 'John Doe' },
          scheduled_at: null,
          seen_at: '1993-06-11T21:29:45Z',
          source: {
            __typename: 'NotificationSource',
            branch_path: [
              {
                branch_id: '123e4567-e89b-12d3-a456-426614174000',
                step_ref: 'experiment',
                step_type: 'random_cohort',
              },
            ],
            categories: ['security', 'emergency'],
            key: 'security-breach-alert',
            step_ref: 'alert_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
            workflow_recipient_run_id: 'def01234-a56b-78c9-d012-345678901bcd',
            workflow_run_id: '789e0123-f45a-67b8-c901-234567890abc',
          },
          status: 'sent',
          tenant: 'ingen_isla_nublar',
          updated_at: '1993-06-11T21:30:05Z',
          workflow: 'security-breach-alert',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListMessagesResponse',
    description: 'A paginated list of messages.',
  },
)

export const WorkflowRecipientRunTriggerSourceSchema = t.Object(
  {
    audience_key: t.Optional(
      t.Union([
        t.String({ description: 'The key of the audience that triggered the workflow.' }),
        t.Null(),
      ]),
    ),
    cancellation_key: t.Optional(
      t.Union([
        t.String({
          description: 'The cancellation key provided when the workflow was triggered via the API.',
        }),
        t.Null(),
      ]),
    ),
    schedule_id: t.Optional(
      t.Union([
        t.String({ description: 'The ID of the schedule that triggered the workflow.' }),
        t.Null(),
      ]),
    ),
    type: t.UnionEnum(
      ['api', 'audience', 'schedule', 'broadcast', 'workflow_step', 'integration', 'rehearsal'],
      {
        description:
          'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
        default: undefined,
      },
    ),
  },
  {
    example: { cancellation_key: 'comment-123-user-456', type: 'api' },
    title: 'WorkflowRecipientRunTriggerSource',
    description: 'Describes how the workflow was triggered.',
  },
)

export const GuideArchivedRequestSchema = t.Object(
  {
    channel_id: t.String({ format: 'uuid', description: 'The unique identifier for the channel.' }),
    guide_id: t.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: t.String({ description: 'The key of the guide.' }),
    guide_step_ref: t.String({ description: 'The step reference of the guide.' }),
    is_final: t.Optional(t.Boolean({ description: 'Whether the guide is final.' })),
    tenant: t.Optional(t.String({ description: 'The tenant ID of the guide.' })),
    unthrottled: t.Optional(
      t.Boolean({
        description:
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
      }),
    ),
  },
  {
    example: {
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
      guide_key: 'tour_notification',
      guide_step_ref: 'lab_tours',
      is_final: false,
      tenant: 'ingen_isla_nublar',
      unthrottled: false,
    },
    title: 'GuideArchivedRequest',
    description: 'A request to mark a guide as archived.',
  },
)

export const MessageEmailContentSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessageEmailContent',
      description: 'The typename of the schema.',
    }),
    bcc: t.Optional(t.Union([t.String({ description: 'The BCC email addresses.' }), t.Null()])),
    cc: t.Optional(t.Union([t.String({ description: 'The CC email addresses.' }), t.Null()])),
    from: t.String({ description: "The sender's email address." }),
    html_body: t.String({ description: 'The HTML body of the email message.' }),
    reply_to: t.Optional(
      t.Union([t.String({ description: 'The reply-to email address.' }), t.Null()]),
    ),
    subject_line: t.String({ description: 'The subject line of the email message.' }),
    text_body: t.String({ description: 'The text body of the email message.' }),
    to: t.String({ description: "The recipient's email address." }),
  },
  {
    example: {
      __typename: 'MessageEmailContent',
      bcc: 'security@ingen.net',
      cc: 'operations@isla-nublar.com',
      from: 'welcome@isla-nublar.com',
      html_body:
        "<h1>Welcome to Isla Nublar</h1><p>Dear visitor,</p><p>We're excited to confirm your upcoming tour of our biological preserve. Your safety is our primary concern.</p><p>Please review the <a href='https://example.com/safety'>safety protocols</a> before arrival.</p><p><strong>Remember:</strong> All specimens are accounted for and contained.</p>",
      reply_to: 'visitor.center@isla-nublar.com',
      subject_line: 'Tour Confirmation: Isla Nublar Biological Preserve',
      text_body:
        "Welcome to Isla Nublar\n\nDear visitor,\n\nWe're excited to confirm your upcoming tour of our biological preserve. Your safety is our primary concern.\n\nPlease review the safety protocols before arrival: https://example.com/safety\n\nRemember: All specimens are accounted for and contained.",
      to: 'dr.grant@dig.site.mt',
    },
    title: 'MessageEmailContent',
    description: 'The content of an email message.',
  },
)

export const MessagePushContentSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessagePushContent',
      description: 'The typename of the schema.',
    }),
    body: t.String({ description: 'The content body of the push notification.' }),
    data: t.Optional(
      t.Union([
        t.Object({}, { description: 'Additional data payload for the push notification.' }),
        t.Null(),
      ]),
    ),
    title: t.String({ description: 'The title of the push notification.' }),
    token: t.String({ description: 'The device token to send the push notification to.' }),
  },
  {
    example: {
      __typename: 'MessagePushContent',
      body: 'Multiple assets out of containment in Sector 5. Take shelter immediately!',
      data: { asset_type: 'carnivore', severity: 'high' },
      title: 'URGENT: Asset Containment Alert',
      token: 'ingen-security-1234567890',
    },
    title: 'MessagePushContent',
    description: 'Push channel data.',
  },
)

export const BlockSchema = t.Object(
  {
    content: t.String({
      example: 'Hello, world!',
      description: 'The actual content of the block.',
    }),
    name: t.String({
      example: 'greeting',
      description: 'The name of the block for identification.',
    }),
    type: t.UnionEnum(['text', 'markdown'], {
      example: 'text',
      description: 'The type of block in a message in a chat (text or markdown).',
      default: undefined,
    }),
  },
  {
    example: { content: 'Hello, world!', name: 'greeting', type: 'text' },
    title: 'Block',
    description: 'A block in a message in a chat.',
  },
)

export const MessageChatContentSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessageChatContent',
      description: 'The typename of the schema.',
    }),
    connection: t.Object(
      {},
      { description: 'The channel data connection from the recipient to the underlying provider.' },
    ),
    metadata: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            example: { foo: 'bar' },
            description: 'Additional metadata associated with the chat message.',
          },
        ),
        t.Null(),
      ]),
    ),
    template: t.Object(
      {
        blocks: t.Optional(
          t.Union([
            t.Array(BlockSchema, { description: 'The blocks of the message in a chat.' }),
            t.Null(),
          ]),
        ),
        json_content: t.Optional(
          t.Union([t.Object({}, { description: 'The JSON content of the message.' }), t.Null()]),
        ),
        summary: t.Optional(
          t.Union([t.String({ description: 'The summary of the chat message.' }), t.Null()]),
        ),
      },
      { description: 'The template structure for the chat message.' },
    ),
  },
  {
    example: {
      __typename: 'MessageChatContent',
      connection: {
        access_token: null,
        channel_id: '123e4567-e89b-12d3-a456-426614174000',
        user_id: 'dr_malcolm',
      },
      metadata: {
        incident_id: 'shutdown-june-1993',
        initiated_by: 'ray_arnold',
        priority: 'critical',
      },
      template: {
        blocks: [
          {
            content: '*SYSTEM ALERT*: Multiple security systems offline',
            name: 'header',
            type: 'markdown',
          },
          {
            content:
              'The following systems are currently non-operational:\n- Main power grid\n- Perimeter fencing (sectors 3-12)\n- Automated tour vehicles\n- Phone systems',
            name: 'details',
            type: 'text',
          },
          {
            content: 'Initiating full system shutdown and reboot sequence. Hold onto your butts.',
            name: 'action',
            type: 'text',
          },
        ],
        json_content: null,
        summary: 'System Failure Alert',
      },
    },
    title: 'MessageChatContent',
    description: 'The content of a chat message.',
  },
)

export const MessageInAppFeedContentSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessageInAppFeedContent',
      description: 'The typename of the schema.',
    }),
    blocks: t.Array(
      t.Union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema], {
        description: 'A block in a message in an app feed.',
      }),
      { description: 'The blocks of the message in an app feed.' },
    ),
  },
  {
    example: {
      __typename: 'MessageInAppFeedContent',
      blocks: [
        {
          content: '## Welcome to Isla Nublar',
          name: 'header',
          rendered: '<h2>Welcome to Isla Nublar</h2>',
          type: 'markdown',
        },
        {
          content:
            'Your tour will begin shortly. During your visit, please:\n\n* Stay in the vehicles at all times\n* Do not feed or provoke the animals\n* Follow all staff instructions',
          name: 'body',
          rendered:
            '<p>Your tour will begin shortly. During your visit, please:</p><ul><li>Stay in the vehicles at all times</li><li>Do not feed or provoke the animals</li><li>Follow all staff instructions</li></ul>',
          type: 'markdown',
        },
        {
          buttons: [
            { action: 'https://example.com/park-map', label: 'View Map', name: 'map' },
            { action: 'https://example.com/safety', label: 'Safety Protocols', name: 'safety' },
          ],
          name: 'actions',
          type: 'button_set',
        },
      ],
    },
    title: 'MessageInAppFeedContent',
    description: 'The content of an in-app feed message.',
  },
)

export const MessageContentsSchema = t.Object(
  {
    __typename: t.String({ example: 'MessageContent', description: 'The typename of the schema.' }),
    data: t.Union(
      [
        MessageEmailContentSchema,
        MessageSmsContentSchema,
        MessagePushContentSchema,
        MessageChatContentSchema,
        MessageInAppFeedContentSchema,
      ],
      { description: 'Content data specific to the channel type.' },
    ),
    inserted_at: t.Date({
      example: '2021-01-01T00:00:00Z',
      description: 'Timestamp when the message content was created.',
    }),
    message_id: t.String({
      example: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
      description: 'The unique identifier for the message content.',
    }),
  },
  {
    example: {
      __typename: 'MessageContent',
      data: {
        __typename: 'MessageSmsContent',
        body: 'URGENT: Power failure detected in perimeter fencing. Backup generators failed to engage. Technical team dispatched. Maintain lockdown protocols.',
        to: '+15553982647',
      },
      inserted_at: '1993-06-11T20:30:00Z',
      message_id: '2w3YUpTTOxuDvZFji8OMsKrG176',
    },
    title: 'MessageContents',
    description: 'The content of a message.',
  },
)

export const BatchGetMessageContentsResponseSchema = t.Array(MessageContentsSchema, {
  example: [
    {
      __typename: 'MessageContent',
      data: {
        __typename: 'MessageSmsContent',
        body: 'URGENT: Power failure detected in perimeter fencing. Backup generators failed to engage. Technical team dispatched. Maintain lockdown protocols.',
        to: '+15553982647',
      },
      inserted_at: '1993-06-11T20:30:00Z',
      message_id: '2w3YUpTTOxuDvZFji8OMsKrG176',
    },
  ],
  title: 'BatchGetMessageContentsResponse',
  description: 'A list of `MessageContents`',
})

export const ListSchedulesResponseSchema = t.Object(
  {
    entries: t.Array(ScheduleSchema, { description: 'A list of schedules.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      entries: [
        {
          __typename: 'Schedule',
          actor: null,
          data: null,
          id: '123e4567-e89b-12d3-a456-426614174000',
          inserted_at: '2021-01-01T00:00:00Z',
          last_occurrence_at: null,
          next_occurrence_at: null,
          recipient: {
            __typename: 'User',
            avatar: null,
            created_at: null,
            email: 'jane@ingen.net',
            id: 'jane',
            name: 'Jane Doe',
            phone_number: null,
            timezone: null,
            updated_at: '2024-05-22T12:00:00Z',
          },
          repeats: [
            {
              __typename: 'ScheduleRepeat',
              day_of_month: null,
              days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
              frequency: 'daily',
              hours: null,
              interval: 1,
              minutes: null,
            },
          ],
          tenant: null,
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'workflow_123',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListSchedulesResponse',
    description: 'A response containing a list of schedules.',
  },
)

export const PreferenceCenterBrandingConfigSchema = t.Object(
  {
    icon_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://example.com/icon.png',
          description:
            'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
        }),
        t.Null(),
      ]),
    ),
    logo_url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          example: 'https://example.com/logo.png',
          description:
            'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
        }),
        t.Null(),
      ]),
    ),
    primary_color: t.Optional(
      t.Union([
        t.String({
          example: '#0EA5E9',
          description: 'The primary color for the preference center, provided as a hex value.',
        }),
        t.Null(),
      ]),
    ),
    primary_color_contrast: t.Optional(
      t.Union([
        t.String({
          example: '#0F172A',
          description:
            'The primary color contrast for the preference center, provided as a hex value.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      icon_url: 'https://example.com/icon.png',
      logo_url: 'https://example.com/logo.png',
      primary_color: '#0EA5E9',
      primary_color_contrast: '#0F172A',
    },
    title: 'PreferenceCenterBrandingConfig',
    description:
      'The branding for the preference center, sourced from public environment variables.',
  },
)

export const PreferenceCenterConfigWithMetadataSchema = t.Object(
  {
    account_name: t.Union([
      t.String({
        example: 'Acme Inc.',
        description: 'The name of the account that the preference center is associated with.',
      }),
      t.Null(),
    ]),
    branding: t.Intersect(
      [
        PreferenceCenterBrandingConfigSchema,
        t.Object({ dark: t.Optional(PreferenceCenterBrandingConfigSchema) }),
      ],
      {
        description:
          'The branding for the preference center, sourced from public environment variables.',
      },
    ),
    config: PreferenceCenterConfigDataSchema,
    enabled: t.Boolean({
      example: true,
      description: 'Whether the preference center is enabled for this environment.',
    }),
    knock_branding_required: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether Knock branding is required in the preference center.',
      }),
    ),
    user_email: t.Union([
      t.String({
        example: 'user@example.com',
        description:
          'A display label for the user that the preference center is associated with, resolved as email, then user id.',
      }),
      t.Null(),
    ]),
  },
  {
    example: {
      account_name: 'Acme Inc.',
      branding: {
        dark: {
          icon_url: 'https://example.com/icon-dark.png',
          logo_url: 'https://example.com/logo-dark.png',
          primary_color: '#C02727',
          primary_color_contrast: '#11E2EC',
        },
        icon_url: 'https://example.com/icon.png',
        logo_url: 'https://example.com/logo.png',
        primary_color: '#0EA5E9',
        primary_color_contrast: '#0F172A',
      },
      config: {
        body: 'Choose which notifications you want to receive.',
        rows: [
          {
            channel_types: [],
            description: 'Opt out of receiving comment and reply notifications',
            identifier: 'comments',
            name: 'Comments and replies',
            type: 'category',
          },
          {
            channel_types: ['email', 'sms'],
            description: 'Receive notifications from the following channel types',
            name: 'Channel Types',
            type: 'channel_types',
          },
        ],
        show_account_name: true,
        title: 'Notification preferences',
      },
      enabled: true,
      knock_branding_required: false,
      user_email: 'user@example.com',
    },
    title: 'PreferenceCenterConfigWithMetadata',
    description:
      'The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI.',
  },
)

export const WorkflowRecipientRunEventSchema = t.Object(
  {
    __typename: t.String({
      example: 'WorkflowRecipientRunEvent',
      description: 'The typename of the schema.',
    }),
    attempt: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 1,
        description:
          'The attempt number of the workflow recipient run event. Increments for each retry.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object({}, { description: 'Event-specific data associated with the event.' }),
        t.Null(),
      ]),
    ),
    event: t.String({
      example: 'message_enqueued',
      description: 'The type of event that occurred.',
    }),
    id: t.String({
      example: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      description: 'The unique identifier for the event.',
    }),
    inserted_at: t.Date({
      example: '2025-01-01T00:00:00Z',
      description: 'Timestamp when the resource was created.',
    }),
    status: t.UnionEnum(['ok', 'error'], {
      example: 'ok',
      description: 'Whether the event represents a successful or error state.',
      default: undefined,
    }),
    step_ref: t.Optional(
      t.Union([
        t.String({
          example: 'email_step_1',
          description: 'The reference of the workflow step associated with this event.',
        }),
        t.Null(),
      ]),
    ),
    step_type: t.Optional(
      t.Union([
        t.String({
          example: 'channel',
          description: 'The type of workflow step associated with this event.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      __typename: 'WorkflowRecipientRunEvent',
      attempt: 1,
      data: { channel_type: 'email', message_id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe' },
      event: 'message_enqueued',
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2025-01-01T00:00:00Z',
      status: 'ok',
      step_ref: 'email_step_1',
      step_type: 'channel',
    },
    title: 'WorkflowRecipientRunEvent',
    description: 'An event that occurred during a workflow recipient run.',
  },
)

export const DeleteSchedulesRequestSchema = t.Object(
  {
    schedule_ids: t.Array(t.String({ description: 'Unique identifier for the schedule.' }), {
      description: 'A list of schedule IDs.',
    }),
  },
  {
    example: { schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'] },
    title: 'DeleteSchedulesRequest',
    description: 'A request to delete a schedule.',
  },
)

export const SetObjectRequestSchema = t.Object(
  {
    channel_data: t.Optional(InlineChannelDataRequestSchema),
    locale: t.Optional(
      t.Union([
        t.String({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the object.' }), t.Null()]),
    ),
    preferences: t.Optional(InlinePreferenceSetRequestSchema),
    timezone: t.Optional(
      t.Union([
        t.String({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      channel_data: { '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_123'] } },
      description: 'My product description',
      locale: 'en-US',
      name: 'My product',
      preferences: {
        default: {
          channel_types: { email: true },
          workflows: { 'dinosaurs-loose': { channel_types: { email: true } } },
        },
      },
      price: 100,
      timezone: 'America/New_York',
    },
    title: 'SetObjectRequest',
    description:
      'A set of parameters to set an object with. Does not include the object id or collection.',
  },
)

export const BulkUpdateMessagesForChannelRequestSchema = t.Object(
  {
    archived: t.Optional(
      t.UnionEnum(['exclude', 'include', 'only'], {
        description: 'Limits the results to messages with the given archived status.',
        default: undefined,
      }),
    ),
    delivery_status: t.Optional(
      t.UnionEnum(
        ['queued', 'sent', 'delivered', 'delivery_attempted', 'undelivered', 'not_sent', 'bounced'],
        {
          description: 'Limits the results to messages with the given delivery status.',
          default: undefined,
        },
      ),
    ),
    engagement_status: t.Optional(
      t.UnionEnum(
        [
          'seen',
          'unseen',
          'read',
          'unread',
          'archived',
          'unarchived',
          'link_clicked',
          'interacted',
        ],
        {
          description: 'Limits the results to messages with the given engagement status.',
          default: undefined,
        },
      ),
    ),
    has_tenant: t.Optional(
      t.Boolean({ description: 'Limits the results to messages that have a tenant or not.' }),
    ),
    newer_than: t.Optional(
      t.Date({ description: 'Limits the results to messages inserted after the given date.' }),
    ),
    older_than: t.Optional(
      t.Date({ description: 'Limits the results to messages inserted before the given date.' }),
    ),
    recipient_ids: t.Optional(
      t.Array(t.String(), {
        description: 'Limits the results to messages with the given recipient IDs.',
      }),
    ),
    tenants: t.Optional(
      t.Array(t.String(), {
        description: 'Limits the results to messages with the given tenant IDs.',
      }),
    ),
    trigger_data: t.Optional(
      t.String({
        description:
          'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
      }),
    ),
    workflows: t.Optional(
      t.Array(t.String(), {
        description: 'Limits the results to messages with the given workflow keys.',
      }),
    ),
  },
  {
    example: {
      archived: 'include',
      delivery_status: 'delivered',
      engagement_status: 'seen',
      has_tenant: true,
      newer_than: '2024-01-01T00:00:00Z',
      older_than: '2024-01-01T00:00:00Z',
      recipient_ids: ['recipient1', 'recipient2'],
      tenants: ['tenant1', 'tenant2'],
      trigger_data: '{"key":"value"}',
      workflows: ['workflow1', 'workflow2'],
    },
    title: 'BulkUpdateMessagesForChannelRequest',
    description:
      "Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation.",
  },
)

export const GuideActionResponseSchema = t.Object(
  { status: t.String({ example: 'ok', description: "The status of a guide's action." }) },
  {
    example: { status: 'ok' },
    title: 'GuideActionResponse',
    description: 'A response for a guide action.',
  },
)

export const BulkDeleteUsersRequestSchema = t.Object(
  {
    user_ids: t.Array(t.String({ description: 'The unique identifier of the user.' }), {
      description: 'A list of user IDs.',
    }),
  },
  {
    example: { user_ids: ['user_1', 'user_2'] },
    title: 'BulkDeleteUsersRequest',
    description: 'A request to delete users in bulk.',
  },
)

export const TriggerWorkflowRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientRequestSchema, t.Unknown()], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    cancellation_key: t.Optional(
      t.Union([
        t.String({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        }),
        t.Null(),
      ]),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
          },
        ),
        t.Null(),
      ]),
    ),
    recipients: t.Array(RecipientRequestSchema, {
      description:
        'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
    }),
    settings: t.Optional(
      t.Union([
        t.Object(
          {
            sandbox_mode: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
                }),
                t.Null(),
              ]),
            ),
            skip_delay: t.Optional(
              t.Union([
                t.Boolean({
                  description:
                    'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
                }),
                t.Null(),
              ]),
            ),
          },
          { description: 'Optional settings that control how this workflow trigger is executed.' },
        ),
        t.Null(),
      ]),
    ),
    tenant: t.Optional(
      t.Union([InlineTenantRequestSchema, t.Unknown()], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
  },
  {
    example: {
      actor: 'mr_dna',
      cancellation_key: 'isla_nublar_incident_1993',
      data: {
        affected_areas: ['visitor_center', 'raptor_pen', 'trex_paddock'],
        attraction_id: 'paddock_rex_01',
        evacuation_protocol: 'active',
        message: 'Life finds a way',
        severity: 'critical',
        system_status: 'fences_failing',
      },
      recipients: ['dr_grant', 'dr_sattler', 'dr_malcolm'],
      settings: { sandbox_mode: true, skip_delay: true },
      tenant: 'ingen_isla_nublar',
    },
    title: 'TriggerWorkflowRequest',
    description: 'A request to trigger a notification workflow.',
  },
)

export const BatchListMessagesResponseSchema = t.Array(MessageSchema, {
  example: [
    {
      __typename: 'Message',
      actors: ['user_123'],
      archived_at: '2025-01-01T00:04:00Z',
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      clicked_at: null,
      data: { foo: 'bar' },
      engagement_statuses: ['seen', 'archived'],
      id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
      inserted_at: '2021-01-01T00:00:00Z',
      interacted_at: null,
      link_clicked_at: null,
      metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
      read_at: null,
      recipient: 'user_123',
      scheduled_at: null,
      seen_at: '2025-01-01T00:01:00Z',
      source: {
        __typename: 'NotificationSource',
        categories: ['collaboration'],
        key: 'comment-created',
        version_id: '123e4567-e89b-12d3-a456-426614174000',
      },
      status: 'sent',
      tenant: 'tenant_123',
      updated_at: '2021-01-01T00:00:00Z',
      workflow: 'comment-created',
    },
  ],
  title: 'BatchListMessagesResponse',
  description: 'The list of messages that were updated.',
})

export const AudienceMemberRequestSchema = t.Object(
  {
    tenant: t.Optional(
      t.Union([
        t.String({
          example: 'ingen_isla_nublar',
          description: 'The unique identifier for the tenant.',
        }),
        t.Null(),
      ]),
    ),
    user: InlineIdentifyUserRequestSchema,
  },
  {
    example: {
      tenant: 'ingen_isla_nublar',
      user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
    },
    title: 'AudienceMemberRequest',
    description: 'An audience member.',
  },
)

export const RemoveAudienceMembersRequestSchema = t.Object(
  {
    members: t.Array(AudienceMemberRequestSchema, {
      description:
        'A list of audience members to remove. You can remove up to 1,000 members per request.',
    }),
  },
  {
    example: {
      members: [
        {
          tenant: 'ingen_isla_nublar',
          user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
        },
      ],
    },
    title: 'RemoveAudienceMembersRequest',
    description: 'A request to remove a list of audience members.',
  },
)

export const UserInAppFeedSettingsResponseSchema = t.Object(
  {
    features: t.Object(
      {
        branding_required: t.Boolean({
          description: "Whether branding is required for the user's feed.",
        }),
      },
      { description: "Features configuration for the user's feed." },
    ),
  },
  {
    example: { features: { branding_required: true } },
    title: 'UserInAppFeedSettingsResponse',
    description: "The response for the user's feed settings.",
  },
)

export const SetTenantRequestSchema = t.Object(
  {
    channel_data: t.Optional(
      t.Union([t.Unknown(), InlineChannelDataRequestSchema], {
        description: 'The channel data for the tenant.',
      }),
    ),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the tenant.' }), t.Null()]),
    ),
    settings: t.Optional(
      t.Object(
        {
          branding: t.Optional(
            t.Object(
              {
                icon_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    t.Null(),
                  ]),
                ),
                logo_url: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    t.Null(),
                  ]),
                ),
                primary_color: t.Optional(
                  t.Union([
                    t.String({
                      description: 'The primary color for the tenant, provided as a hex value.',
                    }),
                    t.Null(),
                  ]),
                ),
                primary_color_contrast: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'The primary color contrast for the tenant, provided as a hex value.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'The branding for the tenant.' },
            ),
          ),
          preference_set: t.Optional(
            t.Union([t.Unknown(), PreferenceSetRequestSchema], {
              description:
                'The preference set for the tenant. Used to override the default preference set.',
            }),
          ),
        },
        { description: 'The settings for the tenant. Includes branding and preference set.' },
      ),
    ),
  },
  {
    example: {
      name: 'Jurassic Park',
      settings: {
        branding: {
          icon_url: 'https://example.com/trex_silhouette_icon.png',
          logo_url: 'https://example.com/amber_fossil_logo.png',
          primary_color: '#DF1A22',
          primary_color_contrast: '#FFDE00',
        },
      },
    },
    title: 'SetTenantRequest',
    description:
      'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  },
)

export const ObjectReferenceSchema = t.Object(
  {
    collection: t.Optional(
      t.String({
        example: 'projects',
        description: 'The collection the recipient object belongs to.',
      }),
    ),
    id: t.Optional(
      t.String({ example: 'project_123', description: 'An identifier for the recipient object.' }),
    ),
  },
  {
    example: { collection: 'projects', id: 'project_123' },
    title: 'ObjectReference',
    description: 'A reference to a recipient object.',
  },
)

export const GuideInteractedRequestSchema = t.Object(
  {
    channel_id: t.String({ format: 'uuid', description: 'The unique identifier for the channel.' }),
    guide_id: t.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: t.String({ description: 'The key of the guide.' }),
    guide_step_ref: t.String({ description: 'The step reference of the guide.' }),
    metadata: t.Optional(t.Object({}, { description: 'Metadata about the interaction.' })),
    tenant: t.Optional(t.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    example: {
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
      guide_key: 'tour_notification',
      guide_step_ref: 'lab_tours',
      metadata: { cta: 'Reserve Spot', theme: 'amber', type: 'banner' },
      tenant: 'ingen_isla_nublar',
    },
    title: 'GuideInteractedRequest',
    description: 'A request to mark a guide as interacted with.',
  },
)

export const AuthenticationErrorSchema = t.Object(
  {
    code: t.String({ example: 'authorization', description: 'The error code.' }),
    message: t.String({ example: 'Access token not set.', description: 'The error message.' }),
    status: t.Integer({
      maximum: 9007199254740991,
      example: 403,
      description: 'The HTTP status code.',
    }),
    type: t.String({ example: 'authentication_error', description: 'The error type.' }),
  },
  {
    example: {
      code: 'authorization',
      message: 'Access token not set.',
      status: 403,
      type: 'authentication_error',
    },
    title: 'AuthenticationError',
    description: 'Authentication error response',
  },
)

export const NotifyResponseSchema = t.Object(
  {
    result_id: t.String({
      description:
        'This value allows you to track individual messages associated with this trigger request.',
    }),
  },
  {
    example: { result_id: 'wf_1234567890abcdef' },
    title: 'Notify Response',
    description: 'The response from triggering a workflow.',
  },
)

export const BulkCreateSchedulesRequestSchema = t.Object(
  {
    schedules: t.Array(
      t.Object(
        {
          actor: t.Optional(
            t.Union([RecipientRequestSchema, t.Unknown()], {
              description:
                'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
            }),
          ),
          data: t.Optional(
            t.Union([
              t.Object(
                {},
                {
                  description:
                    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
                },
              ),
              t.Null(),
            ]),
          ),
          ending_at: t.Optional(
            t.Union([
              t.Date({ description: 'The ending date and time for the schedule.' }),
              t.Null(),
            ]),
          ),
          recipient: t.Optional(RecipientRequestSchema),
          repeats: t.Optional(
            t.Array(ScheduleRepeatRuleSchema, { description: 'The repeat rule for the schedule.' }),
          ),
          scheduled_at: t.Optional(
            t.Union([
              t.Date({ description: 'The starting date and time for the schedule.' }),
              t.Null(),
            ]),
          ),
          tenant: t.Optional(
            t.Union([InlineTenantRequestSchema, t.Unknown()], {
              description:
                'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
            }),
          ),
          workflow: t.String({ description: 'The key of the workflow.' }),
        },
        { description: 'A schedule represents a recurring workflow execution.' },
      ),
      { description: 'A list of schedules.' },
    ),
  },
  {
    example: {
      schedules: [
        {
          data: { key: 'value' },
          ending_at: null,
          recipient: 'dnedry',
          repeats: [
            {
              __typename: 'ScheduleRepeat',
              day_of_month: null,
              days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
              frequency: 'daily',
              hours: null,
              interval: 1,
              minutes: null,
            },
          ],
          scheduled_at: null,
          tenant: 'acme_corp',
          workflow: 'comment-created',
        },
        {
          data: { key: 'value' },
          ending_at: null,
          recipient: 'esattler',
          repeats: [
            {
              __typename: 'ScheduleRepeat',
              day_of_month: null,
              days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
              frequency: 'daily',
              hours: null,
              interval: 1,
              minutes: null,
            },
          ],
          scheduled_at: null,
          tenant: 'acme_corp',
          workflow: 'comment-created',
        },
      ],
    },
    title: 'BulkCreateSchedulesRequest',
    description:
      'A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique.',
  },
)

export const SubscriptionsResponseSchema = t.Array(SubscriptionSchema, {
  example: [
    {
      __typename: 'Subscription',
      inserted_at: '2021-01-01T00:00:00Z',
      object: {
        __typename: 'Object',
        collection: 'assets',
        created_at: null,
        id: 'specimen_25',
        properties: {
          classification: 'Theropod',
          config: { biz: 'baz', foo: 'bar' },
          name: 'Velociraptor',
          status: 'contained',
        },
        updated_at: '2024-05-22T12:00:00Z',
      },
      recipient: {
        __typename: 'User',
        avatar: null,
        created_at: null,
        email: 'jane@ingen.net',
        id: 'jane',
        name: 'Jane Doe',
        phone_number: null,
        timezone: null,
        updated_at: '2024-05-22T12:00:00Z',
      },
      updated_at: '2021-01-01T00:00:00Z',
    },
  ],
  title: 'SubscriptionsResponse',
  description: 'A response containing a list of subscriptions.',
})

export const ListObjectPreferenceSetsResponseSchema = t.Array(PreferenceSetSchema, {
  example: [
    {
      categories: { marketing: false, transactional: { channel_types: { email: false } } },
      channel_types: {
        email: true,
        push: false,
        sms: {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
      },
      commercial_subscribed: true,
      id: 'default',
      workflows: null,
    },
  ],
  title: 'ListObjectPreferenceSetsResponse',
  description: 'A list of preference sets for the object',
})

export const MessageDeliveryLogResponseSchema = t.Object(
  {
    body: t.Optional(
      t.Union([t.String(), t.Object({})], {
        description: 'The body content that was received with the response.',
      }),
    ),
    headers: t.Optional(
      t.Union([
        t.Object({}, { description: 'The headers that were received with the response.' }),
        t.Null(),
      ]),
    ),
    status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 200,
        description: 'The HTTP status code of the response.',
      }),
    ),
  },
  {
    example: {
      body: { success: true },
      headers: { 'Content-Type': 'application/json' },
      status: 200,
    },
    title: 'MessageDeliveryLogResponse',
    description: 'A message delivery log response.',
  },
)

export const ChannelsForMsTeamsProviderResponseSchema = t.Object(
  {
    ms_teams_channels: t.Array(
      t.Object({
        createdDateTime: t.Optional(
          t.String({ description: 'Microsoft Teams channel created date and time.' }),
        ),
        description: t.Optional(
          t.Union([t.String({ description: 'Microsoft Teams channel description.' }), t.Null()]),
        ),
        displayName: t.String({ description: 'Microsoft Teams channel name.' }),
        id: t.String({ description: 'Microsoft Teams channel ID.' }),
        isArchived: t.Optional(
          t.Boolean({ description: 'Whether the Microsoft Teams channel is archived.' }),
        ),
        membershipType: t.Optional(
          t.String({ description: 'Microsoft Teams channel membership type.' }),
        ),
      }),
      { description: 'List of Microsoft Teams channels.' },
    ),
  },
  {
    example: { ms_teams_channels: [{ displayName: 'General', id: 'channel-id-1' }] },
    title: 'ChannelsForMsTeamsProviderResponse',
    description:
      'The response from a Microsoft Teams provider request, containing a list of channels.',
  },
)

export const MessageDeliveryLogRequestSchema = t.Object(
  {
    body: t.Optional(
      t.Union([t.String(), t.Object({})], {
        description: 'The body content that was sent with the request.',
      }),
    ),
    headers: t.Optional(
      t.Union([
        t.Object({}, { description: 'The headers that were sent with the request.' }),
        t.Null(),
      ]),
    ),
    host: t.Optional(
      t.String({ example: 'localhost', description: 'The host to which the request was sent.' }),
    ),
    method: t.Optional(
      t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'], {
        example: 'GET',
        description: 'The HTTP method used for the request.',
        default: undefined,
      }),
    ),
    path: t.Optional(
      t.String({ example: '/', description: 'The path of the URL that was requested.' }),
    ),
    query: t.Optional(
      t.Union([
        t.String({
          example: '?foo=bar',
          description: 'The query string of the URL that was requested.',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      body: { html_content: '<html></html>' },
      headers: { 'Content-Type': 'application/json' },
      host: 'localhost',
      method: 'GET',
      path: '/',
      query: '?foo=bar',
    },
    title: 'MessageDeliveryLogRequest',
    description: 'A message delivery log request.',
  },
)

export const MessageDeliveryLogSchema = t.Object(
  {
    __typename: t.String({
      example: 'MessageDeliveryLog',
      description: 'The typename of the schema.',
    }),
    environment_id: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description: 'The ID of the environment in which the message delivery occurred.',
    }),
    id: t.String({
      example: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      description: 'The unique identifier for the message delivery log.',
    }),
    inserted_at: t.String({
      example: '2021-01-01T00:00:00Z',
      description: 'Timestamp when the message delivery log was created.',
    }),
    request: MessageDeliveryLogRequestSchema,
    response: MessageDeliveryLogResponseSchema,
    service_name: t.String({
      example: 'Postmark',
      description: 'The name of the service that processed the delivery.',
    }),
  },
  {
    example: {
      __typename: 'MessageDeliveryLog',
      environment_id: '123e4567-e89b-12d3-a456-426614174000',
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2021-01-01T00:00:00Z',
      request: {
        body: { html_content: '<html></html>' },
        headers: { 'Content-Type': 'application/json' },
        host: 'localhost',
        method: 'GET',
        path: '/',
        query: '?foo=bar',
      },
      response: {
        body: { success: true },
        headers: { 'Content-Type': 'application/json' },
        status: 200,
      },
      service_name: 'Postmark',
    },
    title: 'MessageDeliveryLog',
    description:
      'A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned.',
  },
)

export const ListMessageDeliveryLogsResponseSchema = t.Object(
  {
    items: t.Array(MessageDeliveryLogSchema, {
      description:
        'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
    }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      items: [
        {
          __typename: 'MessageDeliveryLog',
          environment_id: '123e4567-e89b-12d3-a456-426614174000',
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2021-01-01T00:00:00Z',
          request: {
            body: { html_content: '<html></html>' },
            headers: { 'Content-Type': 'application/json' },
            host: 'localhost',
            method: 'GET',
            path: '/',
            query: '?foo=bar',
          },
          response: {
            body: { success: true },
            headers: { 'Content-Type': 'application/json' },
            status: 200,
          },
          service_name: 'Postmark',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListMessageDeliveryLogsResponse',
    description: 'A message delivery log response.',
  },
)

export const PushChannelDataFullSchema = t.Object(
  {
    devices: t.Array(
      t.Object({
        locale: t.Optional(
          t.Union([
            t.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            t.Null(),
          ]),
        ),
        timezone: t.Optional(
          t.Union([
            t.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            t.Null(),
          ]),
        ),
        token: t.String({ description: 'The device token to send the push notification to.' }),
      }),
      {
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      },
    ),
    tokens: t.Array(
      t.String({ description: 'The device token to send the push notification to.' }),
      { description: 'A list of push channel tokens.' },
    ),
  },
  {
    example: {
      devices: [{ locale: 'en-US', timezone: null, token: 'push_token_1' }],
      tokens: ['push_token_1', 'push_token_2'],
    },
    title: 'PushChannelDataFull',
    description: 'Push channel data.',
  },
)

export const NotifyRequestSchema = t.Object(
  {
    actor: RecipientReferenceSchema,
    cancellation_key: t.Optional(
      t.Union([
        t.String({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        }),
        t.Null(),
      ]),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
          },
        ),
        t.Null(),
      ]),
    ),
    name: t.String({ description: 'The key of the workflow to trigger.' }),
    recipients: t.Array(RecipientReferenceSchema, { description: 'A list of recipients.' }),
  },
  {
    example: {
      actor: 'user_123',
      cancellation_key: 'comment_123',
      data: {
        comment: 'Great work on this feature!',
        url: 'https://example.com/projects/123/comments/456',
      },
      name: 'new-comment',
      recipients: ['user_456', { collection: 'projects', id: 'project_789' }],
    },
    title: 'Notify Request',
    description: 'A request to trigger a notification workflow.',
  },
)

export const MsTeamsAuthCheckResponseSchema = t.Object(
  {
    connection: t.Object(
      {
        ms_teams_tenant_id: t.Optional(
          t.Union([
            t.String({ description: 'The Microsoft Teams tenant ID for the connected tenant.' }),
            t.Null(),
          ]),
        ),
        ok: t.Boolean({ description: 'Whether the Microsoft Teams connection is valid.' }),
        reason: t.Optional(
          t.Union([
            t.String({
              description: 'The reason for the Microsoft Teams connection if it is not valid.',
            }),
            t.Null(),
          ]),
        ),
      },
      { description: 'A Microsoft Teams connection object.' },
    ),
  },
  {
    example: { connection: { ms_teams_tenant_id: 'a Microsoft Teams tenant ID', ok: true } },
    title: 'MsTeamsAuthCheckResponse',
    description: 'The response from a Microsoft Teams auth check request.',
  },
)

export const SlackAuthCheckResponseSchema = t.Object(
  {
    connection: t.Object(
      {
        ok: t.Boolean({ description: 'Whether the Slack connection is valid.' }),
        reason: t.Optional(
          t.Union([
            t.String({ description: 'The reason for the Slack connection if it is not valid.' }),
            t.Null(),
          ]),
        ),
      },
      { description: 'A Slack connection object.' },
    ),
  },
  {
    example: { connection: { ok: true } },
    title: 'SlackAuthCheckResponse',
    description: 'The response from a Slack auth check request.',
  },
)

export const IdentifyUserRequestSchema = t.Object(
  {
    avatar: t.Optional(
      t.Union([t.String({ description: 'A URL for the avatar of the user.' }), t.Null()]),
    ),
    channel_data: t.Optional(t.Union([InlineChannelDataRequestSchema, t.Null()])),
    created_at: t.Optional(
      t.Union([
        t.Date({ description: 'The creation date of the user from your system.' }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([t.String({ description: 'The primary email address for the user.' }), t.Null()]),
    ),
    locale: t.Optional(
      t.Union([
        t.String({
          description:
            'The locale of the user. Used for [message localization](/concepts/translations).',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'Display name of the user.' }), t.Null()])),
    phone_number: t.Optional(
      t.Union([
        t.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        t.Null(),
      ]),
    ),
    preferences: t.Optional(t.Union([InlinePreferenceSetRequestSchema, t.Null()])),
    timezone: t.Optional(
      t.Union([
        t.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    example: {
      channel_data: { '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_123'] } },
      email: 'ian.malcolm@chaos.theory',
      name: 'Dr. Ian Malcolm',
      preferences: {
        default: {
          channel_types: { email: true },
          workflows: { 'dinosaurs-loose': { channel_types: { email: true } } },
        },
      },
      timezone: 'America/New_York',
    },
    title: 'IdentifyUserRequest',
    description:
      "A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user.",
  },
)

export const SetTenantResponseSchema = TenantSchema

export const WorkflowRecipientRunSchema = t.Object(
  {
    __typename: t.String({
      example: 'WorkflowRecipientRun',
      description: 'The typename of the schema.',
    }),
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, t.Unknown()], {
        description: 'The actor who triggered the workflow recipient run.',
      }),
    ),
    error_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of errors encountered during the workflow recipient run.',
      }),
    ),
    id: t.String({
      format: 'uuid',
      description: 'The unique identifier for the workflow recipient run (per-recipient).',
    }),
    inserted_at: t.Date({
      example: '2025-01-01T00:00:00Z',
      description: 'Timestamp when the resource was created.',
    }),
    recipient: RecipientReferenceSchema,
    status: t.UnionEnum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'], {
      example: 'completed',
      description:
        'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
      default: undefined,
    }),
    tenant: t.Optional(
      t.Union([
        t.String({
          example: 'tenant_abc',
          description: 'The tenant associated with the workflow recipient run.',
        }),
        t.Null(),
      ]),
    ),
    trigger_source: WorkflowRecipientRunTriggerSourceSchema,
    updated_at: t.Date({
      example: '2025-01-01T00:05:00Z',
      description: 'The timestamp when the resource was last updated.',
    }),
    workflow: t.String({
      example: 'comment-created',
      description: 'The key of the workflow that was executed.',
    }),
    workflow_run_id: t.String({
      format: 'uuid',
      description:
        'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
    }),
  },
  {
    example: {
      __typename: 'WorkflowRecipientRun',
      actor: 'user_456',
      error_count: 0,
      id: '550e8400-e29b-41d4-a716-446655440000',
      inserted_at: '2025-01-01T00:00:00Z',
      recipient: 'user_123',
      status: 'completed',
      tenant: 'tenant_abc',
      trigger_source: { cancellation_key: 'comment-123-user-456', type: 'api' },
      updated_at: '2025-01-01T00:05:00Z',
      workflow: 'comment-created',
      workflow_run_id: '660e8400-e29b-41d4-a716-446655440000',
    },
    title: 'WorkflowRecipientRun',
    description:
      'A workflow recipient run represents an individual execution of a workflow for a specific recipient.',
  },
)

export const ListWorkflowRecipientRunsResponseSchema = t.Object(
  {
    items: t.Array(WorkflowRecipientRunSchema, {
      description: 'A list of workflow recipient runs.',
    }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      items: [
        {
          __typename: 'WorkflowRecipientRun',
          actor: 'user_456',
          error_count: 0,
          id: '550e8400-e29b-41d4-a716-446655440000',
          inserted_at: '2025-01-01T00:00:00Z',
          recipient: 'user_123',
          status: 'completed',
          tenant: 'tenant_abc',
          trigger_source: { cancellation_key: 'comment-123-user-456', type: 'api' },
          updated_at: '2025-01-01T00:05:00Z',
          workflow: 'comment-created',
          workflow_run_id: '660e8400-e29b-41d4-a716-446655440000',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListWorkflowRecipientRunsResponse',
    description: 'A paginated list of workflow recipient runs.',
  },
)

export const PreferenceSetWorkflowsSchema = t.Record(
  t.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    example: { 'dinosaurs-loose': { channel_types: { email: false } } },
    title: 'PreferenceSetWorkflows',
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  },
)

export const ListSubscriptionsResponseSchema = t.Object(
  {
    entries: t.Array(SubscriptionSchema, { description: 'A list of subscriptions.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      entries: [
        {
          __typename: 'Subscription',
          inserted_at: '2021-01-01T00:00:00Z',
          object: {
            __typename: 'Object',
            collection: 'assets',
            created_at: null,
            id: 'specimen_25',
            properties: {
              classification: 'Theropod',
              config: { biz: 'baz', foo: 'bar' },
              name: 'Velociraptor',
              status: 'contained',
            },
            updated_at: '2024-05-22T12:00:00Z',
          },
          recipient: {
            __typename: 'User',
            avatar: null,
            created_at: null,
            email: 'jane@ingen.net',
            id: 'jane',
            name: 'Jane Doe',
            phone_number: null,
            timezone: null,
            updated_at: '2024-05-22T12:00:00Z',
          },
          updated_at: '2021-01-01T00:00:00Z',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListSubscriptionsResponse',
    description: 'A response containing a list of subscriptions.',
  },
)

export const SuccessResponseSchema = t.Object(
  { ok: t.Optional(t.String({ example: 'ok', description: 'OK response.' })) },
  {
    example: { ok: 'ok' },
    title: 'SuccessResponse',
    description: 'A response indicating the operation was successful.',
  },
)

export const UserRecipientSchema = t.String({
  example: 'user_123',
  title: 'UserRecipient',
  description: 'The ID of the user which is used as the reference for the recipient.',
})

export const ListActivitiesResponseSchema = t.Object(
  {
    items: t.Array(ActivitySchema, { description: 'A list of activities.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      items: [
        {
          __typename: 'Activity',
          actor: null,
          data: { foo: 'bar' },
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2024-01-01T00:00:00Z',
          recipient: {
            __typename: 'User',
            avatar: null,
            created_at: null,
            email: 'jane@ingen.net',
            id: 'jane',
            name: 'Jane Doe',
            phone_number: null,
            timezone: null,
            updated_at: '2024-05-22T12:00:00Z',
          },
          updated_at: '2024-01-01T00:00:00Z',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListActivitiesResponse',
    description:
      'Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity.',
  },
)

export const UpdateSchedulesRequestSchema = t.Object(
  {
    actor: t.Optional(
      t.Union([RecipientReferenceSchema, t.Unknown()], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: t.Optional(
      t.Union([
        t.Object(
          {},
          {
            description:
              'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
          },
        ),
        t.Null(),
      ]),
    ),
    ending_at: t.Optional(
      t.Union([t.Date({ description: 'The ending date and time for the schedule.' }), t.Null()]),
    ),
    repeats: t.Optional(
      t.Array(ScheduleRepeatRuleSchema, { description: 'The repeat rule for the schedule.' }),
    ),
    schedule_ids: t.Array(
      t.String({ format: 'uuid', description: 'Unique identifier for the schedule.' }),
      { description: 'A list of schedule IDs.' },
    ),
    scheduled_at: t.Optional(
      t.Union([t.Date({ description: 'The starting date and time for the schedule.' }), t.Null()]),
    ),
    tenant: t.Optional(
      t.Union([InlineTenantRequestSchema, t.Unknown()], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
  },
  {
    example: {
      actor: null,
      data: { key: 'value' },
      ending_at: null,
      repeats: [
        {
          __typename: 'ScheduleRepeat',
          day_of_month: null,
          days: ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'],
          frequency: 'daily',
          hours: null,
          interval: 1,
          minutes: null,
        },
      ],
      schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'],
      scheduled_at: null,
      tenant: 'acme_corp',
    },
    title: 'UpdateSchedulesRequest',
    description: 'A request to update a schedule.',
  },
)

export const ListMessageEventsResponseSchema = t.Object(
  {
    items: t.Array(MessageEventSchema, { description: 'A list of message events.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      items: [
        {
          __typename: 'MessageEvent',
          data: null,
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2021-01-01T00:00:00Z',
          recipient: 'user_123',
          type: 'message.sent',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListMessageEventsResponse',
    description:
      'Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message.',
  },
)

export const BulkDeleteSubscriptionsRequestSchema = t.Object(
  {
    subscriptions: t.Array(
      t.Object(
        {
          id: t.String({ description: 'Unique identifier for the object.' }),
          recipients: t.Array(RecipientReferenceSchema, {
            description:
              'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
          }),
        },
        {
          description: 'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
        },
      ),
      { description: 'A nested list of subscriptions.' },
    ),
  },
  {
    example: {
      subscriptions: [
        {
          id: 'subscribed-to-object-1',
          recipients: [{ collection: 'projects', id: 'subscriber-project-1' }, 'subscriber-user-1'],
        },
        { id: 'subscribed-to-object-2', recipients: ['subscriber-user-2'] },
      ],
    },
    title: 'BulkDeleteSubscriptionsRequest',
    description:
      'A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  },
)

export const AddAudienceMembersRequestSchema = t.Object(
  {
    members: t.Array(AudienceMemberRequestSchema, {
      description:
        'A list of audience members to add. You can add up to 1,000 members per request.',
    }),
  },
  {
    example: {
      members: [
        {
          tenant: 'ingen_isla_nublar',
          user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
        },
      ],
    },
    title: 'AddAudienceMembersRequest',
    description: 'A request to add a list of audience members.',
  },
)

export const TriggerWorkflowResponseSchema = t.Object(
  {
    workflow_run_id: t.String({
      format: 'uuid',
      example: '123e4567-e89b-12d3-a456-426614174000',
      description:
        'This value allows you to track individual messages associated with this trigger request.',
    }),
  },
  {
    example: { workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' },
    title: 'TriggerWorkflowResponse',
    description: 'The response from triggering a workflow.',
  },
)

export const UpsertSubscriptionsRequestSchema = t.Object(
  {
    properties: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'The custom properties associated with the subscription relationship.' },
        ),
        t.Null(),
      ]),
    ),
    recipients: t.Array(RecipientRequestSchema, {
      description:
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    }),
  },
  {
    example: { properties: { key: 'value' }, recipients: ['user_1', 'user_2'] },
    title: 'UpsertSubscriptionsRequest',
    description: 'A request to upsert subscriptions for a set of recipients.',
  },
)

export const GuideResetRequestSchema = t.Object(
  {
    guide_key: t.String({ description: 'The key of the guide.' }),
    tenant: t.Optional(t.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    example: { guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' },
    title: 'GuideResetRequest',
    description: "A request to reset a guide's engagement state.",
  },
)

export const BatchMessagesStatusRequestSchema = t.Object(
  {
    message_ids: t.Array(t.String({ description: 'The message ID to update the status of.' }), {
      description: 'The message IDs to update the status of.',
    }),
  },
  {
    example: { message_ids: ['2w3YUpTTOxuDvZFji8OMsKrG176', '2w3YVRbPXMIh8Zq6oBFcVDA5xes'] },
    title: 'BatchMessagesStatusRequest',
    description: 'Request to update the status of multiple messages in batch.',
  },
)

export const ListTenantsResponseSchema = t.Object(
  {
    entries: t.Array(TenantSchema, { description: 'A list of tenants.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      entries: [
        {
          __typename: 'Tenant',
          id: 'tenant_jp123',
          name: 'Jurassic Park',
          settings: {
            branding: {
              dark_icon_url: 'https://example.com/trex_silhouette_icon_dark.png',
              dark_logo_url: 'https://example.com/amber_fossil_logo_dark.png',
              dark_primary_color: '#FFFFFF',
              dark_primary_color_contrast: '#000000',
              icon_url: 'https://example.com/trex_silhouette_icon.png',
              logo_url: 'https://example.com/amber_fossil_logo.png',
              primary_color: '#DF1A22',
              primary_color_contrast: '#FFDE00',
            },
            preference_set: {
              categories: { safety: { channel_types: { email: true, push: true } } },
              channel_types: { email: true, in_app_feed: true, push: true },
              id: 'default',
              workflows: { park_alert: { channel_types: { email: true, push: true } } },
            },
          },
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListTenantsResponse',
    description: 'A response containing a list of tenants.',
  },
)

export const CancelRequestSchema = t.Object(
  {
    cancellation_key: t.String({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
    name: t.String({ description: 'The key of the workflow to cancel.' }),
    recipients: t.Optional(
      t.Array(RecipientReferenceSchema, {
        description:
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
      }),
    ),
  },
  {
    example: { cancellation_key: 'comment_123', name: 'new-comment', recipients: ['user_456'] },
    title: 'Cancel Request',
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  },
)

export const WorkflowRecipientRunDetailSchema = t.Intersect(
  [
    WorkflowRecipientRunSchema,
    t.Object({
      events: t.Array(WorkflowRecipientRunEventSchema, {
        description: 'A list of events that occurred during the workflow recipient run.',
      }),
    }),
  ],
  {
    example: {
      __typename: 'WorkflowRecipientRun',
      actor: 'user_456',
      error_count: 0,
      events: [
        {
          __typename: 'WorkflowRecipientRunEvent',
          attempt: 1,
          data: { channel_type: 'email', message_id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe' },
          event: 'message_enqueued',
          id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
          inserted_at: '2025-01-01T00:00:00Z',
          status: 'ok',
          step_ref: 'email_step_1',
          step_type: 'channel',
        },
      ],
      id: '550e8400-e29b-41d4-a716-446655440000',
      inserted_at: '2025-01-01T00:00:00Z',
      recipient: 'user_123',
      status: 'completed',
      tenant: 'tenant_abc',
      trigger_source: { cancellation_key: 'comment-123-user-456', type: 'api' },
      updated_at: '2025-01-01T00:05:00Z',
      workflow: 'comment-created',
      workflow_run_id: '660e8400-e29b-41d4-a716-446655440000',
    },
    title: 'WorkflowRecipientRunDetail',
    description: 'A single workflow recipient run with its events.',
  },
)

export const GuideSeenRequestSchema = t.Object(
  {
    channel_id: t.String({ format: 'uuid', description: 'The unique identifier for the channel.' }),
    content: t.Object({}, { description: 'The content of the guide.' }),
    data: t.Optional(t.Object({}, { description: 'The data of the guide.' })),
    guide_id: t.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: t.String({ description: 'The key of the guide.' }),
    guide_step_ref: t.String({ description: 'The step reference of the guide.' }),
    tenant: t.Optional(t.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    example: {
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      content: {
        body: "Limited spots available for today's behind-the-scenes DNA extraction demonstration.",
        title: 'DNA Lab Tour Available',
      },
      data: { next_time: '14:30', spots_left: 8, tour_id: 'dna_lab_tour' },
      guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
      guide_key: 'tour_notification',
      guide_step_ref: 'lab_tours',
      tenant: 'ingen_isla_nublar',
    },
    title: 'GuideSeenRequest',
    description: 'A request to mark a guide as seen.',
  },
)

export const ListAudienceMembersResponseSchema = t.Object(
  {
    entries: t.Array(AudienceMemberSchema, { description: 'A list of audience members.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      entries: [
        {
          __typename: 'AudienceMember',
          added_at: '1993-06-10T14:30:00Z',
          tenant: 'ingen_isla_nublar',
          user: {
            __typename: 'User',
            created_at: null,
            email: 'alan.grant@dig.site.mt',
            id: 'dr_grant',
            name: 'Dr. Alan Grant',
            updated_at: '1993-06-09T08:15:00Z',
          },
          user_id: 'dr_grant',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListAudienceMembersResponse',
    description: 'A paginated list of audience members.',
  },
)

export const BulkSetObjectRequestSchema = t.Object(
  {
    channel_data: t.Optional(
      t.Union([InlineChannelDataRequestSchema, t.Unknown()], {
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      }),
    ),
    created_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the resource was created.' }), t.Null()]),
    ),
    id: t.String({ description: 'Unique identifier for the object.' }),
    name: t.Optional(
      t.Union([t.String({ description: 'An optional name for the object.' }), t.Null()]),
    ),
    preferences: t.Optional(
      t.Union([InlinePreferenceSetRequestSchema, t.Unknown()], {
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      }),
    ),
  },
  {
    example: { id: 'project_1', name: 'My project' },
    title: 'BulkSetObjectRequest',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  },
)

export const BulkPreferenceSetRequestSchema = t.Object(
  {
    categories: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: { marketing: { channel_types: { email: false } }, transactional: true },
            title: 'PreferenceSetRequestCategories',
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: t.Optional(
      t.Union([PreferenceSetChannelTypesSchema, t.Unknown()], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: t.Optional(
      t.Union([PreferenceSetChannelsSchema, t.Unknown()], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: t.Optional(
      t.Union([t.Boolean(), PreferenceSetCommercialSubscribedSettingSchema, t.Unknown()], {
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      }),
    ),
    id: t.Optional(
      t.String({
        example: 'default',
        description:
          'Identifier for the preference set to update. Can be `default` or a tenant ID.',
      }),
    ),
    workflows: t.Optional(
      t.Union(
        [
          t.Record(t.String(), PreferenceSetWorkflowCategorySettingSchema, {
            example: {
              'dinosaurs-loose': { channel_types: { email: false, sms: true } },
              'welcome-sequence': true,
            },
            title: 'PreferenceSetRequestWorkflows',
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
          }),
          t.Unknown(),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    example: {
      categories: { marketing: false, transactional: { channel_types: { email: false } } },
      channel_types: { email: true },
      channels: {
        '2f641633-95d3-4555-9222-9f1eb7888a80': {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
        'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
      },
      commercial_subscribed: true,
      id: 'default',
      workflows: { 'dinosaurs-loose': { channel_types: { email: false } } },
    },
    title: 'BulkPreferenceSetRequest',
    description:
      'A preference set to apply in a bulk operation. Always replaces existing preferences for the specified set.',
  },
)

export const BulkSetUserPreferencesRequestSchema = t.Object(
  {
    preferences: BulkPreferenceSetRequestSchema,
    user_ids: t.Array(t.String({ description: 'The unique identifier of the user.' }), {
      description: 'A list of user IDs.',
    }),
  },
  {
    example: {
      preferences: {
        categories: { marketing: false, transactional: { channel_types: { email: false } } },
        channel_types: { email: true },
        channels: {
          '2f641633-95d3-4555-9222-9f1eb7888a80': {
            conditions: [
              { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
            ],
          },
          'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
        },
        commercial_subscribed: true,
        id: 'default',
        workflows: { 'dinosaurs-loose': { channel_types: { email: false } } },
      },
      user_ids: ['user_1', 'user_2'],
    },
    title: 'BulkSetUserPreferencesRequest',
    description: 'A request to set preferences for a set of users in bulk.',
  },
)

export const BulkSetTenantsRequestSchema = t.Object(
  { tenants: t.Array(InlineTenantRequestSchema, { description: 'The tenants to be upserted.' }) },
  {
    example: { tenants: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] },
    title: 'BulkSetTenantsRequest',
    description: 'A request to set tenants in bulk.',
  },
)

export const PreferenceSetRequestWorkflowsSchema = t.Record(
  t.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    example: {
      'dinosaurs-loose': { channel_types: { email: false, sms: true } },
      'welcome-sequence': true,
    },
    title: 'PreferenceSetRequestWorkflows',
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  },
)

export const UserReferenceSchema = t.String({
  example: 'user_123',
  title: 'UserReference',
  description: 'The ID of the user which is used as the reference for the recipient.',
})

export const ChannelDataRequestSchema = t.Object(
  {
    data: t.Union(
      [
        PushChannelDataTokensOnlySchema,
        PushChannelDataDevicesOnlySchema,
        AWSSNSPushChannelDataTargetARNsOnlySchema,
        AWSSNSPushChannelDataDevicesOnlySchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ],
      { description: 'Channel data for a given channel type.' },
    ),
  },
  {
    example: { data: { tokens: ['push_token_1'] } },
    title: 'ChannelDataRequest',
    description: 'A request to set channel data for a type of channel.',
  },
)

export const GuideUnarchivedRequestSchema = t.Object(
  {
    guide_key: t.String({ description: 'The key of the guide.' }),
    tenant: t.Optional(t.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    example: { guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' },
    title: 'GuideUnarchivedRequest',
    description: 'A request to mark a guide as unarchived.',
  },
)

export const ListObjectsResponseSchema = t.Object(
  {
    entries: t.Array(ObjectSchema, { description: 'A list of objects.' }),
    page_info: PageInfoSchema,
  },
  {
    example: {
      entries: [
        {
          __typename: 'Object',
          collection: 'assets',
          created_at: null,
          id: 'specimen_25',
          properties: {
            classification: 'Theropod',
            config: { biz: 'baz', foo: 'bar' },
            name: 'Velociraptor',
            status: 'contained',
          },
          updated_at: '2024-05-22T12:00:00Z',
        },
      ],
      page_info: { __typename: 'PageInfo', after: null, before: null, page_size: 25 },
    },
    title: 'ListObjectsResponse',
    description: 'A paginated list of objects in a collection.',
  },
)

export const BulkOperationSchema = t.Object(
  {
    __typename: t.String({ example: 'BulkOperation', description: 'The typename of the schema.' }),
    completed_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp when the bulk operation was completed.' }),
        t.Null(),
      ]),
    ),
    error_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description: 'The number of failed operations.',
      }),
    ),
    error_items: t.Optional(
      t.Array(
        t.Object({
          collection: t.Optional(
            t.Union([
              t.String({ description: 'The collection this object belongs to.' }),
              t.Null(),
            ]),
          ),
          id: t.String({ description: 'Unique identifier for the object.' }),
        }),
        { description: 'A list of items that failed to be processed.' },
      ),
    ),
    estimated_total_rows: t.Integer({
      maximum: 9007199254740991,
      example: 1000,
      description: 'The estimated total number of rows to process.',
    }),
    failed_at: t.Optional(
      t.Union([t.Date({ description: 'Timestamp when the bulk operation failed.' }), t.Null()]),
    ),
    id: t.String({ format: 'uuid', description: 'Unique identifier for the bulk operation.' }),
    inserted_at: t.Date({ description: 'Timestamp when the resource was created.' }),
    name: t.String({
      example: 'Bulk operation name',
      description: 'The name of the bulk operation.',
    }),
    processed_rows: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of rows processed so far.',
    }),
    progress_path: t.Optional(
      t.String({ format: 'uri', description: "The URI to the bulk operation's progress." }),
    ),
    started_at: t.Optional(
      t.Union([
        t.Date({ description: 'Timestamp when the bulk operation was started.' }),
        t.Null(),
      ]),
    ),
    status: t.UnionEnum(['queued', 'processing', 'completed', 'failed'], {
      example: 'queued',
      description: 'The status of the bulk operation.',
      default: undefined,
    }),
    success_count: t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The number of successful operations.',
    }),
    updated_at: t.Date({ description: 'The timestamp when the resource was last updated.' }),
  },
  {
    example: {
      __typename: 'BulkOperation',
      completed_at: null,
      error_count: 0,
      error_items: [],
      estimated_total_rows: 1000,
      failed_at: null,
      id: '123e4567-e89b-12d3-a456-426614174000',
      inserted_at: '2024-05-22T12:00:00Z',
      name: 'Bulk operation name',
      processed_rows: 0,
      progress_path:
        'https://api.switchboard.com/v1/bulk_operations/123e4567-e89b-12d3-a456-426614174000',
      started_at: null,
      status: 'processing',
      success_count: 0,
      updated_at: '2024-05-22T12:00:00Z',
    },
    title: 'BulkOperation',
    description: 'A bulk operation entity.',
  },
)

export const DeleteSubscriptionsRequestSchema = t.Object(
  {
    recipients: t.Array(RecipientReferenceSchema, {
      description:
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    }),
  },
  {
    example: { recipients: ['user_123'] },
    title: 'DeleteSubscriptionsRequest',
    description: 'A request to delete subscriptions for a set of recipients.',
  },
)

export const AWSSNSPushChannelDataFullSchema = t.Object(
  {
    devices: t.Array(
      t.Object({
        locale: t.Optional(
          t.Union([
            t.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            t.Null(),
          ]),
        ),
        target_arn: t.String({
          description:
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        }),
        timezone: t.Optional(
          t.Union([
            t.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            t.Null(),
          ]),
        ),
      }),
      {
        description:
          'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      },
    ),
    target_arns: t.Array(
      t.String({
        description:
          'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
      {
        description:
          'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      },
    ),
  },
  {
    example: {
      devices: [
        {
          locale: 'en-US',
          target_arn:
            'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
          timezone: 'America/Los_Angeles',
        },
      ],
      target_arns: [
        'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
      ],
    },
    title: 'AWSSNSPushChannelDataFull',
    description: 'AWS SNS push channel data.',
  },
)

export const ChannelDataSchema = t.Object(
  {
    __typename: t.String({ example: 'ChannelData', description: 'The typename of the schema.' }),
    channel_id: t.String({ format: 'uuid', description: 'The unique identifier for the channel.' }),
    data: t.Union(
      [
        PushChannelDataFullSchema,
        AWSSNSPushChannelDataFullSchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ],
      { description: 'Channel data for a given channel type.' },
    ),
    provider: t.Optional(
      t.UnionEnum(
        [
          'push_fcm',
          'push_apns',
          'push_aws_sns',
          'push_expo',
          'push_one_signal',
          'chat_slack',
          'chat_ms_teams',
          'chat_discord',
          'http_knock_webhook',
        ],
        { example: 'push_fcm', description: 'The type of provider.', default: undefined },
      ),
    ),
  },
  {
    example: {
      __typename: 'ChannelData',
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      data: {
        devices: [{ locale: null, timezone: null, token: 'device_1' }],
        tokens: ['push_token_1'],
      },
    },
    title: 'ChannelData',
    description: 'Channel data for a given channel type.',
  },
)

export const BulkDeleteObjectsRequestSchema = t.Object(
  { object_ids: t.Array(t.String(), { description: 'List of object IDs to delete.' }) },
  {
    example: { object_ids: ['obj_123', 'obj_456', 'obj_789'] },
    title: 'BulkDeleteObjectsRequest',
    description: 'Request body for bulk deleting objects.',
  },
)

export const BatchMessagesInteractedRequestSchema = t.Object(
  {
    message_ids: t.Array(t.String(), {
      description: 'The message IDs to batch mark as interacted with.',
    }),
    metadata: t.Optional(
      t.Union([
        t.Object({}, { example: { key: 'value' }, description: 'Metadata about the interaction.' }),
        t.Null(),
      ]),
    ),
  },
  {
    example: { message_ids: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'], metadata: { key: 'value' } },
    title: 'BatchMessagesInteractedRequest',
    description: 'A request to batch mark messages as interacted with.',
  },
)

export const BulkSetObjectsRequestSchema = t.Object(
  { objects: t.Array(BulkSetObjectRequestSchema, { description: 'A list of objects.' }) },
  {
    example: { objects: [{ id: 'project_1', name: 'My project' }] },
    title: 'BulkSetObjectsRequest',
    description: 'A request to set objects in bulk.',
  },
)
