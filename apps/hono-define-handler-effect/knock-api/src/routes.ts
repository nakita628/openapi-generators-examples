import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['User'],
  }),
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A URL for the avatar of the user.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The creation date of the user from your system.' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary email address for the user.',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name of the user.' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the resource was last updated.' }),
}).annotate({
  description:
    'A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier.',
  jsonSchemaExamples: [
    {
      __typename: 'User',
      created_at: null,
      email: 'ian.malcolm@chaos.theory',
      id: 'user_id',
      name: 'Dr. Ian Malcolm',
      updated_at: '2024-05-22T12:00:00Z',
    },
  ],
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const ObjectSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['Object'],
  }),
  collection: Schema.String.annotate({ description: 'The collection this object belongs to.' }),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the resource was created.' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
  properties: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'The custom properties associated with the object.' }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the resource was last updated.' }),
}).annotate({
  description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  jsonSchemaExamples: [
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
})

export type Object = Schema.Schema.Type<typeof ObjectSchema>

export const RecipientSchema = Schema.Union([UserSchema, ObjectSchema]).annotate({
  description: 'A recipient of a notification, which is either a user or an object.',
  jsonSchemaExamples: [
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

export type Recipient = Schema.Schema.Type<typeof RecipientSchema>

export const ActivitySchema = Schema.Struct({
  __typename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The typename of the schema.',
      jsonSchemaExamples: ['Activity'],
    }),
  ),
  actor: Schema.optionalKey(
    Schema.Union([RecipientSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'The actor who performed the activity.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The workflow trigger `data` payload associated with the activity.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unique identifier for the activity.',
      jsonSchemaExamples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
    }),
  ),
  inserted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the activity was created.' }),
  ),
  recipient: Schema.optionalKey(RecipientSchema),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Timestamp when the activity was last updated.' }),
  ),
}).annotate({
  description:
    'An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity.',
  jsonSchemaExamples: [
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
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const MessageInAppFeedContentBlockSchema = Schema.Struct({
  content: Schema.String.annotate({
    description: 'The content of the block in a message in an app feed.',
  }),
  name: Schema.String.annotate({
    description: 'The name of the block in a message in an app feed.',
  }),
  rendered: Schema.String.annotate({ description: 'The rendered HTML version of the content.' }),
  type: Schema.Literals(['markdown', 'text']).annotate({
    description: 'The type of block in a message in an app feed.',
  }),
}).annotate({
  description: 'A block in a message in an app feed.',
  jsonSchemaExamples: [
    {
      content: 'This is a message in an app feed',
      name: 'body',
      rendered: '<p>This is a message in an app feed</p>',
      type: 'markdown',
    },
  ],
})

export type MessageInAppFeedContentBlock = Schema.Schema.Type<
  typeof MessageInAppFeedContentBlockSchema
>

export const MessageInAppFeedButtonSetBlockSchema = Schema.Struct({
  buttons: Schema.Array(
    Schema.Struct({
      action: Schema.String.annotate({
        description: 'The action to take when the button is clicked.',
      }),
      label: Schema.String.annotate({ description: 'The label of the button.' }),
      name: Schema.String.annotate({ description: 'The name of the button.' }),
    }).annotate({ description: 'A button in an in app feed message.' }),
  ).annotate({ description: 'A list of buttons in an in app feed message.' }),
  name: Schema.String.annotate({
    description: 'The name of the button set in a message in an app feed.',
  }),
  type: Schema.Literal('button_set').annotate({
    description: 'The type of block in a message in an app feed.',
  }),
}).annotate({
  description: 'A button set block in a message in an app feed.',
  jsonSchemaExamples: [
    {
      buttons: [{ action: 'action_1', label: 'Action 1', name: 'primary' }],
      name: 'actions',
      type: 'button_set',
    },
  ],
})

export type MessageInAppFeedButtonSetBlock = Schema.Schema.Type<
  typeof MessageInAppFeedButtonSetBlockSchema
>

export const InAppFeedItemSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['FeedItem'],
  }),
  activities: Schema.Array(ActivitySchema).annotate({
    description: 'List of activities associated with this feed item.',
  }),
  actors: Schema.Array(RecipientSchema).annotate({
    description: 'List of actors associated with this feed item.',
  }),
  archived_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the feed item was archived.',
    }),
  ),
  blocks: Schema.Array(
    Schema.Union([
      MessageInAppFeedContentBlockSchema,
      MessageInAppFeedButtonSetBlockSchema,
    ]).annotate({ description: 'A content block for the feed, can be content or a button set.' }),
  ).annotate({ description: 'Content blocks that make up the feed item.' }),
  clicked_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the feed item was clicked.',
    }),
  ),
  data: Schema.NullOr(Schema.Unknown).annotate({
    description: 'Additional data associated with the feed item.',
  }),
  id: Schema.String.annotate({
    description: 'Unique identifier for the feed.',
    jsonSchemaExamples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
  }),
  inserted_at: Schema.String.annotate({ description: 'Timestamp when the resource was created.' }),
  interacted_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the feed item was interacted with.',
    }),
  ),
  link_clicked_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when a link within the feed item was clicked.',
    }),
  ),
  read_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the feed item was marked as read.',
    }),
  ),
  seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the feed item was marked as seen.',
    }),
  ),
  source: Schema.Struct({
    __typename: Schema.String.annotate({
      description: 'The typename of the schema.',
      jsonSchemaExamples: ['Workflow'],
    }),
    categories: Schema.Array(Schema.String).annotate({
      description: 'Categories this workflow belongs to.',
    }),
    key: Schema.String.annotate({ description: 'The key of the workflow.' }),
    version_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The workflow version ID.',
    }),
  }).annotate({ description: 'Source information for the feed item.' }),
  tenant: Schema.NullOr(Schema.String).annotate({
    description: 'Tenant ID that the feed item belongs to.',
  }),
  total_activities: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of activities related to this feed item.',
    jsonSchemaExamples: [10],
  }),
  total_actors: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total number of actors related to this feed item.',
    jsonSchemaExamples: [5],
  }),
  updated_at: Schema.String.annotate({
    description: 'The timestamp when the resource was last updated.',
  }),
}).annotate({
  description: "An in-app feed message in a user's feed.",
  jsonSchemaExamples: [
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
})

export type InAppFeedItem = Schema.Schema.Type<typeof InAppFeedItemSchema>

export const PageInfoSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['PageInfo'],
  }),
  after: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The cursor to fetch entries after.' }),
  ),
  before: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The cursor to fetch entries before.' }),
  ),
  page_size: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of items per page (defaults to 50).',
  }),
}).annotate({
  description: 'Pagination information for a list of resources.',
  jsonSchemaExamples: [{ __typename: 'PageInfo', after: null, before: null, page_size: 25 }],
})

export type PageInfo = Schema.Schema.Type<typeof PageInfoSchema>

export const UserInAppFeedResponseSchema = Schema.Struct({
  entries: Schema.Array(InAppFeedItemSchema).annotate({
    description: "The list of feed items in the user's feed.",
  }),
  meta: Schema.Struct({
    __typename: Schema.String.annotate({
      description: 'The typename of the schema.',
      jsonSchemaExamples: ['FeedMetadata'],
    }),
    total_count: Schema.Number.check(Schema.isInt()).annotate({
      description: "The total number of feed items in the user's feed.",
      jsonSchemaExamples: [100],
    }),
    unread_count: Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of unread feed items in the user's feed.",
      jsonSchemaExamples: [10],
    }),
    unseen_count: Schema.Number.check(Schema.isInt()).annotate({
      description: "The number of unseen feed items in the user's feed.",
      jsonSchemaExamples: [5],
    }),
  }).annotate({
    description: "The metadata for the user's feed.",
    jsonSchemaExamples: [
      { __typename: 'FeedMetadata', total_count: 100, unread_count: 10, unseen_count: 5 },
    ],
  }),
  page_info: PageInfoSchema,
  vars: Schema.Unknown.annotate({ description: 'Additional variables for the feed item.' }),
}).annotate({
  description: 'A paginated list of feed items.',
  jsonSchemaExamples: [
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
})

export type UserInAppFeedResponse = Schema.Schema.Type<typeof UserInAppFeedResponseSchema>

export const ConditionSchema = Schema.Struct({
  argument: Schema.NullOr(Schema.String).annotate({
    description: 'The argument value to compare against in the condition.',
    jsonSchemaExamples: ['some_property'],
  }),
  operator: Schema.Literals([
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
  ]).annotate({
    description: 'The operator to use in the condition evaluation.',
    jsonSchemaExamples: ['equal_to'],
  }),
  variable: Schema.String.annotate({
    description: 'The variable to be evaluated in the condition.',
    jsonSchemaExamples: ['recipient.property'],
  }),
}).annotate({
  description: 'A condition to be evaluated.',
  jsonSchemaExamples: [
    { argument: 'frog_genome', operator: 'contains', variable: 'specimen.dna_sequence' },
  ],
})

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const PreferenceSetChannelTypeSettingSchema = Schema.Struct({
  conditions: Schema.Array(ConditionSchema).annotate({
    description: 'A list of conditions to apply to a channel type.',
  }),
}).annotate({
  description:
    'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
  jsonSchemaExamples: [
    { conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }] },
  ],
})

export type PreferenceSetChannelTypeSetting = Schema.Schema.Type<
  typeof PreferenceSetChannelTypeSettingSchema
>

export const PreferenceSetChannelTypesSchema = Schema.Struct({
  chat: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
  http: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
  in_app_feed: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
  push: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
  sms: Schema.optionalKey(
    Schema.Union([Schema.Boolean, PreferenceSetChannelTypeSettingSchema]).annotate({
      description: 'Whether the channel type is enabled for the preference set.',
    }),
  ),
}).annotate({
  description: 'Channel type preferences.',
  jsonSchemaExamples: [
    {
      email: true,
      sms: {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    },
  ],
})

export type PreferenceSetChannelTypes = Schema.Schema.Type<typeof PreferenceSetChannelTypesSchema>

export const PreferenceSetChannelSettingSchema = Schema.Struct({
  conditions: Schema.Array(ConditionSchema).annotate({
    description: 'A list of conditions to apply to a specific channel.',
  }),
}).annotate({
  description:
    'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
  jsonSchemaExamples: [
    { conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }] },
  ],
})

export type PreferenceSetChannelSetting = Schema.Schema.Type<
  typeof PreferenceSetChannelSettingSchema
>

export const PreferenceSetChannelsSchema = Schema.Record(
  Schema.String,
  Schema.Union([Schema.Boolean, PreferenceSetChannelSettingSchema]).annotate({
    description:
      'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
  }),
).annotate({
  description: 'Channel preferences.',
  jsonSchemaExamples: [
    {
      '2f641633-95d3-4555-9222-9f1eb7888a80': {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
      'aef6e715-df82-4ab6-b61e-b743e249f7b6': true,
    },
  ],
})

export type PreferenceSetChannels = Schema.Schema.Type<typeof PreferenceSetChannelsSchema>

export const PreferenceSetWorkflowCategorySettingSchema = Schema.Union([
  Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  Schema.Struct({
    channel_types: Schema.optionalKey(
      Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate({
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      }),
    ),
    channels: Schema.optionalKey(
      Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      }),
    ),
    conditions: Schema.optionalKey(
      Schema.NullOr(Schema.Array(ConditionSchema)).annotate({
        description: 'A list of conditions to apply to a channel type.',
      }),
    ),
  }).annotate({
    description:
      'The settings object for a workflow or category, where you can specify channel types or conditions.',
    jsonSchemaExamples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
        conditions: null,
      },
    ],
  }),
]).annotate({
  description: 'Workflow or category preferences within a preference set',
  jsonSchemaExamples: [
    { channel_types: { email: false }, channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true } },
  ],
})

export type PreferenceSetWorkflowCategorySetting = Schema.Schema.Type<
  typeof PreferenceSetWorkflowCategorySettingSchema
>

export const PreferenceSetCommercialSubscribedSettingSchema = Schema.Struct({
  conditions: Schema.Array(ConditionSchema).annotate({
    description: 'A list of conditions to apply to the commercial subscribed preference.',
  }),
}).annotate({
  description:
    'A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply.',
  jsonSchemaExamples: [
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
})

export type PreferenceSetCommercialSubscribedSetting = Schema.Schema.Type<
  typeof PreferenceSetCommercialSubscribedSettingSchema
>

export const PreferenceSetRequestSchema = Schema.Struct({
  __persistence_strategy__: Schema.optionalKey(
    Schema.Literals(['merge', 'replace']).annotate({
      description:
        "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
        jsonSchemaExamples: [
          { marketing: { channel_types: { email: false } }, transactional: true },
        ],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the category and the values are the preference settings for that category.',
    }),
  ),
  channel_types: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel type and the values are the preference settings for that channel type.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    }),
  ),
  commercial_subscribed: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean,
      PreferenceSetCommercialSubscribedSettingSchema,
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    }),
  ),
  workflows: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        jsonSchemaExamples: [
          {
            'dinosaurs-loose': { channel_types: { email: false, sms: true } },
            'welcome-sequence': true,
          },
        ],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    }),
  ),
}).annotate({
  description: 'A request to set a preference set for a recipient.',
  jsonSchemaExamples: [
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
})

export type PreferenceSetRequest = Schema.Schema.Type<typeof PreferenceSetRequestSchema>

export const ChannelsForSlackProviderResponseSchema = Schema.Struct({
  next_cursor: Schema.NullOr(Schema.String).annotate({
    description:
      'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
  }),
  slack_channels: Schema.Array(
    Schema.Struct({
      context_team_id: Schema.String.annotate({
        description: 'The team ID that the Slack channel belongs to.',
      }),
      id: Schema.String.annotate({ description: 'A Slack channel ID from the Slack provider.' }),
      is_im: Schema.Boolean.annotate({
        description: 'Whether the Slack channel is an IM channel.',
      }),
      is_private: Schema.Boolean.annotate({ description: 'Whether the Slack channel is private.' }),
      name: Schema.String.annotate({ description: 'Slack channel name.' }),
    }).annotate({ description: 'A Slack channel.' }),
  ).annotate({ description: 'List of Slack channels.' }),
}).annotate({
  description: 'The response from a Slack provider request, containing a list of channels.',
  jsonSchemaExamples: [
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
})

export type ChannelsForSlackProviderResponse = Schema.Schema.Type<
  typeof ChannelsForSlackProviderResponseSchema
>

export const AudienceMemberSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['AudienceMember'],
  }),
  added_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the resource was created.',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier for the tenant.',
      jsonSchemaExamples: ['acme_corp'],
    }),
  ),
  user: UserSchema,
  user_id: Schema.String.annotate({
    description: 'The unique identifier of the user.',
    jsonSchemaExamples: ['user_123'],
  }),
}).annotate({
  description: 'An audience member.',
  jsonSchemaExamples: [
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
})

export type AudienceMember = Schema.Schema.Type<typeof AudienceMemberSchema>

export const SubscriptionSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['Subscription'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the resource was created.',
    jsonSchemaExamples: ['2021-01-01T00:00:00Z'],
  }),
  object: ObjectSchema,
  properties: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The custom properties associated with the subscription relationship.',
    }),
  ),
  recipient: RecipientSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the resource was last updated.',
    jsonSchemaExamples: ['2021-01-01T00:00:00Z'],
  }),
}).annotate({
  description: 'A subscription object.',
  jsonSchemaExamples: [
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
})

export type Subscription = Schema.Schema.Type<typeof SubscriptionSchema>

export const RecipientReferenceSchema = Schema.Union([
  Schema.String.annotate({
    description: 'The ID of the user which is used as the reference for the recipient.',
    jsonSchemaExamples: ['user_123'],
  }),
  Schema.Struct({
    collection: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The collection the recipient object belongs to.',
        jsonSchemaExamples: ['projects'],
      }),
    ),
    id: Schema.optionalKey(
      Schema.String.annotate({
        description: 'An identifier for the recipient object.',
        jsonSchemaExamples: ['project_123'],
      }),
    ),
  }).annotate({
    description: 'A reference to a recipient object.',
    jsonSchemaExamples: [{ collection: 'projects', id: 'project_123' }],
  }),
]).annotate({
  description:
    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
  jsonSchemaExamples: ['user_123'],
})

export type RecipientReference = Schema.Schema.Type<typeof RecipientReferenceSchema>

export const PushChannelDataTokensOnlySchema = Schema.Struct({
  tokens: Schema.Array(
    Schema.String.annotate({ description: 'The device token to send the push notification to.' }),
  ).annotate({ description: 'A list of push channel tokens.' }),
}).annotate({
  description: 'Push channel data.',
  jsonSchemaExamples: [{ tokens: ['push_token_1', 'push_token_2'] }],
})

export type PushChannelDataTokensOnly = Schema.Schema.Type<typeof PushChannelDataTokensOnlySchema>

export const PushChannelDataDevicesOnlySchema = Schema.Struct({
  devices: Schema.Array(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
      ),
      timezone: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
      ),
      token: Schema.String.annotate({
        description: 'The device token to send the push notification to.',
      }),
    }),
  ).annotate({
    description:
      'A list of devices. Each device contains a token, and optionally a locale and timezone.',
  }),
}).annotate({
  description: 'Push channel data.',
  jsonSchemaExamples: [
    { devices: [{ locale: 'en-US', timezone: 'America/Los_Angeles', token: 'push_token_1' }] },
  ],
})

export type PushChannelDataDevicesOnly = Schema.Schema.Type<typeof PushChannelDataDevicesOnlySchema>

export const AWSSNSPushChannelDataTargetARNsOnlySchema = Schema.Struct({
  target_arns: Schema.Array(
    Schema.String.annotate({
      description:
        'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    }),
  ).annotate({
    description:
      'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    jsonSchemaExamples: [
      [
        'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
      ],
    ],
  }),
}).annotate({
  description: 'AWS SNS push channel data.',
  jsonSchemaExamples: [
    {
      target_arns: [
        'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
      ],
    },
  ],
})

export type AWSSNSPushChannelDataTargetARNsOnly = Schema.Schema.Type<
  typeof AWSSNSPushChannelDataTargetARNsOnlySchema
>

export const AWSSNSPushChannelDataDevicesOnlySchema = Schema.Struct({
  devices: Schema.Array(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
      ),
      target_arn: Schema.String.annotate({
        description:
          'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
      timezone: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
      ),
    }),
  ).annotate({
    description:
      'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
  }),
}).annotate({
  description: 'AWS SNS push channel data.',
  jsonSchemaExamples: [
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
})

export type AWSSNSPushChannelDataDevicesOnly = Schema.Schema.Type<
  typeof AWSSNSPushChannelDataDevicesOnlySchema
>

export const OneSignalChannelDataPlayerIdsOnlySchema = Schema.Struct({
  player_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({ description: 'OneSignal player ID.' }),
  ).annotate({
    description: 'A list of OneSignal player IDs.',
    jsonSchemaExamples: [['123e4567-e89b-12d3-a456-426614174000']],
  }),
}).annotate({
  description: 'OneSignal channel data.',
  jsonSchemaExamples: [{ player_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
})

export type OneSignalChannelDataPlayerIdsOnly = Schema.Schema.Type<
  typeof OneSignalChannelDataPlayerIdsOnlySchema
>

export const SlackTokenConnectionSchema = Schema.Struct({
  access_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A Slack access token.',
      jsonSchemaExamples: ['xoxb-1234567890'],
    }),
  ),
  channel_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A Slack channel ID from the Slack provider.',
      jsonSchemaExamples: ['C01234567890'],
    }),
  ),
  channel_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Slack channel name.',
      jsonSchemaExamples: ['team-alerts'],
    }),
  ),
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A Slack user ID from the Slack provider.',
      jsonSchemaExamples: ['U01234567890'],
    }),
  ),
}).annotate({
  description: 'A Slack connection token.',
  jsonSchemaExamples: [
    {
      access_token: 'xoxb-1234567890',
      channel_id: 'C01234567890',
      channel_name: 'team-alerts',
      knock_tenant_id: 'starfleet',
      user_id: 'U01234567890',
    },
  ],
})

export type SlackTokenConnection = Schema.Schema.Type<typeof SlackTokenConnectionSchema>

export const SlackIncomingWebhookConnectionSchema = Schema.Struct({
  incoming_webhook: Schema.Struct({
    url: Schema.String.annotate({
      description: 'The URL of the incoming webhook for a Slack connection.',
      jsonSchemaExamples: ['https://hooks.slack.com/services/T01234567890/B01234567890/1234567890'],
    }),
  }).annotate({ description: 'A Slack connection incoming webhook.' }),
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
}).annotate({
  description: 'A Slack connection incoming webhook.',
  jsonSchemaExamples: [
    {
      incoming_webhook: {
        url: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
      },
      knock_tenant_id: 'starfleet',
    },
  ],
})

export type SlackIncomingWebhookConnection = Schema.Schema.Type<
  typeof SlackIncomingWebhookConnectionSchema
>

export const SlackChannelDataSchema = Schema.Struct({
  connections: Schema.Array(
    Schema.Union([SlackTokenConnectionSchema, SlackIncomingWebhookConnectionSchema]).annotate({
      description: 'A Slack connection, either an access token or an incoming webhook',
    }),
  ).annotate({ description: 'List of Slack channel connections.' }),
  token: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        access_token: Schema.NullOr(Schema.String).annotate({
          description: 'A Slack access token.',
          jsonSchemaExamples: ['xoxb-1234567890'],
        }),
      }),
    ).annotate({
      description: 'A Slack connection token.',
      jsonSchemaExamples: [{ access_token: 'xoxb-1234567890' }],
    }),
  ),
}).annotate({
  description: 'Slack channel data.',
  jsonSchemaExamples: [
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
})

export type SlackChannelData = Schema.Schema.Type<typeof SlackChannelDataSchema>

export const MsTeamsTokenConnectionSchema = Schema.Struct({
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
  ms_teams_channel_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Microsoft Teams channel ID.',
    }),
  ),
  ms_teams_team_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Microsoft Teams team ID.',
    }),
  ),
  ms_teams_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Microsoft Teams tenant ID.',
    }),
  ),
  ms_teams_user_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Microsoft Teams user ID.',
    }),
  ),
}).annotate({
  description: 'Microsoft Teams token connection.',
  jsonSchemaExamples: [
    {
      knock_tenant_id: 'starfleet',
      ms_teams_channel_id: '123e4567-e89b-12d3-a456-426614174000',
      ms_teams_team_id: '123e4567-e89b-12d3-a456-426614174000',
      ms_teams_tenant_id: null,
      ms_teams_user_id: null,
    },
  ],
})

export type MsTeamsTokenConnection = Schema.Schema.Type<typeof MsTeamsTokenConnectionSchema>

export const MsTeamsIncomingWebhookConnectionSchema = Schema.Struct({
  incoming_webhook: Schema.Struct({
    url: Schema.String.annotate({
      description: 'Microsoft Teams incoming webhook URL.',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  }).annotate({ description: 'Microsoft Teams incoming webhook.' }),
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
}).annotate({
  description: 'Microsoft Teams incoming webhook connection.',
  jsonSchemaExamples: [
    { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
  ],
})

export type MsTeamsIncomingWebhookConnection = Schema.Schema.Type<
  typeof MsTeamsIncomingWebhookConnectionSchema
>

export const MsTeamsChannelDataSchema = Schema.Struct({
  connections: Schema.Array(
    Schema.Union([MsTeamsTokenConnectionSchema, MsTeamsIncomingWebhookConnectionSchema]),
  ).annotate({ description: 'List of Microsoft Teams connections.' }),
  ms_teams_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
      description: 'Microsoft Teams tenant ID.',
      jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
    }),
  ),
}).annotate({
  description: 'Microsoft Teams channel data.',
  jsonSchemaExamples: [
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
})

export type MsTeamsChannelData = Schema.Schema.Type<typeof MsTeamsChannelDataSchema>

export const DiscordChannelConnectionSchema = Schema.Struct({
  channel_id: Schema.String.annotate({
    description: 'Discord channel ID.',
    jsonSchemaExamples: ['123456789012345678'],
  }),
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
}).annotate({
  description: 'Discord channel connection.',
  jsonSchemaExamples: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }],
})

export type DiscordChannelConnection = Schema.Schema.Type<typeof DiscordChannelConnectionSchema>

export const DiscordIncomingWebhookConnectionSchema = Schema.Struct({
  incoming_webhook: Schema.Struct({
    url: Schema.String.annotate({
      description: 'Incoming webhook URL.',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  }).annotate({ description: 'Discord incoming webhook object.' }),
  knock_tenant_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
      jsonSchemaExamples: ['starfleet'],
    }),
  ),
}).annotate({
  description: 'Discord incoming webhook connection.',
  jsonSchemaExamples: [
    { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
  ],
})

export type DiscordIncomingWebhookConnection = Schema.Schema.Type<
  typeof DiscordIncomingWebhookConnectionSchema
>

export const DiscordChannelDataSchema = Schema.Struct({
  connections: Schema.Array(
    Schema.Union([DiscordChannelConnectionSchema, DiscordIncomingWebhookConnectionSchema]).annotate(
      {
        description:
          'Discord channel connection, either a channel connection or an incoming webhook connection.',
      },
    ),
  ).annotate({ description: 'List of Discord channel connections.' }),
}).annotate({
  description: 'Discord channel data.',
  jsonSchemaExamples: [
    { connections: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] },
  ],
})

export type DiscordChannelData = Schema.Schema.Type<typeof DiscordChannelDataSchema>

export const InlineChannelDataRequestSchema = Schema.Record(
  Schema.String,
  Schema.Union([
    PushChannelDataTokensOnlySchema,
    PushChannelDataDevicesOnlySchema,
    AWSSNSPushChannelDataTargetARNsOnlySchema,
    AWSSNSPushChannelDataDevicesOnlySchema,
    OneSignalChannelDataPlayerIdsOnlySchema,
    SlackChannelDataSchema,
    MsTeamsChannelDataSchema,
    DiscordChannelDataSchema,
  ]).annotate({ description: 'Channel data for a given channel type.' }),
).annotate({
  description: 'A request to set channel data for a type of channel inline.',
  jsonSchemaExamples: [{ '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_xxx'] } }],
})

export type InlineChannelDataRequest = Schema.Schema.Type<typeof InlineChannelDataRequestSchema>

export const InlinePreferenceSetRequestSchema = Schema.Record(
  Schema.String,
  PreferenceSetRequestSchema,
).annotate({
  description:
    'Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them.',
  jsonSchemaExamples: [
    {
      default: {
        categories: { transactional: { channel_types: { email: false } } },
        channel_types: { email: true },
      },
    },
  ],
})

export type InlinePreferenceSetRequest = Schema.Schema.Type<typeof InlinePreferenceSetRequestSchema>

export const TenantRequestSchema = Schema.Struct({
  channel_data: Schema.optionalKey(
    Schema.Union([Schema.NullOr(Schema.Unknown), InlineChannelDataRequestSchema]).annotate({
      description: 'The channel data for the tenant.',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier for the tenant.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the tenant.' }),
  ),
  preferences: Schema.optionalKey(
    Schema.Union([Schema.NullOr(Schema.Unknown), InlinePreferenceSetRequestSchema]).annotate({
      description: 'The preferences for the tenant.',
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      branding: Schema.optionalKey(
        Schema.Struct({
          dark_icon_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
            }),
          ),
          dark_logo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
            }),
          ),
          dark_primary_color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
            }),
          ),
          dark_primary_color_contrast: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
            }),
          ),
          icon_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
            }),
          ),
          logo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
            }),
          ),
          primary_color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The primary color for the tenant, provided as a hex value.',
            }),
          ),
          primary_color_contrast: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The primary color contrast for the tenant, provided as a hex value.',
            }),
          ),
        }).annotate({ description: 'The branding for the tenant.' }),
      ),
      preference_set: Schema.optionalKey(
        Schema.Union([Schema.NullOr(Schema.Unknown), PreferenceSetRequestSchema]).annotate({
          description:
            'The preference set for the tenant. Used to override the default preference set.',
        }),
      ),
    }).annotate({
      description: 'The settings for the tenant. Includes branding and preference set.',
    }),
  ),
}).annotate({
  description:
    'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  jsonSchemaExamples: [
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
})

export type TenantRequest = Schema.Schema.Type<typeof TenantRequestSchema>

export const InlineTenantRequestSchema = Schema.Union([
  Schema.String.annotate({ description: 'The unique identifier for the tenant.' }),
  TenantRequestSchema,
]).annotate({
  description: 'An request to set a tenant inline.',
  jsonSchemaExamples: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }],
})

export type InlineTenantRequest = Schema.Schema.Type<typeof InlineTenantRequestSchema>

export const ScheduleRepeatRuleSchema = Schema.Struct({
  __typename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The typename of the schema.',
      jsonSchemaExamples: ['ScheduleRepeat'],
    }),
  ),
  day_of_month: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The day of the month to repeat the schedule.',
      jsonSchemaExamples: [1],
    }),
  ),
  days: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Literals(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']).annotate({
          description: 'An identifier for a day of the week.',
        }),
      ),
    ).annotate({
      description: 'The days of the week to repeat the schedule.',
      jsonSchemaExamples: [['mon', 'tue', 'wed', 'thu', 'fri']],
    }),
  ),
  frequency: Schema.Literals(['daily', 'weekly', 'monthly', 'hourly']).annotate({
    description: 'The frequency of the schedule.',
    jsonSchemaExamples: ['daily'],
  }),
  hours: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The hour of the day to repeat the schedule.',
      jsonSchemaExamples: [0],
    }),
  ),
  interval: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({ description: 'The interval of the schedule.', jsonSchemaExamples: [1] }),
  minutes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The minute of the hour to repeat the schedule.',
      jsonSchemaExamples: [0],
    }),
  ),
}).annotate({
  description: 'The repeat rule for the schedule.',
  jsonSchemaExamples: [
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
})

export type ScheduleRepeatRule = Schema.Schema.Type<typeof ScheduleRepeatRuleSchema>

export const ScheduleSchema = Schema.Struct({
  __typename: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The typename of the schema.',
      jsonSchemaExamples: ['Schedule'],
    }),
  ),
  actor: Schema.optionalKey(
    Schema.Union([RecipientSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the schedule.',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the resource was created.' }),
  last_occurrence_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The last occurrence of the schedule.' }),
  ),
  next_occurrence_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The next occurrence of the schedule.' }),
  ),
  recipient: RecipientSchema,
  repeats: Schema.Array(ScheduleRepeatRuleSchema).annotate({
    description: 'The repeat rule for the schedule.',
  }),
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the resource was last updated.' }),
  workflow: Schema.String.annotate({ description: 'The workflow the schedule is applied to.' }),
}).annotate({
  description: 'A schedule represents a recurring workflow execution.',
  jsonSchemaExamples: [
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
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const SchedulesResponseSchema = Schema.Array(ScheduleSchema).annotate({
  description: 'A list of schedules.',
  jsonSchemaExamples: [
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

export type SchedulesResponse = Schema.Schema.Type<typeof SchedulesResponseSchema>

export const PreferenceSetSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
        jsonSchemaExamples: [{ marketing: { channel_types: { email: false } } }],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the category and the values are the preference settings for that category.',
    }),
  ),
  channel_types: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel type and the values are the preference settings for that channel type.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    }),
  ),
  commercial_subscribed: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean,
      PreferenceSetCommercialSubscribedSettingSchema,
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    }),
  ),
  id: Schema.String.annotate({
    description: 'Unique identifier for the preference set.',
    jsonSchemaExamples: ['default'],
  }),
  workflows: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        jsonSchemaExamples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    }),
  ),
}).annotate({
  description:
    'A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets.',
  jsonSchemaExamples: [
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
})

export type PreferenceSet = Schema.Schema.Type<typeof PreferenceSetSchema>

export const TenantSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['Tenant'],
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for the tenant.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the tenant.' }),
  ),
  settings: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        branding: Schema.optionalKey(
          Schema.NullOr(
            Schema.Struct({
              dark_icon_url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                  jsonSchemaExamples: ['https://example.com/trex_silhouette_icon_dark.png'],
                }),
              ),
              dark_logo_url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                  jsonSchemaExamples: ['https://example.com/amber_fossil_logo_dark.png'],
                }),
              ),
              dark_primary_color: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                  jsonSchemaExamples: ['#FFFFFF'],
                }),
              ),
              dark_primary_color_contrast: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                  jsonSchemaExamples: ['#000000'],
                }),
              ),
              icon_url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                  jsonSchemaExamples: ['https://example.com/trex_silhouette_icon.png'],
                }),
              ),
              logo_url: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                ).annotate({
                  description:
                    'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                  jsonSchemaExamples: ['https://example.com/amber_fossil_logo.png'],
                }),
              ),
              primary_color: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The primary color for the tenant, provided as a hex value.',
                  jsonSchemaExamples: ['#DF1A22'],
                }),
              ),
              primary_color_contrast: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The primary color contrast for the tenant, provided as a hex value.',
                  jsonSchemaExamples: ['#FFDE00'],
                }),
              ),
            }),
          ).annotate({ description: 'The branding for the tenant.' }),
        ),
        preference_set: Schema.optionalKey(
          Schema.Union([PreferenceSetSchema, Schema.NullOr(Schema.Unknown)]).annotate({
            description:
              'The preference set for the tenant. Used to override the default preference set.',
          }),
        ),
      }),
    ).annotate({
      description: 'The settings for the tenant. Includes branding and preference set.',
    }),
  ),
}).annotate({
  description: 'A tenant entity.',
  jsonSchemaExamples: [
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
})

export type Tenant = Schema.Schema.Type<typeof TenantSchema>

export const ListUserPreferenceSetsResponseSchema = Schema.Array(PreferenceSetSchema).annotate({
  description: 'A list of preference sets for the user.',
  jsonSchemaExamples: [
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

export type ListUserPreferenceSetsResponse = Schema.Schema.Type<
  typeof ListUserPreferenceSetsResponseSchema
>

export const PreferenceCenterSignedUrlResponseSchema = Schema.Struct({
  token: Schema.String.annotate({
    description:
      'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
    jsonSchemaExamples: ['eyJhbGciOiJIUzI1NiJ9...'],
  }),
  url: Schema.String.annotate({
    description: 'The full URL to the preference center for the user.',
    jsonSchemaExamples: ['https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...'],
  }),
}).annotate({
  description: 'A signed preference center URL and token for a user.',
  jsonSchemaExamples: [
    { token: 'eyJhbGciOiJIUzI1NiJ9...', url: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...' },
  ],
})

export type PreferenceCenterSignedUrlResponse = Schema.Schema.Type<
  typeof PreferenceCenterSignedUrlResponseSchema
>

export const CancelWorkflowRequestSchema = Schema.Struct({
  cancellation_key: Schema.String.annotate({
    description:
      'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  }),
  recipients: Schema.optionalKey(
    Schema.NullOr(Schema.Array(RecipientReferenceSchema)).annotate({
      description:
        'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
    }),
  ),
}).annotate({
  description:
    'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  jsonSchemaExamples: [{ cancellation_key: 'cancel-workflow-123', recipients: ['jhammond'] }],
})

export type CancelWorkflowRequest = Schema.Schema.Type<typeof CancelWorkflowRequestSchema>

export const GuidesResponseSchema = Schema.Struct({
  entries: Schema.Array(
    Schema.Struct({
      __typename: Schema.optionalKey(
        Schema.String.annotate({ description: 'The typename of the schema.' }),
      ),
      activation_url_patterns: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            directive: Schema.optionalKey(
              Schema.String.annotate({
                description: "The directive for the URL pattern ('allow' or 'block')",
              }),
            ),
            pathname: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The pathname pattern to match (supports wildcards like /*)',
              }),
            ),
            search: Schema.optionalKey(
              Schema.String.annotate({ description: 'The search query params to match' }),
            ),
          }),
        ).annotate({
          description:
            "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
        }),
      ),
      activation_url_rules: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            argument: Schema.optionalKey(
              Schema.String.annotate({ description: 'The value to compare against' }),
            ),
            directive: Schema.optionalKey(
              Schema.String.annotate({
                description: "The directive for the URL rule ('allow' or 'block')",
              }),
            ),
            operator: Schema.optionalKey(
              Schema.String.annotate({
                description: "The comparison operator ('contains' or 'equal_to')",
              }),
            ),
            variable: Schema.optionalKey(
              Schema.String.annotate({ description: "The variable to evaluate ('pathname')" }),
            ),
          }),
        ).annotate({
          description:
            "A list of URL rules to evaluate user's current location to activate the guide, if matched",
        }),
      ),
      active: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the guide is active.' }),
      ),
      bypass_global_group_limit: Schema.optionalKey(Schema.Boolean),
      channel_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      dashboard_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to this guide in the Knock dashboard' }),
      ),
      id: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'The unique identifier for the guide.',
        }),
      ),
      inserted_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      key: Schema.optionalKey(Schema.String.annotate({ description: 'The key of the guide.' })),
      semver: Schema.optionalKey(Schema.String),
      steps: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            content: Schema.optionalKey(Schema.Unknown),
            message: Schema.optionalKey(
              Schema.Struct({
                archived_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                id: Schema.optionalKey(Schema.NullOr(Schema.String)),
                interacted_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                link_clicked_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                read_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
                seen_at: Schema.optionalKey(
                  Schema.NullOr(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                ),
              }),
            ),
            ref: Schema.optionalKey(Schema.String),
            schema_key: Schema.optionalKey(Schema.String),
            schema_semver: Schema.optionalKey(Schema.String),
            schema_variant_key: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the guide.' })),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ).annotate({ description: 'A list of guides.' }),
  guide_group_display_logs: Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ).annotate({ description: 'A map of guide group keys to their last display timestamps.' }),
  guide_groups: Schema.Array(
    Schema.Struct({
      __typename: Schema.optionalKey(Schema.String),
      display_interval: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      display_sequence: Schema.optionalKey(Schema.Array(Schema.String)),
      inserted_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      key: Schema.optionalKey(Schema.String),
      updated_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ).annotate({ description: 'A list of guide groups with their display sequences and intervals.' }),
  ineligible_guides: Schema.Array(
    Schema.Struct({
      key: Schema.String.annotate({ description: "The guide's key identifier" }),
      message: Schema.String.annotate({
        description: 'Human-readable explanation of ineligibility',
      }),
      reason: Schema.Literals([
        'guide_not_active',
        'marked_as_archived',
        'target_conditions_not_met',
        'not_in_target_audience',
      ]).annotate({ description: 'Reason code for ineligibility' }),
    }),
  ).annotate({ description: 'Markers for guides the user is not eligible to see.' }),
}).annotate({
  description: 'A response for a list of guides.',
  jsonSchemaExamples: [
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
  ],
})

export type GuidesResponse = Schema.Schema.Type<typeof GuidesResponseSchema>

export const InlineIdentifyUserRequestSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A URL for the avatar of the user.' }),
  ),
  channel_data: Schema.optionalKey(
    Schema.NullOr(InlineChannelDataRequestSchema).annotate({
      description:
        "Channel-specific information that's needed to deliver a notification to an end provider.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The creation date of the user from your system.' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary email address for the user.',
    }),
  ),
  id: Schema.String.annotate({ description: 'The unique identifier of the user.' }),
  locale: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The locale of the user. Used for [message localization](/concepts/translations).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name of the user.' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
    }),
  ),
  preferences: Schema.optionalKey(
    Schema.NullOr(InlinePreferenceSetRequestSchema).annotate({
      description: 'A set of preferences for the user.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
    }),
  ),
}).annotate({
  description:
    "A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified.",
  jsonSchemaExamples: [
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
})

export type InlineIdentifyUserRequest = Schema.Schema.Type<typeof InlineIdentifyUserRequestSchema>

export const MessageSmsContentSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageSmsContent'],
  }),
  body: Schema.String.annotate({ description: 'The content body of the SMS message.' }),
  to: Schema.String.annotate({ description: 'The phone number the SMS was sent to.' }),
}).annotate({
  description: 'The content of an SMS message.',
  jsonSchemaExamples: [
    {
      __typename: 'MessageSmsContent',
      body: 'ALERT: Security systems offline in Sector B. Evacuate immediately. Proceed to emergency bunker. DO NOT attempt to approach the paddocks. Response team dispatched.',
      to: '+15553982647',
    },
  ],
})

export type MessageSmsContent = Schema.Schema.Type<typeof MessageSmsContentSchema>

export const PreferenceSetRequestCategoriesSchema = Schema.Record(
  Schema.String,
  PreferenceSetWorkflowCategorySettingSchema,
).annotate({
  description:
    'An object where the key is the category and the values are the preference settings for that category.',
  jsonSchemaExamples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
})

export type PreferenceSetRequestCategories = Schema.Schema.Type<
  typeof PreferenceSetRequestCategoriesSchema
>

export const PreferenceSetWorkflowCategorySettingObjectSchema = Schema.Struct({
  channel_types: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel type and the values are the preference settings for that channel type.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.NullOr(Schema.Array(ConditionSchema)).annotate({
      description: 'A list of conditions to apply to a channel type.',
    }),
  ),
}).annotate({
  description:
    'The settings object for a workflow or category, where you can specify channel types or conditions.',
  jsonSchemaExamples: [
    {
      channel_types: { email: false },
      channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
      conditions: null,
    },
  ],
})

export type PreferenceSetWorkflowCategorySettingObject = Schema.Schema.Type<
  typeof PreferenceSetWorkflowCategorySettingObjectSchema
>

export const InlineIdentifyObjectRequestSchema = Schema.Struct({
  channel_data: Schema.optionalKey(
    Schema.Union([InlineChannelDataRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
    }),
  ),
  collection: Schema.String.annotate({ description: 'The collection this object belongs to.' }),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the resource was created.' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the object.' }),
  ),
  preferences: Schema.optionalKey(
    Schema.Union([InlinePreferenceSetRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'An optional set of [preferences](/concepts/preferences) for the object.',
    }),
  ),
}).annotate({
  description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  jsonSchemaExamples: [{ collection: 'projects', id: 'project_1', name: 'My project' }],
})

export type InlineIdentifyObjectRequest = Schema.Schema.Type<
  typeof InlineIdentifyObjectRequestSchema
>

export const TeamsForMsTeamsProviderResponseSchema = Schema.Struct({
  ms_teams_teams: Schema.Array(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Microsoft Teams team description.' }),
      ),
      displayName: Schema.String.annotate({ description: 'Microsoft Teams team display name.' }),
      id: Schema.String.annotate({ description: 'Microsoft Teams team ID.' }),
    }),
  ).annotate({ description: 'List of Microsoft Teams teams.' }),
  skip_token: Schema.NullOr(Schema.String).annotate({
    description:
      '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
  }),
}).annotate({
  description: 'The response from a Microsoft Teams provider request, containing a list of teams.',
  jsonSchemaExamples: [
    {
      ms_teams_teams: [{ displayName: 'Engineering Team', id: 'team-id-1' }],
      skip_token: 'token-for-next-page',
    },
  ],
})

export type TeamsForMsTeamsProviderResponse = Schema.Schema.Type<
  typeof TeamsForMsTeamsProviderResponseSchema
>

export const SlackChannelDataTokenObjectSchema = Schema.NullOr(
  Schema.Struct({
    access_token: Schema.NullOr(Schema.String).annotate({
      description: 'A Slack access token.',
      jsonSchemaExamples: ['xoxb-1234567890'],
    }),
  }),
).annotate({
  description: 'A Slack connection token.',
  jsonSchemaExamples: [{ access_token: 'xoxb-1234567890' }],
})

export type SlackChannelDataTokenObject = Schema.Schema.Type<
  typeof SlackChannelDataTokenObjectSchema
>

export const PreferenceCenterConfigRowSchema = Schema.Struct({
  channel_types: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Literals([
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
        ]),
      ),
    ).annotate({
      description:
        'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
      jsonSchemaExamples: [['email', 'sms']],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description shown below the preference row name.',
      jsonSchemaExamples: ['Opt out of receiving comment and reply notifications'],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
      jsonSchemaExamples: ['new-project-mentions'],
    }),
  ),
  name: Schema.String.annotate({
    description: 'The display name of the preference row.',
    jsonSchemaExamples: ['Comments and replies'],
  }),
  type: Schema.Literals([
    'workflow',
    'channel',
    'category',
    'channel_types',
    'commercial_subscribed',
  ]).annotate({
    description:
      'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
  }),
}).annotate({
  description: 'A preference row in the preference center configuration.',
  jsonSchemaExamples: [
    {
      channel_types: [],
      description: 'Opt out of receiving comment and reply notifications',
      identifier: 'comments',
      name: 'Comments and replies',
      type: 'category',
    },
  ],
})

export type PreferenceCenterConfigRow = Schema.Schema.Type<typeof PreferenceCenterConfigRowSchema>

export const PreferenceCenterConfigDataSchema = Schema.Struct({
  body: Schema.String.annotate({
    description: 'The body text displayed below the title.',
    jsonSchemaExamples: ['Choose which notifications you want to receive.'],
  }),
  rows: Schema.Array(PreferenceCenterConfigRowSchema).annotate({
    description: 'An ordered list of rows to display in the preference center.',
  }),
  show_account_name: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the account name should be displayed in the preference center.',
      jsonSchemaExamples: [true],
    }),
  ),
  title: Schema.String.annotate({
    description: 'The title displayed at the top of the preference center.',
    jsonSchemaExamples: ['Notification preferences'],
  }),
}).annotate({
  description: 'The preference center configuration data containing the rows to display.',
  jsonSchemaExamples: [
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
})

export type PreferenceCenterConfigData = Schema.Schema.Type<typeof PreferenceCenterConfigDataSchema>

export const BulkIdentifyUsersRequestSchema = Schema.Struct({
  users: Schema.Array(InlineIdentifyUserRequestSchema).annotate({
    description: 'A list of users.',
  }),
}).annotate({
  description: 'A request to identify a list of users.',
  jsonSchemaExamples: [
    {
      users: [
        { email: 'jane@ingen.net', id: 'user_1', name: 'Jane Doe', timezone: 'America/New_York' },
      ],
    },
  ],
})

export type BulkIdentifyUsersRequest = Schema.Schema.Type<typeof BulkIdentifyUsersRequestSchema>

export const MergeUserRequestSchema = Schema.Struct({
  from_user_id: Schema.String.annotate({ description: 'The user ID to merge from.' }),
}).annotate({
  description: 'A set of parameters to merge one user into another.',
  jsonSchemaExamples: [{ from_user_id: 'user_1' }],
})

export type MergeUserRequest = Schema.Schema.Type<typeof MergeUserRequestSchema>

export const RecipientRequestSchema = Schema.Union([
  Schema.String.annotate({
    description: 'The ID of the user which is used as the reference for the recipient.',
    jsonSchemaExamples: ['user_123'],
  }),
  InlineIdentifyUserRequestSchema,
  InlineIdentifyObjectRequestSchema,
]).annotate({
  description:
    'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
  jsonSchemaExamples: [{ id: 'user_1' }],
})

export type RecipientRequest = Schema.Schema.Type<typeof RecipientRequestSchema>

export const CreateSchedulesRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
    }),
  ),
  ending_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The ending date and time for the schedule.' }),
  ),
  recipients: Schema.Array(RecipientRequestSchema).annotate({
    description: 'The recipients to set the schedule for. Limited to 100 recipients per request.',
  }),
  repeats: Schema.optionalKey(
    Schema.Array(ScheduleRepeatRuleSchema).annotate({
      description: 'The repeat rule for the schedule.',
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The starting date and time for the schedule.' }),
  ),
  tenant: Schema.optionalKey(
    Schema.Union([InlineTenantRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    }),
  ),
  workflow: Schema.String.annotate({ description: 'The key of the workflow.' }),
}).annotate({
  description: 'A request to create a schedule.',
  jsonSchemaExamples: [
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
})

export type CreateSchedulesRequest = Schema.Schema.Type<typeof CreateSchedulesRequestSchema>

export const MessageEventSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageEvent'],
  }),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The data associated with the message event. Only present for some event types.',
    }),
  ),
  id: Schema.String.annotate({
    description: 'The unique identifier for the message event.',
    jsonSchemaExamples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the event was created.',
    jsonSchemaExamples: ['2021-01-01T00:00:00Z'],
  }),
  recipient: RecipientReferenceSchema,
  type: Schema.Literals([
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
  ]).annotate({
    description: 'The type of event that occurred.',
    jsonSchemaExamples: ['message.sent'],
  }),
}).annotate({
  description:
    'A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes.',
  jsonSchemaExamples: [
    {
      __typename: 'MessageEvent',
      data: null,
      id: '2FVHPWxRqNuXQ9krvNP5A6Z4qXe',
      inserted_at: '2021-01-01T00:00:00Z',
      recipient: 'user_123',
      type: 'message.sent',
    },
  ],
})

export type MessageEvent = Schema.Schema.Type<typeof MessageEventSchema>

export const BulkUpsertSubscriptionsRequestSchema = Schema.Struct({
  subscriptions: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
      properties: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description: 'The custom properties associated with the subscription relationship.',
        }),
      ),
      recipients: Schema.Array(RecipientRequestSchema).annotate({
        description:
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      }),
    }).annotate({
      description: 'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
    }),
  ).annotate({ description: 'A nested list of subscriptions.' }),
}).annotate({
  description:
    'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  jsonSchemaExamples: [
    { subscriptions: [{ id: 'project-1', properties: null, recipients: [{ id: 'user_1' }] }] },
  ],
})

export type BulkUpsertSubscriptionsRequest = Schema.Schema.Type<
  typeof BulkUpsertSubscriptionsRequestSchema
>

export const MessageInteractedRequestSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Metadata about the interaction.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
}).annotate({
  description: 'A request to mark a message as interacted with.',
  jsonSchemaExamples: [{ metadata: { key: 'value' } }],
})

export type MessageInteractedRequest = Schema.Schema.Type<typeof MessageInteractedRequestSchema>

export const ListUsersResponseSchema = Schema.Struct({
  entries: Schema.optionalKey(
    Schema.Array(UserSchema).annotate({ description: 'A list of users.' }),
  ),
  page_info: Schema.optionalKey(PageInfoSchema),
}).annotate({
  description: 'A paginated list of users.',
  jsonSchemaExamples: [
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
})

export type ListUsersResponse = Schema.Schema.Type<typeof ListUsersResponseSchema>

export const PreferenceSetCategoriesSchema = Schema.Record(
  Schema.String,
  PreferenceSetWorkflowCategorySettingSchema,
).annotate({
  description:
    'An object where the key is the category and the values are the preference settings for that category.',
  jsonSchemaExamples: [{ marketing: { channel_types: { email: false } } }],
})

export type PreferenceSetCategories = Schema.Schema.Type<typeof PreferenceSetCategoriesSchema>

export const MessageSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['Message'],
  }),
  actors: Schema.optionalKey(
    Schema.Array(RecipientReferenceSchema).annotate({
      description:
        'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
    }),
  ),
  archived_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was archived.' }),
  ),
  channel: Schema.optionalKey(
    Schema.Struct({
      created_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of when the channel was created.' }),
      id: Schema.String.annotate({ description: 'The unique identifier for the channel.' }),
      key: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Unique identifier for the channel within a project (immutable once created).',
        }),
      ),
      name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'The human-readable name of the channel.',
        }),
      ),
      provider: Schema.String.annotate({
        description: 'The ID of the provider that this channel uses to deliver messages.',
      }),
      type: Schema.Literals([
        'email',
        'in_app',
        'in_app_feed',
        'in_app_guide',
        'sms',
        'push',
        'chat',
        'http',
      ]).annotate({
        description: 'The type of channel, determining what kind of messages it can send.',
      }),
      updated_at: Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'The timestamp of when the channel was last updated.' }),
    }).annotate({
      description: 'A configured channel, which is a way to route messages to a provider.',
      jsonSchemaExamples: [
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
    }),
  ),
  channel_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Deprecated, use channel.id instead.',
    jsonSchemaDeprecated: true,
  }),
  clicked_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was clicked.' }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
    }),
  ),
  engagement_statuses: Schema.Array(
    Schema.Literals(['seen', 'read', 'interacted', 'link_clicked', 'archived']).annotate({
      description:
        'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
    }),
  ).annotate({
    description: 'A list of engagement statuses.',
    jsonSchemaExamples: [['read', 'seen']],
  }),
  id: Schema.String.annotate({ description: 'The unique identifier for the message.' }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the resource was created.' }),
  interacted_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was interacted with.' }),
  ),
  link_clicked_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when a link in the message was clicked.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The metadata associated with the message.',
      jsonSchemaExamples: [{ external_id: '123e4567-e89b-12d3-a456-426614174000' }],
    }),
  ),
  read_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was read.' }),
  ),
  recipient: RecipientReferenceSchema,
  recipient_snapshot: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        channel_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The chat channel the message was delivered to (chat channels)',
          }),
        ),
        email: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The email address the message was delivered to (email channels)',
          }),
        ),
        name: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The recipient name at send time (email channels)',
          }),
        ),
        user_id: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The chat user the message was direct-messaged to (chat channels)',
          }),
        ),
        via_incoming_webhook: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Whether the chat message was delivered via an incoming webhook',
          }),
        ),
      }),
    ).annotate({
      description:
        'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was scheduled to be sent.' }),
  ),
  seen_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the message was seen.' }),
  ),
  source: Schema.Struct({
    __typename: Schema.String.annotate({ jsonSchemaExamples: ['NotificationSource'] }),
    branch_path: Schema.optionalKey(
      Schema.NullOr(
        Schema.Array(
          Schema.Struct({
            branch_id: Schema.String.check(Schema.isUUID()).annotate({
              description: 'The ID of the branch taken.',
            }),
            step_ref: Schema.String.annotate({
              description: 'The reference of the branching step.',
            }),
            step_type: Schema.String.annotate({ description: 'The type of the branching step.' }),
          }),
        ),
      ).annotate({
        description:
          'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
      }),
    ),
    categories: Schema.Array(Schema.String).annotate({
      description: 'The categories associated with the message.',
    }),
    key: Schema.String.annotate({
      description: 'The key of the workflow or guide that triggered the message.',
    }),
    step_ref: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The step reference for the step in the workflow that generated the message.',
      }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['broadcast', 'workflow', 'guide']).annotate({
        description: 'Whether this message was generated from a workflow, broadcast, or guide.',
      }),
    ),
    version_id: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of the version of the workflow or guide that triggered the message.',
    }),
    workflow_recipient_run_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
      }),
    ),
    workflow_run_id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
        description:
          'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
      }),
    ),
  }).annotate({
    description: 'The workflow or guide that triggered the message.',
    jsonSchemaExamples: [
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
  }),
  status: Schema.Literals([
    'queued',
    'sent',
    'delivered',
    'delivery_attempted',
    'undelivered',
    'not_sent',
    'bounced',
  ]).annotate({ description: 'The message delivery status.', jsonSchemaExamples: ['sent'] }),
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
    }),
  ),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the resource was last updated.' }),
  workflow: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The key of the workflow that generated the message.',
      jsonSchemaDeprecated: true,
    }),
  ),
}).annotate({
  description: 'Represents a single message that was generated by a workflow for a given channel.',
  jsonSchemaExamples: [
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
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ListMessagesResponseSchema = Schema.Struct({
  items: Schema.Array(MessageSchema).annotate({ description: 'A list of messages.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of messages.',
  jsonSchemaExamples: [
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
})

export type ListMessagesResponse = Schema.Schema.Type<typeof ListMessagesResponseSchema>

export const WorkflowRecipientRunTriggerSourceSchema = Schema.Struct({
  audience_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The key of the audience that triggered the workflow.',
    }),
  ),
  cancellation_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The cancellation key provided when the workflow was triggered via the API.',
    }),
  ),
  schedule_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The ID of the schedule that triggered the workflow.',
    }),
  ),
  type: Schema.Literals([
    'api',
    'audience',
    'schedule',
    'broadcast',
    'workflow_step',
    'integration',
    'rehearsal',
  ]).annotate({
    description:
      'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
  }),
}).annotate({
  description: 'Describes how the workflow was triggered.',
  jsonSchemaExamples: [{ cancellation_key: 'comment-123-user-456', type: 'api' }],
})

export type WorkflowRecipientRunTriggerSource = Schema.Schema.Type<
  typeof WorkflowRecipientRunTriggerSourceSchema
>

export const GuideArchivedRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the channel.',
  }),
  guide_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the guide.',
  }),
  guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
  guide_step_ref: Schema.String.annotate({ description: 'The step reference of the guide.' }),
  is_final: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the guide is final.' }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
  ),
  unthrottled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
    }),
  ),
}).annotate({
  description: 'A request to mark a guide as archived.',
  jsonSchemaExamples: [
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
})

export type GuideArchivedRequest = Schema.Schema.Type<typeof GuideArchivedRequestSchema>

export const MessageEmailContentSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageEmailContent'],
  }),
  bcc: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The BCC email addresses.' }),
  ),
  cc: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The CC email addresses.' }),
  ),
  from: Schema.String.annotate({ description: "The sender's email address." }),
  html_body: Schema.String.annotate({ description: 'The HTML body of the email message.' }),
  reply_to: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The reply-to email address.' }),
  ),
  subject_line: Schema.String.annotate({ description: 'The subject line of the email message.' }),
  text_body: Schema.String.annotate({ description: 'The text body of the email message.' }),
  to: Schema.String.annotate({ description: "The recipient's email address." }),
}).annotate({
  description: 'The content of an email message.',
  jsonSchemaExamples: [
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
})

export type MessageEmailContent = Schema.Schema.Type<typeof MessageEmailContentSchema>

export const MessagePushContentSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessagePushContent'],
  }),
  body: Schema.String.annotate({ description: 'The content body of the push notification.' }),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Additional data payload for the push notification.',
    }),
  ),
  title: Schema.String.annotate({ description: 'The title of the push notification.' }),
  token: Schema.String.annotate({
    description: 'The device token to send the push notification to.',
  }),
}).annotate({
  description: 'Push channel data.',
  jsonSchemaExamples: [
    {
      __typename: 'MessagePushContent',
      body: 'Multiple assets out of containment in Sector 5. Take shelter immediately!',
      data: { asset_type: 'carnivore', severity: 'high' },
      title: 'URGENT: Asset Containment Alert',
      token: 'ingen-security-1234567890',
    },
  ],
})

export type MessagePushContent = Schema.Schema.Type<typeof MessagePushContentSchema>

export const BlockSchema = Schema.Struct({
  content: Schema.String.annotate({
    description: 'The actual content of the block.',
    jsonSchemaExamples: ['Hello, world!'],
  }),
  name: Schema.String.annotate({
    description: 'The name of the block for identification.',
    jsonSchemaExamples: ['greeting'],
  }),
  type: Schema.Literals(['text', 'markdown']).annotate({
    description: 'The type of block in a message in a chat (text or markdown).',
    jsonSchemaExamples: ['text'],
  }),
}).annotate({
  description: 'A block in a message in a chat.',
  jsonSchemaExamples: [{ content: 'Hello, world!', name: 'greeting', type: 'text' }],
})

export type Block = Schema.Schema.Type<typeof BlockSchema>

export const MessageChatContentSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageChatContent'],
  }),
  connection: Schema.Unknown.annotate({
    description: 'The channel data connection from the recipient to the underlying provider.',
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Additional metadata associated with the chat message.',
      jsonSchemaExamples: [{ foo: 'bar' }],
    }),
  ),
  template: Schema.Struct({
    blocks: Schema.optionalKey(
      Schema.NullOr(Schema.Array(BlockSchema)).annotate({
        description: 'The blocks of the message in a chat.',
      }),
    ),
    json_content: Schema.optionalKey(
      Schema.NullOr(Schema.Unknown).annotate({ description: 'The JSON content of the message.' }),
    ),
    summary: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'The summary of the chat message.' }),
    ),
  }).annotate({ description: 'The template structure for the chat message.' }),
}).annotate({
  description: 'The content of a chat message.',
  jsonSchemaExamples: [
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
})

export type MessageChatContent = Schema.Schema.Type<typeof MessageChatContentSchema>

export const MessageInAppFeedContentSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageInAppFeedContent'],
  }),
  blocks: Schema.Array(
    Schema.Union([
      MessageInAppFeedContentBlockSchema,
      MessageInAppFeedButtonSetBlockSchema,
    ]).annotate({ description: 'A block in a message in an app feed.' }),
  ).annotate({ description: 'The blocks of the message in an app feed.' }),
}).annotate({
  description: 'The content of an in-app feed message.',
  jsonSchemaExamples: [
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
})

export type MessageInAppFeedContent = Schema.Schema.Type<typeof MessageInAppFeedContentSchema>

export const MessageContentsSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageContent'],
  }),
  data: Schema.Union([
    MessageEmailContentSchema,
    MessageSmsContentSchema,
    MessagePushContentSchema,
    MessageChatContentSchema,
    MessageInAppFeedContentSchema,
  ]).annotate({ description: 'Content data specific to the channel type.' }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the message content was created.',
    jsonSchemaExamples: ['2021-01-01T00:00:00Z'],
  }),
  message_id: Schema.String.annotate({
    description: 'The unique identifier for the message content.',
    jsonSchemaExamples: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'],
  }),
}).annotate({
  description: 'The content of a message.',
  jsonSchemaExamples: [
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
})

export type MessageContents = Schema.Schema.Type<typeof MessageContentsSchema>

export const BatchGetMessageContentsResponseSchema = Schema.Array(MessageContentsSchema).annotate({
  description: 'A list of `MessageContents`',
  jsonSchemaExamples: [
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

export type BatchGetMessageContentsResponse = Schema.Schema.Type<
  typeof BatchGetMessageContentsResponseSchema
>

export const ListSchedulesResponseSchema = Schema.Struct({
  entries: Schema.Array(ScheduleSchema).annotate({ description: 'A list of schedules.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A response containing a list of schedules.',
  jsonSchemaExamples: [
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
})

export type ListSchedulesResponse = Schema.Schema.Type<typeof ListSchedulesResponseSchema>

export const PreferenceCenterBrandingConfigSchema = Schema.Struct({
  icon_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
      jsonSchemaExamples: ['https://example.com/icon.png'],
    }),
  ),
  logo_url: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
      jsonSchemaExamples: ['https://example.com/logo.png'],
    }),
  ),
  primary_color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary color for the preference center, provided as a hex value.',
      jsonSchemaExamples: ['#0EA5E9'],
    }),
  ),
  primary_color_contrast: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary color contrast for the preference center, provided as a hex value.',
      jsonSchemaExamples: ['#0F172A'],
    }),
  ),
}).annotate({
  description: 'The branding for the preference center, sourced from public environment variables.',
  jsonSchemaExamples: [
    {
      icon_url: 'https://example.com/icon.png',
      logo_url: 'https://example.com/logo.png',
      primary_color: '#0EA5E9',
      primary_color_contrast: '#0F172A',
    },
  ],
})

export type PreferenceCenterBrandingConfig = Schema.Schema.Type<
  typeof PreferenceCenterBrandingConfigSchema
>

export const PreferenceCenterConfigWithMetadataSchema = Schema.Struct({
  account_name: Schema.NullOr(Schema.String).annotate({
    description: 'The name of the account that the preference center is associated with.',
    jsonSchemaExamples: ['Acme Inc.'],
  }),
  branding: (() => {
    const M0 = PreferenceCenterBrandingConfigSchema
    const M1 = Schema.Struct({
      dark: Schema.optionalKey(
        PreferenceCenterBrandingConfigSchema.annotate({
          description:
            'Optional branding overrides to apply when the preference center is rendered in dark mode. Falls back to the base branding for any unset keys.',
        }),
      ),
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })().annotate({
    description:
      'The branding for the preference center, sourced from public environment variables.',
  }),
  config: PreferenceCenterConfigDataSchema,
  enabled: Schema.Boolean.annotate({
    description: 'Whether the preference center is enabled for this environment.',
    jsonSchemaExamples: [true],
  }),
  knock_branding_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether Knock branding is required in the preference center.',
      jsonSchemaExamples: [false],
    }),
  ),
  user_email: Schema.NullOr(Schema.String).annotate({
    description:
      'A display label for the user that the preference center is associated with, resolved as email, then user id.',
    jsonSchemaExamples: ['user@example.com'],
  }),
}).annotate({
  description:
    'The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI.',
  jsonSchemaExamples: [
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
})

export type PreferenceCenterConfigWithMetadata = Schema.Schema.Type<
  typeof PreferenceCenterConfigWithMetadataSchema
>

export const WorkflowRecipientRunEventSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['WorkflowRecipientRunEvent'],
  }),
  attempt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The attempt number of the workflow recipient run event. Increments for each retry.',
      jsonSchemaExamples: [1],
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Event-specific data associated with the event.',
    }),
  ),
  event: Schema.String.annotate({
    description: 'The type of event that occurred.',
    jsonSchemaExamples: ['message_enqueued'],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the event.',
    jsonSchemaExamples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the resource was created.',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  status: Schema.Literals(['ok', 'error']).annotate({
    description: 'Whether the event represents a successful or error state.',
    jsonSchemaExamples: ['ok'],
  }),
  step_ref: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The reference of the workflow step associated with this event.',
      jsonSchemaExamples: ['email_step_1'],
    }),
  ),
  step_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The type of workflow step associated with this event.',
      jsonSchemaExamples: ['channel'],
    }),
  ),
}).annotate({
  description: 'An event that occurred during a workflow recipient run.',
  jsonSchemaExamples: [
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
})

export type WorkflowRecipientRunEvent = Schema.Schema.Type<typeof WorkflowRecipientRunEventSchema>

export const DeleteSchedulesRequestSchema = Schema.Struct({
  schedule_ids: Schema.Array(
    Schema.String.annotate({ description: 'Unique identifier for the schedule.' }),
  ).annotate({ description: 'A list of schedule IDs.' }),
}).annotate({
  description: 'A request to delete a schedule.',
  jsonSchemaExamples: [{ schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
})

export type DeleteSchedulesRequest = Schema.Schema.Type<typeof DeleteSchedulesRequestSchema>

export const SetObjectRequestSchema = Schema.Struct({
  channel_data: Schema.optionalKey(InlineChannelDataRequestSchema),
  locale: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The locale of the object. Used for [message localization](/concepts/translations).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the object.' }),
  ),
  preferences: Schema.optionalKey(InlinePreferenceSetRequestSchema),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
    }),
  ),
}).annotate({
  description:
    'A set of parameters to set an object with. Does not include the object id or collection.',
  jsonSchemaExamples: [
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
})

export type SetObjectRequest = Schema.Schema.Type<typeof SetObjectRequestSchema>

export const BulkUpdateMessagesForChannelRequestSchema = Schema.Struct({
  archived: Schema.optionalKey(
    Schema.Literals(['exclude', 'include', 'only']).annotate({
      description: 'Limits the results to messages with the given archived status.',
    }),
  ),
  delivery_status: Schema.optionalKey(
    Schema.Literals([
      'queued',
      'sent',
      'delivered',
      'delivery_attempted',
      'undelivered',
      'not_sent',
      'bounced',
    ]).annotate({ description: 'Limits the results to messages with the given delivery status.' }),
  ),
  engagement_status: Schema.optionalKey(
    Schema.Literals([
      'seen',
      'unseen',
      'read',
      'unread',
      'archived',
      'unarchived',
      'link_clicked',
      'interacted',
    ]).annotate({
      description: 'Limits the results to messages with the given engagement status.',
    }),
  ),
  has_tenant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Limits the results to messages that have a tenant or not.',
    }),
  ),
  newer_than: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Limits the results to messages inserted after the given date.' }),
  ),
  older_than: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Limits the results to messages inserted before the given date.' }),
  ),
  recipient_ids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Limits the results to messages with the given recipient IDs.',
    }),
  ),
  tenants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Limits the results to messages with the given tenant IDs.',
    }),
  ),
  trigger_data: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
    }),
  ),
  workflows: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Limits the results to messages with the given workflow keys.',
    }),
  ),
}).annotate({
  description:
    "Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation.",
  jsonSchemaExamples: [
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
})

export type BulkUpdateMessagesForChannelRequest = Schema.Schema.Type<
  typeof BulkUpdateMessagesForChannelRequestSchema
>

export const GuideActionResponseSchema = Schema.Struct({
  status: Schema.String.annotate({
    description: "The status of a guide's action.",
    jsonSchemaExamples: ['ok'],
  }),
}).annotate({
  description: 'A response for a guide action.',
  jsonSchemaExamples: [{ status: 'ok' }],
})

export type GuideActionResponse = Schema.Schema.Type<typeof GuideActionResponseSchema>

export const BulkDeleteUsersRequestSchema = Schema.Struct({
  user_ids: Schema.Array(
    Schema.String.annotate({ description: 'The unique identifier of the user.' }),
  ).annotate({ description: 'A list of user IDs.' }),
}).annotate({
  description: 'A request to delete users in bulk.',
  jsonSchemaExamples: [{ user_ids: ['user_1', 'user_2'] }],
})

export type BulkDeleteUsersRequest = Schema.Schema.Type<typeof BulkDeleteUsersRequestSchema>

export const TriggerWorkflowRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    }),
  ),
  cancellation_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
    }),
  ),
  recipients: Schema.Array(RecipientRequestSchema).annotate({
    description:
      'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
  }),
  settings: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        sandbox_mode: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
          }),
        ),
        skip_delay: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description:
              'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
          }),
        ),
      }),
    ).annotate({
      description: 'Optional settings that control how this workflow trigger is executed.',
    }),
  ),
  tenant: Schema.optionalKey(
    Schema.Union([InlineTenantRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    }),
  ),
}).annotate({
  description: 'A request to trigger a notification workflow.',
  jsonSchemaExamples: [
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
})

export type TriggerWorkflowRequest = Schema.Schema.Type<typeof TriggerWorkflowRequestSchema>

export const BatchListMessagesResponseSchema = Schema.Array(
  MessageSchema.annotate({
    jsonSchemaExamples: [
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
  }),
).annotate({
  description: 'The list of messages that were updated.',
  jsonSchemaExamples: [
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

export type BatchListMessagesResponse = Schema.Schema.Type<typeof BatchListMessagesResponseSchema>

export const AudienceMemberRequestSchema = Schema.Struct({
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The unique identifier for the tenant.',
      jsonSchemaExamples: ['ingen_isla_nublar'],
    }),
  ),
  user: InlineIdentifyUserRequestSchema.annotate({
    description: 'A user object. At minimum must contain an `id` property.',
  }),
}).annotate({
  description: 'An audience member.',
  jsonSchemaExamples: [
    {
      tenant: 'ingen_isla_nublar',
      user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
    },
  ],
})

export type AudienceMemberRequest = Schema.Schema.Type<typeof AudienceMemberRequestSchema>

export const RemoveAudienceMembersRequestSchema = Schema.Struct({
  members: Schema.Array(AudienceMemberRequestSchema).annotate({
    description:
      'A list of audience members to remove. You can remove up to 1,000 members per request.',
  }),
}).annotate({
  description: 'A request to remove a list of audience members.',
  jsonSchemaExamples: [
    {
      members: [
        {
          tenant: 'ingen_isla_nublar',
          user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
        },
      ],
    },
  ],
})

export type RemoveAudienceMembersRequest = Schema.Schema.Type<
  typeof RemoveAudienceMembersRequestSchema
>

export const UserInAppFeedSettingsResponseSchema = Schema.Struct({
  features: Schema.Struct({
    branding_required: Schema.Boolean.annotate({
      description: "Whether branding is required for the user's feed.",
    }),
  }).annotate({ description: "Features configuration for the user's feed." }),
}).annotate({
  description: "The response for the user's feed settings.",
  jsonSchemaExamples: [{ features: { branding_required: true } }],
})

export type UserInAppFeedSettingsResponse = Schema.Schema.Type<
  typeof UserInAppFeedSettingsResponseSchema
>

export const SetTenantRequestSchema = Schema.Struct({
  channel_data: Schema.optionalKey(
    Schema.Union([Schema.NullOr(Schema.Unknown), InlineChannelDataRequestSchema]).annotate({
      description: 'The channel data for the tenant.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the tenant.' }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      branding: Schema.optionalKey(
        Schema.Struct({
          icon_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
            }),
          ),
          logo_url: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
            }),
          ),
          primary_color: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The primary color for the tenant, provided as a hex value.',
            }),
          ),
          primary_color_contrast: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The primary color contrast for the tenant, provided as a hex value.',
            }),
          ),
        }).annotate({ description: 'The branding for the tenant.' }),
      ),
      preference_set: Schema.optionalKey(
        Schema.Union([Schema.NullOr(Schema.Unknown), PreferenceSetRequestSchema]).annotate({
          description:
            'The preference set for the tenant. Used to override the default preference set.',
        }),
      ),
    }).annotate({
      description: 'The settings for the tenant. Includes branding and preference set.',
    }),
  ),
}).annotate({
  description:
    'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  jsonSchemaExamples: [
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
})

export type SetTenantRequest = Schema.Schema.Type<typeof SetTenantRequestSchema>

export const ObjectReferenceSchema = Schema.Struct({
  collection: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The collection the recipient object belongs to.',
      jsonSchemaExamples: ['projects'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An identifier for the recipient object.',
      jsonSchemaExamples: ['project_123'],
    }),
  ),
}).annotate({
  description: 'A reference to a recipient object.',
  jsonSchemaExamples: [{ collection: 'projects', id: 'project_123' }],
})

export type ObjectReference = Schema.Schema.Type<typeof ObjectReferenceSchema>

export const GuideInteractedRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the channel.',
  }),
  guide_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the guide.',
  }),
  guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
  guide_step_ref: Schema.String.annotate({ description: 'The step reference of the guide.' }),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Metadata about the interaction.' }),
  ),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
  ),
}).annotate({
  description: 'A request to mark a guide as interacted with.',
  jsonSchemaExamples: [
    {
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      guide_id: '7e9dc78c-b3b1-4127-a54e-71f1899b831a',
      guide_key: 'tour_notification',
      guide_step_ref: 'lab_tours',
      metadata: { cta: 'Reserve Spot', theme: 'amber', type: 'banner' },
      tenant: 'ingen_isla_nublar',
    },
  ],
})

export type GuideInteractedRequest = Schema.Schema.Type<typeof GuideInteractedRequestSchema>

export const AuthenticationErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: 'The error code.',
    jsonSchemaExamples: ['authorization'],
  }),
  message: Schema.String.annotate({
    description: 'The error message.',
    jsonSchemaExamples: ['Access token not set.'],
  }),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The HTTP status code.',
    jsonSchemaExamples: [403],
  }),
  type: Schema.String.annotate({
    description: 'The error type.',
    jsonSchemaExamples: ['authentication_error'],
  }),
}).annotate({
  description: 'Authentication error response',
  jsonSchemaExamples: [
    {
      code: 'authorization',
      message: 'Access token not set.',
      status: 403,
      type: 'authentication_error',
    },
  ],
})

export type AuthenticationError = Schema.Schema.Type<typeof AuthenticationErrorSchema>

export const NotifyResponseSchema = Schema.Struct({
  result_id: Schema.String.annotate({
    description:
      'This value allows you to track individual messages associated with this trigger request.',
  }),
}).annotate({
  description: 'The response from triggering a workflow.',
  jsonSchemaExamples: [{ result_id: 'wf_1234567890abcdef' }],
})

export type NotifyResponse = Schema.Schema.Type<typeof NotifyResponseSchema>

export const BulkCreateSchedulesRequestSchema = Schema.Struct({
  schedules: Schema.Array(
    Schema.Struct({
      actor: Schema.optionalKey(
        Schema.Union([RecipientRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        }),
      ),
      data: Schema.optionalKey(
        Schema.NullOr(Schema.Unknown).annotate({
          description:
            'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        }),
      ),
      ending_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'The ending date and time for the schedule.' }),
      ),
      recipient: Schema.optionalKey(RecipientRequestSchema),
      repeats: Schema.optionalKey(
        Schema.Array(ScheduleRepeatRuleSchema).annotate({
          description: 'The repeat rule for the schedule.',
        }),
      ),
      scheduled_at: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'The starting date and time for the schedule.' }),
      ),
      tenant: Schema.optionalKey(
        Schema.Union([InlineTenantRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
          description:
            'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        }),
      ),
      workflow: Schema.String.annotate({ description: 'The key of the workflow.' }),
    }).annotate({ description: 'A schedule represents a recurring workflow execution.' }),
  ).annotate({ description: 'A list of schedules.' }),
}).annotate({
  description:
    'A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique.',
  jsonSchemaExamples: [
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
})

export type BulkCreateSchedulesRequest = Schema.Schema.Type<typeof BulkCreateSchedulesRequestSchema>

export const SubscriptionsResponseSchema = Schema.Array(SubscriptionSchema).annotate({
  description: 'A response containing a list of subscriptions.',
  jsonSchemaExamples: [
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

export type SubscriptionsResponse = Schema.Schema.Type<typeof SubscriptionsResponseSchema>

export const ListObjectPreferenceSetsResponseSchema = Schema.Array(PreferenceSetSchema).annotate({
  description: 'A list of preference sets for the object',
  jsonSchemaExamples: [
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

export type ListObjectPreferenceSetsResponse = Schema.Schema.Type<
  typeof ListObjectPreferenceSetsResponseSchema
>

export const MessageDeliveryLogResponseSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Unknown]).annotate({
      description: 'The body content that was received with the response.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The headers that were received with the response.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The HTTP status code of the response.',
      jsonSchemaExamples: [200],
    }),
  ),
}).annotate({
  description: 'A message delivery log response.',
  jsonSchemaExamples: [
    { body: { success: true }, headers: { 'Content-Type': 'application/json' }, status: 200 },
  ],
})

export type MessageDeliveryLogResponse = Schema.Schema.Type<typeof MessageDeliveryLogResponseSchema>

export const ChannelsForMsTeamsProviderResponseSchema = Schema.Struct({
  ms_teams_channels: Schema.Array(
    Schema.Struct({
      createdDateTime: Schema.optionalKey(
        Schema.String.annotate({ description: 'Microsoft Teams channel created date and time.' }),
      ),
      description: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Microsoft Teams channel description.',
        }),
      ),
      displayName: Schema.String.annotate({ description: 'Microsoft Teams channel name.' }),
      id: Schema.String.annotate({ description: 'Microsoft Teams channel ID.' }),
      isArchived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the Microsoft Teams channel is archived.',
        }),
      ),
      membershipType: Schema.optionalKey(
        Schema.String.annotate({ description: 'Microsoft Teams channel membership type.' }),
      ),
    }),
  ).annotate({ description: 'List of Microsoft Teams channels.' }),
}).annotate({
  description:
    'The response from a Microsoft Teams provider request, containing a list of channels.',
  jsonSchemaExamples: [{ ms_teams_channels: [{ displayName: 'General', id: 'channel-id-1' }] }],
})

export type ChannelsForMsTeamsProviderResponse = Schema.Schema.Type<
  typeof ChannelsForMsTeamsProviderResponseSchema
>

export const MessageDeliveryLogRequestSchema = Schema.Struct({
  body: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Unknown]).annotate({
      description: 'The body content that was sent with the request.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The headers that were sent with the request.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The host to which the request was sent.',
      jsonSchemaExamples: ['localhost'],
    }),
  ),
  method: Schema.optionalKey(
    Schema.Literals(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']).annotate({
      description: 'The HTTP method used for the request.',
      jsonSchemaExamples: ['GET'],
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The path of the URL that was requested.',
      jsonSchemaExamples: ['/'],
    }),
  ),
  query: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The query string of the URL that was requested.',
      jsonSchemaExamples: ['?foo=bar'],
    }),
  ),
}).annotate({
  description: 'A message delivery log request.',
  jsonSchemaExamples: [
    {
      body: { html_content: '<html></html>' },
      headers: { 'Content-Type': 'application/json' },
      host: 'localhost',
      method: 'GET',
      path: '/',
      query: '?foo=bar',
    },
  ],
})

export type MessageDeliveryLogRequest = Schema.Schema.Type<typeof MessageDeliveryLogRequestSchema>

export const MessageDeliveryLogSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['MessageDeliveryLog'],
  }),
  environment_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the environment in which the message delivery occurred.',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the message delivery log.',
    jsonSchemaExamples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
  }),
  inserted_at: Schema.String.annotate({
    description: 'Timestamp when the message delivery log was created.',
    jsonSchemaExamples: ['2021-01-01T00:00:00Z'],
  }),
  request: MessageDeliveryLogRequestSchema,
  response: MessageDeliveryLogResponseSchema,
  service_name: Schema.String.annotate({
    description: 'The name of the service that processed the delivery.',
    jsonSchemaExamples: ['Postmark'],
  }),
}).annotate({
  description:
    'A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned.',
  jsonSchemaExamples: [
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
})

export type MessageDeliveryLog = Schema.Schema.Type<typeof MessageDeliveryLogSchema>

export const ListMessageDeliveryLogsResponseSchema = Schema.Struct({
  items: Schema.Array(MessageDeliveryLogSchema).annotate({
    description:
      'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
  }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A message delivery log response.',
  jsonSchemaExamples: [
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
})

export type ListMessageDeliveryLogsResponse = Schema.Schema.Type<
  typeof ListMessageDeliveryLogsResponseSchema
>

export const PushChannelDataFullSchema = Schema.Struct({
  devices: Schema.Array(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
      ),
      timezone: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
      ),
      token: Schema.String.annotate({
        description: 'The device token to send the push notification to.',
      }),
    }),
  ).annotate({
    description:
      'A list of devices. Each device contains a token, and optionally a locale and timezone.',
  }),
  tokens: Schema.Array(
    Schema.String.annotate({ description: 'The device token to send the push notification to.' }),
  ).annotate({ description: 'A list of push channel tokens.' }),
}).annotate({
  description: 'Push channel data.',
  jsonSchemaExamples: [
    {
      devices: [{ locale: 'en-US', timezone: null, token: 'push_token_1' }],
      tokens: ['push_token_1', 'push_token_2'],
    },
  ],
})

export type PushChannelDataFull = Schema.Schema.Type<typeof PushChannelDataFullSchema>

export const NotifyRequestSchema = Schema.Struct({
  actor: RecipientReferenceSchema,
  cancellation_key: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
    }),
  ),
  name: Schema.String.annotate({ description: 'The key of the workflow to trigger.' }),
  recipients: Schema.Array(RecipientReferenceSchema).annotate({
    description: 'A list of recipients.',
  }),
}).annotate({
  description: 'A request to trigger a notification workflow.',
  jsonSchemaExamples: [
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
})

export type NotifyRequest = Schema.Schema.Type<typeof NotifyRequestSchema>

export const MsTeamsAuthCheckResponseSchema = Schema.Struct({
  connection: Schema.Struct({
    ms_teams_tenant_id: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The Microsoft Teams tenant ID for the connected tenant.',
      }),
    ),
    ok: Schema.Boolean.annotate({
      description: 'Whether the Microsoft Teams connection is valid.',
    }),
    reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The reason for the Microsoft Teams connection if it is not valid.',
      }),
    ),
  }).annotate({ description: 'A Microsoft Teams connection object.' }),
}).annotate({
  description: 'The response from a Microsoft Teams auth check request.',
  jsonSchemaExamples: [
    { connection: { ms_teams_tenant_id: 'a Microsoft Teams tenant ID', ok: true } },
  ],
})

export type MsTeamsAuthCheckResponse = Schema.Schema.Type<typeof MsTeamsAuthCheckResponseSchema>

export const SlackAuthCheckResponseSchema = Schema.Struct({
  connection: Schema.Struct({
    ok: Schema.Boolean.annotate({ description: 'Whether the Slack connection is valid.' }),
    reason: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The reason for the Slack connection if it is not valid.',
      }),
    ),
  }).annotate({ description: 'A Slack connection object.' }),
}).annotate({
  description: 'The response from a Slack auth check request.',
  jsonSchemaExamples: [{ connection: { ok: true } }],
})

export type SlackAuthCheckResponse = Schema.Schema.Type<typeof SlackAuthCheckResponseSchema>

export const IdentifyUserRequestSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'A URL for the avatar of the user.' }),
  ),
  channel_data: Schema.optionalKey(
    Schema.NullOr(InlineChannelDataRequestSchema).annotate({
      description:
        "Channel-specific information that's needed to deliver a notification to an end provider.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The creation date of the user from your system.' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The primary email address for the user.',
    }),
  ),
  locale: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The locale of the user. Used for [message localization](/concepts/translations).',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name of the user.' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
    }),
  ),
  preferences: Schema.optionalKey(
    Schema.NullOr(InlinePreferenceSetRequestSchema).annotate({
      description: 'A set of preferences for the user.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
    }),
  ),
}).annotate({
  description:
    "A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user.",
  jsonSchemaExamples: [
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
})

export type IdentifyUserRequest = Schema.Schema.Type<typeof IdentifyUserRequestSchema>

export const SetTenantResponseSchema = Schema.Union([TenantSchema]).annotate({
  description: 'The response from setting a tenant.',
  jsonSchemaExamples: [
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

export type SetTenantResponse = Schema.Schema.Type<typeof SetTenantResponseSchema>

export const WorkflowRecipientRunSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['WorkflowRecipientRun'],
  }),
  actor: Schema.optionalKey(
    Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'The actor who triggered the workflow recipient run.',
    }),
  ),
  error_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of errors encountered during the workflow recipient run.',
      jsonSchemaExamples: [0],
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the workflow recipient run (per-recipient).',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'Timestamp when the resource was created.',
    jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
  }),
  recipient: RecipientReferenceSchema,
  status: Schema.Literals([
    'queued',
    'processing',
    'paused',
    'completed',
    'cancelled',
    'exited',
  ]).annotate({
    description:
      'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
    jsonSchemaExamples: ['completed'],
  }),
  tenant: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The tenant associated with the workflow recipient run.',
      jsonSchemaExamples: ['tenant_abc'],
    }),
  ),
  trigger_source: WorkflowRecipientRunTriggerSourceSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The timestamp when the resource was last updated.',
    jsonSchemaExamples: ['2025-01-01T00:05:00Z'],
  }),
  workflow: Schema.String.annotate({
    description: 'The key of the workflow that was executed.',
    jsonSchemaExamples: ['comment-created'],
  }),
  workflow_run_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
  }),
}).annotate({
  description:
    'A workflow recipient run represents an individual execution of a workflow for a specific recipient.',
  jsonSchemaExamples: [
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
})

export type WorkflowRecipientRun = Schema.Schema.Type<typeof WorkflowRecipientRunSchema>

export const ListWorkflowRecipientRunsResponseSchema = Schema.Struct({
  items: Schema.Array(WorkflowRecipientRunSchema).annotate({
    description: 'A list of workflow recipient runs.',
  }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of workflow recipient runs.',
  jsonSchemaExamples: [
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
})

export type ListWorkflowRecipientRunsResponse = Schema.Schema.Type<
  typeof ListWorkflowRecipientRunsResponseSchema
>

export const PreferenceSetWorkflowsSchema = Schema.Record(
  Schema.String,
  PreferenceSetWorkflowCategorySettingSchema,
).annotate({
  description:
    'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  jsonSchemaExamples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
})

export type PreferenceSetWorkflows = Schema.Schema.Type<typeof PreferenceSetWorkflowsSchema>

export const ListSubscriptionsResponseSchema = Schema.Struct({
  entries: Schema.Array(SubscriptionSchema).annotate({ description: 'A list of subscriptions.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A response containing a list of subscriptions.',
  jsonSchemaExamples: [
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
})

export type ListSubscriptionsResponse = Schema.Schema.Type<typeof ListSubscriptionsResponseSchema>

export const SuccessResponseSchema = Schema.Struct({
  ok: Schema.optionalKey(
    Schema.String.annotate({ description: 'OK response.', jsonSchemaExamples: ['ok'] }),
  ),
}).annotate({
  description: 'A response indicating the operation was successful.',
  jsonSchemaExamples: [{ ok: 'ok' }],
})

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const UserRecipientSchema = Schema.String.annotate({
  description: 'The ID of the user which is used as the reference for the recipient.',
  jsonSchemaExamples: ['user_123'],
})

export type UserRecipient = Schema.Schema.Type<typeof UserRecipientSchema>

export const ListActivitiesResponseSchema = Schema.Struct({
  items: Schema.Array(ActivitySchema).annotate({ description: 'A list of activities.' }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity.',
  jsonSchemaExamples: [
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
})

export type ListActivitiesResponse = Schema.Schema.Type<typeof ListActivitiesResponseSchema>

export const UpdateSchedulesRequestSchema = Schema.Struct({
  actor: Schema.optionalKey(
    Schema.Union([RecipientReferenceSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description:
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
    }),
  ),
  ending_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The ending date and time for the schedule.' }),
  ),
  repeats: Schema.optionalKey(
    Schema.Array(ScheduleRepeatRuleSchema).annotate({
      description: 'The repeat rule for the schedule.',
    }),
  ),
  schedule_ids: Schema.Array(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique identifier for the schedule.',
    }),
  ).annotate({ description: 'A list of schedule IDs.' }),
  scheduled_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'The starting date and time for the schedule.' }),
  ),
  tenant: Schema.optionalKey(
    Schema.Union([InlineTenantRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    }),
  ),
}).annotate({
  description: 'A request to update a schedule.',
  jsonSchemaExamples: [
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
})

export type UpdateSchedulesRequest = Schema.Schema.Type<typeof UpdateSchedulesRequestSchema>

export const ListMessageEventsResponseSchema = Schema.Struct({
  items: Schema.Array(MessageEventSchema).annotate({ description: 'A list of message events.' }),
  page_info: PageInfoSchema,
}).annotate({
  description:
    'Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message.',
  jsonSchemaExamples: [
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
})

export type ListMessageEventsResponse = Schema.Schema.Type<typeof ListMessageEventsResponseSchema>

export const BulkDeleteSubscriptionsRequestSchema = Schema.Struct({
  subscriptions: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
      recipients: Schema.Array(RecipientReferenceSchema).annotate({
        description:
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      }),
    }).annotate({
      description: 'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
    }),
  ).annotate({ description: 'A nested list of subscriptions.' }),
}).annotate({
  description:
    'A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  jsonSchemaExamples: [
    {
      subscriptions: [
        {
          id: 'subscribed-to-object-1',
          recipients: [{ collection: 'projects', id: 'subscriber-project-1' }, 'subscriber-user-1'],
        },
        { id: 'subscribed-to-object-2', recipients: ['subscriber-user-2'] },
      ],
    },
  ],
})

export type BulkDeleteSubscriptionsRequest = Schema.Schema.Type<
  typeof BulkDeleteSubscriptionsRequestSchema
>

export const AddAudienceMembersRequestSchema = Schema.Struct({
  members: Schema.Array(AudienceMemberRequestSchema).annotate({
    description: 'A list of audience members to add. You can add up to 1,000 members per request.',
  }),
}).annotate({
  description: 'A request to add a list of audience members.',
  jsonSchemaExamples: [
    {
      members: [
        {
          tenant: 'ingen_isla_nublar',
          user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
        },
      ],
    },
  ],
})

export type AddAudienceMembersRequest = Schema.Schema.Type<typeof AddAudienceMembersRequestSchema>

export const TriggerWorkflowResponseSchema = Schema.Struct({
  workflow_run_id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'This value allows you to track individual messages associated with this trigger request.',
    jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'],
  }),
}).annotate({
  description: 'The response from triggering a workflow.',
  jsonSchemaExamples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
})

export type TriggerWorkflowResponse = Schema.Schema.Type<typeof TriggerWorkflowResponseSchema>

export const UpsertSubscriptionsRequestSchema = Schema.Struct({
  properties: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'The custom properties associated with the subscription relationship.',
    }),
  ),
  recipients: Schema.Array(RecipientRequestSchema).annotate({
    description:
      'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
  }),
}).annotate({
  description: 'A request to upsert subscriptions for a set of recipients.',
  jsonSchemaExamples: [{ properties: { key: 'value' }, recipients: ['user_1', 'user_2'] }],
})

export type UpsertSubscriptionsRequest = Schema.Schema.Type<typeof UpsertSubscriptionsRequestSchema>

export const GuideResetRequestSchema = Schema.Struct({
  guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
  ),
}).annotate({
  description: "A request to reset a guide's engagement state.",
  jsonSchemaExamples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
})

export type GuideResetRequest = Schema.Schema.Type<typeof GuideResetRequestSchema>

export const BatchMessagesStatusRequestSchema = Schema.Struct({
  message_ids: Schema.Array(
    Schema.String.annotate({ description: 'The message ID to update the status of.' }),
  ).annotate({ description: 'The message IDs to update the status of.' }),
}).annotate({
  description: 'Request to update the status of multiple messages in batch.',
  jsonSchemaExamples: [
    { message_ids: ['2w3YUpTTOxuDvZFji8OMsKrG176', '2w3YVRbPXMIh8Zq6oBFcVDA5xes'] },
  ],
})

export type BatchMessagesStatusRequest = Schema.Schema.Type<typeof BatchMessagesStatusRequestSchema>

export const ListTenantsResponseSchema = Schema.Struct({
  entries: Schema.Array(TenantSchema).annotate({ description: 'A list of tenants.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A response containing a list of tenants.',
  jsonSchemaExamples: [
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
})

export type ListTenantsResponse = Schema.Schema.Type<typeof ListTenantsResponseSchema>

export const CancelRequestSchema = Schema.Struct({
  cancellation_key: Schema.String.annotate({
    description:
      'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  }),
  name: Schema.String.annotate({ description: 'The key of the workflow to cancel.' }),
  recipients: Schema.optionalKey(
    Schema.Array(RecipientReferenceSchema).annotate({
      description:
        'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
    }),
  ),
}).annotate({
  description:
    'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  jsonSchemaExamples: [
    { cancellation_key: 'comment_123', name: 'new-comment', recipients: ['user_456'] },
  ],
})

export type CancelRequest = Schema.Schema.Type<typeof CancelRequestSchema>

export const WorkflowRecipientRunDetailSchema = (() => {
  const M0 = WorkflowRecipientRunSchema
  const M1 = Schema.Struct({
    events: Schema.Array(WorkflowRecipientRunEventSchema).annotate({
      description: 'A list of events that occurred during the workflow recipient run.',
    }),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description: 'A single workflow recipient run with its events.',
  jsonSchemaExamples: [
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
})

export type WorkflowRecipientRunDetail = Schema.Schema.Type<typeof WorkflowRecipientRunDetailSchema>

export const GuideSeenRequestSchema = Schema.Struct({
  channel_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the channel.',
  }),
  content: Schema.Unknown.annotate({ description: 'The content of the guide.' }),
  data: Schema.optionalKey(Schema.Unknown.annotate({ description: 'The data of the guide.' })),
  guide_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the guide.',
  }),
  guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
  guide_step_ref: Schema.String.annotate({ description: 'The step reference of the guide.' }),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
  ),
}).annotate({
  description: 'A request to mark a guide as seen.',
  jsonSchemaExamples: [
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
})

export type GuideSeenRequest = Schema.Schema.Type<typeof GuideSeenRequestSchema>

export const ListAudienceMembersResponseSchema = Schema.Struct({
  entries: Schema.Array(AudienceMemberSchema).annotate({
    description: 'A list of audience members.',
  }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of audience members.',
  jsonSchemaExamples: [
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
})

export type ListAudienceMembersResponse = Schema.Schema.Type<
  typeof ListAudienceMembersResponseSchema
>

export const BulkSetObjectRequestSchema = Schema.Struct({
  channel_data: Schema.optionalKey(
    Schema.Union([InlineChannelDataRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the resource was created.' }),
  ),
  id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'An optional name for the object.' }),
  ),
  preferences: Schema.optionalKey(
    Schema.Union([InlinePreferenceSetRequestSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description: 'An optional set of [preferences](/concepts/preferences) for the object.',
    }),
  ),
}).annotate({
  description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
  jsonSchemaExamples: [{ id: 'project_1', name: 'My project' }],
})

export type BulkSetObjectRequest = Schema.Schema.Type<typeof BulkSetObjectRequestSchema>

export const BulkPreferenceSetRequestSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
        jsonSchemaExamples: [
          { marketing: { channel_types: { email: false } }, transactional: true },
        ],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the category and the values are the preference settings for that category.',
    }),
  ),
  channel_types: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelTypesSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel type and the values are the preference settings for that channel type.',
    }),
  ),
  channels: Schema.optionalKey(
    Schema.Union([PreferenceSetChannelsSchema, Schema.NullOr(Schema.Unknown)]).annotate({
      description:
        'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    }),
  ),
  commercial_subscribed: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean,
      PreferenceSetCommercialSubscribedSettingSchema,
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier for the preference set to update. Can be `default` or a tenant ID.',
      jsonSchemaExamples: ['default'],
    }),
  ),
  workflows: Schema.optionalKey(
    Schema.Union([
      Schema.Record(Schema.String, PreferenceSetWorkflowCategorySettingSchema).annotate({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        jsonSchemaExamples: [
          {
            'dinosaurs-loose': { channel_types: { email: false, sms: true } },
            'welcome-sequence': true,
          },
        ],
      }),
      Schema.NullOr(Schema.Unknown),
    ]).annotate({
      description:
        'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    }),
  ),
}).annotate({
  description:
    'A preference set to apply in a bulk operation. Always replaces existing preferences for the specified set.',
  jsonSchemaExamples: [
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
})

export type BulkPreferenceSetRequest = Schema.Schema.Type<typeof BulkPreferenceSetRequestSchema>

export const BulkSetUserPreferencesRequestSchema = Schema.Struct({
  preferences: BulkPreferenceSetRequestSchema,
  user_ids: Schema.Array(
    Schema.String.annotate({ description: 'The unique identifier of the user.' }),
  ).annotate({ description: 'A list of user IDs.' }),
}).annotate({
  description: 'A request to set preferences for a set of users in bulk.',
  jsonSchemaExamples: [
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
})

export type BulkSetUserPreferencesRequest = Schema.Schema.Type<
  typeof BulkSetUserPreferencesRequestSchema
>

export const BulkSetTenantsRequestSchema = Schema.Struct({
  tenants: Schema.Array(InlineTenantRequestSchema).annotate({
    description: 'The tenants to be upserted.',
  }),
}).annotate({
  description: 'A request to set tenants in bulk.',
  jsonSchemaExamples: [{ tenants: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] }],
})

export type BulkSetTenantsRequest = Schema.Schema.Type<typeof BulkSetTenantsRequestSchema>

export const PreferenceSetRequestWorkflowsSchema = Schema.Record(
  Schema.String,
  PreferenceSetWorkflowCategorySettingSchema,
).annotate({
  description:
    'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  jsonSchemaExamples: [
    { 'dinosaurs-loose': { channel_types: { email: false, sms: true } }, 'welcome-sequence': true },
  ],
})

export type PreferenceSetRequestWorkflows = Schema.Schema.Type<
  typeof PreferenceSetRequestWorkflowsSchema
>

export const UserReferenceSchema = Schema.String.annotate({
  description: 'The ID of the user which is used as the reference for the recipient.',
  jsonSchemaExamples: ['user_123'],
})

export type UserReference = Schema.Schema.Type<typeof UserReferenceSchema>

export const ChannelDataRequestSchema = Schema.Struct({
  data: Schema.Union([
    PushChannelDataTokensOnlySchema,
    PushChannelDataDevicesOnlySchema,
    AWSSNSPushChannelDataTargetARNsOnlySchema,
    AWSSNSPushChannelDataDevicesOnlySchema,
    OneSignalChannelDataPlayerIdsOnlySchema,
    SlackChannelDataSchema,
    MsTeamsChannelDataSchema,
    DiscordChannelDataSchema,
  ]).annotate({ description: 'Channel data for a given channel type.' }),
}).annotate({
  description: 'A request to set channel data for a type of channel.',
  jsonSchemaExamples: [{ data: { tokens: ['push_token_1'] } }],
})

export type ChannelDataRequest = Schema.Schema.Type<typeof ChannelDataRequestSchema>

export const GuideUnarchivedRequestSchema = Schema.Struct({
  guide_key: Schema.String.annotate({ description: 'The key of the guide.' }),
  tenant: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tenant ID of the guide.' }),
  ),
}).annotate({
  description: 'A request to mark a guide as unarchived.',
  jsonSchemaExamples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
})

export type GuideUnarchivedRequest = Schema.Schema.Type<typeof GuideUnarchivedRequestSchema>

export const ListObjectsResponseSchema = Schema.Struct({
  entries: Schema.Array(ObjectSchema).annotate({ description: 'A list of objects.' }),
  page_info: PageInfoSchema,
}).annotate({
  description: 'A paginated list of objects in a collection.',
  jsonSchemaExamples: [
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
})

export type ListObjectsResponse = Schema.Schema.Type<typeof ListObjectsResponseSchema>

export const BulkOperationSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['BulkOperation'],
  }),
  completed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the bulk operation was completed.' }),
  ),
  error_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of failed operations.',
      jsonSchemaExamples: [0],
    }),
  ),
  error_items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        collection: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'The collection this object belongs to.',
          }),
        ),
        id: Schema.String.annotate({ description: 'Unique identifier for the object.' }),
      }),
    ).annotate({ description: 'A list of items that failed to be processed.' }),
  ),
  estimated_total_rows: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The estimated total number of rows to process.',
    jsonSchemaExamples: [1000],
  }),
  failed_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the bulk operation failed.' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'Unique identifier for the bulk operation.',
  }),
  inserted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Timestamp when the resource was created.' }),
  name: Schema.String.annotate({
    description: 'The name of the bulk operation.',
    jsonSchemaExamples: ['Bulk operation name'],
  }),
  processed_rows: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of rows processed so far.',
    jsonSchemaExamples: [0],
  }),
  progress_path: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: "The URI to the bulk operation's progress.",
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'Timestamp when the bulk operation was started.' }),
  ),
  status: Schema.Literals(['queued', 'processing', 'completed', 'failed']).annotate({
    description: 'The status of the bulk operation.',
    jsonSchemaExamples: ['queued'],
  }),
  success_count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The number of successful operations.',
    jsonSchemaExamples: [0],
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The timestamp when the resource was last updated.' }),
}).annotate({
  description: 'A bulk operation entity.',
  jsonSchemaExamples: [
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
})

export type BulkOperation = Schema.Schema.Type<typeof BulkOperationSchema>

export const DeleteSubscriptionsRequestSchema = Schema.Struct({
  recipients: Schema.Array(RecipientReferenceSchema).annotate({
    description:
      'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
  }),
}).annotate({
  description: 'A request to delete subscriptions for a set of recipients.',
  jsonSchemaExamples: [{ recipients: ['user_123'] }],
})

export type DeleteSubscriptionsRequest = Schema.Schema.Type<typeof DeleteSubscriptionsRequestSchema>

export const AWSSNSPushChannelDataFullSchema = Schema.Struct({
  devices: Schema.Array(
    Schema.Struct({
      locale: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The locale of the object. Used for [message localization](/concepts/translations).',
        }),
      ),
      target_arn: Schema.String.annotate({
        description:
          'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
      timezone: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        }),
      ),
    }),
  ).annotate({
    description:
      'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
  }),
  target_arns: Schema.Array(
    Schema.String.annotate({
      description:
        'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    }),
  ).annotate({
    description:
      'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
  }),
}).annotate({
  description: 'AWS SNS push channel data.',
  jsonSchemaExamples: [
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
})

export type AWSSNSPushChannelDataFull = Schema.Schema.Type<typeof AWSSNSPushChannelDataFullSchema>

export const ChannelDataSchema = Schema.Struct({
  __typename: Schema.String.annotate({
    description: 'The typename of the schema.',
    jsonSchemaExamples: ['ChannelData'],
  }),
  channel_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The unique identifier for the channel.',
  }),
  data: Schema.Union([
    PushChannelDataFullSchema,
    AWSSNSPushChannelDataFullSchema,
    OneSignalChannelDataPlayerIdsOnlySchema,
    SlackChannelDataSchema,
    MsTeamsChannelDataSchema,
    DiscordChannelDataSchema,
  ]).annotate({ description: 'Channel data for a given channel type.' }),
  provider: Schema.optionalKey(
    Schema.Literals([
      'push_fcm',
      'push_apns',
      'push_aws_sns',
      'push_expo',
      'push_one_signal',
      'chat_slack',
      'chat_ms_teams',
      'chat_discord',
      'http_knock_webhook',
    ]).annotate({ description: 'The type of provider.', jsonSchemaExamples: ['push_fcm'] }),
  ),
}).annotate({
  description: 'Channel data for a given channel type.',
  jsonSchemaExamples: [
    {
      __typename: 'ChannelData',
      channel_id: '123e4567-e89b-12d3-a456-426614174000',
      data: {
        devices: [{ locale: null, timezone: null, token: 'device_1' }],
        tokens: ['push_token_1'],
      },
    },
  ],
})

export type ChannelData = Schema.Schema.Type<typeof ChannelDataSchema>

export const BulkDeleteObjectsRequestSchema = Schema.Struct({
  object_ids: Schema.Array(Schema.String).annotate({
    description: 'List of object IDs to delete.',
  }),
}).annotate({
  description: 'Request body for bulk deleting objects.',
  jsonSchemaExamples: [{ object_ids: ['obj_123', 'obj_456', 'obj_789'] }],
})

export type BulkDeleteObjectsRequest = Schema.Schema.Type<typeof BulkDeleteObjectsRequestSchema>

export const BatchMessagesInteractedRequestSchema = Schema.Struct({
  message_ids: Schema.Array(Schema.String).annotate({
    description: 'The message IDs to batch mark as interacted with.',
  }),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Metadata about the interaction.',
      jsonSchemaExamples: [{ key: 'value' }],
    }),
  ),
}).annotate({
  description: 'A request to batch mark messages as interacted with.',
  jsonSchemaExamples: [
    { message_ids: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'], metadata: { key: 'value' } },
  ],
})

export type BatchMessagesInteractedRequest = Schema.Schema.Type<
  typeof BatchMessagesInteractedRequestSchema
>

export const BulkSetObjectsRequestSchema = Schema.Struct({
  objects: Schema.Array(BulkSetObjectRequestSchema).annotate({ description: 'A list of objects.' }),
}).annotate({
  description: 'A request to set objects in bulk.',
  jsonSchemaExamples: [{ objects: [{ id: 'project_1', name: 'My project' }] }],
})

export type BulkSetObjectsRequest = Schema.Schema.Type<typeof BulkSetObjectsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1ObjectsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const putV1ObjectsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
  json: Schema.toStandardSchemaV1(SetObjectRequestSchema),
  response: Schema.toStandardSchemaV1(ObjectSchema),
})

export const deleteV1ObjectsCollectionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
})

export const putV1UsersUserIdGuidesMessagesInteractedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideInteractedRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const postV1IntegrationsCensusCustomDestinationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
      jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
      method: Schema.String.annotate({ description: 'The method name to execute.' }),
      params: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The request ID.' })),
      result: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
      ),
    }),
  ),
})

export const getV1UsersUserIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
        ),
      ),
      'objects[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema),
})

export const postV1WorkflowsKeyCancelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(CancelWorkflowRequestSchema),
})

export const putV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideArchivedRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const deleteV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideUnarchivedRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const putV1UsersUserIdPreferencesIdChannelTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1MessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      tenant: Schema.optionalKey(Schema.String),
      channel_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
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
              Schema.Literals([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
        ),
      ),
      engagement_status: Schema.optionalKey(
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
              Schema.Literals([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
        ),
      ),
      message_ids: Schema.optionalKey(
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
      workflow_categories: Schema.optionalKey(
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
      source: Schema.optionalKey(Schema.String),
      workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      trigger_data: Schema.optionalKey(Schema.String),
      'inserted_at.gt': Schema.optionalKey(Schema.String),
      'inserted_at.gte': Schema.optionalKey(Schema.String),
      'inserted_at.lt': Schema.optionalKey(Schema.String),
      'inserted_at.lte': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessagesResponseSchema),
})

export const putV1UsersUserIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1ProvidersMsTeamsChannelIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ms_teams_tenant_object: Schema.String,
      team_id: Schema.String,
      'query_options.$filter': Schema.optionalKey(Schema.String),
      'query_options.$select': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelsForMsTeamsProviderResponseSchema),
})

export const putV1MessagesMessageIdInteractedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MessageInteractedRequestSchema),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen', 'interacted'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: '2025-01-01T00:03:00Z',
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1MessagesMessageIdEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessageEventsResponseSchema),
})

export const getV1UsersUserIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      tenant: Schema.optionalKey(Schema.String),
      channel_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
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
              Schema.Literals([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
        ),
      ),
      engagement_status: Schema.optionalKey(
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
              Schema.Literals([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
        ),
      ),
      message_ids: Schema.optionalKey(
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
      workflow_categories: Schema.optionalKey(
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
      source: Schema.optionalKey(Schema.String),
      workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      trigger_data: Schema.optionalKey(Schema.String),
      'inserted_at.gt': Schema.optionalKey(Schema.String),
      'inserted_at.gte': Schema.optionalKey(Schema.String),
      'inserted_at.lt': Schema.optionalKey(Schema.String),
      'inserted_at.lte': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessagesResponseSchema),
})

export const putV1ProvidersSlackChannelIdRevokeAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: Schema.optionalKey(
        Schema.String.annotate({ description: 'OK response.', jsonSchemaExamples: ['ok'] }),
      ),
    }).annotate({
      description: 'A response indicating the operation was successful.',
      jsonSchemaExamples: [{ ok: 'ok' }],
    }),
  ),
})

export const postV1ObjectsCollectionBulkDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkDeleteObjectsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const putV1UsersUserIdPreferencesIdWorkflowsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1UsersUserIdGuidesChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenant: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.String),
      type: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GuidesResponseSchema),
})

export const getV1UsersUserIdSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchedulesResponseSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1UsersUserIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1MessagesMessageIdContentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageContentsSchema),
})

export const getV1ProvidersMsTeamsChannelIdAuthCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
  response: Schema.toStandardSchemaV1(MsTeamsAuthCheckResponseSchema),
})

export const putV1ProvidersMsTeamsChannelIdRevokeAccessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ ms_teams_tenant_object: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ok: Schema.optionalKey(
        Schema.String.annotate({ description: 'OK response.', jsonSchemaExamples: ['ok'] }),
      ),
    }).annotate({
      description: 'A response indicating the operation was successful.',
      jsonSchemaExamples: [{ ok: 'ok' }],
    }),
  ),
})

export const getV1UsersUserIdFeedsIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(UserInAppFeedSettingsResponseSchema),
})

export const putV1UsersUserIdGuidesEngagementsResetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideResetRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const getV1ObjectsCollectionObjectIdPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PreferenceSetSchema).annotate({
      description: 'A list of preference sets for the object',
      jsonSchemaExamples: [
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
    }),
  ),
})

export const getV1MessagesMessageIdActivitiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      trigger_data: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListActivitiesResponseSchema),
})

export const getV1TenantsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenant_id: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListTenantsResponseSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1ObjectsCollectionIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      tenant: Schema.optionalKey(Schema.String),
      channel_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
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
              Schema.Literals([
                'queued',
                'sent',
                'delivered',
                'delivery_attempted',
                'undelivered',
                'not_sent',
                'bounced',
              ]),
            ),
          ),
        ),
      ),
      engagement_status: Schema.optionalKey(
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
              Schema.Literals([
                'seen',
                'unseen',
                'read',
                'unread',
                'archived',
                'unarchived',
                'link_clicked',
                'interacted',
              ]),
            ),
          ),
        ),
      ),
      message_ids: Schema.optionalKey(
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
      workflow_categories: Schema.optionalKey(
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
      source: Schema.optionalKey(Schema.String),
      workflow_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      workflow_recipient_run_id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      trigger_data: Schema.optionalKey(Schema.String),
      'inserted_at.gt': Schema.optionalKey(Schema.String),
      'inserted_at.gte': Schema.optionalKey(Schema.String),
      'inserted_at.lt': Schema.optionalKey(Schema.String),
      'inserted_at.lte': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessagesResponseSchema),
})

export const postV1NotifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(NotifyRequestSchema),
  response: Schema.toStandardSchemaV1(NotifyResponseSchema),
})

export const postV1MessagesBatchArchivedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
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
    }),
  ),
})

export const getV1UsersUserIdFeedsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, id: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['unread', 'read', 'unseen', 'seen', 'all'])),
      source: Schema.optionalKey(Schema.String),
      tenant: Schema.optionalKey(Schema.String),
      has_tenant: Schema.optionalKey(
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
      workflow_categories: Schema.optionalKey(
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
      archived: Schema.optionalKey(Schema.Literals(['exclude', 'include', 'only'])),
      trigger_data: Schema.optionalKey(Schema.String),
      locale: Schema.optionalKey(Schema.String),
      exclude: Schema.optionalKey(Schema.String),
      mode: Schema.Literals(['compact', 'rich']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('rich')),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'inserted_at.gt': Schema.optionalKey(Schema.String),
      'inserted_at.gte': Schema.optionalKey(Schema.String),
      'inserted_at.lt': Schema.optionalKey(Schema.String),
      'inserted_at.lte': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserInAppFeedResponseSchema),
})

export const postV1MessagesBatchUnarchivedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
    }),
  ),
})

export const getV1ProvidersMsTeamsChannelIdTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ms_teams_tenant_object: Schema.String,
      'query_options.$filter': Schema.optionalKey(Schema.String),
      'query_options.$select': Schema.optionalKey(Schema.String),
      'query_options.$top': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'query_options.$skiptoken': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(TeamsForMsTeamsProviderResponseSchema),
})

export const postV1UsersUserIdMergeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(MergeUserRequestSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const postV1ObjectsCollectionBulkSubscriptionsDeleteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkDeleteSubscriptionsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const putV1UsersUserIdPreferencesIdCategoriesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1ObjectsCollectionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListObjectsResponseSchema),
})

export const getV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
        ),
      ),
      order: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListUsersResponseSchema),
})

export const getV1WorkflowRecipientRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(WorkflowRecipientRunDetailSchema),
})

export const putV1MessagesMessageIdSeenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const deleteV1MessagesMessageIdSeenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: [],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: null,
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1ProvidersSlackChannelIdAuthCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ access_token_object: Schema.String })),
  response: Schema.toStandardSchemaV1(SlackAuthCheckResponseSchema),
})

export const postV1UsersBulkDeleteHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkDeleteUsersRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const postV1NotifyCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CancelRequestSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const postV1UsersBulkIdentifyHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkIdentifyUsersRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const postV1TenantsBulkSetHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkSetTenantsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const getV1AudiencesKeyMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  response: Schema.toStandardSchemaV1(ListAudienceMembersResponseSchema),
})

export const postV1AudiencesKeyMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      create_audience: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(AddAudienceMembersRequestSchema),
})

export const deleteV1AudiencesKeyMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(RemoveAudienceMembersRequestSchema),
})

export const putV1MessagesMessageIdArchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const deleteV1MessagesMessageIdArchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const postV1WorkflowsKeyTriggerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
  json: Schema.toStandardSchemaV1(TriggerWorkflowRequestSchema),
  response: Schema.toStandardSchemaV1(TriggerWorkflowResponseSchema),
})

export const putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideArchivedRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const postV1TenantsBulkDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenant_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const deleteV1MessagesMessageIdUnreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(IdentifyUserRequestSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
})

export const postV1MessagesBatchInteractedHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesInteractedRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen', 'interacted'],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: '2025-01-01T00:03:00Z',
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen', 'interacted'],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: '2025-01-01T00:03:00Z',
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
    }),
  ),
})

export const getV1TenantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resolve_full_preference_settings: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(TenantSchema),
})

export const putV1TenantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      resolve_full_preference_settings: Schema.optionalKey(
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
  json: Schema.toStandardSchemaV1(SetTenantRequestSchema),
  response: Schema.toStandardSchemaV1(SetTenantResponseSchema),
})

export const deleteV1TenantsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const putV1UsersUserIdGuidesMessagesSeenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideSeenRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const deleteV1MessagesMessageIdUnseenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: [],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: null,
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: null,
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.Literals(['recipient', 'object']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('object')),
      ),
      include: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literal('preferences'))),
        ),
      ),
      'recipients[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
        ),
      ),
      'objects[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ObjectReferenceSchema)),
        ),
      ),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSubscriptionsResponseSchema),
})

export const postV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(UpsertSubscriptionsRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionsResponseSchema),
})

export const deleteV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ object_id: Schema.String, collection: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DeleteSubscriptionsRequestSchema),
  response: Schema.toStandardSchemaV1(SubscriptionsResponseSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1MessagesMessageIdReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen', 'read'],
          id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
          inserted_at: '2021-01-01T00:00:00Z',
          interacted_at: null,
          link_clicked_at: null,
          metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
          read_at: '2025-01-01T00:02:00Z',
          recipient: 'user_123',
          scheduled_at: null,
          seen_at: '2025-01-01T00:01:00Z',
          source: {
            __typename: 'NotificationSource',
            categories: ['collaboration'],
            key: 'comment-created',
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const deleteV1MessagesMessageIdReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1UsersUserIdPreferenceCenterConfigHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PreferenceCenterConfigWithMetadataSchema),
})

export const getV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(ChannelDataSchema),
})

export const putV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(ChannelDataRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelDataSchema),
})

export const deleteV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ user_id: Schema.String, channel_id: Schema.String.check(Schema.isUUID()) }),
  ),
})

export const putV1UsersUserIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const getV1SchedulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      workflow: Schema.String,
      'recipients[]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RecipientReferenceSchema)),
        ).annotate({ description: 'A list of recipient references to filter by.' }),
      ),
      tenant: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchedulesResponseSchema),
})

export const putV1SchedulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UpdateSchedulesRequestSchema),
  response: Schema.toStandardSchemaV1(SchedulesResponseSchema),
})

export const postV1SchedulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateSchedulesRequestSchema),
  response: Schema.toStandardSchemaV1(SchedulesResponseSchema),
})

export const deleteV1SchedulesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DeleteSchedulesRequestSchema),
  response: Schema.toStandardSchemaV1(SchedulesResponseSchema),
})

export const getV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreferenceSetRequestSchema),
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const deleteV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
})

export const putV1UsersUserIdGuidesMessagesMessageIdSeenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideSeenRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const postV1ObjectsCollectionBulkSetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkSetObjectsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const postV1IntegrationsHightouchEmbeddedDestinationHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The unique identifier for the RPC request.' }),
      jsonrpc: Schema.String.annotate({ description: 'The JSON-RPC version.' }),
      method: Schema.String.annotate({ description: 'The method name to execute.' }),
      params: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The parameters for the method.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The request ID.' })),
      result: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'The result of the RPC call.' }),
      ),
    }),
  ),
})

export const postV1MessagesBatchUnseenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: [],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: null,
            link_clicked_at: null,
            metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
            read_at: null,
            recipient: 'user_123',
            scheduled_at: null,
            seen_at: null,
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: [],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: null,
            link_clicked_at: null,
            metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
            read_at: null,
            recipient: 'user_123',
            scheduled_at: null,
            seen_at: null,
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
    }),
  ),
})

export const getV1ObjectsCollectionIdSchedulesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, collection: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tenant: Schema.optionalKey(Schema.String),
      workflow: Schema.optionalKey(Schema.String),
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSchedulesResponseSchema),
})

export const postV1SchedulesBulkCreateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkCreateSchedulesRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      channel_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelDataSchema),
})

export const putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      channel_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
  json: Schema.toStandardSchemaV1(ChannelDataRequestSchema),
  response: Schema.toStandardSchemaV1(ChannelDataSchema),
})

export const deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      object_id: Schema.String,
      collection: Schema.String,
      channel_id: Schema.String.check(Schema.isUUID()),
    }),
  ),
})

export const postV1MessagesBatchUnreadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
    }),
  ),
})

export const getV1ProvidersSlackChannelIdChannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channel_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      access_token_object: Schema.String,
      'query_options.cursor': Schema.optionalKey(Schema.String),
      'query_options.limit': Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      'query_options.exclude_archived': Schema.optionalKey(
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
      'query_options.types': Schema.optionalKey(Schema.String),
      'query_options.team_id': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ChannelsForSlackProviderResponseSchema),
})

export const getV1WorkflowRecipientRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      workflow: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(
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
              Schema.Literals([
                'queued',
                'processing',
                'paused',
                'completed',
                'cancelled',
                'exited',
              ]),
            ),
          ),
        ),
      ),
      tenant: Schema.optionalKey(Schema.String),
      has_errors: Schema.optionalKey(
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
      recipient: Schema.optionalKey(RecipientReferenceSchema),
      starting_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      ending_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListWorkflowRecipientRunsResponseSchema),
})

export const postV1MessagesBatchSeenHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen'],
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
    }),
  ),
})

export const postV1UsersBulkPreferencesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BulkSetUserPreferencesRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const postV1MessagesBatchReadHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BatchMessagesStatusRequestSchema),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      MessageSchema.annotate({
        jsonSchemaExamples: [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen', 'read'],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: null,
            link_clicked_at: null,
            metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
            read_at: '2025-01-01T00:02:00Z',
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
      }),
    ).annotate({
      description: 'The list of messages that were updated.',
      jsonSchemaExamples: [
        [
          {
            __typename: 'Message',
            actors: ['user_123'],
            archived_at: null,
            channel_id: '123e4567-e89b-12d3-a456-426614174000',
            clicked_at: null,
            data: { foo: 'bar' },
            engagement_statuses: ['seen', 'read'],
            id: '1jNaXzB2RZX3LY8wVQnfCKyPnv7',
            inserted_at: '2021-01-01T00:00:00Z',
            interacted_at: null,
            link_clicked_at: null,
            metadata: { external_id: '123e4567-e89b-12d3-a456-426614174000' },
            read_at: '2025-01-01T00:02:00Z',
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
    }),
  ),
})

export const getV1MessagesBatchContentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      message_ids: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(MessageContentsSchema).annotate({
      description: 'A list of `MessageContents`',
      jsonSchemaExamples: [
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
    }),
  ),
})

export const getV1MessagesMessageIdDeliveryLogsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String),
      before: Schema.optionalKey(Schema.String),
      page_size: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListMessageDeliveryLogsResponseSchema),
})

export const putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  json: Schema.toStandardSchemaV1(GuideInteractedRequestSchema),
  response: Schema.toStandardSchemaV1(GuideActionResponseSchema),
})

export const getV1MessagesMessageIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const postV1ChannelsChannelIdMessagesBulkActionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel_id: Schema.String.check(Schema.isUUID()),
      action: Schema.Literals([
        'seen',
        'unseen',
        'read',
        'unread',
        'archived',
        'unarchived',
        'interacted',
        'archive',
        'unarchive',
        'delete',
      ]),
    }),
  ),
  json: Schema.toStandardSchemaV1(BulkUpdateMessagesForChannelRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const deleteV1MessagesMessageIdUnarchivedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ message_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    MessageSchema.annotate({
      jsonSchemaExamples: [
        {
          __typename: 'Message',
          actors: ['user_123'],
          archived_at: null,
          channel_id: '123e4567-e89b-12d3-a456-426614174000',
          clicked_at: null,
          data: { foo: 'bar' },
          engagement_statuses: ['seen'],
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
            step_ref: 'email_step_1',
            version_id: '123e4567-e89b-12d3-a456-426614174000',
          },
          status: 'sent',
          tenant: 'tenant_123',
          updated_at: '2021-01-01T00:00:00Z',
          workflow: 'comment-created',
        },
      ],
    }),
  ),
})

export const getV1BulkOperationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const getV1UsersUserIdPreferencesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(PreferenceSetSchema).annotate({
      description: 'A list of preference sets for the user.',
      jsonSchemaExamples: [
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
    }),
  ),
})

export const getV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ tenant: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const putV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(PreferenceSetRequestSchema),
  response: Schema.toStandardSchemaV1(PreferenceSetSchema),
})

export const deleteV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      user_id: Schema.String,
      id: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('default'))).annotate({
        jsonSchemaExamples: ['default'],
      }),
    }),
  ),
})

export const postV1ObjectsCollectionBulkSubscriptionsAddHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String })),
  json: Schema.toStandardSchemaV1(BulkUpsertSubscriptionsRequestSchema),
  response: Schema.toStandardSchemaV1(BulkOperationSchema),
})

export const postV1UsersUserIdPreferenceCenterSignedUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String })),
  response: Schema.toStandardSchemaV1(PreferenceCenterSignedUrlResponseSchema),
})
