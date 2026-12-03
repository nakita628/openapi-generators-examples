import { Type, type Static } from 'typebox'

export const UserSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['User'] }),
    avatar: Type.Optional(
      Type.Union([Type.String({ description: 'A URL for the avatar of the user.' }), Type.Null()]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The creation date of the user from your system.',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'The primary email address for the user.' }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name of the user.' }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        Type.Null(),
      ]),
    ),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
    }),
  },
  {
    ref: 'User',
    description:
      'A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier.',
    examples: [
      {
        __typename: 'User',
        created_at: null,
        email: 'ian.malcolm@chaos.theory',
        id: 'user_id',
        name: 'Dr. Ian Malcolm',
        updated_at: '2024-05-22T12:00:00Z',
      },
    ],
  },
)

export type User = Static<typeof UserSchema>

export const ObjectSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['Object'] }),
    collection: Type.String({ description: 'The collection this object belongs to.' }),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the resource was created.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'Unique identifier for the object.' }),
    properties: Type.Optional(
      Type.Any({ description: 'The custom properties associated with the object.' }),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
    }),
  },
  {
    ref: 'Object',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
    examples: [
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
  },
)

export type Object = Static<typeof ObjectSchema>

export const RecipientSchema = Type.Union([UserSchema, ObjectSchema], {
  ref: 'Recipient',
  description: 'A recipient of a notification, which is either a user or an object.',
  examples: [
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
})

export type Recipient = Static<typeof RecipientSchema>

export const ActivitySchema = Type.Object(
  {
    __typename: Type.Optional(
      Type.String({ description: 'The typename of the schema.', examples: ['Activity'] }),
    ),
    actor: Type.Optional(
      Type.Union([RecipientSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'The actor who performed the activity.',
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The workflow trigger `data` payload associated with the activity.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.Optional(
      Type.String({
        description: 'Unique identifier for the activity.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      }),
    ),
    inserted_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Timestamp when the activity was created.' }),
    ),
    recipient: Type.Optional(RecipientSchema),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp when the activity was last updated.',
      }),
    ),
  },
  {
    ref: 'Activity',
    description:
      'An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity.',
    examples: [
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
  },
)

export type Activity = Static<typeof ActivitySchema>

export const MessageInAppFeedContentBlockSchema = Type.Object(
  {
    content: Type.String({ description: 'The content of the block in a message in an app feed.' }),
    name: Type.String({ description: 'The name of the block in a message in an app feed.' }),
    rendered: Type.String({ description: 'The rendered HTML version of the content.' }),
    type: Type.Union([Type.Literal('markdown'), Type.Literal('text')], {
      description: 'The type of block in a message in an app feed.',
    }),
  },
  {
    ref: 'MessageInAppFeedContentBlock',
    description: 'A block in a message in an app feed.',
    examples: [
      {
        content: 'This is a message in an app feed',
        name: 'body',
        rendered: '<p>This is a message in an app feed</p>',
        type: 'markdown',
      },
    ],
  },
)

export type MessageInAppFeedContentBlock = Static<typeof MessageInAppFeedContentBlockSchema>

export const MessageInAppFeedButtonSetBlockSchema = Type.Object(
  {
    buttons: Type.Array(
      Type.Object(
        {
          action: Type.String({ description: 'The action to take when the button is clicked.' }),
          label: Type.String({ description: 'The label of the button.' }),
          name: Type.String({ description: 'The name of the button.' }),
        },
        { description: 'A button in an in app feed message.' },
      ),
      { description: 'A list of buttons in an in app feed message.' },
    ),
    name: Type.String({ description: 'The name of the button set in a message in an app feed.' }),
    type: Type.Literal('button_set', {
      description: 'The type of block in a message in an app feed.',
    }),
  },
  {
    ref: 'MessageInAppFeedButtonSetBlock',
    description: 'A button set block in a message in an app feed.',
    examples: [
      {
        buttons: [{ action: 'action_1', label: 'Action 1', name: 'primary' }],
        name: 'actions',
        type: 'button_set',
      },
    ],
  },
)

export type MessageInAppFeedButtonSetBlock = Static<typeof MessageInAppFeedButtonSetBlockSchema>

export const InAppFeedItemSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['FeedItem'] }),
    activities: Type.Array(ActivitySchema, {
      description: 'List of activities associated with this feed item.',
    }),
    actors: Type.Array(RecipientSchema, {
      description: 'List of actors associated with this feed item.',
    }),
    archived_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the feed item was archived.' }),
        Type.Null(),
      ]),
    ),
    blocks: Type.Array(
      Type.Union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema], {
        description: 'A content block for the feed, can be content or a button set.',
      }),
      { description: 'Content blocks that make up the feed item.' },
    ),
    clicked_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the feed item was clicked.' }),
        Type.Null(),
      ]),
    ),
    data: Type.Union([
      Type.Any({ description: 'Additional data associated with the feed item.' }),
      Type.Null(),
    ]),
    id: Type.String({
      description: 'Unique identifier for the feed.',
      examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
    }),
    inserted_at: Type.String({ description: 'Timestamp when the resource was created.' }),
    interacted_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the feed item was interacted with.' }),
        Type.Null(),
      ]),
    ),
    link_clicked_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when a link within the feed item was clicked.' }),
        Type.Null(),
      ]),
    ),
    read_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the feed item was marked as read.' }),
        Type.Null(),
      ]),
    ),
    seen_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the feed item was marked as seen.' }),
        Type.Null(),
      ]),
    ),
    source: Type.Object(
      {
        __typename: Type.String({
          description: 'The typename of the schema.',
          examples: ['Workflow'],
        }),
        categories: Type.Array(Type.String(), {
          description: 'Categories this workflow belongs to.',
        }),
        key: Type.String({ description: 'The key of the workflow.' }),
        version_id: Type.String({ format: 'uuid', description: 'The workflow version ID.' }),
      },
      { description: 'Source information for the feed item.' },
    ),
    tenant: Type.Union([
      Type.String({ description: 'Tenant ID that the feed item belongs to.' }),
      Type.Null(),
    ]),
    total_activities: Type.Integer({
      description: 'Total number of activities related to this feed item.',
      examples: [10],
    }),
    total_actors: Type.Integer({
      description: 'Total number of actors related to this feed item.',
      examples: [5],
    }),
    updated_at: Type.String({ description: 'The timestamp when the resource was last updated.' }),
  },
  {
    ref: 'InAppFeedItem',
    description: "An in-app feed message in a user's feed.",
    examples: [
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
  },
)

export type InAppFeedItem = Static<typeof InAppFeedItemSchema>

export const PageInfoSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['PageInfo'] }),
    after: Type.Optional(
      Type.Union([Type.String({ description: 'The cursor to fetch entries after.' }), Type.Null()]),
    ),
    before: Type.Optional(
      Type.Union([
        Type.String({ description: 'The cursor to fetch entries before.' }),
        Type.Null(),
      ]),
    ),
    page_size: Type.Integer({ description: 'The number of items per page (defaults to 50).' }),
  },
  {
    ref: 'PageInfo',
    description: 'Pagination information for a list of resources.',
    examples: [{ __typename: 'PageInfo', after: null, before: null, page_size: 25 }],
  },
)

export type PageInfo = Static<typeof PageInfoSchema>

export const UserInAppFeedResponseSchema = Type.Object(
  {
    entries: Type.Array(InAppFeedItemSchema, {
      description: "The list of feed items in the user's feed.",
    }),
    meta: Type.Object(
      {
        __typename: Type.String({
          description: 'The typename of the schema.',
          examples: ['FeedMetadata'],
        }),
        total_count: Type.Integer({
          description: "The total number of feed items in the user's feed.",
          examples: [100],
        }),
        unread_count: Type.Integer({
          description: "The number of unread feed items in the user's feed.",
          examples: [10],
        }),
        unseen_count: Type.Integer({
          description: "The number of unseen feed items in the user's feed.",
          examples: [5],
        }),
      },
      {
        description: "The metadata for the user's feed.",
        examples: [
          { __typename: 'FeedMetadata', total_count: 100, unread_count: 10, unseen_count: 5 },
        ],
      },
    ),
    page_info: PageInfoSchema,
    vars: Type.Any({ description: 'Additional variables for the feed item.' }),
  },
  {
    ref: 'UserInAppFeedResponse',
    description: 'A paginated list of feed items.',
    examples: [
      {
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
    ],
  },
)

export type UserInAppFeedResponse = Static<typeof UserInAppFeedResponseSchema>

export const ConditionSchema = Type.Object(
  {
    argument: Type.Union([
      Type.String({
        description: 'The argument value to compare against in the condition.',
        examples: ['some_property'],
      }),
      Type.Null(),
    ]),
    operator: Type.Union(
      [
        Type.Literal('equal_to'),
        Type.Literal('not_equal_to'),
        Type.Literal('greater_than'),
        Type.Literal('less_than'),
        Type.Literal('greater_than_or_equal_to'),
        Type.Literal('less_than_or_equal_to'),
        Type.Literal('contains'),
        Type.Literal('not_contains'),
        Type.Literal('empty'),
        Type.Literal('not_empty'),
        Type.Literal('exists'),
        Type.Literal('not_exists'),
        Type.Literal('contains_all'),
        Type.Literal('not_contains_all'),
        Type.Literal('is_timestamp'),
        Type.Literal('is_not_timestamp'),
        Type.Literal('is_timestamp_on_or_after'),
        Type.Literal('is_timestamp_before'),
        Type.Literal('is_timestamp_on_or_after_date'),
        Type.Literal('is_timestamp_before_date'),
        Type.Literal('is_timestamp_between'),
        Type.Literal('is_between'),
        Type.Literal('is_audience_member'),
        Type.Literal('is_not_audience_member'),
      ],
      { description: 'The operator to use in the condition evaluation.', examples: ['equal_to'] },
    ),
    variable: Type.String({
      description: 'The variable to be evaluated in the condition.',
      examples: ['recipient.property'],
    }),
  },
  {
    ref: 'Condition',
    description: 'A condition to be evaluated.',
    examples: [
      { argument: 'frog_genome', operator: 'contains', variable: 'specimen.dna_sequence' },
    ],
  },
)

export type Condition = Static<typeof ConditionSchema>

export const PreferenceSetChannelTypeSettingSchema = Type.Object(
  {
    conditions: Type.Array(ConditionSchema, {
      description: 'A list of conditions to apply to a channel type.',
    }),
  },
  {
    ref: 'PreferenceSetChannelTypeSetting',
    description:
      'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  },
)

export type PreferenceSetChannelTypeSetting = Static<typeof PreferenceSetChannelTypeSettingSchema>

export const PreferenceSetChannelTypesSchema = Type.Object(
  {
    chat: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    email: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    http: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    in_app_feed: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    push: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
    sms: Type.Optional(
      Type.Union([Type.Boolean(), PreferenceSetChannelTypeSettingSchema], {
        description: 'Whether the channel type is enabled for the preference set.',
      }),
    ),
  },
  {
    ref: 'PreferenceSetChannelTypes',
    description: 'Channel type preferences.',
    examples: [
      {
        email: true,
        sms: {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
      },
    ],
  },
)

export type PreferenceSetChannelTypes = Static<typeof PreferenceSetChannelTypesSchema>

export const PreferenceSetChannelSettingSchema = Type.Object(
  {
    conditions: Type.Array(ConditionSchema, {
      description: 'A list of conditions to apply to a specific channel.',
    }),
  },
  {
    ref: 'PreferenceSetChannelSetting',
    description:
      'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  },
)

export type PreferenceSetChannelSetting = Static<typeof PreferenceSetChannelSettingSchema>

export const PreferenceSetChannelsSchema = Type.Record(
  Type.String(),
  Type.Union([Type.Boolean(), PreferenceSetChannelSettingSchema], {
    description:
      'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
  }),
  {
    ref: 'PreferenceSetChannels',
    description: 'Channel preferences.',
    examples: [
      {
        '2f641633-95d3-4555-9222-9f1eb7888a80': {
          conditions: [
            { argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' },
          ],
        },
        'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
      },
    ],
  },
)

export type PreferenceSetChannels = Static<typeof PreferenceSetChannelsSchema>

export const PreferenceSetWorkflowCategorySettingSchema = Type.Union(
  [
    Type.Boolean({ examples: [false] }),
    Type.Object(
      {
        channel_types: Type.Optional(
          Type.Union([PreferenceSetChannelTypesSchema, Type.Union([Type.Any(), Type.Null()])], {
            description:
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
          }),
        ),
        channels: Type.Optional(
          Type.Union([PreferenceSetChannelsSchema, Type.Union([Type.Any(), Type.Null()])], {
            description:
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
          }),
        ),
        conditions: Type.Optional(
          Type.Union([
            Type.Array(ConditionSchema, {
              description: 'A list of conditions to apply to a channel type.',
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description:
          'The settings object for a workflow or category, where you can specify channel types or conditions.',
        examples: [
          {
            channel_types: { email: false },
            channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
            conditions: null,
          },
        ],
      },
    ),
  ],
  {
    ref: 'PreferenceSetWorkflowCategorySetting',
    description: 'Workflow or category preferences within a preference set',
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
      },
    ],
  },
)

export type PreferenceSetWorkflowCategorySetting = Static<
  typeof PreferenceSetWorkflowCategorySettingSchema
>

export const PreferenceSetCommercialSubscribedSettingSchema = Type.Object(
  {
    conditions: Type.Array(ConditionSchema, {
      description: 'A list of conditions to apply to the commercial subscribed preference.',
    }),
  },
  {
    ref: 'PreferenceSetCommercialSubscribedSetting',
    description:
      'A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply.',
    examples: [
      {
        conditions: [
          {
            argument: 'false',
            operator: 'not_equal_to',
            variable: 'tenant.settings.preferences.commercial_subscribed',
          },
        ],
      },
    ],
  },
)

export type PreferenceSetCommercialSubscribedSetting = Static<
  typeof PreferenceSetCommercialSubscribedSettingSchema
>

export const PreferenceSetRequestSchema = Type.Object(
  {
    __persistence_strategy__: Type.Optional(
      Type.Union([Type.Literal('merge'), Type.Literal('replace')], {
        description:
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
      }),
    ),
    categories: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: Type.Optional(
      Type.Union([PreferenceSetChannelTypesSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: Type.Optional(
      Type.Union([PreferenceSetChannelsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: Type.Optional(
      Type.Union(
        [
          Type.Boolean(),
          PreferenceSetCommercialSubscribedSettingSchema,
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        },
      ),
    ),
    workflows: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [
              {
                'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                'welcome-sequence': true,
              },
            ],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    ref: 'PreferenceSetRequest',
    description: 'A request to set a preference set for a recipient.',
    examples: [
      {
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
    ],
  },
)

export type PreferenceSetRequest = Static<typeof PreferenceSetRequestSchema>

export const ChannelsForSlackProviderResponseSchema = Type.Object(
  {
    next_cursor: Type.Union([
      Type.String({
        description:
          'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
      }),
      Type.Null(),
    ]),
    slack_channels: Type.Array(
      Type.Object(
        {
          context_team_id: Type.String({
            description: 'The team ID that the Slack channel belongs to.',
          }),
          id: Type.String({ description: 'A Slack channel ID from the Slack provider.' }),
          is_im: Type.Boolean({ description: 'Whether the Slack channel is an IM channel.' }),
          is_private: Type.Boolean({ description: 'Whether the Slack channel is private.' }),
          name: Type.String({ description: 'Slack channel name.' }),
        },
        { description: 'A Slack channel.' },
      ),
      { description: 'List of Slack channels.' },
    ),
  },
  {
    ref: 'ChannelsForSlackProviderResponse',
    description: 'The response from a Slack provider request, containing a list of channels.',
    examples: [
      {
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
    ],
  },
)

export type ChannelsForSlackProviderResponse = Static<typeof ChannelsForSlackProviderResponseSchema>

export const AudienceMemberSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['AudienceMember'],
    }),
    added_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier for the tenant.',
          examples: ['acme_corp'],
        }),
        Type.Null(),
      ]),
    ),
    user: UserSchema,
    user_id: Type.String({
      description: 'The unique identifier of the user.',
      examples: ['user_123'],
    }),
  },
  {
    ref: 'AudienceMember',
    description: 'An audience member.',
    examples: [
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
  },
)

export type AudienceMember = Static<typeof AudienceMemberSchema>

export const SubscriptionSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['Subscription'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
      examples: ['2021-01-01T00:00:00Z'],
    }),
    object: ObjectSchema,
    properties: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The custom properties associated with the subscription relationship.',
        }),
        Type.Null(),
      ]),
    ),
    recipient: RecipientSchema,
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
      examples: ['2021-01-01T00:00:00Z'],
    }),
  },
  {
    ref: 'Subscription',
    description: 'A subscription object.',
    examples: [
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
  },
)

export type Subscription = Static<typeof SubscriptionSchema>

export const RecipientReferenceSchema = Type.Union(
  [
    Type.String({
      description: 'The ID of the user which is used as the reference for the recipient.',
      examples: ['user_123'],
    }),
    Type.Object(
      {
        collection: Type.Optional(
          Type.String({
            description: 'The collection the recipient object belongs to.',
            examples: ['projects'],
          }),
        ),
        id: Type.Optional(
          Type.String({
            description: 'An identifier for the recipient object.',
            examples: ['project_123'],
          }),
        ),
      },
      {
        description: 'A reference to a recipient object.',
        examples: [{ collection: 'projects', id: 'project_123' }],
      },
    ),
  ],
  {
    ref: 'RecipientReference',
    description:
      'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
    examples: ['user_123'],
  },
)

export type RecipientReference = Static<typeof RecipientReferenceSchema>

export const PushChannelDataTokensOnlySchema = Type.Object(
  {
    tokens: Type.Array(
      Type.String({ description: 'The device token to send the push notification to.' }),
      { description: 'A list of push channel tokens.' },
    ),
  },
  {
    ref: 'PushChannelDataTokensOnly',
    description: 'Push channel data.',
    examples: [{ tokens: ['push_token_1', 'push_token_2'] }],
  },
)

export type PushChannelDataTokensOnly = Static<typeof PushChannelDataTokensOnlySchema>

export const PushChannelDataDevicesOnlySchema = Type.Object(
  {
    devices: Type.Array(
      Type.Object({
        locale: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            Type.Null(),
          ]),
        ),
        timezone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            Type.Null(),
          ]),
        ),
        token: Type.String({ description: 'The device token to send the push notification to.' }),
      }),
      {
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      },
    ),
  },
  {
    ref: 'PushChannelDataDevicesOnly',
    description: 'Push channel data.',
    examples: [
      { devices: [{ locale: 'en-US', timezone: 'America/Los_Angeles', token: 'push_token_1' }] },
    ],
  },
)

export type PushChannelDataDevicesOnly = Static<typeof PushChannelDataDevicesOnlySchema>

export const AWSSNSPushChannelDataTargetARNsOnlySchema = Type.Object(
  {
    target_arns: Type.Array(
      Type.String({
        description:
          'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
      {
        description:
          'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        examples: [
          [
            'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
          ],
        ],
      },
    ),
  },
  {
    ref: 'AWSSNSPushChannelDataTargetARNsOnly',
    description: 'AWS SNS push channel data.',
    examples: [
      {
        target_arns: [
          'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
        ],
      },
    ],
  },
)

export type AWSSNSPushChannelDataTargetARNsOnly = Static<
  typeof AWSSNSPushChannelDataTargetARNsOnlySchema
>

export const AWSSNSPushChannelDataDevicesOnlySchema = Type.Object(
  {
    devices: Type.Array(
      Type.Object({
        locale: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            Type.Null(),
          ]),
        ),
        target_arn: Type.String({
          description:
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        }),
        timezone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            Type.Null(),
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
    ref: 'AWSSNSPushChannelDataDevicesOnly',
    description: 'AWS SNS push channel data.',
    examples: [
      {
        devices: [
          {
            locale: 'en-US',
            target_arn:
              'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
            timezone: 'America/Los_Angeles',
          },
        ],
      },
    ],
  },
)

export type AWSSNSPushChannelDataDevicesOnly = Static<typeof AWSSNSPushChannelDataDevicesOnlySchema>

export const OneSignalChannelDataPlayerIdsOnlySchema = Type.Object(
  {
    player_ids: Type.Array(Type.String({ format: 'uuid', description: 'OneSignal player ID.' }), {
      description: 'A list of OneSignal player IDs.',
      examples: [['123e4567-e89b-12d3-a456-426614174000']],
    }),
  },
  {
    ref: 'OneSignalChannelDataPlayerIdsOnly',
    description: 'OneSignal channel data.',
    examples: [{ player_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
  },
)

export type OneSignalChannelDataPlayerIdsOnly = Static<
  typeof OneSignalChannelDataPlayerIdsOnlySchema
>

export const SlackTokenConnectionSchema = Type.Object(
  {
    access_token: Type.Optional(
      Type.Union([
        Type.String({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] }),
        Type.Null(),
      ]),
    ),
    channel_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A Slack channel ID from the Slack provider.',
          examples: ['C01234567890'],
        }),
        Type.Null(),
      ]),
    ),
    channel_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Slack channel name.', examples: ['team-alerts'] }),
        Type.Null(),
      ]),
    ),
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
    user_id: Type.Optional(
      Type.Union([
        Type.String({
          description: 'A Slack user ID from the Slack provider.',
          examples: ['U01234567890'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SlackTokenConnection',
    description: 'A Slack connection token.',
    examples: [
      {
        access_token: 'xoxb-1234567890',
        channel_id: 'C01234567890',
        channel_name: 'team-alerts',
        knock_tenant_id: 'starfleet',
        user_id: 'U01234567890',
      },
    ],
  },
)

export type SlackTokenConnection = Static<typeof SlackTokenConnectionSchema>

export const SlackIncomingWebhookConnectionSchema = Type.Object(
  {
    incoming_webhook: Type.Object(
      {
        url: Type.String({
          description: 'The URL of the incoming webhook for a Slack connection.',
          examples: ['https://hooks.slack.com/services/T01234567890/B01234567890/1234567890'],
        }),
      },
      { description: 'A Slack connection incoming webhook.' },
    ),
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SlackIncomingWebhookConnection',
    description: 'A Slack connection incoming webhook.',
    examples: [
      {
        incoming_webhook: {
          url: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
        },
        knock_tenant_id: 'starfleet',
      },
    ],
  },
)

export type SlackIncomingWebhookConnection = Static<typeof SlackIncomingWebhookConnectionSchema>

export const SlackChannelDataSchema = Type.Object(
  {
    connections: Type.Array(
      Type.Union([SlackTokenConnectionSchema, SlackIncomingWebhookConnectionSchema], {
        description: 'A Slack connection, either an access token or an incoming webhook',
      }),
      { description: 'List of Slack channel connections.' },
    ),
    token: Type.Optional(
      Type.Union([
        Type.Object(
          {
            access_token: Type.Union([
              Type.String({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] }),
              Type.Null(),
            ]),
          },
          {
            description: 'A Slack connection token.',
            examples: [{ access_token: 'xoxb-1234567890' }],
          },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SlackChannelData',
    description: 'Slack channel data.',
    examples: [
      {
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
    ],
  },
)

export type SlackChannelData = Static<typeof SlackChannelDataSchema>

export const MsTeamsTokenConnectionSchema = Type.Object(
  {
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
    ms_teams_channel_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Microsoft Teams channel ID.' }),
        Type.Null(),
      ]),
    ),
    ms_teams_team_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Microsoft Teams team ID.' }),
        Type.Null(),
      ]),
    ),
    ms_teams_tenant_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Microsoft Teams tenant ID.' }),
        Type.Null(),
      ]),
    ),
    ms_teams_user_id: Type.Optional(
      Type.Union([
        Type.String({ format: 'uuid', description: 'Microsoft Teams user ID.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MsTeamsTokenConnection',
    description: 'Microsoft Teams token connection.',
    examples: [
      {
        knock_tenant_id: 'starfleet',
        ms_teams_channel_id: '123e4567-e89b-12d3-a456-426614174000',
        ms_teams_team_id: '123e4567-e89b-12d3-a456-426614174000',
        ms_teams_tenant_id: null,
        ms_teams_user_id: null,
      },
    ],
  },
)

export type MsTeamsTokenConnection = Static<typeof MsTeamsTokenConnectionSchema>

export const MsTeamsIncomingWebhookConnectionSchema = Type.Object(
  {
    incoming_webhook: Type.Object(
      {
        url: Type.String({
          description: 'Microsoft Teams incoming webhook URL.',
          examples: ['https://example.com/webhook'],
        }),
      },
      { description: 'Microsoft Teams incoming webhook.' },
    ),
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MsTeamsIncomingWebhookConnection',
    description: 'Microsoft Teams incoming webhook connection.',
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  },
)

export type MsTeamsIncomingWebhookConnection = Static<typeof MsTeamsIncomingWebhookConnectionSchema>

export const MsTeamsChannelDataSchema = Type.Object(
  {
    connections: Type.Array(
      Type.Union([MsTeamsTokenConnectionSchema, MsTeamsIncomingWebhookConnectionSchema]),
      { description: 'List of Microsoft Teams connections.' },
    ),
    ms_teams_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uuid',
          description: 'Microsoft Teams tenant ID.',
          examples: ['123e4567-e89b-12d3-a456-426614174000'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MsTeamsChannelData',
    description: 'Microsoft Teams channel data.',
    examples: [
      {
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
    ],
  },
)

export type MsTeamsChannelData = Static<typeof MsTeamsChannelDataSchema>

export const DiscordChannelConnectionSchema = Type.Object(
  {
    channel_id: Type.String({
      description: 'Discord channel ID.',
      examples: ['123456789012345678'],
    }),
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DiscordChannelConnection',
    description: 'Discord channel connection.',
    examples: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }],
  },
)

export type DiscordChannelConnection = Static<typeof DiscordChannelConnectionSchema>

export const DiscordIncomingWebhookConnectionSchema = Type.Object(
  {
    incoming_webhook: Type.Object(
      {
        url: Type.String({
          description: 'Incoming webhook URL.',
          examples: ['https://example.com/webhook'],
        }),
      },
      { description: 'Discord incoming webhook object.' },
    ),
    knock_tenant_id: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
          examples: ['starfleet'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'DiscordIncomingWebhookConnection',
    description: 'Discord incoming webhook connection.',
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  },
)

export type DiscordIncomingWebhookConnection = Static<typeof DiscordIncomingWebhookConnectionSchema>

export const DiscordChannelDataSchema = Type.Object(
  {
    connections: Type.Array(
      Type.Union([DiscordChannelConnectionSchema, DiscordIncomingWebhookConnectionSchema], {
        description:
          'Discord channel connection, either a channel connection or an incoming webhook connection.',
      }),
      { description: 'List of Discord channel connections.' },
    ),
  },
  {
    ref: 'DiscordChannelData',
    description: 'Discord channel data.',
    examples: [
      { connections: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] },
    ],
  },
)

export type DiscordChannelData = Static<typeof DiscordChannelDataSchema>

export const InlineChannelDataRequestSchema = Type.Record(
  Type.String(),
  Type.Union(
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
    ref: 'InlineChannelDataRequest',
    description: 'A request to set channel data for a type of channel inline.',
    examples: [{ '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_xxx'] } }],
  },
)

export type InlineChannelDataRequest = Static<typeof InlineChannelDataRequestSchema>

export const InlinePreferenceSetRequestSchema = Type.Record(
  Type.String(),
  PreferenceSetRequestSchema,
  {
    ref: 'InlinePreferenceSetRequest',
    description:
      'Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them.',
    examples: [
      {
        default: {
          categories: { transactional: { channel_types: { email: false } } },
          channel_types: { email: true },
        },
      },
    ],
  },
)

export type InlinePreferenceSetRequest = Static<typeof InlinePreferenceSetRequestSchema>

export const TenantRequestSchema = Type.Object(
  {
    channel_data: Type.Optional(
      Type.Union([Type.Union([Type.Any(), Type.Null()]), InlineChannelDataRequestSchema], {
        description: 'The channel data for the tenant.',
      }),
    ),
    id: Type.String({ description: 'The unique identifier for the tenant.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the tenant.' }), Type.Null()]),
    ),
    preferences: Type.Optional(
      Type.Union([Type.Union([Type.Any(), Type.Null()]), InlinePreferenceSetRequestSchema], {
        description: 'The preferences for the tenant.',
      }),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          branding: Type.Optional(
            Type.Object(
              {
                dark_icon_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                    }),
                    Type.Null(),
                  ]),
                ),
                dark_logo_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                    }),
                    Type.Null(),
                  ]),
                ),
                dark_primary_color: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                    }),
                    Type.Null(),
                  ]),
                ),
                dark_primary_color_contrast: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                    }),
                    Type.Null(),
                  ]),
                ),
                icon_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    Type.Null(),
                  ]),
                ),
                logo_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    Type.Null(),
                  ]),
                ),
                primary_color: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The primary color for the tenant, provided as a hex value.',
                    }),
                    Type.Null(),
                  ]),
                ),
                primary_color_contrast: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The primary color contrast for the tenant, provided as a hex value.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The branding for the tenant.' },
            ),
          ),
          preference_set: Type.Optional(
            Type.Union([Type.Union([Type.Any(), Type.Null()]), PreferenceSetRequestSchema], {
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
    ref: 'TenantRequest',
    description:
      'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
    examples: [
      {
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
    ],
  },
)

export type TenantRequest = Static<typeof TenantRequestSchema>

export const InlineTenantRequestSchema = Type.Union(
  [Type.String({ description: 'The unique identifier for the tenant.' }), TenantRequestSchema],
  {
    ref: 'InlineTenantRequest',
    description: 'An request to set a tenant inline.',
    examples: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }],
  },
)

export type InlineTenantRequest = Static<typeof InlineTenantRequestSchema>

export const ScheduleRepeatRuleSchema = Type.Object(
  {
    __typename: Type.Optional(
      Type.String({ description: 'The typename of the schema.', examples: ['ScheduleRepeat'] }),
    ),
    day_of_month: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The day of the month to repeat the schedule.',
          examples: [1],
        }),
        Type.Null(),
      ]),
    ),
    days: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union(
            [
              Type.Literal('mon'),
              Type.Literal('tue'),
              Type.Literal('wed'),
              Type.Literal('thu'),
              Type.Literal('fri'),
              Type.Literal('sat'),
              Type.Literal('sun'),
            ],
            { description: 'An identifier for a day of the week.' },
          ),
          {
            description: 'The days of the week to repeat the schedule.',
            examples: [['mon', 'tue', 'wed', 'thu', 'fri']],
          },
        ),
        Type.Null(),
      ]),
    ),
    frequency: Type.Union(
      [
        Type.Literal('daily'),
        Type.Literal('weekly'),
        Type.Literal('monthly'),
        Type.Literal('hourly'),
      ],
      { description: 'The frequency of the schedule.', examples: ['daily'] },
    ),
    hours: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'The hour of the day to repeat the schedule.', examples: [0] }),
        Type.Null(),
      ]),
    ),
    interval: Type.Optional(
      Type.Integer({ description: 'The interval of the schedule.', examples: [1], default: 1 }),
    ),
    minutes: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'The minute of the hour to repeat the schedule.',
          examples: [0],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'ScheduleRepeatRule',
    description: 'The repeat rule for the schedule.',
    examples: [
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
  },
)

export type ScheduleRepeatRule = Static<typeof ScheduleRepeatRuleSchema>

export const ScheduleSchema = Type.Object(
  {
    __typename: Type.Optional(
      Type.String({ description: 'The typename of the schema.', examples: ['Schedule'] }),
    ),
    actor: Type.Optional(
      Type.Union([RecipientSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the schedule.' }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
    }),
    last_occurrence_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The last occurrence of the schedule.' }),
        Type.Null(),
      ]),
    ),
    next_occurrence_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'The next occurrence of the schedule.' }),
        Type.Null(),
      ]),
    ),
    recipient: RecipientSchema,
    repeats: Type.Array(ScheduleRepeatRuleSchema, {
      description: 'The repeat rule for the schedule.',
    }),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
    }),
    workflow: Type.String({ description: 'The workflow the schedule is applied to.' }),
  },
  {
    ref: 'Schedule',
    description: 'A schedule represents a recurring workflow execution.',
    examples: [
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
  },
)

export type Schedule = Static<typeof ScheduleSchema>

export const SchedulesResponseSchema = Type.Array(ScheduleSchema, {
  ref: 'SchedulesResponse',
  description: 'A list of schedules.',
  examples: [
    [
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
  ],
})

export type SchedulesResponse = Static<typeof SchedulesResponseSchema>

export const PreferenceSetSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } } }],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: Type.Optional(
      Type.Union([PreferenceSetChannelTypesSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: Type.Optional(
      Type.Union([PreferenceSetChannelsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: Type.Optional(
      Type.Union(
        [
          Type.Boolean(),
          PreferenceSetCommercialSubscribedSettingSchema,
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        },
      ),
    ),
    id: Type.String({
      description: 'Unique identifier for the preference set.',
      examples: ['default'],
    }),
    workflows: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    ref: 'PreferenceSet',
    description:
      'A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets.',
    examples: [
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
  },
)

export type PreferenceSet = Static<typeof PreferenceSetSchema>

export const TenantSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['Tenant'] }),
    id: Type.String({ description: 'The unique identifier for the tenant.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the tenant.' }), Type.Null()]),
    ),
    settings: Type.Optional(
      Type.Union([
        Type.Object(
          {
            branding: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    dark_icon_url: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'uri',
                          description:
                            'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                          examples: ['https://example.com/trex_silhouette_icon_dark.png'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    dark_logo_url: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'uri',
                          description:
                            'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                          examples: ['https://example.com/amber_fossil_logo_dark.png'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    dark_primary_color: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                          examples: ['#FFFFFF'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    dark_primary_color_contrast: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                          examples: ['#000000'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    icon_url: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'uri',
                          description:
                            'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                          examples: ['https://example.com/trex_silhouette_icon.png'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    logo_url: Type.Optional(
                      Type.Union([
                        Type.String({
                          format: 'uri',
                          description:
                            'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                          examples: ['https://example.com/amber_fossil_logo.png'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    primary_color: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'The primary color for the tenant, provided as a hex value.',
                          examples: ['#DF1A22'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    primary_color_contrast: Type.Optional(
                      Type.Union([
                        Type.String({
                          description:
                            'The primary color contrast for the tenant, provided as a hex value.',
                          examples: ['#FFDE00'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                  },
                  { description: 'The branding for the tenant.' },
                ),
                Type.Null(),
              ]),
            ),
            preference_set: Type.Optional(
              Type.Union([PreferenceSetSchema, Type.Union([Type.Any(), Type.Null()])], {
                description:
                  'The preference set for the tenant. Used to override the default preference set.',
              }),
            ),
          },
          { description: 'The settings for the tenant. Includes branding and preference set.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Tenant',
    description: 'A tenant entity.',
    examples: [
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
  },
)

export type Tenant = Static<typeof TenantSchema>

export const ListUserPreferenceSetsResponseSchema = Type.Array(PreferenceSetSchema, {
  ref: 'ListUserPreferenceSetsResponse',
  description: 'A list of preference sets for the user.',
  examples: [
    [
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
  ],
})

export type ListUserPreferenceSetsResponse = Static<typeof ListUserPreferenceSetsResponseSchema>

export const PreferenceCenterSignedUrlResponseSchema = Type.Object(
  {
    token: Type.String({
      description:
        'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
      examples: ['eyJhbGciOiJIUzI1NiJ9...'],
    }),
    url: Type.String({
      description: 'The full URL to the preference center for the user.',
      examples: ['https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...'],
    }),
  },
  {
    ref: 'PreferenceCenterSignedUrlResponse',
    description: 'A signed preference center URL and token for a user.',
    examples: [
      { token: 'eyJhbGciOiJIUzI1NiJ9...', url: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...' },
    ],
  },
)

export type PreferenceCenterSignedUrlResponse = Static<
  typeof PreferenceCenterSignedUrlResponseSchema
>

export const CancelWorkflowRequestSchema = Type.Object(
  {
    cancellation_key: Type.String({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
    recipients: Type.Optional(
      Type.Union([
        Type.Array(RecipientReferenceSchema, {
          description:
            'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'CancelWorkflowRequest',
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
    examples: [{ cancellation_key: 'cancel-workflow-123', recipients: ['jhammond'] }],
  },
)

export type CancelWorkflowRequest = Static<typeof CancelWorkflowRequestSchema>

export const GuidesResponseSchema = Type.Object(
  {
    entries: Type.Array(
      Type.Object({
        __typename: Type.Optional(Type.String({ description: 'The typename of the schema.' })),
        activation_url_patterns: Type.Optional(
          Type.Array(
            Type.Object({
              directive: Type.Optional(
                Type.String({
                  description: "The directive for the URL pattern ('allow' or 'block')",
                }),
              ),
              pathname: Type.Optional(
                Type.String({
                  description: 'The pathname pattern to match (supports wildcards like /*)',
                }),
              ),
              search: Type.Optional(
                Type.String({ description: 'The search query params to match' }),
              ),
            }),
            {
              description:
                "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
            },
          ),
        ),
        activation_url_rules: Type.Optional(
          Type.Array(
            Type.Object({
              argument: Type.Optional(Type.String({ description: 'The value to compare against' })),
              directive: Type.Optional(
                Type.String({ description: "The directive for the URL rule ('allow' or 'block')" }),
              ),
              operator: Type.Optional(
                Type.String({ description: "The comparison operator ('contains' or 'equal_to')" }),
              ),
              variable: Type.Optional(
                Type.String({ description: "The variable to evaluate ('pathname')" }),
              ),
            }),
            {
              description:
                "A list of URL rules to evaluate user's current location to activate the guide, if matched",
            },
          ),
        ),
        active: Type.Optional(Type.Boolean({ description: 'Whether the guide is active.' })),
        bypass_global_group_limit: Type.Optional(Type.Boolean()),
        channel_id: Type.Optional(Type.String({ format: 'uuid' })),
        dashboard_url: Type.Optional(
          Type.String({ description: 'URL to this guide in the Knock dashboard' }),
        ),
        id: Type.Optional(
          Type.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
        ),
        inserted_at: Type.Optional(Type.String({ format: 'date-time' })),
        key: Type.Optional(Type.String({ description: 'The key of the guide.' })),
        semver: Type.Optional(Type.String()),
        steps: Type.Optional(
          Type.Array(
            Type.Object({
              content: Type.Optional(Type.Any()),
              message: Type.Optional(
                Type.Object({
                  archived_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  id: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  interacted_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  link_clicked_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  read_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  seen_at: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                }),
              ),
              ref: Type.Optional(Type.String()),
              schema_key: Type.Optional(Type.String()),
              schema_semver: Type.Optional(Type.String()),
              schema_variant_key: Type.Optional(Type.String()),
            }),
          ),
        ),
        type: Type.Optional(Type.String({ description: 'The type of the guide.' })),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
      { description: 'A list of guides.' },
    ),
    guide_group_display_logs: Type.Record(Type.String(), Type.String({ format: 'date-time' }), {
      description: 'A map of guide group keys to their last display timestamps.',
    }),
    guide_groups: Type.Array(
      Type.Object({
        __typename: Type.Optional(Type.String()),
        display_interval: Type.Optional(Type.Integer()),
        display_sequence: Type.Optional(Type.Array(Type.String())),
        inserted_at: Type.Optional(Type.String({ format: 'date-time' })),
        key: Type.Optional(Type.String()),
        updated_at: Type.Optional(Type.String({ format: 'date-time' })),
      }),
      { description: 'A list of guide groups with their display sequences and intervals.' },
    ),
    ineligible_guides: Type.Array(
      Type.Object({
        key: Type.String({ description: "The guide's key identifier" }),
        message: Type.String({ description: 'Human-readable explanation of ineligibility' }),
        reason: Type.Union(
          [
            Type.Literal('guide_not_active'),
            Type.Literal('marked_as_archived'),
            Type.Literal('target_conditions_not_met'),
            Type.Literal('not_in_target_audience'),
          ],
          { description: 'Reason code for ineligibility' },
        ),
      }),
      { description: 'Markers for guides the user is not eligible to see.' },
    ),
  },
  {
    ref: 'GuidesResponse',
    description: 'A response for a list of guides.',
    examples: [
      {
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
              {
                argument: '/guides',
                directive: 'allow',
                operator: 'equal_to',
                variable: 'pathname',
              },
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
    ],
  },
)

export type GuidesResponse = Static<typeof GuidesResponseSchema>

export const InlineIdentifyUserRequestSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.Union([Type.String({ description: 'A URL for the avatar of the user.' }), Type.Null()]),
    ),
    channel_data: Type.Optional(Type.Union([InlineChannelDataRequestSchema, Type.Null()])),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The creation date of the user from your system.',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'The primary email address for the user.' }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'The unique identifier of the user.' }),
    locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The locale of the user. Used for [message localization](/concepts/translations).',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name of the user.' }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        Type.Null(),
      ]),
    ),
    preferences: Type.Optional(Type.Union([InlinePreferenceSetRequestSchema, Type.Null()])),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'InlineIdentifyUserRequest',
    description:
      "A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified.",
    examples: [
      {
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
    ],
  },
)

export type InlineIdentifyUserRequest = Static<typeof InlineIdentifyUserRequestSchema>

export const MessageSmsContentSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageSmsContent'],
    }),
    body: Type.String({ description: 'The content body of the SMS message.' }),
    to: Type.String({ description: 'The phone number the SMS was sent to.' }),
  },
  {
    ref: 'MessageSmsContent',
    description: 'The content of an SMS message.',
    examples: [
      {
        __typename: 'MessageSmsContent',
        body: 'ALERT: Security systems offline in Sector B. Evacuate immediately. Proceed to emergency bunker. DO NOT attempt to approach the paddocks. Response team dispatched.',
        to: '+15553982647',
      },
    ],
  },
)

export type MessageSmsContent = Static<typeof MessageSmsContentSchema>

export const PreferenceSetRequestCategoriesSchema = Type.Record(
  Type.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    ref: 'PreferenceSetRequestCategories',
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
    examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
  },
)

export type PreferenceSetRequestCategories = Static<typeof PreferenceSetRequestCategoriesSchema>

export const PreferenceSetWorkflowCategorySettingObjectSchema = Type.Object(
  {
    channel_types: Type.Optional(
      Type.Union([PreferenceSetChannelTypesSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: Type.Optional(
      Type.Union([PreferenceSetChannelsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    conditions: Type.Optional(
      Type.Union([
        Type.Array(ConditionSchema, {
          description: 'A list of conditions to apply to a channel type.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PreferenceSetWorkflowCategorySettingObject',
    description:
      'The settings object for a workflow or category, where you can specify channel types or conditions.',
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
        conditions: null,
      },
    ],
  },
)

export type PreferenceSetWorkflowCategorySettingObject = Static<
  typeof PreferenceSetWorkflowCategorySettingObjectSchema
>

export const InlineIdentifyObjectRequestSchema = Type.Object(
  {
    channel_data: Type.Optional(
      Type.Union([InlineChannelDataRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      }),
    ),
    collection: Type.String({ description: 'The collection this object belongs to.' }),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the resource was created.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'Unique identifier for the object.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the object.' }), Type.Null()]),
    ),
    preferences: Type.Optional(
      Type.Union([InlinePreferenceSetRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      }),
    ),
  },
  {
    ref: 'InlineIdentifyObjectRequest',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
    examples: [{ collection: 'projects', id: 'project_1', name: 'My project' }],
  },
)

export type InlineIdentifyObjectRequest = Static<typeof InlineIdentifyObjectRequestSchema>

export const TeamsForMsTeamsProviderResponseSchema = Type.Object(
  {
    ms_teams_teams: Type.Array(
      Type.Object({
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'Microsoft Teams team description.' }),
            Type.Null(),
          ]),
        ),
        displayName: Type.String({ description: 'Microsoft Teams team display name.' }),
        id: Type.String({ description: 'Microsoft Teams team ID.' }),
      }),
      { description: 'List of Microsoft Teams teams.' },
    ),
    skip_token: Type.Union([
      Type.String({
        description:
          '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TeamsForMsTeamsProviderResponse',
    description:
      'The response from a Microsoft Teams provider request, containing a list of teams.',
    examples: [
      {
        ms_teams_teams: [{ displayName: 'Engineering Team', id: 'team-id-1' }],
        skip_token: 'token-for-next-page',
      },
    ],
  },
)

export type TeamsForMsTeamsProviderResponse = Static<typeof TeamsForMsTeamsProviderResponseSchema>

export const SlackChannelDataTokenObjectSchema = Type.Union([
  Type.Object(
    {
      access_token: Type.Union([
        Type.String({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] }),
        Type.Null(),
      ]),
    },
    {
      ref: 'SlackChannelDataTokenObject',
      description: 'A Slack connection token.',
      examples: [{ access_token: 'xoxb-1234567890' }],
    },
  ),
  Type.Null(),
])

export type SlackChannelDataTokenObject = Static<typeof SlackChannelDataTokenObjectSchema>

export const PreferenceCenterConfigRowSchema = Type.Object(
  {
    channel_types: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.Literal('email'),
            Type.Literal('in_app'),
            Type.Literal('in_app_feed'),
            Type.Literal('in_app_guide'),
            Type.Literal('sms'),
            Type.Literal('push'),
            Type.Literal('chat'),
            Type.Literal('http'),
            Type.Literal('log'),
            Type.Literal('deferred_log'),
          ]),
          {
            description:
              'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
            examples: [['email', 'sms']],
          },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description shown below the preference row name.',
        examples: ['Opt out of receiving comment and reply notifications'],
      }),
    ),
    identifier: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
          examples: ['new-project-mentions'],
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({
      description: 'The display name of the preference row.',
      examples: ['Comments and replies'],
    }),
    type: Type.Union(
      [
        Type.Literal('workflow'),
        Type.Literal('channel'),
        Type.Literal('category'),
        Type.Literal('channel_types'),
        Type.Literal('commercial_subscribed'),
      ],
      {
        description:
          'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
      },
    ),
  },
  {
    ref: 'PreferenceCenterConfigRow',
    description: 'A preference row in the preference center configuration.',
    examples: [
      {
        channel_types: [],
        description: 'Opt out of receiving comment and reply notifications',
        identifier: 'comments',
        name: 'Comments and replies',
        type: 'category',
      },
    ],
  },
)

export type PreferenceCenterConfigRow = Static<typeof PreferenceCenterConfigRowSchema>

export const PreferenceCenterConfigDataSchema = Type.Object(
  {
    body: Type.String({
      description: 'The body text displayed below the title.',
      examples: ['Choose which notifications you want to receive.'],
    }),
    rows: Type.Array(PreferenceCenterConfigRowSchema, {
      description: 'An ordered list of rows to display in the preference center.',
    }),
    show_account_name: Type.Optional(
      Type.Boolean({
        description: 'Whether the account name should be displayed in the preference center.',
        examples: [true],
      }),
    ),
    title: Type.String({
      description: 'The title displayed at the top of the preference center.',
      examples: ['Notification preferences'],
    }),
  },
  {
    ref: 'PreferenceCenterConfigData',
    description: 'The preference center configuration data containing the rows to display.',
    examples: [
      {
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
    ],
  },
)

export type PreferenceCenterConfigData = Static<typeof PreferenceCenterConfigDataSchema>

export const BulkIdentifyUsersRequestSchema = Type.Object(
  { users: Type.Array(InlineIdentifyUserRequestSchema, { description: 'A list of users.' }) },
  {
    ref: 'BulkIdentifyUsersRequest',
    description: 'A request to identify a list of users.',
    examples: [
      {
        users: [
          { email: 'jane@ingen.net', id: 'user_1', name: 'Jane Doe', timezone: 'America/New_York' },
        ],
      },
    ],
  },
)

export type BulkIdentifyUsersRequest = Static<typeof BulkIdentifyUsersRequestSchema>

export const MergeUserRequestSchema = Type.Object(
  { from_user_id: Type.String({ description: 'The user ID to merge from.' }) },
  {
    ref: 'MergeUserRequest',
    description: 'A set of parameters to merge one user into another.',
    examples: [{ from_user_id: 'user_1' }],
  },
)

export type MergeUserRequest = Static<typeof MergeUserRequestSchema>

export const RecipientRequestSchema = Type.Union(
  [
    Type.String({
      description: 'The ID of the user which is used as the reference for the recipient.',
      examples: ['user_123'],
    }),
    InlineIdentifyUserRequestSchema,
    InlineIdentifyObjectRequestSchema,
  ],
  {
    ref: 'RecipientRequest',
    description:
      'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
    examples: [{ id: 'user_1' }],
  },
)

export type RecipientRequest = Static<typeof RecipientRequestSchema>

export const CreateSchedulesRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
        Type.Null(),
      ]),
    ),
    ending_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The ending date and time for the schedule.',
        }),
        Type.Null(),
      ]),
    ),
    recipients: Type.Array(RecipientRequestSchema, {
      description: 'The recipients to set the schedule for. Limited to 100 recipients per request.',
    }),
    repeats: Type.Optional(
      Type.Array(ScheduleRepeatRuleSchema, { description: 'The repeat rule for the schedule.' }),
    ),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The starting date and time for the schedule.',
        }),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.Union([InlineTenantRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
    workflow: Type.String({ description: 'The key of the workflow.' }),
  },
  {
    ref: 'CreateSchedulesRequest',
    description: 'A request to create a schedule.',
    examples: [
      {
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
    ],
  },
)

export type CreateSchedulesRequest = Static<typeof CreateSchedulesRequestSchema>

export const MessageEventSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageEvent'],
    }),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'The data associated with the message event. Only present for some event types.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description: 'The unique identifier for the message event.',
      examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the event was created.',
      examples: ['2021-01-01T00:00:00Z'],
    }),
    recipient: RecipientReferenceSchema,
    type: Type.Union(
      [
        Type.Literal('message.created'),
        Type.Literal('message.queued'),
        Type.Literal('message.sent'),
        Type.Literal('message.not_sent'),
        Type.Literal('message.delivered'),
        Type.Literal('message.delivery_attempted'),
        Type.Literal('message.undelivered'),
        Type.Literal('message.bounced'),
        Type.Literal('message.complaint'),
        Type.Literal('message.read'),
        Type.Literal('message.unread'),
        Type.Literal('message.seen'),
        Type.Literal('message.unseen'),
        Type.Literal('message.archived'),
        Type.Literal('message.unarchived'),
        Type.Literal('message.interacted'),
        Type.Literal('message.link_clicked'),
      ],
      { description: 'The type of event that occurred.', examples: ['message.sent'] },
    ),
  },
  {
    ref: 'MessageEvent',
    description:
      'A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes.',
    examples: [
      {
        __typename: 'MessageEvent',
        data: null,
        id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
        inserted_at: '2021-01-01T00:00:00Z',
        recipient: 'user_123',
        type: 'message.sent',
      },
    ],
  },
)

export type MessageEvent = Static<typeof MessageEventSchema>

export const BulkUpsertSubscriptionsRequestSchema = Type.Object(
  {
    subscriptions: Type.Array(
      Type.Object(
        {
          id: Type.String({ description: 'Unique identifier for the object.' }),
          properties: Type.Optional(
            Type.Union([
              Type.Any({
                description: 'The custom properties associated with the subscription relationship.',
              }),
              Type.Null(),
            ]),
          ),
          recipients: Type.Array(RecipientRequestSchema, {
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
    ref: 'BulkUpsertSubscriptionsRequest',
    description:
      'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
    examples: [
      { subscriptions: [{ id: 'project-1', properties: null, recipients: [{ id: 'user_1' }] }] },
    ],
  },
)

export type BulkUpsertSubscriptionsRequest = Static<typeof BulkUpsertSubscriptionsRequestSchema>

export const MessageInteractedRequestSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Any({ description: 'Metadata about the interaction.', examples: [{ key: 'value' }] }),
    ),
  },
  {
    ref: 'MessageInteractedRequest',
    description: 'A request to mark a message as interacted with.',
    examples: [{ metadata: { key: 'value' } }],
  },
)

export type MessageInteractedRequest = Static<typeof MessageInteractedRequestSchema>

export const ListUsersResponseSchema = Type.Object(
  {
    entries: Type.Optional(Type.Array(UserSchema, { description: 'A list of users.' })),
    page_info: Type.Optional(PageInfoSchema),
  },
  {
    ref: 'ListUsersResponse',
    description: 'A paginated list of users.',
    examples: [
      {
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
    ],
  },
)

export type ListUsersResponse = Static<typeof ListUsersResponseSchema>

export const PreferenceSetCategoriesSchema = Type.Record(
  Type.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    ref: 'PreferenceSetCategories',
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
    examples: [{ marketing: { channel_types: { email: false } } }],
  },
)

export type PreferenceSetCategories = Static<typeof PreferenceSetCategoriesSchema>

export const MessageSchema = Type.Object(
  {
    __typename: Type.String({ description: 'The typename of the schema.', examples: ['Message'] }),
    actors: Type.Optional(
      Type.Array(RecipientReferenceSchema, {
        description:
          'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
      }),
    ),
    archived_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the message was archived.',
        }),
        Type.Null(),
      ]),
    ),
    channel: Type.Optional(
      Type.Object(
        {
          created_at: Type.String({
            format: 'date-time',
            description: 'The timestamp of when the channel was created.',
          }),
          id: Type.String({ description: 'The unique identifier for the channel.' }),
          key: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Unique identifier for the channel within a project (immutable once created).',
              }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The human-readable name of the channel.' }),
              Type.Null(),
            ]),
          ),
          provider: Type.String({
            description: 'The ID of the provider that this channel uses to deliver messages.',
          }),
          type: Type.Union(
            [
              Type.Literal('email'),
              Type.Literal('in_app'),
              Type.Literal('in_app_feed'),
              Type.Literal('in_app_guide'),
              Type.Literal('sms'),
              Type.Literal('push'),
              Type.Literal('chat'),
              Type.Literal('http'),
            ],
            { description: 'The type of channel, determining what kind of messages it can send.' },
          ),
          updated_at: Type.String({
            format: 'date-time',
            description: 'The timestamp of when the channel was last updated.',
          }),
        },
        {
          description: 'A configured channel, which is a way to route messages to a provider.',
          examples: [
            {
              created_at: '2021-01-01T00:00:00Z',
              id: '01234567-89ab-cdef-0123-456789abcdef',
              key: 'my-sendgrid-channel',
              name: 'My Sendgrid Channel',
              provider: 'sendgrid',
              type: 'email',
              updated_at: '2021-01-01T00:00:00Z',
            },
          ],
        },
      ),
    ),
    channel_id: Type.String({
      format: 'uuid',
      description: 'Deprecated, use channel.id instead.',
      deprecated: true,
    }),
    clicked_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the message was clicked.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
        }),
        Type.Null(),
      ]),
    ),
    engagement_statuses: Type.Array(
      Type.Union(
        [
          Type.Literal('seen'),
          Type.Literal('read'),
          Type.Literal('interacted'),
          Type.Literal('link_clicked'),
          Type.Literal('archived'),
        ],
        {
          description:
            'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
        },
      ),
      { description: 'A list of engagement statuses.', examples: [['read', 'seen']] },
    ),
    id: Type.String({ description: 'The unique identifier for the message.' }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
    }),
    interacted_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the message was interacted with.',
        }),
        Type.Null(),
      ]),
    ),
    link_clicked_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when a link in the message was clicked.',
        }),
        Type.Null(),
      ]),
    ),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The metadata associated with the message.',
          examples: [{ external_id: '123e4567-e89b-12d3-a456-426614174000' }],
        }),
        Type.Null(),
      ]),
    ),
    read_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Timestamp when the message was read.' }),
        Type.Null(),
      ]),
    ),
    recipient: RecipientReferenceSchema,
    recipient_snapshot: Type.Optional(
      Type.Union([
        Type.Object(
          {
            channel_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The chat channel the message was delivered to (chat channels)',
                }),
                Type.Null(),
              ]),
            ),
            email: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The email address the message was delivered to (email channels)',
                }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(
              Type.Union([
                Type.String({ description: 'The recipient name at send time (email channels)' }),
                Type.Null(),
              ]),
            ),
            user_id: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The chat user the message was direct-messaged to (chat channels)',
                }),
                Type.Null(),
              ]),
            ),
            via_incoming_webhook: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Whether the chat message was delivered via an incoming webhook',
                }),
                Type.Null(),
              ]),
            ),
          },
          {
            description:
              'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
          },
        ),
        Type.Null(),
      ]),
    ),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the message was scheduled to be sent.',
        }),
        Type.Null(),
      ]),
    ),
    seen_at: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'Timestamp when the message was seen.' }),
        Type.Null(),
      ]),
    ),
    source: Type.Object(
      {
        __typename: Type.String({ examples: ['NotificationSource'] }),
        branch_path: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                branch_id: Type.String({
                  format: 'uuid',
                  description: 'The ID of the branch taken.',
                }),
                step_ref: Type.String({ description: 'The reference of the branching step.' }),
                step_type: Type.String({ description: 'The type of the branching step.' }),
              }),
              {
                description:
                  'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
              },
            ),
            Type.Null(),
          ]),
        ),
        categories: Type.Array(Type.String(), {
          description: 'The categories associated with the message.',
        }),
        key: Type.String({
          description: 'The key of the workflow or guide that triggered the message.',
        }),
        step_ref: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The step reference for the step in the workflow that generated the message.',
            }),
            Type.Null(),
          ]),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('broadcast'), Type.Literal('workflow'), Type.Literal('guide')], {
            description: 'Whether this message was generated from a workflow, broadcast, or guide.',
          }),
        ),
        version_id: Type.String({
          format: 'uuid',
          description: 'The ID of the version of the workflow or guide that triggered the message.',
        }),
        workflow_recipient_run_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
            }),
            Type.Null(),
          ]),
        ),
        workflow_run_id: Type.Optional(
          Type.Union([
            Type.String({
              format: 'uuid',
              description:
                'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
            }),
            Type.Null(),
          ]),
        ),
      },
      {
        description: 'The workflow or guide that triggered the message.',
        examples: [
          {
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
        ],
      },
    ),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('sent'),
        Type.Literal('delivered'),
        Type.Literal('delivery_attempted'),
        Type.Literal('undelivered'),
        Type.Literal('not_sent'),
        Type.Literal('bounced'),
      ],
      { description: 'The message delivery status.', examples: ['sent'] },
    ),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
        }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
    }),
    workflow: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The key of the workflow that generated the message.',
          deprecated: true,
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'Message',
    description:
      'Represents a single message that was generated by a workflow for a given channel.',
    examples: [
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
  },
)

export type Message = Static<typeof MessageSchema>

export const ListMessagesResponseSchema = Type.Object(
  {
    items: Type.Array(MessageSchema, { description: 'A list of messages.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListMessagesResponse',
    description: 'A paginated list of messages.',
    examples: [
      {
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
    ],
  },
)

export type ListMessagesResponse = Static<typeof ListMessagesResponseSchema>

export const WorkflowRecipientRunTriggerSourceSchema = Type.Object(
  {
    audience_key: Type.Optional(
      Type.Union([
        Type.String({ description: 'The key of the audience that triggered the workflow.' }),
        Type.Null(),
      ]),
    ),
    cancellation_key: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The cancellation key provided when the workflow was triggered via the API.',
        }),
        Type.Null(),
      ]),
    ),
    schedule_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The ID of the schedule that triggered the workflow.' }),
        Type.Null(),
      ]),
    ),
    type: Type.Union(
      [
        Type.Literal('api'),
        Type.Literal('audience'),
        Type.Literal('schedule'),
        Type.Literal('broadcast'),
        Type.Literal('workflow_step'),
        Type.Literal('integration'),
        Type.Literal('rehearsal'),
      ],
      {
        description:
          'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
      },
    ),
  },
  {
    ref: 'WorkflowRecipientRunTriggerSource',
    description: 'Describes how the workflow was triggered.',
    examples: [{ cancellation_key: 'comment-123-user-456', type: 'api' }],
  },
)

export type WorkflowRecipientRunTriggerSource = Static<
  typeof WorkflowRecipientRunTriggerSourceSchema
>

export const GuideArchivedRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the channel.',
    }),
    guide_id: Type.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: Type.String({ description: 'The key of the guide.' }),
    guide_step_ref: Type.String({ description: 'The step reference of the guide.' }),
    is_final: Type.Optional(Type.Boolean({ description: 'Whether the guide is final.' })),
    tenant: Type.Optional(Type.String({ description: 'The tenant ID of the guide.' })),
    unthrottled: Type.Optional(
      Type.Boolean({
        description:
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
      }),
    ),
  },
  {
    ref: 'GuideArchivedRequest',
    description: 'A request to mark a guide as archived.',
    examples: [
      {
        channel_id: '123e4567-e89b-12d3-a456-426614174000',
        guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
        guide_key: 'tour_notification',
        guide_step_ref: 'lab_tours',
        is_final: false,
        tenant: 'ingen_isla_nublar',
        unthrottled: false,
      },
    ],
  },
)

export type GuideArchivedRequest = Static<typeof GuideArchivedRequestSchema>

export const MessageEmailContentSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageEmailContent'],
    }),
    bcc: Type.Optional(
      Type.Union([Type.String({ description: 'The BCC email addresses.' }), Type.Null()]),
    ),
    cc: Type.Optional(
      Type.Union([Type.String({ description: 'The CC email addresses.' }), Type.Null()]),
    ),
    from: Type.String({ description: "The sender's email address." }),
    html_body: Type.String({ description: 'The HTML body of the email message.' }),
    reply_to: Type.Optional(
      Type.Union([Type.String({ description: 'The reply-to email address.' }), Type.Null()]),
    ),
    subject_line: Type.String({ description: 'The subject line of the email message.' }),
    text_body: Type.String({ description: 'The text body of the email message.' }),
    to: Type.String({ description: "The recipient's email address." }),
  },
  {
    ref: 'MessageEmailContent',
    description: 'The content of an email message.',
    examples: [
      {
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
    ],
  },
)

export type MessageEmailContent = Static<typeof MessageEmailContentSchema>

export const MessagePushContentSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessagePushContent'],
    }),
    body: Type.String({ description: 'The content body of the push notification.' }),
    data: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Additional data payload for the push notification.' }),
        Type.Null(),
      ]),
    ),
    title: Type.String({ description: 'The title of the push notification.' }),
    token: Type.String({ description: 'The device token to send the push notification to.' }),
  },
  {
    ref: 'MessagePushContent',
    description: 'Push channel data.',
    examples: [
      {
        __typename: 'MessagePushContent',
        body: 'Multiple assets out of containment in Sector 5. Take shelter immediately!',
        data: { asset_type: 'carnivore', severity: 'high' },
        title: 'URGENT: Asset Containment Alert',
        token: 'ingen-security-1234567890',
      },
    ],
  },
)

export type MessagePushContent = Static<typeof MessagePushContentSchema>

export const BlockSchema = Type.Object(
  {
    content: Type.String({
      description: 'The actual content of the block.',
      examples: ['Hello, world!'],
    }),
    name: Type.String({
      description: 'The name of the block for identification.',
      examples: ['greeting'],
    }),
    type: Type.Union([Type.Literal('text'), Type.Literal('markdown')], {
      description: 'The type of block in a message in a chat (text or markdown).',
      examples: ['text'],
    }),
  },
  {
    ref: 'Block',
    description: 'A block in a message in a chat.',
    examples: [{ content: 'Hello, world!', name: 'greeting', type: 'text' }],
  },
)

export type Block = Static<typeof BlockSchema>

export const MessageChatContentSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageChatContent'],
    }),
    connection: Type.Any({
      description: 'The channel data connection from the recipient to the underlying provider.',
    }),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Additional metadata associated with the chat message.',
          examples: [{ foo: 'bar' }],
        }),
        Type.Null(),
      ]),
    ),
    template: Type.Object(
      {
        blocks: Type.Optional(
          Type.Union([
            Type.Array(BlockSchema, { description: 'The blocks of the message in a chat.' }),
            Type.Null(),
          ]),
        ),
        json_content: Type.Optional(
          Type.Union([Type.Any({ description: 'The JSON content of the message.' }), Type.Null()]),
        ),
        summary: Type.Optional(
          Type.Union([
            Type.String({ description: 'The summary of the chat message.' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'The template structure for the chat message.' },
    ),
  },
  {
    ref: 'MessageChatContent',
    description: 'The content of a chat message.',
    examples: [
      {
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
    ],
  },
)

export type MessageChatContent = Static<typeof MessageChatContentSchema>

export const MessageInAppFeedContentSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageInAppFeedContent'],
    }),
    blocks: Type.Array(
      Type.Union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema], {
        description: 'A block in a message in an app feed.',
      }),
      { description: 'The blocks of the message in an app feed.' },
    ),
  },
  {
    ref: 'MessageInAppFeedContent',
    description: 'The content of an in-app feed message.',
    examples: [
      {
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
    ],
  },
)

export type MessageInAppFeedContent = Static<typeof MessageInAppFeedContentSchema>

export const MessageContentsSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageContent'],
    }),
    data: Type.Union(
      [
        MessageEmailContentSchema,
        MessageSmsContentSchema,
        MessagePushContentSchema,
        MessageChatContentSchema,
        MessageInAppFeedContentSchema,
      ],
      { description: 'Content data specific to the channel type.' },
    ),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the message content was created.',
      examples: ['2021-01-01T00:00:00Z'],
    }),
    message_id: Type.String({
      description: 'The unique identifier for the message content.',
      examples: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'],
    }),
  },
  {
    ref: 'MessageContents',
    description: 'The content of a message.',
    examples: [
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
  },
)

export type MessageContents = Static<typeof MessageContentsSchema>

export const BatchGetMessageContentsResponseSchema = Type.Array(MessageContentsSchema, {
  ref: 'BatchGetMessageContentsResponse',
  description: 'A list of `MessageContents`',
  examples: [
    [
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
  ],
})

export type BatchGetMessageContentsResponse = Static<typeof BatchGetMessageContentsResponseSchema>

export const ListSchedulesResponseSchema = Type.Object(
  {
    entries: Type.Array(ScheduleSchema, { description: 'A list of schedules.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListSchedulesResponse',
    description: 'A response containing a list of schedules.',
    examples: [
      {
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
    ],
  },
)

export type ListSchedulesResponse = Static<typeof ListSchedulesResponseSchema>

export const PreferenceCenterBrandingConfigSchema = Type.Object(
  {
    icon_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
          examples: ['https://example.com/icon.png'],
        }),
        Type.Null(),
      ]),
    ),
    logo_url: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
          examples: ['https://example.com/logo.png'],
        }),
        Type.Null(),
      ]),
    ),
    primary_color: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The primary color for the preference center, provided as a hex value.',
          examples: ['#0EA5E9'],
        }),
        Type.Null(),
      ]),
    ),
    primary_color_contrast: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The primary color contrast for the preference center, provided as a hex value.',
          examples: ['#0F172A'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'PreferenceCenterBrandingConfig',
    description:
      'The branding for the preference center, sourced from public environment variables.',
    examples: [
      {
        icon_url: 'https://example.com/icon.png',
        logo_url: 'https://example.com/logo.png',
        primary_color: '#0EA5E9',
        primary_color_contrast: '#0F172A',
      },
    ],
  },
)

export type PreferenceCenterBrandingConfig = Static<typeof PreferenceCenterBrandingConfigSchema>

export const PreferenceCenterConfigWithMetadataSchema = Type.Object(
  {
    account_name: Type.Union([
      Type.String({
        description: 'The name of the account that the preference center is associated with.',
        examples: ['Acme Inc.'],
      }),
      Type.Null(),
    ]),
    branding: Type.Intersect(
      [
        PreferenceCenterBrandingConfigSchema,
        Type.Object({ dark: Type.Optional(PreferenceCenterBrandingConfigSchema) }),
      ],
      {
        description:
          'The branding for the preference center, sourced from public environment variables.',
      },
    ),
    config: PreferenceCenterConfigDataSchema,
    enabled: Type.Boolean({
      description: 'Whether the preference center is enabled for this environment.',
      examples: [true],
    }),
    knock_branding_required: Type.Optional(
      Type.Boolean({
        description: 'Whether Knock branding is required in the preference center.',
        examples: [false],
      }),
    ),
    user_email: Type.Union([
      Type.String({
        description:
          'A display label for the user that the preference center is associated with, resolved as email, then user id.',
        examples: ['user@example.com'],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'PreferenceCenterConfigWithMetadata',
    description:
      'The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI.',
    examples: [
      {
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
    ],
  },
)

export type PreferenceCenterConfigWithMetadata = Static<
  typeof PreferenceCenterConfigWithMetadataSchema
>

export const WorkflowRecipientRunEventSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['WorkflowRecipientRunEvent'],
    }),
    attempt: Type.Optional(
      Type.Integer({
        description:
          'The attempt number of the workflow recipient run event. Increments for each retry.',
        examples: [1],
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Event-specific data associated with the event.' }),
        Type.Null(),
      ]),
    ),
    event: Type.String({
      description: 'The type of event that occurred.',
      examples: ['message_enqueued'],
    }),
    id: Type.String({
      description: 'The unique identifier for the event.',
      examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    status: Type.Union([Type.Literal('ok'), Type.Literal('error')], {
      description: 'Whether the event represents a successful or error state.',
      examples: ['ok'],
    }),
    step_ref: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The reference of the workflow step associated with this event.',
          examples: ['email_step_1'],
        }),
        Type.Null(),
      ]),
    ),
    step_type: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The type of workflow step associated with this event.',
          examples: ['channel'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'WorkflowRecipientRunEvent',
    description: 'An event that occurred during a workflow recipient run.',
    examples: [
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
  },
)

export type WorkflowRecipientRunEvent = Static<typeof WorkflowRecipientRunEventSchema>

export const DeleteSchedulesRequestSchema = Type.Object(
  {
    schedule_ids: Type.Array(Type.String({ description: 'Unique identifier for the schedule.' }), {
      description: 'A list of schedule IDs.',
    }),
  },
  {
    ref: 'DeleteSchedulesRequest',
    description: 'A request to delete a schedule.',
    examples: [{ schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
  },
)

export type DeleteSchedulesRequest = Static<typeof DeleteSchedulesRequestSchema>

export const SetObjectRequestSchema = Type.Object(
  {
    channel_data: Type.Optional(InlineChannelDataRequestSchema),
    locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the object.' }), Type.Null()]),
    ),
    preferences: Type.Optional(InlinePreferenceSetRequestSchema),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'SetObjectRequest',
    description:
      'A set of parameters to set an object with. Does not include the object id or collection.',
    examples: [
      {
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
    ],
  },
)

export type SetObjectRequest = Static<typeof SetObjectRequestSchema>

export const BulkUpdateMessagesForChannelRequestSchema = Type.Object(
  {
    archived: Type.Optional(
      Type.Union([Type.Literal('exclude'), Type.Literal('include'), Type.Literal('only')], {
        description: 'Limits the results to messages with the given archived status.',
      }),
    ),
    delivery_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('sent'),
          Type.Literal('delivered'),
          Type.Literal('delivery_attempted'),
          Type.Literal('undelivered'),
          Type.Literal('not_sent'),
          Type.Literal('bounced'),
        ],
        { description: 'Limits the results to messages with the given delivery status.' },
      ),
    ),
    engagement_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('seen'),
          Type.Literal('unseen'),
          Type.Literal('read'),
          Type.Literal('unread'),
          Type.Literal('archived'),
          Type.Literal('unarchived'),
          Type.Literal('link_clicked'),
          Type.Literal('interacted'),
        ],
        { description: 'Limits the results to messages with the given engagement status.' },
      ),
    ),
    has_tenant: Type.Optional(
      Type.Boolean({ description: 'Limits the results to messages that have a tenant or not.' }),
    ),
    newer_than: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Limits the results to messages inserted after the given date.',
      }),
    ),
    older_than: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Limits the results to messages inserted before the given date.',
      }),
    ),
    recipient_ids: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Limits the results to messages with the given recipient IDs.',
      }),
    ),
    tenants: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Limits the results to messages with the given tenant IDs.',
      }),
    ),
    trigger_data: Type.Optional(
      Type.String({
        description:
          'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
      }),
    ),
    workflows: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Limits the results to messages with the given workflow keys.',
      }),
    ),
  },
  {
    ref: 'BulkUpdateMessagesForChannelRequest',
    description:
      "Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation.",
    examples: [
      {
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
    ],
  },
)

export type BulkUpdateMessagesForChannelRequest = Static<
  typeof BulkUpdateMessagesForChannelRequestSchema
>

export const GuideActionResponseSchema = Type.Object(
  { status: Type.String({ description: "The status of a guide's action.", examples: ['ok'] }) },
  {
    ref: 'GuideActionResponse',
    description: 'A response for a guide action.',
    examples: [{ status: 'ok' }],
  },
)

export type GuideActionResponse = Static<typeof GuideActionResponseSchema>

export const BulkDeleteUsersRequestSchema = Type.Object(
  {
    user_ids: Type.Array(Type.String({ description: 'The unique identifier of the user.' }), {
      description: 'A list of user IDs.',
    }),
  },
  {
    ref: 'BulkDeleteUsersRequest',
    description: 'A request to delete users in bulk.',
    examples: [{ user_ids: ['user_1', 'user_2'] }],
  },
)

export type BulkDeleteUsersRequest = Static<typeof BulkDeleteUsersRequestSchema>

export const TriggerWorkflowRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    cancellation_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
        Type.Null(),
      ]),
    ),
    recipients: Type.Array(RecipientRequestSchema, {
      description:
        'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
    }),
    settings: Type.Optional(
      Type.Union([
        Type.Object(
          {
            sandbox_mode: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
                }),
                Type.Null(),
              ]),
            ),
            skip_delay: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description:
                    'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
                }),
                Type.Null(),
              ]),
            ),
          },
          { description: 'Optional settings that control how this workflow trigger is executed.' },
        ),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.Union([InlineTenantRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
  },
  {
    ref: 'TriggerWorkflowRequest',
    description: 'A request to trigger a notification workflow.',
    examples: [
      {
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
    ],
  },
)

export type TriggerWorkflowRequest = Static<typeof TriggerWorkflowRequestSchema>

export const BatchListMessagesResponseSchema = Type.Array(MessageSchema, {
  ref: 'BatchListMessagesResponse',
  description: 'The list of messages that were updated.',
  examples: [
    [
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
  ],
})

export type BatchListMessagesResponse = Static<typeof BatchListMessagesResponseSchema>

export const AudienceMemberRequestSchema = Type.Object(
  {
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The unique identifier for the tenant.',
          examples: ['ingen_isla_nublar'],
        }),
        Type.Null(),
      ]),
    ),
    user: InlineIdentifyUserRequestSchema,
  },
  {
    ref: 'AudienceMemberRequest',
    description: 'An audience member.',
    examples: [
      {
        tenant: 'ingen_isla_nublar',
        user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
      },
    ],
  },
)

export type AudienceMemberRequest = Static<typeof AudienceMemberRequestSchema>

export const RemoveAudienceMembersRequestSchema = Type.Object(
  {
    members: Type.Array(AudienceMemberRequestSchema, {
      description:
        'A list of audience members to remove. You can remove up to 1,000 members per request.',
    }),
  },
  {
    ref: 'RemoveAudienceMembersRequest',
    description: 'A request to remove a list of audience members.',
    examples: [
      {
        members: [
          {
            tenant: 'ingen_isla_nublar',
            user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
          },
        ],
      },
    ],
  },
)

export type RemoveAudienceMembersRequest = Static<typeof RemoveAudienceMembersRequestSchema>

export const UserInAppFeedSettingsResponseSchema = Type.Object(
  {
    features: Type.Object(
      {
        branding_required: Type.Boolean({
          description: "Whether branding is required for the user's feed.",
        }),
      },
      { description: "Features configuration for the user's feed." },
    ),
  },
  {
    ref: 'UserInAppFeedSettingsResponse',
    description: "The response for the user's feed settings.",
    examples: [{ features: { branding_required: true } }],
  },
)

export type UserInAppFeedSettingsResponse = Static<typeof UserInAppFeedSettingsResponseSchema>

export const SetTenantRequestSchema = Type.Object(
  {
    channel_data: Type.Optional(
      Type.Union([Type.Union([Type.Any(), Type.Null()]), InlineChannelDataRequestSchema], {
        description: 'The channel data for the tenant.',
      }),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the tenant.' }), Type.Null()]),
    ),
    settings: Type.Optional(
      Type.Object(
        {
          branding: Type.Optional(
            Type.Object(
              {
                icon_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    Type.Null(),
                  ]),
                ),
                logo_url: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    }),
                    Type.Null(),
                  ]),
                ),
                primary_color: Type.Optional(
                  Type.Union([
                    Type.String({
                      description: 'The primary color for the tenant, provided as a hex value.',
                    }),
                    Type.Null(),
                  ]),
                ),
                primary_color_contrast: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The primary color contrast for the tenant, provided as a hex value.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'The branding for the tenant.' },
            ),
          ),
          preference_set: Type.Optional(
            Type.Union([Type.Union([Type.Any(), Type.Null()]), PreferenceSetRequestSchema], {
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
    ref: 'SetTenantRequest',
    description:
      'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
    examples: [
      {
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
    ],
  },
)

export type SetTenantRequest = Static<typeof SetTenantRequestSchema>

export const ObjectReferenceSchema = Type.Object(
  {
    collection: Type.Optional(
      Type.String({
        description: 'The collection the recipient object belongs to.',
        examples: ['projects'],
      }),
    ),
    id: Type.Optional(
      Type.String({
        description: 'An identifier for the recipient object.',
        examples: ['project_123'],
      }),
    ),
  },
  {
    ref: 'ObjectReference',
    description: 'A reference to a recipient object.',
    examples: [{ collection: 'projects', id: 'project_123' }],
  },
)

export type ObjectReference = Static<typeof ObjectReferenceSchema>

export const GuideInteractedRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the channel.',
    }),
    guide_id: Type.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: Type.String({ description: 'The key of the guide.' }),
    guide_step_ref: Type.String({ description: 'The step reference of the guide.' }),
    metadata: Type.Optional(Type.Any({ description: 'Metadata about the interaction.' })),
    tenant: Type.Optional(Type.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    ref: 'GuideInteractedRequest',
    description: 'A request to mark a guide as interacted with.',
    examples: [
      {
        channel_id: '123e4567-e89b-12d3-a456-426614174000',
        guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
        guide_key: 'tour_notification',
        guide_step_ref: 'lab_tours',
        metadata: { cta: 'Reserve Spot', theme: 'amber', type: 'banner' },
        tenant: 'ingen_isla_nublar',
      },
    ],
  },
)

export type GuideInteractedRequest = Static<typeof GuideInteractedRequestSchema>

export const AuthenticationErrorSchema = Type.Object(
  {
    code: Type.String({ description: 'The error code.', examples: ['authorization'] }),
    message: Type.String({
      description: 'The error message.',
      examples: ['Access token not set.'],
    }),
    status: Type.Integer({ description: 'The HTTP status code.', examples: [403] }),
    type: Type.String({ description: 'The error type.', examples: ['authentication_error'] }),
  },
  {
    ref: 'AuthenticationError',
    description: 'Authentication error response',
    examples: [
      {
        code: 'authorization',
        message: 'Access token not set.',
        status: 403,
        type: 'authentication_error',
      },
    ],
  },
)

export type AuthenticationError = Static<typeof AuthenticationErrorSchema>

export const NotifyResponseSchema = Type.Object(
  {
    result_id: Type.String({
      description:
        'This value allows you to track individual messages associated with this trigger request.',
    }),
  },
  {
    ref: 'Notify Response',
    description: 'The response from triggering a workflow.',
    examples: [{ result_id: 'wf_1234567890abcdef' }],
  },
)

export type NotifyResponse = Static<typeof NotifyResponseSchema>

export const BulkCreateSchedulesRequestSchema = Type.Object(
  {
    schedules: Type.Array(
      Type.Object(
        {
          actor: Type.Optional(
            Type.Union([RecipientRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
              description:
                'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
            }),
          ),
          data: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
              }),
              Type.Null(),
            ]),
          ),
          ending_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The ending date and time for the schedule.',
              }),
              Type.Null(),
            ]),
          ),
          recipient: Type.Optional(RecipientRequestSchema),
          repeats: Type.Optional(
            Type.Array(ScheduleRepeatRuleSchema, {
              description: 'The repeat rule for the schedule.',
            }),
          ),
          scheduled_at: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date-time',
                description: 'The starting date and time for the schedule.',
              }),
              Type.Null(),
            ]),
          ),
          tenant: Type.Optional(
            Type.Union([InlineTenantRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
              description:
                'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
            }),
          ),
          workflow: Type.String({ description: 'The key of the workflow.' }),
        },
        { description: 'A schedule represents a recurring workflow execution.' },
      ),
      { description: 'A list of schedules.' },
    ),
  },
  {
    ref: 'BulkCreateSchedulesRequest',
    description:
      'A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique.',
    examples: [
      {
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
    ],
  },
)

export type BulkCreateSchedulesRequest = Static<typeof BulkCreateSchedulesRequestSchema>

export const SubscriptionsResponseSchema = Type.Array(SubscriptionSchema, {
  ref: 'SubscriptionsResponse',
  description: 'A response containing a list of subscriptions.',
  examples: [
    [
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
  ],
})

export type SubscriptionsResponse = Static<typeof SubscriptionsResponseSchema>

export const ListObjectPreferenceSetsResponseSchema = Type.Array(PreferenceSetSchema, {
  ref: 'ListObjectPreferenceSetsResponse',
  description: 'A list of preference sets for the object',
  examples: [
    [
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
  ],
})

export type ListObjectPreferenceSetsResponse = Static<typeof ListObjectPreferenceSetsResponseSchema>

export const MessageDeliveryLogResponseSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([Type.String(), Type.Any()], {
        description: 'The body content that was received with the response.',
      }),
    ),
    headers: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The headers that were received with the response.' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Integer({ description: 'The HTTP status code of the response.', examples: [200] }),
    ),
  },
  {
    ref: 'MessageDeliveryLogResponse',
    description: 'A message delivery log response.',
    examples: [
      { body: { success: true }, headers: { 'Content-Type': 'application/json' }, status: 200 },
    ],
  },
)

export type MessageDeliveryLogResponse = Static<typeof MessageDeliveryLogResponseSchema>

export const ChannelsForMsTeamsProviderResponseSchema = Type.Object(
  {
    ms_teams_channels: Type.Array(
      Type.Object({
        createdDateTime: Type.Optional(
          Type.String({ description: 'Microsoft Teams channel created date and time.' }),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({ description: 'Microsoft Teams channel description.' }),
            Type.Null(),
          ]),
        ),
        displayName: Type.String({ description: 'Microsoft Teams channel name.' }),
        id: Type.String({ description: 'Microsoft Teams channel ID.' }),
        isArchived: Type.Optional(
          Type.Boolean({ description: 'Whether the Microsoft Teams channel is archived.' }),
        ),
        membershipType: Type.Optional(
          Type.String({ description: 'Microsoft Teams channel membership type.' }),
        ),
      }),
      { description: 'List of Microsoft Teams channels.' },
    ),
  },
  {
    ref: 'ChannelsForMsTeamsProviderResponse',
    description:
      'The response from a Microsoft Teams provider request, containing a list of channels.',
    examples: [{ ms_teams_channels: [{ displayName: 'General', id: 'channel-id-1' }] }],
  },
)

export type ChannelsForMsTeamsProviderResponse = Static<
  typeof ChannelsForMsTeamsProviderResponseSchema
>

export const MessageDeliveryLogRequestSchema = Type.Object(
  {
    body: Type.Optional(
      Type.Union([Type.String(), Type.Any()], {
        description: 'The body content that was sent with the request.',
      }),
    ),
    headers: Type.Optional(
      Type.Union([
        Type.Any({ description: 'The headers that were sent with the request.' }),
        Type.Null(),
      ]),
    ),
    host: Type.Optional(
      Type.String({
        description: 'The host to which the request was sent.',
        examples: ['localhost'],
      }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('GET'),
          Type.Literal('POST'),
          Type.Literal('PUT'),
          Type.Literal('DELETE'),
          Type.Literal('PATCH'),
        ],
        { description: 'The HTTP method used for the request.', examples: ['GET'] },
      ),
    ),
    path: Type.Optional(
      Type.String({ description: 'The path of the URL that was requested.', examples: ['/'] }),
    ),
    query: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The query string of the URL that was requested.',
          examples: ['?foo=bar'],
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'MessageDeliveryLogRequest',
    description: 'A message delivery log request.',
    examples: [
      {
        body: { html_content: '<html></html>' },
        headers: { 'Content-Type': 'application/json' },
        host: 'localhost',
        method: 'GET',
        path: '/',
        query: '?foo=bar',
      },
    ],
  },
)

export type MessageDeliveryLogRequest = Static<typeof MessageDeliveryLogRequestSchema>

export const MessageDeliveryLogSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['MessageDeliveryLog'],
    }),
    environment_id: Type.String({
      format: 'uuid',
      description: 'The ID of the environment in which the message delivery occurred.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
    id: Type.String({
      description: 'The unique identifier for the message delivery log.',
      examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
    }),
    inserted_at: Type.String({
      description: 'Timestamp when the message delivery log was created.',
      examples: ['2021-01-01T00:00:00Z'],
    }),
    request: MessageDeliveryLogRequestSchema,
    response: MessageDeliveryLogResponseSchema,
    service_name: Type.String({
      description: 'The name of the service that processed the delivery.',
      examples: ['Postmark'],
    }),
  },
  {
    ref: 'MessageDeliveryLog',
    description:
      'A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned.',
    examples: [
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
  },
)

export type MessageDeliveryLog = Static<typeof MessageDeliveryLogSchema>

export const ListMessageDeliveryLogsResponseSchema = Type.Object(
  {
    items: Type.Array(MessageDeliveryLogSchema, {
      description:
        'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
    }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListMessageDeliveryLogsResponse',
    description: 'A message delivery log response.',
    examples: [
      {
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
    ],
  },
)

export type ListMessageDeliveryLogsResponse = Static<typeof ListMessageDeliveryLogsResponseSchema>

export const PushChannelDataFullSchema = Type.Object(
  {
    devices: Type.Array(
      Type.Object({
        locale: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            Type.Null(),
          ]),
        ),
        timezone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            Type.Null(),
          ]),
        ),
        token: Type.String({ description: 'The device token to send the push notification to.' }),
      }),
      {
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      },
    ),
    tokens: Type.Array(
      Type.String({ description: 'The device token to send the push notification to.' }),
      { description: 'A list of push channel tokens.' },
    ),
  },
  {
    ref: 'PushChannelDataFull',
    description: 'Push channel data.',
    examples: [
      {
        devices: [{ locale: 'en-US', timezone: null, token: 'push_token_1' }],
        tokens: ['push_token_1', 'push_token_2'],
      },
    ],
  },
)

export type PushChannelDataFull = Static<typeof PushChannelDataFullSchema>

export const NotifyRequestSchema = Type.Object(
  {
    actor: RecipientReferenceSchema,
    cancellation_key: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.String({ description: 'The key of the workflow to trigger.' }),
    recipients: Type.Array(RecipientReferenceSchema, { description: 'A list of recipients.' }),
  },
  {
    ref: 'Notify Request',
    description: 'A request to trigger a notification workflow.',
    examples: [
      {
        actor: 'user_123',
        cancellation_key: 'comment_123',
        data: {
          comment: 'Great work on this feature!',
          url: 'https://example.com/projects/123/comments/456',
        },
        name: 'new-comment',
        recipients: ['user_456', { collection: 'projects', id: 'project_789' }],
      },
    ],
  },
)

export type NotifyRequest = Static<typeof NotifyRequestSchema>

export const MsTeamsAuthCheckResponseSchema = Type.Object(
  {
    connection: Type.Object(
      {
        ms_teams_tenant_id: Type.Optional(
          Type.Union([
            Type.String({ description: 'The Microsoft Teams tenant ID for the connected tenant.' }),
            Type.Null(),
          ]),
        ),
        ok: Type.Boolean({ description: 'Whether the Microsoft Teams connection is valid.' }),
        reason: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The reason for the Microsoft Teams connection if it is not valid.',
            }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A Microsoft Teams connection object.' },
    ),
  },
  {
    ref: 'MsTeamsAuthCheckResponse',
    description: 'The response from a Microsoft Teams auth check request.',
    examples: [{ connection: { ms_teams_tenant_id: 'a Microsoft Teams tenant ID', ok: true } }],
  },
)

export type MsTeamsAuthCheckResponse = Static<typeof MsTeamsAuthCheckResponseSchema>

export const SlackAuthCheckResponseSchema = Type.Object(
  {
    connection: Type.Object(
      {
        ok: Type.Boolean({ description: 'Whether the Slack connection is valid.' }),
        reason: Type.Optional(
          Type.Union([
            Type.String({ description: 'The reason for the Slack connection if it is not valid.' }),
            Type.Null(),
          ]),
        ),
      },
      { description: 'A Slack connection object.' },
    ),
  },
  {
    ref: 'SlackAuthCheckResponse',
    description: 'The response from a Slack auth check request.',
    examples: [{ connection: { ok: true } }],
  },
)

export type SlackAuthCheckResponse = Static<typeof SlackAuthCheckResponseSchema>

export const IdentifyUserRequestSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.Union([Type.String({ description: 'A URL for the avatar of the user.' }), Type.Null()]),
    ),
    channel_data: Type.Optional(Type.Union([InlineChannelDataRequestSchema, Type.Null()])),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The creation date of the user from your system.',
        }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'The primary email address for the user.' }),
        Type.Null(),
      ]),
    ),
    locale: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The locale of the user. Used for [message localization](/concepts/translations).',
        }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name of the user.' }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        }),
        Type.Null(),
      ]),
    ),
    preferences: Type.Optional(Type.Union([InlinePreferenceSetRequestSchema, Type.Null()])),
    timezone: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'IdentifyUserRequest',
    description:
      "A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user.",
    examples: [
      {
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
    ],
  },
)

export type IdentifyUserRequest = Static<typeof IdentifyUserRequestSchema>

export const SetTenantResponseSchema = Type.Union([TenantSchema], {
  ref: 'SetTenantResponse',
  description: 'The response from setting a tenant.',
  examples: [
    {
      __typename: 'Tenant',
      created_at: '1993-05-24T08:30:00Z',
      id: 'ingen_isla_nublar',
      name: 'Jurassic Park',
      settings: {
        branding: {
          icon_url: 'https://example.com/trex_silhouette_icon.png',
          logo_url: 'https://example.com/amber_fossil_logo.png',
          primary_color: '#DF1A22',
          primary_color_contrast: '#FFDE00',
        },
      },
      updated_at: '1993-06-11T15:45:00Z',
    },
  ],
})

export type SetTenantResponse = Static<typeof SetTenantResponseSchema>

export const WorkflowRecipientRunSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['WorkflowRecipientRun'],
    }),
    actor: Type.Optional(
      Type.Union([RecipientReferenceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'The actor who triggered the workflow recipient run.',
      }),
    ),
    error_count: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the workflow recipient run.',
        examples: [0],
      }),
    ),
    id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the workflow recipient run (per-recipient).',
    }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
      examples: ['2025-01-01T00:00:00Z'],
    }),
    recipient: RecipientReferenceSchema,
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('processing'),
        Type.Literal('paused'),
        Type.Literal('completed'),
        Type.Literal('cancelled'),
        Type.Literal('exited'),
      ],
      {
        description:
          'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
        examples: ['completed'],
      },
    ),
    tenant: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The tenant associated with the workflow recipient run.',
          examples: ['tenant_abc'],
        }),
        Type.Null(),
      ]),
    ),
    trigger_source: WorkflowRecipientRunTriggerSourceSchema,
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
      examples: ['2025-01-01T00:05:00Z'],
    }),
    workflow: Type.String({
      description: 'The key of the workflow that was executed.',
      examples: ['comment-created'],
    }),
    workflow_run_id: Type.String({
      format: 'uuid',
      description:
        'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
    }),
  },
  {
    ref: 'WorkflowRecipientRun',
    description:
      'A workflow recipient run represents an individual execution of a workflow for a specific recipient.',
    examples: [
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
  },
)

export type WorkflowRecipientRun = Static<typeof WorkflowRecipientRunSchema>

export const ListWorkflowRecipientRunsResponseSchema = Type.Object(
  {
    items: Type.Array(WorkflowRecipientRunSchema, {
      description: 'A list of workflow recipient runs.',
    }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListWorkflowRecipientRunsResponse',
    description: 'A paginated list of workflow recipient runs.',
    examples: [
      {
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
    ],
  },
)

export type ListWorkflowRecipientRunsResponse = Static<
  typeof ListWorkflowRecipientRunsResponseSchema
>

export const PreferenceSetWorkflowsSchema = Type.Record(
  Type.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    ref: 'PreferenceSetWorkflows',
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
  },
)

export type PreferenceSetWorkflows = Static<typeof PreferenceSetWorkflowsSchema>

export const ListSubscriptionsResponseSchema = Type.Object(
  {
    entries: Type.Array(SubscriptionSchema, { description: 'A list of subscriptions.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListSubscriptionsResponse',
    description: 'A response containing a list of subscriptions.',
    examples: [
      {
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
    ],
  },
)

export type ListSubscriptionsResponse = Static<typeof ListSubscriptionsResponseSchema>

export const SuccessResponseSchema = Type.Object(
  { ok: Type.Optional(Type.String({ description: 'OK response.', examples: ['ok'] })) },
  {
    ref: 'SuccessResponse',
    description: 'A response indicating the operation was successful.',
    examples: [{ ok: 'ok' }],
  },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const UserRecipientSchema = Type.String({
  ref: 'UserRecipient',
  description: 'The ID of the user which is used as the reference for the recipient.',
  examples: ['user_123'],
})

export type UserRecipient = Static<typeof UserRecipientSchema>

export const ListActivitiesResponseSchema = Type.Object(
  {
    items: Type.Array(ActivitySchema, { description: 'A list of activities.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListActivitiesResponse',
    description:
      'Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity.',
    examples: [
      {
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
    ],
  },
)

export type ListActivitiesResponse = Static<typeof ListActivitiesResponseSchema>

export const UpdateSchedulesRequestSchema = Type.Object(
  {
    actor: Type.Optional(
      Type.Union([RecipientReferenceSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      }),
    ),
    data: Type.Optional(
      Type.Union([
        Type.Any({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
        Type.Null(),
      ]),
    ),
    ending_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The ending date and time for the schedule.',
        }),
        Type.Null(),
      ]),
    ),
    repeats: Type.Optional(
      Type.Array(ScheduleRepeatRuleSchema, { description: 'The repeat rule for the schedule.' }),
    ),
    schedule_ids: Type.Array(
      Type.String({ format: 'uuid', description: 'Unique identifier for the schedule.' }),
      { description: 'A list of schedule IDs.' },
    ),
    scheduled_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'The starting date and time for the schedule.',
        }),
        Type.Null(),
      ]),
    ),
    tenant: Type.Optional(
      Type.Union([InlineTenantRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      }),
    ),
  },
  {
    ref: 'UpdateSchedulesRequest',
    description: 'A request to update a schedule.',
    examples: [
      {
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
    ],
  },
)

export type UpdateSchedulesRequest = Static<typeof UpdateSchedulesRequestSchema>

export const ListMessageEventsResponseSchema = Type.Object(
  {
    items: Type.Array(MessageEventSchema, { description: 'A list of message events.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListMessageEventsResponse',
    description:
      'Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message.',
    examples: [
      {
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
    ],
  },
)

export type ListMessageEventsResponse = Static<typeof ListMessageEventsResponseSchema>

export const BulkDeleteSubscriptionsRequestSchema = Type.Object(
  {
    subscriptions: Type.Array(
      Type.Object(
        {
          id: Type.String({ description: 'Unique identifier for the object.' }),
          recipients: Type.Array(RecipientReferenceSchema, {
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
    ref: 'BulkDeleteSubscriptionsRequest',
    description:
      'A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
    examples: [
      {
        subscriptions: [
          {
            id: 'subscribed-to-object-1',
            recipients: [
              { collection: 'projects', id: 'subscriber-project-1' },
              'subscriber-user-1',
            ],
          },
          { id: 'subscribed-to-object-2', recipients: ['subscriber-user-2'] },
        ],
      },
    ],
  },
)

export type BulkDeleteSubscriptionsRequest = Static<typeof BulkDeleteSubscriptionsRequestSchema>

export const AddAudienceMembersRequestSchema = Type.Object(
  {
    members: Type.Array(AudienceMemberRequestSchema, {
      description:
        'A list of audience members to add. You can add up to 1,000 members per request.',
    }),
  },
  {
    ref: 'AddAudienceMembersRequest',
    description: 'A request to add a list of audience members.',
    examples: [
      {
        members: [
          {
            tenant: 'ingen_isla_nublar',
            user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
          },
        ],
      },
    ],
  },
)

export type AddAudienceMembersRequest = Static<typeof AddAudienceMembersRequestSchema>

export const TriggerWorkflowResponseSchema = Type.Object(
  {
    workflow_run_id: Type.String({
      format: 'uuid',
      description:
        'This value allows you to track individual messages associated with this trigger request.',
      examples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  },
  {
    ref: 'TriggerWorkflowResponse',
    description: 'The response from triggering a workflow.',
    examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
  },
)

export type TriggerWorkflowResponse = Static<typeof TriggerWorkflowResponseSchema>

export const UpsertSubscriptionsRequestSchema = Type.Object(
  {
    properties: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'The custom properties associated with the subscription relationship.',
        }),
        Type.Null(),
      ]),
    ),
    recipients: Type.Array(RecipientRequestSchema, {
      description:
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    }),
  },
  {
    ref: 'UpsertSubscriptionsRequest',
    description: 'A request to upsert subscriptions for a set of recipients.',
    examples: [{ properties: { key: 'value' }, recipients: ['user_1', 'user_2'] }],
  },
)

export type UpsertSubscriptionsRequest = Static<typeof UpsertSubscriptionsRequestSchema>

export const GuideResetRequestSchema = Type.Object(
  {
    guide_key: Type.String({ description: 'The key of the guide.' }),
    tenant: Type.Optional(Type.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    ref: 'GuideResetRequest',
    description: "A request to reset a guide's engagement state.",
    examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
  },
)

export type GuideResetRequest = Static<typeof GuideResetRequestSchema>

export const BatchMessagesStatusRequestSchema = Type.Object(
  {
    message_ids: Type.Array(
      Type.String({ description: 'The message ID to update the status of.' }),
      { description: 'The message IDs to update the status of.' },
    ),
  },
  {
    ref: 'BatchMessagesStatusRequest',
    description: 'Request to update the status of multiple messages in batch.',
    examples: [{ message_ids: ['2w3YUpTTOxuDvZFji8OMsKrG176', '2w3YVRbPXMIh8Zq6oBFcVDA5xes'] }],
  },
)

export type BatchMessagesStatusRequest = Static<typeof BatchMessagesStatusRequestSchema>

export const ListTenantsResponseSchema = Type.Object(
  {
    entries: Type.Array(TenantSchema, { description: 'A list of tenants.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListTenantsResponse',
    description: 'A response containing a list of tenants.',
    examples: [
      {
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
    ],
  },
)

export type ListTenantsResponse = Static<typeof ListTenantsResponseSchema>

export const CancelRequestSchema = Type.Object(
  {
    cancellation_key: Type.String({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
    name: Type.String({ description: 'The key of the workflow to cancel.' }),
    recipients: Type.Optional(
      Type.Array(RecipientReferenceSchema, {
        description:
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
      }),
    ),
  },
  {
    ref: 'Cancel Request',
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
    examples: [{ cancellation_key: 'comment_123', name: 'new-comment', recipients: ['user_456'] }],
  },
)

export type CancelRequest = Static<typeof CancelRequestSchema>

export const WorkflowRecipientRunDetailSchema = Type.Intersect(
  [
    WorkflowRecipientRunSchema,
    Type.Object({
      events: Type.Array(WorkflowRecipientRunEventSchema, {
        description: 'A list of events that occurred during the workflow recipient run.',
      }),
    }),
  ],
  {
    ref: 'WorkflowRecipientRunDetail',
    description: 'A single workflow recipient run with its events.',
    examples: [
      {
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
    ],
  },
)

export type WorkflowRecipientRunDetail = Static<typeof WorkflowRecipientRunDetailSchema>

export const GuideSeenRequestSchema = Type.Object(
  {
    channel_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the channel.',
    }),
    content: Type.Any({ description: 'The content of the guide.' }),
    data: Type.Optional(Type.Any({ description: 'The data of the guide.' })),
    guide_id: Type.String({ format: 'uuid', description: 'The unique identifier for the guide.' }),
    guide_key: Type.String({ description: 'The key of the guide.' }),
    guide_step_ref: Type.String({ description: 'The step reference of the guide.' }),
    tenant: Type.Optional(Type.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    ref: 'GuideSeenRequest',
    description: 'A request to mark a guide as seen.',
    examples: [
      {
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
    ],
  },
)

export type GuideSeenRequest = Static<typeof GuideSeenRequestSchema>

export const ListAudienceMembersResponseSchema = Type.Object(
  {
    entries: Type.Array(AudienceMemberSchema, { description: 'A list of audience members.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListAudienceMembersResponse',
    description: 'A paginated list of audience members.',
    examples: [
      {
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
    ],
  },
)

export type ListAudienceMembersResponse = Static<typeof ListAudienceMembersResponseSchema>

export const BulkSetObjectRequestSchema = Type.Object(
  {
    channel_data: Type.Optional(
      Type.Union([InlineChannelDataRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      }),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the resource was created.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ description: 'Unique identifier for the object.' }),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'An optional name for the object.' }), Type.Null()]),
    ),
    preferences: Type.Optional(
      Type.Union([InlinePreferenceSetRequestSchema, Type.Union([Type.Any(), Type.Null()])], {
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      }),
    ),
  },
  {
    ref: 'BulkSetObjectRequest',
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
    examples: [{ id: 'project_1', name: 'My project' }],
  },
)

export type BulkSetObjectRequest = Static<typeof BulkSetObjectRequestSchema>

export const BulkPreferenceSetRequestSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the category and the values are the preference settings for that category.',
        },
      ),
    ),
    channel_types: Type.Optional(
      Type.Union([PreferenceSetChannelTypesSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: Type.Optional(
      Type.Union([PreferenceSetChannelsSchema, Type.Union([Type.Any(), Type.Null()])], {
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    commercial_subscribed: Type.Optional(
      Type.Union(
        [
          Type.Boolean(),
          PreferenceSetCommercialSubscribedSettingSchema,
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Identifier for the preference set to update. Can be `default` or a tenant ID.',
        examples: ['default'],
      }),
    ),
    workflows: Type.Optional(
      Type.Union(
        [
          Type.Record(Type.String(), PreferenceSetWorkflowCategorySettingSchema, {
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [
              {
                'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                'welcome-sequence': true,
              },
            ],
          }),
          Type.Union([Type.Any(), Type.Null()]),
        ],
        {
          description:
            'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        },
      ),
    ),
  },
  {
    ref: 'BulkPreferenceSetRequest',
    description:
      'A preference set to apply in a bulk operation. Always replaces existing preferences for the specified set.',
    examples: [
      {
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
    ],
  },
)

export type BulkPreferenceSetRequest = Static<typeof BulkPreferenceSetRequestSchema>

export const BulkSetUserPreferencesRequestSchema = Type.Object(
  {
    preferences: BulkPreferenceSetRequestSchema,
    user_ids: Type.Array(Type.String({ description: 'The unique identifier of the user.' }), {
      description: 'A list of user IDs.',
    }),
  },
  {
    ref: 'BulkSetUserPreferencesRequest',
    description: 'A request to set preferences for a set of users in bulk.',
    examples: [
      {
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
    ],
  },
)

export type BulkSetUserPreferencesRequest = Static<typeof BulkSetUserPreferencesRequestSchema>

export const BulkSetTenantsRequestSchema = Type.Object(
  {
    tenants: Type.Array(InlineTenantRequestSchema, { description: 'The tenants to be upserted.' }),
  },
  {
    ref: 'BulkSetTenantsRequest',
    description: 'A request to set tenants in bulk.',
    examples: [{ tenants: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] }],
  },
)

export type BulkSetTenantsRequest = Static<typeof BulkSetTenantsRequestSchema>

export const PreferenceSetRequestWorkflowsSchema = Type.Record(
  Type.String(),
  PreferenceSetWorkflowCategorySettingSchema,
  {
    ref: 'PreferenceSetRequestWorkflows',
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    examples: [
      {
        'dinosaurs-loose': { channel_types: { email: false, sms: true } },
        'welcome-sequence': true,
      },
    ],
  },
)

export type PreferenceSetRequestWorkflows = Static<typeof PreferenceSetRequestWorkflowsSchema>

export const UserReferenceSchema = Type.String({
  ref: 'UserReference',
  description: 'The ID of the user which is used as the reference for the recipient.',
  examples: ['user_123'],
})

export type UserReference = Static<typeof UserReferenceSchema>

export const ChannelDataRequestSchema = Type.Object(
  {
    data: Type.Union(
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
    ref: 'ChannelDataRequest',
    description: 'A request to set channel data for a type of channel.',
    examples: [{ data: { tokens: ['push_token_1'] } }],
  },
)

export type ChannelDataRequest = Static<typeof ChannelDataRequestSchema>

export const GuideUnarchivedRequestSchema = Type.Object(
  {
    guide_key: Type.String({ description: 'The key of the guide.' }),
    tenant: Type.Optional(Type.String({ description: 'The tenant ID of the guide.' })),
  },
  {
    ref: 'GuideUnarchivedRequest',
    description: 'A request to mark a guide as unarchived.',
    examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
  },
)

export type GuideUnarchivedRequest = Static<typeof GuideUnarchivedRequestSchema>

export const ListObjectsResponseSchema = Type.Object(
  {
    entries: Type.Array(ObjectSchema, { description: 'A list of objects.' }),
    page_info: PageInfoSchema,
  },
  {
    ref: 'ListObjectsResponse',
    description: 'A paginated list of objects in a collection.',
    examples: [
      {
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
    ],
  },
)

export type ListObjectsResponse = Static<typeof ListObjectsResponseSchema>

export const BulkOperationSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['BulkOperation'],
    }),
    completed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the bulk operation was completed.',
        }),
        Type.Null(),
      ]),
    ),
    error_count: Type.Optional(
      Type.Integer({ description: 'The number of failed operations.', examples: [0] }),
    ),
    error_items: Type.Optional(
      Type.Array(
        Type.Object({
          collection: Type.Optional(
            Type.Union([
              Type.String({ description: 'The collection this object belongs to.' }),
              Type.Null(),
            ]),
          ),
          id: Type.String({ description: 'Unique identifier for the object.' }),
        }),
        { description: 'A list of items that failed to be processed.' },
      ),
    ),
    estimated_total_rows: Type.Integer({
      description: 'The estimated total number of rows to process.',
      examples: [1000],
    }),
    failed_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the bulk operation failed.',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({ format: 'uuid', description: 'Unique identifier for the bulk operation.' }),
    inserted_at: Type.String({
      format: 'date-time',
      description: 'Timestamp when the resource was created.',
    }),
    name: Type.String({
      description: 'The name of the bulk operation.',
      examples: ['Bulk operation name'],
    }),
    processed_rows: Type.Integer({
      description: 'The number of rows processed so far.',
      examples: [0],
    }),
    progress_path: Type.Optional(
      Type.String({ format: 'uri', description: "The URI to the bulk operation's progress." }),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description: 'Timestamp when the bulk operation was started.',
        }),
        Type.Null(),
      ]),
    ),
    status: Type.Union(
      [
        Type.Literal('queued'),
        Type.Literal('processing'),
        Type.Literal('completed'),
        Type.Literal('failed'),
      ],
      { description: 'The status of the bulk operation.', examples: ['queued'] },
    ),
    success_count: Type.Integer({
      description: 'The number of successful operations.',
      examples: [0],
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'The timestamp when the resource was last updated.',
    }),
  },
  {
    ref: 'BulkOperation',
    description: 'A bulk operation entity.',
    examples: [
      {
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
    ],
  },
)

export type BulkOperation = Static<typeof BulkOperationSchema>

export const DeleteSubscriptionsRequestSchema = Type.Object(
  {
    recipients: Type.Array(RecipientReferenceSchema, {
      description:
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    }),
  },
  {
    ref: 'DeleteSubscriptionsRequest',
    description: 'A request to delete subscriptions for a set of recipients.',
    examples: [{ recipients: ['user_123'] }],
  },
)

export type DeleteSubscriptionsRequest = Static<typeof DeleteSubscriptionsRequestSchema>

export const AWSSNSPushChannelDataFullSchema = Type.Object(
  {
    devices: Type.Array(
      Type.Object({
        locale: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            }),
            Type.Null(),
          ]),
        ),
        target_arn: Type.String({
          description:
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        }),
        timezone: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            }),
            Type.Null(),
          ]),
        ),
      }),
      {
        description:
          'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      },
    ),
    target_arns: Type.Array(
      Type.String({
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
    ref: 'AWSSNSPushChannelDataFull',
    description: 'AWS SNS push channel data.',
    examples: [
      {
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
    ],
  },
)

export type AWSSNSPushChannelDataFull = Static<typeof AWSSNSPushChannelDataFullSchema>

export const ChannelDataSchema = Type.Object(
  {
    __typename: Type.String({
      description: 'The typename of the schema.',
      examples: ['ChannelData'],
    }),
    channel_id: Type.String({
      format: 'uuid',
      description: 'The unique identifier for the channel.',
    }),
    data: Type.Union(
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
    provider: Type.Optional(
      Type.Union(
        [
          Type.Literal('push_fcm'),
          Type.Literal('push_apns'),
          Type.Literal('push_aws_sns'),
          Type.Literal('push_expo'),
          Type.Literal('push_one_signal'),
          Type.Literal('chat_slack'),
          Type.Literal('chat_ms_teams'),
          Type.Literal('chat_discord'),
          Type.Literal('http_knock_webhook'),
        ],
        { description: 'The type of provider.', examples: ['push_fcm'] },
      ),
    ),
  },
  {
    ref: 'ChannelData',
    description: 'Channel data for a given channel type.',
    examples: [
      {
        __typename: 'ChannelData',
        channel_id: '123e4567-e89b-12d3-a456-426614174000',
        data: {
          devices: [{ locale: null, timezone: null, token: 'device_1' }],
          tokens: ['push_token_1'],
        },
      },
    ],
  },
)

export type ChannelData = Static<typeof ChannelDataSchema>

export const BulkDeleteObjectsRequestSchema = Type.Object(
  { object_ids: Type.Array(Type.String(), { description: 'List of object IDs to delete.' }) },
  {
    ref: 'BulkDeleteObjectsRequest',
    description: 'Request body for bulk deleting objects.',
    examples: [{ object_ids: ['obj_123', 'obj_456', 'obj_789'] }],
  },
)

export type BulkDeleteObjectsRequest = Static<typeof BulkDeleteObjectsRequestSchema>

export const BatchMessagesInteractedRequestSchema = Type.Object(
  {
    message_ids: Type.Array(Type.String(), {
      description: 'The message IDs to batch mark as interacted with.',
    }),
    metadata: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Metadata about the interaction.', examples: [{ key: 'value' }] }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'BatchMessagesInteractedRequest',
    description: 'A request to batch mark messages as interacted with.',
    examples: [{ message_ids: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'], metadata: { key: 'value' } }],
  },
)

export type BatchMessagesInteractedRequest = Static<typeof BatchMessagesInteractedRequestSchema>

export const BulkSetObjectsRequestSchema = Type.Object(
  { objects: Type.Array(BulkSetObjectRequestSchema, { description: 'A list of objects.' }) },
  {
    ref: 'BulkSetObjectsRequest',
    description: 'A request to set objects in bulk.',
    examples: [{ objects: [{ id: 'project_1', name: 'My project' }] }],
  },
)

export type BulkSetObjectsRequest = Static<typeof BulkSetObjectsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }
