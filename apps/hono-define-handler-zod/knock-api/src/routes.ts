import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserSchema = z
  .looseObject({
    __typename: z.string().meta({ description: 'The typename of the schema.', examples: ['User'] }),
    avatar: z
      .string()
      .nullable()
      .meta({ description: 'A URL for the avatar of the user.' })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The creation date of the user from your system.' })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'The primary email address for the user.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the user.' }),
    name: z.string().nullable().meta({ description: 'Display name of the user.' }).exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
      })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the resource was last updated.' }),
  })
  .meta({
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
  })

export type User = z.infer<typeof UserSchema>

export const ObjectSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Object'] }),
    collection: z.string().meta({ description: 'The collection this object belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the resource was created.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for the object.' }),
    properties: z
      .any()
      .meta({ description: 'The custom properties associated with the object.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the resource was last updated.' }),
  })
  .meta({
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
  })

export type Object = z.infer<typeof ObjectSchema>

export const RecipientSchema = z
  .xor([UserSchema, ObjectSchema])
  .meta({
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

export type Recipient = z.infer<typeof RecipientSchema>

export const ActivitySchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Activity'] })
      .exactOptional(),
    actor: z
      .union([RecipientSchema, z.any().nullable()])
      .meta({ description: 'The actor who performed the activity.' })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({ description: 'The workflow trigger `data` payload associated with the activity.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the activity.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      })
      .exactOptional(),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the activity was created.' })
      .exactOptional(),
    recipient: RecipientSchema.exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the activity was last updated.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Activity = z.infer<typeof ActivitySchema>

export const MessageInAppFeedContentBlockSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The content of the block in a message in an app feed.' }),
    name: z.string().meta({ description: 'The name of the block in a message in an app feed.' }),
    rendered: z.string().meta({ description: 'The rendered HTML version of the content.' }),
    type: z
      .enum(['markdown', 'text'])
      .meta({ description: 'The type of block in a message in an app feed.' }),
  })
  .meta({
    description: 'A block in a message in an app feed.',
    examples: [
      {
        content: 'This is a message in an app feed',
        name: 'body',
        rendered: '<p>This is a message in an app feed</p>',
        type: 'markdown',
      },
    ],
  })

export type MessageInAppFeedContentBlock = z.infer<typeof MessageInAppFeedContentBlockSchema>

export const MessageInAppFeedButtonSetBlockSchema = z
  .object({
    buttons: z
      .array(
        z
          .object({
            action: z
              .string()
              .meta({ description: 'The action to take when the button is clicked.' }),
            label: z.string().meta({ description: 'The label of the button.' }),
            name: z.string().meta({ description: 'The name of the button.' }),
          })
          .meta({ description: 'A button in an in app feed message.' }),
      )
      .meta({ description: 'A list of buttons in an in app feed message.' }),
    name: z
      .string()
      .meta({ description: 'The name of the button set in a message in an app feed.' }),
    type: z
      .literal('button_set')
      .meta({ description: 'The type of block in a message in an app feed.' }),
  })
  .meta({
    description: 'A button set block in a message in an app feed.',
    examples: [
      {
        buttons: [{ action: 'action_1', label: 'Action 1', name: 'primary' }],
        name: 'actions',
        type: 'button_set',
      },
    ],
  })

export type MessageInAppFeedButtonSetBlock = z.infer<typeof MessageInAppFeedButtonSetBlockSchema>

export const InAppFeedItemSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['FeedItem'] }),
    activities: z
      .array(ActivitySchema)
      .meta({ description: 'List of activities associated with this feed item.' }),
    actors: z
      .array(RecipientSchema)
      .meta({ description: 'List of actors associated with this feed item.' }),
    archived_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when the feed item was archived.' })
      .exactOptional(),
    blocks: z
      .array(
        z
          .xor([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema])
          .meta({ description: 'A content block for the feed, can be content or a button set.' }),
      )
      .meta({ description: 'Content blocks that make up the feed item.' }),
    clicked_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when the feed item was clicked.' })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({ description: 'Additional data associated with the feed item.' }),
    id: z
      .string()
      .meta({
        description: 'Unique identifier for the feed.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      }),
    inserted_at: z.string().meta({ description: 'Timestamp when the resource was created.' }),
    interacted_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when the feed item was interacted with.' })
      .exactOptional(),
    link_clicked_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when a link within the feed item was clicked.' })
      .exactOptional(),
    read_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when the feed item was marked as read.' })
      .exactOptional(),
    seen_at: z
      .string()
      .nullable()
      .meta({ description: 'Timestamp when the feed item was marked as seen.' })
      .exactOptional(),
    source: z
      .object({
        __typename: z
          .string()
          .meta({ description: 'The typename of the schema.', examples: ['Workflow'] }),
        categories: z
          .array(z.string())
          .meta({ description: 'Categories this workflow belongs to.' }),
        key: z.string().meta({ description: 'The key of the workflow.' }),
        version_id: z.uuid().meta({ description: 'The workflow version ID.' }),
      })
      .meta({ description: 'Source information for the feed item.' }),
    tenant: z.string().nullable().meta({ description: 'Tenant ID that the feed item belongs to.' }),
    total_activities: z
      .int()
      .meta({
        description: 'Total number of activities related to this feed item.',
        examples: [10],
      }),
    total_actors: z
      .int()
      .meta({ description: 'Total number of actors related to this feed item.', examples: [5] }),
    updated_at: z
      .string()
      .meta({ description: 'The timestamp when the resource was last updated.' }),
  })
  .meta({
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
  })

export type InAppFeedItem = z.infer<typeof InAppFeedItemSchema>

export const PageInfoSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['PageInfo'] }),
    after: z
      .string()
      .nullable()
      .meta({ description: 'The cursor to fetch entries after.' })
      .exactOptional(),
    before: z
      .string()
      .nullable()
      .meta({ description: 'The cursor to fetch entries before.' })
      .exactOptional(),
    page_size: z.int().meta({ description: 'The number of items per page (defaults to 50).' }),
  })
  .meta({
    description: 'Pagination information for a list of resources.',
    examples: [{ __typename: 'PageInfo', after: null, before: null, page_size: 25 }],
  })

export type PageInfo = z.infer<typeof PageInfoSchema>

export const UserInAppFeedResponseSchema = z
  .object({
    entries: z
      .array(InAppFeedItemSchema)
      .meta({ description: "The list of feed items in the user's feed." }),
    meta: z
      .object({
        __typename: z
          .string()
          .meta({ description: 'The typename of the schema.', examples: ['FeedMetadata'] }),
        total_count: z
          .int()
          .meta({
            description: "The total number of feed items in the user's feed.",
            examples: [100],
          }),
        unread_count: z
          .int()
          .meta({
            description: "The number of unread feed items in the user's feed.",
            examples: [10],
          }),
        unseen_count: z
          .int()
          .meta({
            description: "The number of unseen feed items in the user's feed.",
            examples: [5],
          }),
      })
      .meta({
        description: "The metadata for the user's feed.",
        examples: [
          { __typename: 'FeedMetadata', total_count: 100, unread_count: 10, unseen_count: 5 },
        ],
      }),
    page_info: PageInfoSchema,
    vars: z.any().meta({ description: 'Additional variables for the feed item.' }),
  })
  .meta({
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
  })

export type UserInAppFeedResponse = z.infer<typeof UserInAppFeedResponseSchema>

export const ConditionSchema = z
  .object({
    argument: z
      .string()
      .nullable()
      .meta({
        description: 'The argument value to compare against in the condition.',
        examples: ['some_property'],
      }),
    operator: z
      .enum([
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
      ])
      .meta({
        description: 'The operator to use in the condition evaluation.',
        examples: ['equal_to'],
      }),
    variable: z
      .string()
      .meta({
        description: 'The variable to be evaluated in the condition.',
        examples: ['recipient.property'],
      }),
  })
  .meta({
    description: 'A condition to be evaluated.',
    examples: [
      { argument: 'frog_genome', operator: 'contains', variable: 'specimen.dna_sequence' },
    ],
  })

export type Condition = z.infer<typeof ConditionSchema>

export const PreferenceSetChannelTypeSettingSchema = z
  .object({
    conditions: z
      .array(ConditionSchema)
      .meta({ description: 'A list of conditions to apply to a channel type.' }),
  })
  .meta({
    description:
      'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  })

export type PreferenceSetChannelTypeSetting = z.infer<typeof PreferenceSetChannelTypeSettingSchema>

export const PreferenceSetChannelTypesSchema = z
  .object({
    chat: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
    email: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
    http: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
    in_app_feed: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
    push: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
    sms: z
      .xor([z.boolean(), PreferenceSetChannelTypeSettingSchema])
      .meta({ description: 'Whether the channel type is enabled for the preference set.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type PreferenceSetChannelTypes = z.infer<typeof PreferenceSetChannelTypesSchema>

export const PreferenceSetChannelSettingSchema = z
  .object({
    conditions: z
      .array(ConditionSchema)
      .meta({ description: 'A list of conditions to apply to a specific channel.' }),
  })
  .meta({
    description:
      'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  })

export type PreferenceSetChannelSetting = z.infer<typeof PreferenceSetChannelSettingSchema>

export const PreferenceSetChannelsSchema = z
  .record(
    z.string(),
    z
      .xor([z.boolean(), PreferenceSetChannelSettingSchema])
      .meta({
        description:
          'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
      }),
  )
  .meta({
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
  })

export type PreferenceSetChannels = z.infer<typeof PreferenceSetChannelsSchema>

export const PreferenceSetWorkflowCategorySettingSchema = z
  .xor([
    z.boolean().meta({ examples: [false] }),
    z
      .object({
        channel_types: z
          .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
          .meta({
            description:
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
          })
          .exactOptional(),
        channels: z
          .union([PreferenceSetChannelsSchema, z.any().nullable()])
          .meta({
            description:
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
          })
          .exactOptional(),
        conditions: z
          .array(ConditionSchema)
          .nullable()
          .meta({ description: 'A list of conditions to apply to a channel type.' })
          .exactOptional(),
      })
      .meta({
        description:
          'The settings object for a workflow or category, where you can specify channel types or conditions.',
        examples: [
          {
            channel_types: { email: false },
            channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
            conditions: null,
          },
        ],
      }),
  ])
  .meta({
    description: 'Workflow or category preferences within a preference set',
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
      },
    ],
  })

export type PreferenceSetWorkflowCategorySetting = z.infer<
  typeof PreferenceSetWorkflowCategorySettingSchema
>

export const PreferenceSetCommercialSubscribedSettingSchema = z
  .object({
    conditions: z
      .array(ConditionSchema)
      .meta({
        description: 'A list of conditions to apply to the commercial subscribed preference.',
      }),
  })
  .meta({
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
  })

export type PreferenceSetCommercialSubscribedSetting = z.infer<
  typeof PreferenceSetCommercialSubscribedSettingSchema
>

export const PreferenceSetRequestSchema = z
  .object({
    __persistence_strategy__: z
      .enum(['merge', 'replace'])
      .meta({
        description:
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
      })
      .exactOptional(),
    categories: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
      })
      .exactOptional(),
    channel_types: z
      .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      })
      .exactOptional(),
    channels: z
      .union([PreferenceSetChannelsSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      })
      .exactOptional(),
    commercial_subscribed: z
      .union([z.boolean(), PreferenceSetCommercialSubscribedSettingSchema, z.any().nullable()])
      .meta({
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      })
      .exactOptional(),
    workflows: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [
              {
                'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                'welcome-sequence': true,
              },
            ],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PreferenceSetRequest = z.infer<typeof PreferenceSetRequestSchema>

export const ChannelsForSlackProviderResponseSchema = z
  .object({
    next_cursor: z
      .string()
      .nullable()
      .meta({
        description:
          'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
      }),
    slack_channels: z
      .array(
        z
          .object({
            context_team_id: z
              .string()
              .meta({ description: 'The team ID that the Slack channel belongs to.' }),
            id: z.string().meta({ description: 'A Slack channel ID from the Slack provider.' }),
            is_im: z.boolean().meta({ description: 'Whether the Slack channel is an IM channel.' }),
            is_private: z.boolean().meta({ description: 'Whether the Slack channel is private.' }),
            name: z.string().meta({ description: 'Slack channel name.' }),
          })
          .meta({ description: 'A Slack channel.' }),
      )
      .meta({ description: 'List of Slack channels.' }),
  })
  .meta({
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
  })

export type ChannelsForSlackProviderResponse = z.infer<
  typeof ChannelsForSlackProviderResponseSchema
>

export const AudienceMemberSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['AudienceMember'] }),
    added_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the resource was created.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    tenant: z
      .string()
      .nullable()
      .meta({ description: 'The unique identifier for the tenant.', examples: ['acme_corp'] })
      .exactOptional(),
    user: UserSchema,
    user_id: z
      .string()
      .meta({ description: 'The unique identifier of the user.', examples: ['user_123'] }),
  })
  .meta({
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
  })

export type AudienceMember = z.infer<typeof AudienceMemberSchema>

export const SubscriptionSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Subscription'] }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the resource was created.',
        examples: ['2021-01-01T00:00:00Z'],
      }),
    object: ObjectSchema,
    properties: z
      .any()
      .nullable()
      .meta({ description: 'The custom properties associated with the subscription relationship.' })
      .exactOptional(),
    recipient: RecipientSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the resource was last updated.',
        examples: ['2021-01-01T00:00:00Z'],
      }),
  })
  .meta({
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
  })

export type Subscription = z.infer<typeof SubscriptionSchema>

export const RecipientReferenceSchema = z
  .xor([
    z
      .string()
      .meta({
        description: 'The ID of the user which is used as the reference for the recipient.',
        examples: ['user_123'],
      }),
    z
      .object({
        collection: z
          .string()
          .meta({
            description: 'The collection the recipient object belongs to.',
            examples: ['projects'],
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description: 'An identifier for the recipient object.',
            examples: ['project_123'],
          })
          .exactOptional(),
      })
      .meta({
        description: 'A reference to a recipient object.',
        examples: [{ collection: 'projects', id: 'project_123' }],
      }),
  ])
  .meta({
    description:
      'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
    examples: ['user_123'],
  })

export type RecipientReference = z.infer<typeof RecipientReferenceSchema>

export const PushChannelDataTokensOnlySchema = z
  .object({
    tokens: z
      .array(z.string().meta({ description: 'The device token to send the push notification to.' }))
      .meta({ description: 'A list of push channel tokens.' }),
  })
  .meta({
    description: 'Push channel data.',
    examples: [{ tokens: ['push_token_1', 'push_token_2'] }],
  })

export type PushChannelDataTokensOnly = z.infer<typeof PushChannelDataTokensOnlySchema>

export const PushChannelDataDevicesOnlySchema = z
  .object({
    devices: z
      .array(
        z.object({
          locale: z
            .string()
            .nullable()
            .meta({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            })
            .exactOptional(),
          timezone: z
            .string()
            .nullable()
            .meta({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'The device token to send the push notification to.' }),
        }),
      )
      .meta({
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      }),
  })
  .meta({
    description: 'Push channel data.',
    examples: [
      { devices: [{ locale: 'en-US', timezone: 'America/Los_Angeles', token: 'push_token_1' }] },
    ],
  })

export type PushChannelDataDevicesOnly = z.infer<typeof PushChannelDataDevicesOnlySchema>

export const AWSSNSPushChannelDataTargetARNsOnlySchema = z
  .object({
    target_arns: z
      .array(
        z
          .string()
          .meta({
            description:
              'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
          }),
      )
      .meta({
        description:
          'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
        examples: [
          [
            'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
          ],
        ],
      }),
  })
  .meta({
    description: 'AWS SNS push channel data.',
    examples: [
      {
        target_arns: [
          'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
        ],
      },
    ],
  })

export type AWSSNSPushChannelDataTargetARNsOnly = z.infer<
  typeof AWSSNSPushChannelDataTargetARNsOnlySchema
>

export const AWSSNSPushChannelDataDevicesOnlySchema = z
  .object({
    devices: z
      .array(
        z.object({
          locale: z
            .string()
            .nullable()
            .meta({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            })
            .exactOptional(),
          target_arn: z
            .string()
            .meta({
              description:
                'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
            }),
          timezone: z
            .string()
            .nullable()
            .meta({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      }),
  })
  .meta({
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
  })

export type AWSSNSPushChannelDataDevicesOnly = z.infer<
  typeof AWSSNSPushChannelDataDevicesOnlySchema
>

export const OneSignalChannelDataPlayerIdsOnlySchema = z
  .object({
    player_ids: z
      .array(z.uuid().meta({ description: 'OneSignal player ID.' }))
      .meta({
        description: 'A list of OneSignal player IDs.',
        examples: [['123e4567-e89b-12d3-a456-426614174000']],
      }),
  })
  .meta({
    description: 'OneSignal channel data.',
    examples: [{ player_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
  })

export type OneSignalChannelDataPlayerIdsOnly = z.infer<
  typeof OneSignalChannelDataPlayerIdsOnlySchema
>

export const SlackTokenConnectionSchema = z
  .object({
    access_token: z
      .string()
      .nullable()
      .meta({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] })
      .exactOptional(),
    channel_id: z
      .string()
      .nullable()
      .meta({
        description: 'A Slack channel ID from the Slack provider.',
        examples: ['C01234567890'],
      })
      .exactOptional(),
    channel_name: z
      .string()
      .nullable()
      .meta({ description: 'Slack channel name.', examples: ['team-alerts'] })
      .exactOptional(),
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
    user_id: z
      .string()
      .nullable()
      .meta({ description: 'A Slack user ID from the Slack provider.', examples: ['U01234567890'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type SlackTokenConnection = z.infer<typeof SlackTokenConnectionSchema>

export const SlackIncomingWebhookConnectionSchema = z
  .object({
    incoming_webhook: z
      .object({
        url: z
          .string()
          .meta({
            description: 'The URL of the incoming webhook for a Slack connection.',
            examples: ['https://hooks.slack.com/services/T01234567890/B01234567890/1234567890'],
          }),
      })
      .meta({ description: 'A Slack connection incoming webhook.' }),
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'A Slack connection incoming webhook.',
    examples: [
      {
        incoming_webhook: {
          url: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
        },
        knock_tenant_id: 'starfleet',
      },
    ],
  })

export type SlackIncomingWebhookConnection = z.infer<typeof SlackIncomingWebhookConnectionSchema>

export const SlackChannelDataSchema = z
  .object({
    connections: z
      .array(
        z
          .xor([SlackTokenConnectionSchema, SlackIncomingWebhookConnectionSchema])
          .meta({
            description: 'A Slack connection, either an access token or an incoming webhook',
          }),
      )
      .meta({ description: 'List of Slack channel connections.' }),
    token: z
      .object({
        access_token: z
          .string()
          .nullable()
          .meta({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] }),
      })
      .nullable()
      .meta({
        description: 'A Slack connection token.',
        examples: [{ access_token: 'xoxb-1234567890' }],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type SlackChannelData = z.infer<typeof SlackChannelDataSchema>

export const MsTeamsTokenConnectionSchema = z
  .object({
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
    ms_teams_channel_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Microsoft Teams channel ID.' })
      .exactOptional(),
    ms_teams_team_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Microsoft Teams team ID.' })
      .exactOptional(),
    ms_teams_tenant_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Microsoft Teams tenant ID.' })
      .exactOptional(),
    ms_teams_user_id: z
      .uuid()
      .nullable()
      .meta({ description: 'Microsoft Teams user ID.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type MsTeamsTokenConnection = z.infer<typeof MsTeamsTokenConnectionSchema>

export const MsTeamsIncomingWebhookConnectionSchema = z
  .object({
    incoming_webhook: z
      .object({
        url: z
          .string()
          .meta({
            description: 'Microsoft Teams incoming webhook URL.',
            examples: ['https://example.com/webhook'],
          }),
      })
      .meta({ description: 'Microsoft Teams incoming webhook.' }),
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Microsoft Teams incoming webhook connection.',
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  })

export type MsTeamsIncomingWebhookConnection = z.infer<
  typeof MsTeamsIncomingWebhookConnectionSchema
>

export const MsTeamsChannelDataSchema = z
  .object({
    connections: z
      .array(z.xor([MsTeamsTokenConnectionSchema, MsTeamsIncomingWebhookConnectionSchema]))
      .meta({ description: 'List of Microsoft Teams connections.' }),
    ms_teams_tenant_id: z
      .uuid()
      .nullable()
      .meta({
        description: 'Microsoft Teams tenant ID.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type MsTeamsChannelData = z.infer<typeof MsTeamsChannelDataSchema>

export const DiscordChannelConnectionSchema = z
  .object({
    channel_id: z
      .string()
      .meta({ description: 'Discord channel ID.', examples: ['123456789012345678'] }),
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Discord channel connection.',
    examples: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }],
  })

export type DiscordChannelConnection = z.infer<typeof DiscordChannelConnectionSchema>

export const DiscordIncomingWebhookConnectionSchema = z
  .object({
    incoming_webhook: z
      .object({
        url: z
          .string()
          .meta({
            description: 'Incoming webhook URL.',
            examples: ['https://example.com/webhook'],
          }),
      })
      .meta({ description: 'Discord incoming webhook object.' }),
    knock_tenant_id: z
      .string()
      .nullable()
      .meta({
        description:
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        examples: ['starfleet'],
      })
      .exactOptional(),
  })
  .meta({
    description: 'Discord incoming webhook connection.',
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  })

export type DiscordIncomingWebhookConnection = z.infer<
  typeof DiscordIncomingWebhookConnectionSchema
>

export const DiscordChannelDataSchema = z
  .object({
    connections: z
      .array(
        z
          .xor([DiscordChannelConnectionSchema, DiscordIncomingWebhookConnectionSchema])
          .meta({
            description:
              'Discord channel connection, either a channel connection or an incoming webhook connection.',
          }),
      )
      .meta({ description: 'List of Discord channel connections.' }),
  })
  .meta({
    description: 'Discord channel data.',
    examples: [
      { connections: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] },
    ],
  })

export type DiscordChannelData = z.infer<typeof DiscordChannelDataSchema>

export const InlineChannelDataRequestSchema = z
  .record(
    z.string(),
    z
      .xor([
        PushChannelDataTokensOnlySchema,
        PushChannelDataDevicesOnlySchema,
        AWSSNSPushChannelDataTargetARNsOnlySchema,
        AWSSNSPushChannelDataDevicesOnlySchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ])
      .meta({ description: 'Channel data for a given channel type.' }),
  )
  .meta({
    description: 'A request to set channel data for a type of channel inline.',
    examples: [{ '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_xxx'] } }],
  })

export type InlineChannelDataRequest = z.infer<typeof InlineChannelDataRequestSchema>

export const InlinePreferenceSetRequestSchema = z
  .record(z.string(), PreferenceSetRequestSchema)
  .meta({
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
  })

export type InlinePreferenceSetRequest = z.infer<typeof InlinePreferenceSetRequestSchema>

export const TenantRequestSchema = z
  .looseObject({
    channel_data: z
      .xor([z.any().nullable(), InlineChannelDataRequestSchema])
      .meta({ description: 'The channel data for the tenant.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier for the tenant.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the tenant.' })
      .exactOptional(),
    preferences: z
      .xor([z.any().nullable(), InlinePreferenceSetRequestSchema])
      .meta({ description: 'The preferences for the tenant.' })
      .exactOptional(),
    settings: z
      .object({
        branding: z
          .object({
            dark_icon_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
              })
              .exactOptional(),
            dark_logo_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
              })
              .exactOptional(),
            dark_primary_color: z
              .string()
              .nullable()
              .meta({
                description:
                  'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
              })
              .exactOptional(),
            dark_primary_color_contrast: z
              .string()
              .nullable()
              .meta({
                description:
                  'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
              })
              .exactOptional(),
            icon_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
              })
              .exactOptional(),
            logo_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
              })
              .exactOptional(),
            primary_color: z
              .string()
              .nullable()
              .meta({ description: 'The primary color for the tenant, provided as a hex value.' })
              .exactOptional(),
            primary_color_contrast: z
              .string()
              .nullable()
              .meta({
                description: 'The primary color contrast for the tenant, provided as a hex value.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The branding for the tenant.' })
          .exactOptional(),
        preference_set: z
          .xor([z.any().nullable(), PreferenceSetRequestSchema])
          .meta({
            description:
              'The preference set for the tenant. Used to override the default preference set.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the tenant. Includes branding and preference set.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type TenantRequest = z.infer<typeof TenantRequestSchema>

export const InlineTenantRequestSchema = z
  .xor([
    z.string().meta({ description: 'The unique identifier for the tenant.' }),
    TenantRequestSchema,
  ])
  .meta({
    description: 'An request to set a tenant inline.',
    examples: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }],
  })

export type InlineTenantRequest = z.infer<typeof InlineTenantRequestSchema>

export const ScheduleRepeatRuleSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['ScheduleRepeat'] })
      .exactOptional(),
    day_of_month: z
      .int()
      .nullable()
      .meta({ description: 'The day of the month to repeat the schedule.', examples: [1] })
      .exactOptional(),
    days: z
      .array(
        z
          .enum(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'])
          .meta({ description: 'An identifier for a day of the week.' }),
      )
      .nullable()
      .meta({
        description: 'The days of the week to repeat the schedule.',
        examples: [['mon', 'tue', 'wed', 'thu', 'fri']],
      })
      .exactOptional(),
    frequency: z
      .enum(['daily', 'weekly', 'monthly', 'hourly'])
      .meta({ description: 'The frequency of the schedule.', examples: ['daily'] }),
    hours: z
      .int()
      .nullable()
      .meta({ description: 'The hour of the day to repeat the schedule.', examples: [0] })
      .exactOptional(),
    interval: z
      .int()
      .default(1)
      .meta({ description: 'The interval of the schedule.', examples: [1] })
      .exactOptional(),
    minutes: z
      .int()
      .nullable()
      .meta({ description: 'The minute of the hour to repeat the schedule.', examples: [0] })
      .exactOptional(),
  })
  .meta({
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
  })

export type ScheduleRepeatRule = z.infer<typeof ScheduleRepeatRuleSchema>

export const ScheduleSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Schedule'] })
      .exactOptional(),
    actor: z
      .xor([RecipientSchema, z.any().nullable()])
      .meta({
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the schedule.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the resource was created.' }),
    last_occurrence_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The last occurrence of the schedule.' })
      .exactOptional(),
    next_occurrence_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The next occurrence of the schedule.' })
      .exactOptional(),
    recipient: RecipientSchema,
    repeats: z
      .array(ScheduleRepeatRuleSchema)
      .meta({ description: 'The repeat rule for the schedule.' }),
    tenant: z
      .string()
      .nullable()
      .meta({
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the resource was last updated.' }),
    workflow: z.string().meta({ description: 'The workflow the schedule is applied to.' }),
  })
  .meta({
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
  })

export type Schedule = z.infer<typeof ScheduleSchema>

export const SchedulesResponseSchema = z
  .array(ScheduleSchema)
  .meta({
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

export type SchedulesResponse = z.infer<typeof SchedulesResponseSchema>

export const PreferenceSetSchema = z
  .object({
    categories: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } } }],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
      })
      .exactOptional(),
    channel_types: z
      .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      })
      .exactOptional(),
    channels: z
      .union([PreferenceSetChannelsSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      })
      .exactOptional(),
    commercial_subscribed: z
      .union([z.boolean(), PreferenceSetCommercialSubscribedSettingSchema, z.any().nullable()])
      .meta({
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'Unique identifier for the preference set.', examples: ['default'] }),
    workflows: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PreferenceSet = z.infer<typeof PreferenceSetSchema>

export const TenantSchema = z
  .looseObject({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Tenant'] }),
    id: z.string().meta({ description: 'The unique identifier for the tenant.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the tenant.' })
      .exactOptional(),
    settings: z
      .object({
        branding: z
          .object({
            dark_icon_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                examples: ['https://example.com/trex_silhouette_icon_dark.png'],
              })
              .exactOptional(),
            dark_logo_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                examples: ['https://example.com/amber_fossil_logo_dark.png'],
              })
              .exactOptional(),
            dark_primary_color: z
              .string()
              .nullable()
              .meta({
                description:
                  'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                examples: ['#FFFFFF'],
              })
              .exactOptional(),
            dark_primary_color_contrast: z
              .string()
              .nullable()
              .meta({
                description:
                  'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                examples: ['#000000'],
              })
              .exactOptional(),
            icon_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                examples: ['https://example.com/trex_silhouette_icon.png'],
              })
              .exactOptional(),
            logo_url: z
              .url()
              .nullable()
              .meta({
                description:
                  'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                examples: ['https://example.com/amber_fossil_logo.png'],
              })
              .exactOptional(),
            primary_color: z
              .string()
              .nullable()
              .meta({
                description: 'The primary color for the tenant, provided as a hex value.',
                examples: ['#DF1A22'],
              })
              .exactOptional(),
            primary_color_contrast: z
              .string()
              .nullable()
              .meta({
                description: 'The primary color contrast for the tenant, provided as a hex value.',
                examples: ['#FFDE00'],
              })
              .exactOptional(),
          })
          .nullable()
          .meta({ description: 'The branding for the tenant.' })
          .exactOptional(),
        preference_set: z
          .union([PreferenceSetSchema, z.any().nullable()])
          .meta({
            description:
              'The preference set for the tenant. Used to override the default preference set.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({ description: 'The settings for the tenant. Includes branding and preference set.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Tenant = z.infer<typeof TenantSchema>

export const ListUserPreferenceSetsResponseSchema = z
  .array(PreferenceSetSchema)
  .meta({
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

export type ListUserPreferenceSetsResponse = z.infer<typeof ListUserPreferenceSetsResponseSchema>

export const PreferenceCenterSignedUrlResponseSchema = z
  .object({
    token: z
      .string()
      .meta({
        description:
          'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
        examples: ['eyJhbGciOiJIUzI1NiJ9...'],
      }),
    url: z
      .string()
      .meta({
        description: 'The full URL to the preference center for the user.',
        examples: ['https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...'],
      }),
  })
  .meta({
    description: 'A signed preference center URL and token for a user.',
    examples: [
      { token: 'eyJhbGciOiJIUzI1NiJ9...', url: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...' },
    ],
  })

export type PreferenceCenterSignedUrlResponse = z.infer<
  typeof PreferenceCenterSignedUrlResponseSchema
>

export const CancelWorkflowRequestSchema = z
  .object({
    cancellation_key: z
      .string()
      .meta({
        description:
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      }),
    recipients: z
      .array(RecipientReferenceSchema)
      .nullable()
      .meta({
        description:
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
    examples: [{ cancellation_key: 'cancel-workflow-123', recipients: ['jhammond'] }],
  })

export type CancelWorkflowRequest = z.infer<typeof CancelWorkflowRequestSchema>

export const GuidesResponseSchema = z
  .object({
    entries: z
      .array(
        z.object({
          __typename: z
            .string()
            .meta({ description: 'The typename of the schema.' })
            .exactOptional(),
          activation_url_patterns: z
            .array(
              z.object({
                directive: z
                  .string()
                  .meta({ description: "The directive for the URL pattern ('allow' or 'block')" })
                  .exactOptional(),
                pathname: z
                  .string()
                  .meta({
                    description: 'The pathname pattern to match (supports wildcards like /*)',
                  })
                  .exactOptional(),
                search: z
                  .string()
                  .meta({ description: 'The search query params to match' })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
            })
            .exactOptional(),
          activation_url_rules: z
            .array(
              z.object({
                argument: z
                  .string()
                  .meta({ description: 'The value to compare against' })
                  .exactOptional(),
                directive: z
                  .string()
                  .meta({ description: "The directive for the URL rule ('allow' or 'block')" })
                  .exactOptional(),
                operator: z
                  .string()
                  .meta({ description: "The comparison operator ('contains' or 'equal_to')" })
                  .exactOptional(),
                variable: z
                  .string()
                  .meta({ description: "The variable to evaluate ('pathname')" })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "A list of URL rules to evaluate user's current location to activate the guide, if matched",
            })
            .exactOptional(),
          active: z.boolean().meta({ description: 'Whether the guide is active.' }).exactOptional(),
          bypass_global_group_limit: z.boolean().exactOptional(),
          channel_id: z.uuid().exactOptional(),
          dashboard_url: z
            .string()
            .meta({ description: 'URL to this guide in the Knock dashboard' })
            .exactOptional(),
          id: z
            .uuid()
            .meta({ description: 'The unique identifier for the guide.' })
            .exactOptional(),
          inserted_at: z.iso.datetime({ offset: true }).exactOptional(),
          key: z.string().meta({ description: 'The key of the guide.' }).exactOptional(),
          semver: z.string().exactOptional(),
          steps: z
            .array(
              z.object({
                content: z.any().exactOptional(),
                message: z
                  .object({
                    archived_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    id: z.string().nullable().exactOptional(),
                    interacted_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    link_clicked_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    read_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                    seen_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                  })
                  .exactOptional(),
                ref: z.string().exactOptional(),
                schema_key: z.string().exactOptional(),
                schema_semver: z.string().exactOptional(),
                schema_variant_key: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          type: z.string().meta({ description: 'The type of the guide.' }).exactOptional(),
          updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of guides.' }),
    guide_group_display_logs: z
      .record(z.string(), z.iso.datetime({ offset: true }))
      .meta({ description: 'A map of guide group keys to their last display timestamps.' }),
    guide_groups: z
      .array(
        z.object({
          __typename: z.string().exactOptional(),
          display_interval: z.int().exactOptional(),
          display_sequence: z.array(z.string()).exactOptional(),
          inserted_at: z.iso.datetime({ offset: true }).exactOptional(),
          key: z.string().exactOptional(),
          updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .meta({ description: 'A list of guide groups with their display sequences and intervals.' }),
    ineligible_guides: z
      .array(
        z.object({
          key: z.string().meta({ description: "The guide's key identifier" }),
          message: z.string().meta({ description: 'Human-readable explanation of ineligibility' }),
          reason: z
            .enum([
              'guide_not_active',
              'marked_as_archived',
              'target_conditions_not_met',
              'not_in_target_audience',
            ])
            .meta({ description: 'Reason code for ineligibility' }),
        }),
      )
      .meta({ description: 'Markers for guides the user is not eligible to see.' }),
  })
  .meta({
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
  })

export type GuidesResponse = z.infer<typeof GuidesResponseSchema>

export const InlineIdentifyUserRequestSchema = z
  .looseObject({
    avatar: z
      .string()
      .nullable()
      .meta({ description: 'A URL for the avatar of the user.' })
      .exactOptional(),
    channel_data: InlineChannelDataRequestSchema.nullable()
      .meta({
        description:
          "Channel-specific information that's needed to deliver a notification to an end provider.",
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The creation date of the user from your system.' })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'The primary email address for the user.' })
      .exactOptional(),
    id: z.string().meta({ description: 'The unique identifier of the user.' }),
    locale: z
      .string()
      .nullable()
      .meta({
        description:
          'The locale of the user. Used for [message localization](/concepts/translations).',
      })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Display name of the user.' }).exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
      })
      .exactOptional(),
    preferences: InlinePreferenceSetRequestSchema.nullable()
      .meta({ description: 'A set of preferences for the user.' })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type InlineIdentifyUserRequest = z.infer<typeof InlineIdentifyUserRequestSchema>

export const MessageSmsContentSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageSmsContent'] }),
    body: z.string().meta({ description: 'The content body of the SMS message.' }),
    to: z.string().meta({ description: 'The phone number the SMS was sent to.' }),
  })
  .meta({
    description: 'The content of an SMS message.',
    examples: [
      {
        __typename: 'MessageSmsContent',
        body: 'ALERT: Security systems offline in Sector B. Evacuate immediately. Proceed to emergency bunker. DO NOT attempt to approach the paddocks. Response team dispatched.',
        to: '+15553982647',
      },
    ],
  })

export type MessageSmsContent = z.infer<typeof MessageSmsContentSchema>

export const PreferenceSetRequestCategoriesSchema = z
  .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
  .meta({
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
    examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
  })

export type PreferenceSetRequestCategories = z.infer<typeof PreferenceSetRequestCategoriesSchema>

export const PreferenceSetWorkflowCategorySettingObjectSchema = z
  .object({
    channel_types: z
      .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      })
      .exactOptional(),
    channels: z
      .union([PreferenceSetChannelsSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      })
      .exactOptional(),
    conditions: z
      .array(ConditionSchema)
      .nullable()
      .meta({ description: 'A list of conditions to apply to a channel type.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The settings object for a workflow or category, where you can specify channel types or conditions.',
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
        conditions: null,
      },
    ],
  })

export type PreferenceSetWorkflowCategorySettingObject = z.infer<
  typeof PreferenceSetWorkflowCategorySettingObjectSchema
>

export const InlineIdentifyObjectRequestSchema = z
  .looseObject({
    channel_data: z
      .xor([InlineChannelDataRequestSchema, z.any().nullable()])
      .meta({
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      })
      .exactOptional(),
    collection: z.string().meta({ description: 'The collection this object belongs to.' }),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the resource was created.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for the object.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the object.' })
      .exactOptional(),
    preferences: z
      .xor([InlinePreferenceSetRequestSchema, z.any().nullable()])
      .meta({
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
    examples: [{ collection: 'projects', id: 'project_1', name: 'My project' }],
  })

export type InlineIdentifyObjectRequest = z.infer<typeof InlineIdentifyObjectRequestSchema>

export const TeamsForMsTeamsProviderResponseSchema = z
  .object({
    ms_teams_teams: z
      .array(
        z.object({
          description: z
            .string()
            .nullable()
            .meta({ description: 'Microsoft Teams team description.' })
            .exactOptional(),
          displayName: z.string().meta({ description: 'Microsoft Teams team display name.' }),
          id: z.string().meta({ description: 'Microsoft Teams team ID.' }),
        }),
      )
      .meta({ description: 'List of Microsoft Teams teams.' }),
    skip_token: z
      .string()
      .nullable()
      .meta({
        description:
          '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
      }),
  })
  .meta({
    description:
      'The response from a Microsoft Teams provider request, containing a list of teams.',
    examples: [
      {
        ms_teams_teams: [{ displayName: 'Engineering Team', id: 'team-id-1' }],
        skip_token: 'token-for-next-page',
      },
    ],
  })

export type TeamsForMsTeamsProviderResponse = z.infer<typeof TeamsForMsTeamsProviderResponseSchema>

export const SlackChannelDataTokenObjectSchema = z
  .object({
    access_token: z
      .string()
      .nullable()
      .meta({ description: 'A Slack access token.', examples: ['xoxb-1234567890'] }),
  })
  .nullable()
  .meta({
    description: 'A Slack connection token.',
    examples: [{ access_token: 'xoxb-1234567890' }],
  })

export type SlackChannelDataTokenObject = z.infer<typeof SlackChannelDataTokenObjectSchema>

export const PreferenceCenterConfigRowSchema = z
  .object({
    channel_types: z
      .array(
        z.enum([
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
      )
      .nullable()
      .meta({
        description:
          'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
        examples: [['email', 'sms']],
      })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description: 'A description shown below the preference row name.',
        examples: ['Opt out of receiving comment and reply notifications'],
      })
      .exactOptional(),
    identifier: z
      .string()
      .nullable()
      .meta({
        description:
          'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
        examples: ['new-project-mentions'],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'The display name of the preference row.',
        examples: ['Comments and replies'],
      }),
    type: z
      .enum(['workflow', 'channel', 'category', 'channel_types', 'commercial_subscribed'])
      .meta({
        description:
          'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
      }),
  })
  .meta({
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
  })

export type PreferenceCenterConfigRow = z.infer<typeof PreferenceCenterConfigRowSchema>

export const PreferenceCenterConfigDataSchema = z
  .object({
    body: z
      .string()
      .meta({
        description: 'The body text displayed below the title.',
        examples: ['Choose which notifications you want to receive.'],
      }),
    rows: z
      .array(PreferenceCenterConfigRowSchema)
      .meta({ description: 'An ordered list of rows to display in the preference center.' }),
    show_account_name: z
      .boolean()
      .meta({
        description: 'Whether the account name should be displayed in the preference center.',
        examples: [true],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title displayed at the top of the preference center.',
        examples: ['Notification preferences'],
      }),
  })
  .meta({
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
  })

export type PreferenceCenterConfigData = z.infer<typeof PreferenceCenterConfigDataSchema>

export const BulkIdentifyUsersRequestSchema = z
  .object({
    users: z.array(InlineIdentifyUserRequestSchema).meta({ description: 'A list of users.' }),
  })
  .meta({
    description: 'A request to identify a list of users.',
    examples: [
      {
        users: [
          { email: 'jane@ingen.net', id: 'user_1', name: 'Jane Doe', timezone: 'America/New_York' },
        ],
      },
    ],
  })

export type BulkIdentifyUsersRequest = z.infer<typeof BulkIdentifyUsersRequestSchema>

export const MergeUserRequestSchema = z
  .object({ from_user_id: z.string().meta({ description: 'The user ID to merge from.' }) })
  .meta({
    description: 'A set of parameters to merge one user into another.',
    examples: [{ from_user_id: 'user_1' }],
  })

export type MergeUserRequest = z.infer<typeof MergeUserRequestSchema>

export const RecipientRequestSchema = z
  .xor([
    z
      .string()
      .meta({
        description: 'The ID of the user which is used as the reference for the recipient.',
        examples: ['user_123'],
      }),
    InlineIdentifyUserRequestSchema,
    InlineIdentifyObjectRequestSchema,
  ])
  .meta({
    description:
      'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
    examples: [{ id: 'user_1' }],
  })

export type RecipientRequest = z.infer<typeof RecipientRequestSchema>

export const CreateSchedulesRequestSchema = z
  .object({
    actor: z
      .xor([RecipientRequestSchema, z.any().nullable()])
      .meta({
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      })
      .exactOptional(),
    ending_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The ending date and time for the schedule.' })
      .exactOptional(),
    recipients: z
      .array(RecipientRequestSchema)
      .meta({
        description:
          'The recipients to set the schedule for. Limited to 100 recipients per request.',
      }),
    repeats: z
      .array(ScheduleRepeatRuleSchema)
      .meta({ description: 'The repeat rule for the schedule.' })
      .exactOptional(),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The starting date and time for the schedule.' })
      .exactOptional(),
    tenant: z
      .union([InlineTenantRequestSchema, z.any().nullable()])
      .meta({
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      })
      .exactOptional(),
    workflow: z.string().meta({ description: 'The key of the workflow.' }),
  })
  .meta({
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
  })

export type CreateSchedulesRequest = z.infer<typeof CreateSchedulesRequestSchema>

export const MessageEventSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageEvent'] }),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'The data associated with the message event. Only present for some event types.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the message event.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the event was created.',
        examples: ['2021-01-01T00:00:00Z'],
      }),
    recipient: RecipientReferenceSchema,
    type: z
      .enum([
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
      ])
      .meta({ description: 'The type of event that occurred.', examples: ['message.sent'] }),
  })
  .meta({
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
  })

export type MessageEvent = z.infer<typeof MessageEventSchema>

export const BulkUpsertSubscriptionsRequestSchema = z
  .object({
    subscriptions: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Unique identifier for the object.' }),
            properties: z
              .any()
              .nullable()
              .meta({
                description: 'The custom properties associated with the subscription relationship.',
              })
              .exactOptional(),
            recipients: z
              .array(RecipientRequestSchema)
              .meta({
                description:
                  'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              }),
          })
          .meta({
            description:
              'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
          }),
      )
      .meta({ description: 'A nested list of subscriptions.' }),
  })
  .meta({
    description:
      'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
    examples: [
      { subscriptions: [{ id: 'project-1', properties: null, recipients: [{ id: 'user_1' }] }] },
    ],
  })

export type BulkUpsertSubscriptionsRequest = z.infer<typeof BulkUpsertSubscriptionsRequestSchema>

export const MessageInteractedRequestSchema = z
  .object({
    metadata: z
      .any()
      .meta({ description: 'Metadata about the interaction.', examples: [{ key: 'value' }] })
      .exactOptional(),
  })
  .meta({
    description: 'A request to mark a message as interacted with.',
    examples: [{ metadata: { key: 'value' } }],
  })

export type MessageInteractedRequest = z.infer<typeof MessageInteractedRequestSchema>

export const ListUsersResponseSchema = z
  .object({
    entries: z.array(UserSchema).meta({ description: 'A list of users.' }).exactOptional(),
    page_info: PageInfoSchema.exactOptional(),
  })
  .meta({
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
  })

export type ListUsersResponse = z.infer<typeof ListUsersResponseSchema>

export const PreferenceSetCategoriesSchema = z
  .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
  .meta({
    description:
      'An object where the key is the category and the values are the preference settings for that category.',
    examples: [{ marketing: { channel_types: { email: false } } }],
  })

export type PreferenceSetCategories = z.infer<typeof PreferenceSetCategoriesSchema>

export const MessageSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['Message'] }),
    actors: z
      .array(RecipientReferenceSchema)
      .meta({
        description:
          'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
      })
      .exactOptional(),
    archived_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was archived.' })
      .exactOptional(),
    channel: z
      .object({
        created_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp of when the channel was created.' }),
        id: z.string().meta({ description: 'The unique identifier for the channel.' }),
        key: z
          .string()
          .nullable()
          .meta({
            description:
              'Unique identifier for the channel within a project (immutable once created).',
          })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The human-readable name of the channel.' })
          .exactOptional(),
        provider: z
          .string()
          .meta({
            description: 'The ID of the provider that this channel uses to deliver messages.',
          }),
        type: z
          .enum(['email', 'in_app', 'in_app_feed', 'in_app_guide', 'sms', 'push', 'chat', 'http'])
          .meta({
            description: 'The type of channel, determining what kind of messages it can send.',
          }),
        updated_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The timestamp of when the channel was last updated.' }),
      })
      .meta({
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
      })
      .exactOptional(),
    channel_id: z
      .uuid()
      .meta({ description: 'Deprecated, use channel.id instead.', deprecated: true }),
    clicked_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was clicked.' })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
      })
      .exactOptional(),
    engagement_statuses: z
      .array(
        z
          .enum(['seen', 'read', 'interacted', 'link_clicked', 'archived'])
          .meta({
            description:
              'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
          }),
      )
      .meta({ description: 'A list of engagement statuses.', examples: [['read', 'seen']] }),
    id: z.string().meta({ description: 'The unique identifier for the message.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the resource was created.' }),
    interacted_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was interacted with.' })
      .exactOptional(),
    link_clicked_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when a link in the message was clicked.' })
      .exactOptional(),
    metadata: z
      .any()
      .nullable()
      .meta({
        description: 'The metadata associated with the message.',
        examples: [{ external_id: '123e4567-e89b-12d3-a456-426614174000' }],
      })
      .exactOptional(),
    read_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was read.' })
      .exactOptional(),
    recipient: RecipientReferenceSchema,
    recipient_snapshot: z
      .object({
        channel_id: z
          .string()
          .nullable()
          .meta({ description: 'The chat channel the message was delivered to (chat channels)' })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({ description: 'The email address the message was delivered to (email channels)' })
          .exactOptional(),
        name: z
          .string()
          .nullable()
          .meta({ description: 'The recipient name at send time (email channels)' })
          .exactOptional(),
        user_id: z
          .string()
          .nullable()
          .meta({ description: 'The chat user the message was direct-messaged to (chat channels)' })
          .exactOptional(),
        via_incoming_webhook: z
          .boolean()
          .nullable()
          .meta({ description: 'Whether the chat message was delivered via an incoming webhook' })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description:
          'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
      })
      .exactOptional(),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was scheduled to be sent.' })
      .exactOptional(),
    seen_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the message was seen.' })
      .exactOptional(),
    source: z
      .object({
        __typename: z.string().meta({ examples: ['NotificationSource'] }),
        branch_path: z
          .array(
            z.object({
              branch_id: z.uuid().meta({ description: 'The ID of the branch taken.' }),
              step_ref: z.string().meta({ description: 'The reference of the branching step.' }),
              step_type: z.string().meta({ description: 'The type of the branching step.' }),
            }),
          )
          .nullable()
          .meta({
            description:
              'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
          })
          .exactOptional(),
        categories: z
          .array(z.string())
          .meta({ description: 'The categories associated with the message.' }),
        key: z
          .string()
          .meta({ description: 'The key of the workflow or guide that triggered the message.' }),
        step_ref: z
          .string()
          .nullable()
          .meta({
            description:
              'The step reference for the step in the workflow that generated the message.',
          })
          .exactOptional(),
        type: z
          .enum(['broadcast', 'workflow', 'guide'])
          .meta({
            description: 'Whether this message was generated from a workflow, broadcast, or guide.',
          })
          .exactOptional(),
        version_id: z
          .uuid()
          .meta({
            description:
              'The ID of the version of the workflow or guide that triggered the message.',
          }),
        workflow_recipient_run_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
          })
          .exactOptional(),
        workflow_run_id: z
          .uuid()
          .nullable()
          .meta({
            description:
              'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
          })
          .exactOptional(),
      })
      .meta({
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
      }),
    status: z
      .enum([
        'queued',
        'sent',
        'delivered',
        'delivery_attempted',
        'undelivered',
        'not_sent',
        'bounced',
      ])
      .meta({ description: 'The message delivery status.', examples: ['sent'] }),
    tenant: z
      .string()
      .nullable()
      .meta({
        description:
          'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the resource was last updated.' }),
    workflow: z
      .string()
      .nullable()
      .meta({
        description: 'The key of the workflow that generated the message.',
        deprecated: true,
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Message = z.infer<typeof MessageSchema>

export const ListMessagesResponseSchema = z
  .object({
    items: z.array(MessageSchema).meta({ description: 'A list of messages.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListMessagesResponse = z.infer<typeof ListMessagesResponseSchema>

export const WorkflowRecipientRunTriggerSourceSchema = z
  .object({
    audience_key: z
      .string()
      .nullable()
      .meta({ description: 'The key of the audience that triggered the workflow.' })
      .exactOptional(),
    cancellation_key: z
      .string()
      .nullable()
      .meta({
        description: 'The cancellation key provided when the workflow was triggered via the API.',
      })
      .exactOptional(),
    schedule_id: z
      .string()
      .nullable()
      .meta({ description: 'The ID of the schedule that triggered the workflow.' })
      .exactOptional(),
    type: z
      .enum([
        'api',
        'audience',
        'schedule',
        'broadcast',
        'workflow_step',
        'integration',
        'rehearsal',
      ])
      .meta({
        description:
          'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
      }),
  })
  .meta({
    description: 'Describes how the workflow was triggered.',
    examples: [{ cancellation_key: 'comment-123-user-456', type: 'api' }],
  })

export type WorkflowRecipientRunTriggerSource = z.infer<
  typeof WorkflowRecipientRunTriggerSourceSchema
>

export const GuideArchivedRequestSchema = z
  .object({
    channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
    guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
    guide_key: z.string().meta({ description: 'The key of the guide.' }),
    guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
    is_final: z.boolean().meta({ description: 'Whether the guide is final.' }).exactOptional(),
    tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
    unthrottled: z
      .boolean()
      .meta({
        description:
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type GuideArchivedRequest = z.infer<typeof GuideArchivedRequestSchema>

export const MessageEmailContentSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageEmailContent'] }),
    bcc: z.string().nullable().meta({ description: 'The BCC email addresses.' }).exactOptional(),
    cc: z.string().nullable().meta({ description: 'The CC email addresses.' }).exactOptional(),
    from: z.string().meta({ description: "The sender's email address." }),
    html_body: z.string().meta({ description: 'The HTML body of the email message.' }),
    reply_to: z
      .string()
      .nullable()
      .meta({ description: 'The reply-to email address.' })
      .exactOptional(),
    subject_line: z.string().meta({ description: 'The subject line of the email message.' }),
    text_body: z.string().meta({ description: 'The text body of the email message.' }),
    to: z.string().meta({ description: "The recipient's email address." }),
  })
  .meta({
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
  })

export type MessageEmailContent = z.infer<typeof MessageEmailContentSchema>

export const MessagePushContentSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessagePushContent'] }),
    body: z.string().meta({ description: 'The content body of the push notification.' }),
    data: z
      .any()
      .nullable()
      .meta({ description: 'Additional data payload for the push notification.' })
      .exactOptional(),
    title: z.string().meta({ description: 'The title of the push notification.' }),
    token: z.string().meta({ description: 'The device token to send the push notification to.' }),
  })
  .meta({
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
  })

export type MessagePushContent = z.infer<typeof MessagePushContentSchema>

export const BlockSchema = z
  .object({
    content: z
      .string()
      .meta({ description: 'The actual content of the block.', examples: ['Hello, world!'] }),
    name: z
      .string()
      .meta({ description: 'The name of the block for identification.', examples: ['greeting'] }),
    type: z
      .enum(['text', 'markdown'])
      .meta({
        description: 'The type of block in a message in a chat (text or markdown).',
        examples: ['text'],
      }),
  })
  .meta({
    description: 'A block in a message in a chat.',
    examples: [{ content: 'Hello, world!', name: 'greeting', type: 'text' }],
  })

export type Block = z.infer<typeof BlockSchema>

export const MessageChatContentSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageChatContent'] }),
    connection: z
      .any()
      .meta({
        description: 'The channel data connection from the recipient to the underlying provider.',
      }),
    metadata: z
      .any()
      .nullable()
      .meta({
        description: 'Additional metadata associated with the chat message.',
        examples: [{ foo: 'bar' }],
      })
      .exactOptional(),
    template: z
      .object({
        blocks: z
          .array(BlockSchema)
          .nullable()
          .meta({ description: 'The blocks of the message in a chat.' })
          .exactOptional(),
        json_content: z
          .any()
          .nullable()
          .meta({ description: 'The JSON content of the message.' })
          .exactOptional(),
        summary: z
          .string()
          .nullable()
          .meta({ description: 'The summary of the chat message.' })
          .exactOptional(),
      })
      .meta({ description: 'The template structure for the chat message.' }),
  })
  .meta({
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
  })

export type MessageChatContent = z.infer<typeof MessageChatContentSchema>

export const MessageInAppFeedContentSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageInAppFeedContent'] }),
    blocks: z
      .array(
        z
          .xor([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema])
          .meta({ description: 'A block in a message in an app feed.' }),
      )
      .meta({ description: 'The blocks of the message in an app feed.' }),
  })
  .meta({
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
  })

export type MessageInAppFeedContent = z.infer<typeof MessageInAppFeedContentSchema>

export const MessageContentsSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageContent'] }),
    data: z
      .xor([
        MessageEmailContentSchema,
        MessageSmsContentSchema,
        MessagePushContentSchema,
        MessageChatContentSchema,
        MessageInAppFeedContentSchema,
      ])
      .meta({ description: 'Content data specific to the channel type.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the message content was created.',
        examples: ['2021-01-01T00:00:00Z'],
      }),
    message_id: z
      .string()
      .meta({
        description: 'The unique identifier for the message content.',
        examples: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'],
      }),
  })
  .meta({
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
  })

export type MessageContents = z.infer<typeof MessageContentsSchema>

export const BatchGetMessageContentsResponseSchema = z
  .array(MessageContentsSchema)
  .meta({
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

export type BatchGetMessageContentsResponse = z.infer<typeof BatchGetMessageContentsResponseSchema>

export const ListSchedulesResponseSchema = z
  .object({
    entries: z.array(ScheduleSchema).meta({ description: 'A list of schedules.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListSchedulesResponse = z.infer<typeof ListSchedulesResponseSchema>

export const PreferenceCenterBrandingConfigSchema = z
  .object({
    icon_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
        examples: ['https://example.com/icon.png'],
      })
      .exactOptional(),
    logo_url: z
      .url()
      .nullable()
      .meta({
        description:
          'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
        examples: ['https://example.com/logo.png'],
      })
      .exactOptional(),
    primary_color: z
      .string()
      .nullable()
      .meta({
        description: 'The primary color for the preference center, provided as a hex value.',
        examples: ['#0EA5E9'],
      })
      .exactOptional(),
    primary_color_contrast: z
      .string()
      .nullable()
      .meta({
        description:
          'The primary color contrast for the preference center, provided as a hex value.',
        examples: ['#0F172A'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type PreferenceCenterBrandingConfig = z.infer<typeof PreferenceCenterBrandingConfigSchema>

export const PreferenceCenterConfigWithMetadataSchema = z
  .object({
    account_name: z
      .string()
      .nullable()
      .meta({
        description: 'The name of the account that the preference center is associated with.',
        examples: ['Acme Inc.'],
      }),
    branding: z
      .intersection(
        PreferenceCenterBrandingConfigSchema,
        z.object({
          dark: PreferenceCenterBrandingConfigSchema.meta({
            description:
              'Optional branding overrides to apply when the preference center is rendered in dark mode. Falls back to the base branding for any unset keys.',
          }).exactOptional(),
        }),
      )
      .meta({
        description:
          'The branding for the preference center, sourced from public environment variables.',
      }),
    config: PreferenceCenterConfigDataSchema,
    enabled: z
      .boolean()
      .meta({
        description: 'Whether the preference center is enabled for this environment.',
        examples: [true],
      }),
    knock_branding_required: z
      .boolean()
      .meta({
        description: 'Whether Knock branding is required in the preference center.',
        examples: [false],
      })
      .exactOptional(),
    user_email: z
      .string()
      .nullable()
      .meta({
        description:
          'A display label for the user that the preference center is associated with, resolved as email, then user id.',
        examples: ['user@example.com'],
      }),
  })
  .meta({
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
  })

export type PreferenceCenterConfigWithMetadata = z.infer<
  typeof PreferenceCenterConfigWithMetadataSchema
>

export const WorkflowRecipientRunEventSchema = z
  .object({
    __typename: z
      .string()
      .meta({
        description: 'The typename of the schema.',
        examples: ['WorkflowRecipientRunEvent'],
      }),
    attempt: z
      .int()
      .meta({
        description:
          'The attempt number of the workflow recipient run event. Increments for each retry.',
        examples: [1],
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({ description: 'Event-specific data associated with the event.' })
      .exactOptional(),
    event: z
      .string()
      .meta({ description: 'The type of event that occurred.', examples: ['message_enqueued'] }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the event.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the resource was created.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    status: z
      .enum(['ok', 'error'])
      .meta({
        description: 'Whether the event represents a successful or error state.',
        examples: ['ok'],
      }),
    step_ref: z
      .string()
      .nullable()
      .meta({
        description: 'The reference of the workflow step associated with this event.',
        examples: ['email_step_1'],
      })
      .exactOptional(),
    step_type: z
      .string()
      .nullable()
      .meta({
        description: 'The type of workflow step associated with this event.',
        examples: ['channel'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type WorkflowRecipientRunEvent = z.infer<typeof WorkflowRecipientRunEventSchema>

export const DeleteSchedulesRequestSchema = z
  .object({
    schedule_ids: z
      .array(z.string().meta({ description: 'Unique identifier for the schedule.' }))
      .meta({ description: 'A list of schedule IDs.' }),
  })
  .meta({
    description: 'A request to delete a schedule.',
    examples: [{ schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'] }],
  })

export type DeleteSchedulesRequest = z.infer<typeof DeleteSchedulesRequestSchema>

export const SetObjectRequestSchema = z
  .looseObject({
    channel_data: InlineChannelDataRequestSchema.exactOptional(),
    locale: z
      .string()
      .nullable()
      .meta({
        description:
          'The locale of the object. Used for [message localization](/concepts/translations).',
      })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the object.' })
      .exactOptional(),
    preferences: InlinePreferenceSetRequestSchema.exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type SetObjectRequest = z.infer<typeof SetObjectRequestSchema>

export const BulkUpdateMessagesForChannelRequestSchema = z
  .object({
    archived: z
      .enum(['exclude', 'include', 'only'])
      .meta({ description: 'Limits the results to messages with the given archived status.' })
      .exactOptional(),
    delivery_status: z
      .enum([
        'queued',
        'sent',
        'delivered',
        'delivery_attempted',
        'undelivered',
        'not_sent',
        'bounced',
      ])
      .meta({ description: 'Limits the results to messages with the given delivery status.' })
      .exactOptional(),
    engagement_status: z
      .enum([
        'seen',
        'unseen',
        'read',
        'unread',
        'archived',
        'unarchived',
        'link_clicked',
        'interacted',
      ])
      .meta({ description: 'Limits the results to messages with the given engagement status.' })
      .exactOptional(),
    has_tenant: z
      .boolean()
      .meta({ description: 'Limits the results to messages that have a tenant or not.' })
      .exactOptional(),
    newer_than: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Limits the results to messages inserted after the given date.' })
      .exactOptional(),
    older_than: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Limits the results to messages inserted before the given date.' })
      .exactOptional(),
    recipient_ids: z
      .array(z.string())
      .meta({ description: 'Limits the results to messages with the given recipient IDs.' })
      .exactOptional(),
    tenants: z
      .array(z.string())
      .meta({ description: 'Limits the results to messages with the given tenant IDs.' })
      .exactOptional(),
    trigger_data: z
      .string()
      .meta({
        description:
          'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
      })
      .exactOptional(),
    workflows: z
      .array(z.string())
      .meta({ description: 'Limits the results to messages with the given workflow keys.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type BulkUpdateMessagesForChannelRequest = z.infer<
  typeof BulkUpdateMessagesForChannelRequestSchema
>

export const GuideActionResponseSchema = z
  .object({
    status: z.string().meta({ description: "The status of a guide's action.", examples: ['ok'] }),
  })
  .meta({ description: 'A response for a guide action.', examples: [{ status: 'ok' }] })

export type GuideActionResponse = z.infer<typeof GuideActionResponseSchema>

export const BulkDeleteUsersRequestSchema = z
  .object({
    user_ids: z
      .array(z.string().meta({ description: 'The unique identifier of the user.' }))
      .meta({ description: 'A list of user IDs.' }),
  })
  .meta({
    description: 'A request to delete users in bulk.',
    examples: [{ user_ids: ['user_1', 'user_2'] }],
  })

export type BulkDeleteUsersRequest = z.infer<typeof BulkDeleteUsersRequestSchema>

export const TriggerWorkflowRequestSchema = z
  .object({
    actor: z
      .union([RecipientRequestSchema, z.any().nullable()])
      .meta({
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      })
      .exactOptional(),
    cancellation_key: z
      .string()
      .nullable()
      .meta({
        description:
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      })
      .exactOptional(),
    recipients: z
      .array(RecipientRequestSchema)
      .meta({
        description:
          'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
      }),
    settings: z
      .object({
        sandbox_mode: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
          })
          .exactOptional(),
        skip_delay: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
          })
          .exactOptional(),
      })
      .nullable()
      .meta({
        description: 'Optional settings that control how this workflow trigger is executed.',
      })
      .exactOptional(),
    tenant: z
      .union([InlineTenantRequestSchema, z.any().nullable()])
      .meta({
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type TriggerWorkflowRequest = z.infer<typeof TriggerWorkflowRequestSchema>

export const BatchListMessagesResponseSchema = z
  .array(
    MessageSchema.meta({
      examples: [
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
  )
  .meta({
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

export type BatchListMessagesResponse = z.infer<typeof BatchListMessagesResponseSchema>

export const AudienceMemberRequestSchema = z
  .object({
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The unique identifier for the tenant.',
        examples: ['ingen_isla_nublar'],
      })
      .exactOptional(),
    user: InlineIdentifyUserRequestSchema.meta({
      description: 'A user object. At minimum must contain an `id` property.',
    }),
  })
  .meta({
    description: 'An audience member.',
    examples: [
      {
        tenant: 'ingen_isla_nublar',
        user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
      },
    ],
  })

export type AudienceMemberRequest = z.infer<typeof AudienceMemberRequestSchema>

export const RemoveAudienceMembersRequestSchema = z
  .object({
    members: z
      .array(AudienceMemberRequestSchema)
      .meta({
        description:
          'A list of audience members to remove. You can remove up to 1,000 members per request.',
      }),
  })
  .meta({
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
  })

export type RemoveAudienceMembersRequest = z.infer<typeof RemoveAudienceMembersRequestSchema>

export const UserInAppFeedSettingsResponseSchema = z
  .object({
    features: z
      .object({
        branding_required: z
          .boolean()
          .meta({ description: "Whether branding is required for the user's feed." }),
      })
      .meta({ description: "Features configuration for the user's feed." }),
  })
  .meta({
    description: "The response for the user's feed settings.",
    examples: [{ features: { branding_required: true } }],
  })

export type UserInAppFeedSettingsResponse = z.infer<typeof UserInAppFeedSettingsResponseSchema>

export const SetTenantRequestSchema = z
  .looseObject({
    channel_data: z
      .xor([z.any().nullable(), InlineChannelDataRequestSchema])
      .meta({ description: 'The channel data for the tenant.' })
      .exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the tenant.' })
      .exactOptional(),
    settings: z
      .object({
        branding: z
          .object({
            icon_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
              })
              .exactOptional(),
            logo_url: z
              .string()
              .nullable()
              .meta({
                description:
                  'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
              })
              .exactOptional(),
            primary_color: z
              .string()
              .nullable()
              .meta({ description: 'The primary color for the tenant, provided as a hex value.' })
              .exactOptional(),
            primary_color_contrast: z
              .string()
              .nullable()
              .meta({
                description: 'The primary color contrast for the tenant, provided as a hex value.',
              })
              .exactOptional(),
          })
          .meta({ description: 'The branding for the tenant.' })
          .exactOptional(),
        preference_set: z
          .xor([z.any().nullable(), PreferenceSetRequestSchema])
          .meta({
            description:
              'The preference set for the tenant. Used to override the default preference set.',
          })
          .exactOptional(),
      })
      .meta({ description: 'The settings for the tenant. Includes branding and preference set.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type SetTenantRequest = z.infer<typeof SetTenantRequestSchema>

export const ObjectReferenceSchema = z
  .object({
    collection: z
      .string()
      .meta({
        description: 'The collection the recipient object belongs to.',
        examples: ['projects'],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({ description: 'An identifier for the recipient object.', examples: ['project_123'] })
      .exactOptional(),
  })
  .meta({
    description: 'A reference to a recipient object.',
    examples: [{ collection: 'projects', id: 'project_123' }],
  })

export type ObjectReference = z.infer<typeof ObjectReferenceSchema>

export const GuideInteractedRequestSchema = z
  .object({
    channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
    guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
    guide_key: z.string().meta({ description: 'The key of the guide.' }),
    guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
    metadata: z.any().meta({ description: 'Metadata about the interaction.' }).exactOptional(),
    tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
  })
  .meta({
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
  })

export type GuideInteractedRequest = z.infer<typeof GuideInteractedRequestSchema>

export const AuthenticationErrorSchema = z
  .object({
    code: z.string().meta({ description: 'The error code.', examples: ['authorization'] }),
    message: z
      .string()
      .meta({ description: 'The error message.', examples: ['Access token not set.'] }),
    status: z.int().meta({ description: 'The HTTP status code.', examples: [403] }),
    type: z.string().meta({ description: 'The error type.', examples: ['authentication_error'] }),
  })
  .meta({
    description: 'Authentication error response',
    examples: [
      {
        code: 'authorization',
        message: 'Access token not set.',
        status: 403,
        type: 'authentication_error',
      },
    ],
  })

export type AuthenticationError = z.infer<typeof AuthenticationErrorSchema>

export const NotifyResponseSchema = z
  .object({
    result_id: z
      .string()
      .meta({
        description:
          'This value allows you to track individual messages associated with this trigger request.',
      }),
  })
  .meta({
    description: 'The response from triggering a workflow.',
    examples: [{ result_id: 'wf_1234567890abcdef' }],
  })

export type NotifyResponse = z.infer<typeof NotifyResponseSchema>

export const BulkCreateSchedulesRequestSchema = z
  .object({
    schedules: z
      .array(
        z
          .object({
            actor: z
              .xor([RecipientRequestSchema, z.any().nullable()])
              .meta({
                description:
                  'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
              })
              .exactOptional(),
            data: z
              .any()
              .nullable()
              .meta({
                description:
                  'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
              })
              .exactOptional(),
            ending_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'The ending date and time for the schedule.' })
              .exactOptional(),
            recipient: RecipientRequestSchema.exactOptional(),
            repeats: z
              .array(ScheduleRepeatRuleSchema)
              .meta({ description: 'The repeat rule for the schedule.' })
              .exactOptional(),
            scheduled_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'The starting date and time for the schedule.' })
              .exactOptional(),
            tenant: z
              .union([InlineTenantRequestSchema, z.any().nullable()])
              .meta({
                description:
                  'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
              })
              .exactOptional(),
            workflow: z.string().meta({ description: 'The key of the workflow.' }),
          })
          .meta({ description: 'A schedule represents a recurring workflow execution.' }),
      )
      .meta({ description: 'A list of schedules.' }),
  })
  .meta({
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
  })

export type BulkCreateSchedulesRequest = z.infer<typeof BulkCreateSchedulesRequestSchema>

export const SubscriptionsResponseSchema = z
  .array(SubscriptionSchema)
  .meta({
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

export type SubscriptionsResponse = z.infer<typeof SubscriptionsResponseSchema>

export const ListObjectPreferenceSetsResponseSchema = z
  .array(PreferenceSetSchema)
  .meta({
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

export type ListObjectPreferenceSetsResponse = z.infer<
  typeof ListObjectPreferenceSetsResponseSchema
>

export const MessageDeliveryLogResponseSchema = z
  .object({
    body: z
      .xor([z.string(), z.any()])
      .meta({ description: 'The body content that was received with the response.' })
      .exactOptional(),
    headers: z
      .any()
      .nullable()
      .meta({ description: 'The headers that were received with the response.' })
      .exactOptional(),
    status: z
      .int()
      .meta({ description: 'The HTTP status code of the response.', examples: [200] })
      .exactOptional(),
  })
  .meta({
    description: 'A message delivery log response.',
    examples: [
      { body: { success: true }, headers: { 'Content-Type': 'application/json' }, status: 200 },
    ],
  })

export type MessageDeliveryLogResponse = z.infer<typeof MessageDeliveryLogResponseSchema>

export const ChannelsForMsTeamsProviderResponseSchema = z
  .object({
    ms_teams_channels: z
      .array(
        z.object({
          createdDateTime: z
            .string()
            .meta({ description: 'Microsoft Teams channel created date and time.' })
            .exactOptional(),
          description: z
            .string()
            .nullable()
            .meta({ description: 'Microsoft Teams channel description.' })
            .exactOptional(),
          displayName: z.string().meta({ description: 'Microsoft Teams channel name.' }),
          id: z.string().meta({ description: 'Microsoft Teams channel ID.' }),
          isArchived: z
            .boolean()
            .meta({ description: 'Whether the Microsoft Teams channel is archived.' })
            .exactOptional(),
          membershipType: z
            .string()
            .meta({ description: 'Microsoft Teams channel membership type.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of Microsoft Teams channels.' }),
  })
  .meta({
    description:
      'The response from a Microsoft Teams provider request, containing a list of channels.',
    examples: [{ ms_teams_channels: [{ displayName: 'General', id: 'channel-id-1' }] }],
  })

export type ChannelsForMsTeamsProviderResponse = z.infer<
  typeof ChannelsForMsTeamsProviderResponseSchema
>

export const MessageDeliveryLogRequestSchema = z
  .object({
    body: z
      .xor([z.string(), z.any()])
      .meta({ description: 'The body content that was sent with the request.' })
      .exactOptional(),
    headers: z
      .any()
      .nullable()
      .meta({ description: 'The headers that were sent with the request.' })
      .exactOptional(),
    host: z
      .string()
      .meta({ description: 'The host to which the request was sent.', examples: ['localhost'] })
      .exactOptional(),
    method: z
      .enum(['GET', 'POST', 'PUT', 'DELETE', 'PATCH'])
      .meta({ description: 'The HTTP method used for the request.', examples: ['GET'] })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'The path of the URL that was requested.', examples: ['/'] })
      .exactOptional(),
    query: z
      .string()
      .nullable()
      .meta({
        description: 'The query string of the URL that was requested.',
        examples: ['?foo=bar'],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type MessageDeliveryLogRequest = z.infer<typeof MessageDeliveryLogRequestSchema>

export const MessageDeliveryLogSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['MessageDeliveryLog'] }),
    environment_id: z
      .uuid()
      .meta({
        description: 'The ID of the environment in which the message delivery occurred.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the message delivery log.',
        examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'],
      }),
    inserted_at: z
      .string()
      .meta({
        description: 'Timestamp when the message delivery log was created.',
        examples: ['2021-01-01T00:00:00Z'],
      }),
    request: MessageDeliveryLogRequestSchema,
    response: MessageDeliveryLogResponseSchema,
    service_name: z
      .string()
      .meta({
        description: 'The name of the service that processed the delivery.',
        examples: ['Postmark'],
      }),
  })
  .meta({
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
  })

export type MessageDeliveryLog = z.infer<typeof MessageDeliveryLogSchema>

export const ListMessageDeliveryLogsResponseSchema = z
  .object({
    items: z
      .array(MessageDeliveryLogSchema)
      .meta({
        description:
          'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
      }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListMessageDeliveryLogsResponse = z.infer<typeof ListMessageDeliveryLogsResponseSchema>

export const PushChannelDataFullSchema = z
  .object({
    devices: z
      .array(
        z.object({
          locale: z
            .string()
            .nullable()
            .meta({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            })
            .exactOptional(),
          timezone: z
            .string()
            .nullable()
            .meta({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            })
            .exactOptional(),
          token: z
            .string()
            .meta({ description: 'The device token to send the push notification to.' }),
        }),
      )
      .meta({
        description:
          'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      }),
    tokens: z
      .array(z.string().meta({ description: 'The device token to send the push notification to.' }))
      .meta({ description: 'A list of push channel tokens.' }),
  })
  .meta({
    description: 'Push channel data.',
    examples: [
      {
        devices: [{ locale: 'en-US', timezone: null, token: 'push_token_1' }],
        tokens: ['push_token_1', 'push_token_2'],
      },
    ],
  })

export type PushChannelDataFull = z.infer<typeof PushChannelDataFullSchema>

export const NotifyRequestSchema = z
  .object({
    actor: RecipientReferenceSchema,
    cancellation_key: z
      .string()
      .nullable()
      .meta({
        description:
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      })
      .exactOptional(),
    name: z.string().meta({ description: 'The key of the workflow to trigger.' }),
    recipients: z.array(RecipientReferenceSchema).meta({ description: 'A list of recipients.' }),
  })
  .meta({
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
  })

export type NotifyRequest = z.infer<typeof NotifyRequestSchema>

export const MsTeamsAuthCheckResponseSchema = z
  .object({
    connection: z
      .object({
        ms_teams_tenant_id: z
          .string()
          .nullable()
          .meta({ description: 'The Microsoft Teams tenant ID for the connected tenant.' })
          .exactOptional(),
        ok: z.boolean().meta({ description: 'Whether the Microsoft Teams connection is valid.' }),
        reason: z
          .string()
          .nullable()
          .meta({
            description: 'The reason for the Microsoft Teams connection if it is not valid.',
          })
          .exactOptional(),
      })
      .meta({ description: 'A Microsoft Teams connection object.' }),
  })
  .meta({
    description: 'The response from a Microsoft Teams auth check request.',
    examples: [{ connection: { ms_teams_tenant_id: 'a Microsoft Teams tenant ID', ok: true } }],
  })

export type MsTeamsAuthCheckResponse = z.infer<typeof MsTeamsAuthCheckResponseSchema>

export const SlackAuthCheckResponseSchema = z
  .object({
    connection: z
      .object({
        ok: z.boolean().meta({ description: 'Whether the Slack connection is valid.' }),
        reason: z
          .string()
          .nullable()
          .meta({ description: 'The reason for the Slack connection if it is not valid.' })
          .exactOptional(),
      })
      .meta({ description: 'A Slack connection object.' }),
  })
  .meta({
    description: 'The response from a Slack auth check request.',
    examples: [{ connection: { ok: true } }],
  })

export type SlackAuthCheckResponse = z.infer<typeof SlackAuthCheckResponseSchema>

export const IdentifyUserRequestSchema = z
  .looseObject({
    avatar: z
      .string()
      .nullable()
      .meta({ description: 'A URL for the avatar of the user.' })
      .exactOptional(),
    channel_data: InlineChannelDataRequestSchema.nullable()
      .meta({
        description:
          "Channel-specific information that's needed to deliver a notification to an end provider.",
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The creation date of the user from your system.' })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'The primary email address for the user.' })
      .exactOptional(),
    locale: z
      .string()
      .nullable()
      .meta({
        description:
          'The locale of the user. Used for [message localization](/concepts/translations).',
      })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'Display name of the user.' }).exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({
        description:
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
      })
      .exactOptional(),
    preferences: InlinePreferenceSetRequestSchema.nullable()
      .meta({ description: 'A set of preferences for the user.' })
      .exactOptional(),
    timezone: z
      .string()
      .nullable()
      .meta({
        description:
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type IdentifyUserRequest = z.infer<typeof IdentifyUserRequestSchema>

export const SetTenantResponseSchema = z
  .xor([TenantSchema])
  .meta({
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

export type SetTenantResponse = z.infer<typeof SetTenantResponseSchema>

export const WorkflowRecipientRunSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['WorkflowRecipientRun'] }),
    actor: z
      .union([RecipientReferenceSchema, z.any().nullable()])
      .meta({ description: 'The actor who triggered the workflow recipient run.' })
      .exactOptional(),
    error_count: z
      .int()
      .meta({
        description: 'The number of errors encountered during the workflow recipient run.',
        examples: [0],
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description: 'The unique identifier for the workflow recipient run (per-recipient).',
      }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Timestamp when the resource was created.',
        examples: ['2025-01-01T00:00:00Z'],
      }),
    recipient: RecipientReferenceSchema,
    status: z
      .enum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'])
      .meta({
        description:
          'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
        examples: ['completed'],
      }),
    tenant: z
      .string()
      .nullable()
      .meta({
        description: 'The tenant associated with the workflow recipient run.',
        examples: ['tenant_abc'],
      })
      .exactOptional(),
    trigger_source: WorkflowRecipientRunTriggerSourceSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The timestamp when the resource was last updated.',
        examples: ['2025-01-01T00:05:00Z'],
      }),
    workflow: z
      .string()
      .meta({
        description: 'The key of the workflow that was executed.',
        examples: ['comment-created'],
      }),
    workflow_run_id: z
      .uuid()
      .meta({
        description:
          'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
      }),
  })
  .meta({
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
  })

export type WorkflowRecipientRun = z.infer<typeof WorkflowRecipientRunSchema>

export const ListWorkflowRecipientRunsResponseSchema = z
  .object({
    items: z
      .array(WorkflowRecipientRunSchema)
      .meta({ description: 'A list of workflow recipient runs.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListWorkflowRecipientRunsResponse = z.infer<
  typeof ListWorkflowRecipientRunsResponseSchema
>

export const PreferenceSetWorkflowsSchema = z
  .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
  .meta({
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }],
  })

export type PreferenceSetWorkflows = z.infer<typeof PreferenceSetWorkflowsSchema>

export const ListSubscriptionsResponseSchema = z
  .object({
    entries: z.array(SubscriptionSchema).meta({ description: 'A list of subscriptions.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListSubscriptionsResponse = z.infer<typeof ListSubscriptionsResponseSchema>

export const SuccessResponseSchema = z
  .object({
    ok: z
      .string()
      .meta({ description: 'OK response.', examples: ['ok'] })
      .exactOptional(),
  })
  .meta({
    description: 'A response indicating the operation was successful.',
    examples: [{ ok: 'ok' }],
  })

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const UserRecipientSchema = z
  .string()
  .meta({
    description: 'The ID of the user which is used as the reference for the recipient.',
    examples: ['user_123'],
  })

export type UserRecipient = z.infer<typeof UserRecipientSchema>

export const ListActivitiesResponseSchema = z
  .object({
    items: z.array(ActivitySchema).meta({ description: 'A list of activities.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListActivitiesResponse = z.infer<typeof ListActivitiesResponseSchema>

export const UpdateSchedulesRequestSchema = z
  .object({
    actor: z
      .xor([RecipientReferenceSchema, z.any().nullable()])
      .meta({
        description:
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
      })
      .exactOptional(),
    data: z
      .any()
      .nullable()
      .meta({
        description:
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      })
      .exactOptional(),
    ending_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The ending date and time for the schedule.' })
      .exactOptional(),
    repeats: z
      .array(ScheduleRepeatRuleSchema)
      .meta({ description: 'The repeat rule for the schedule.' })
      .exactOptional(),
    schedule_ids: z
      .array(z.uuid().meta({ description: 'Unique identifier for the schedule.' }))
      .meta({ description: 'A list of schedule IDs.' }),
    scheduled_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'The starting date and time for the schedule.' })
      .exactOptional(),
    tenant: z
      .union([InlineTenantRequestSchema, z.any().nullable()])
      .meta({
        description:
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type UpdateSchedulesRequest = z.infer<typeof UpdateSchedulesRequestSchema>

export const ListMessageEventsResponseSchema = z
  .object({
    items: z.array(MessageEventSchema).meta({ description: 'A list of message events.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListMessageEventsResponse = z.infer<typeof ListMessageEventsResponseSchema>

export const BulkDeleteSubscriptionsRequestSchema = z
  .object({
    subscriptions: z
      .array(
        z
          .object({
            id: z.string().meta({ description: 'Unique identifier for the object.' }),
            recipients: z
              .array(RecipientReferenceSchema)
              .meta({
                description:
                  'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              }),
          })
          .meta({
            description:
              'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
          }),
      )
      .meta({ description: 'A nested list of subscriptions.' }),
  })
  .meta({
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
  })

export type BulkDeleteSubscriptionsRequest = z.infer<typeof BulkDeleteSubscriptionsRequestSchema>

export const AddAudienceMembersRequestSchema = z
  .object({
    members: z
      .array(AudienceMemberRequestSchema)
      .meta({
        description:
          'A list of audience members to add. You can add up to 1,000 members per request.',
      }),
  })
  .meta({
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
  })

export type AddAudienceMembersRequest = z.infer<typeof AddAudienceMembersRequestSchema>

export const TriggerWorkflowResponseSchema = z
  .object({
    workflow_run_id: z
      .uuid()
      .meta({
        description:
          'This value allows you to track individual messages associated with this trigger request.',
        examples: ['123e4567-e89b-12d3-a456-426614174000'],
      }),
  })
  .meta({
    description: 'The response from triggering a workflow.',
    examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }],
  })

export type TriggerWorkflowResponse = z.infer<typeof TriggerWorkflowResponseSchema>

export const UpsertSubscriptionsRequestSchema = z
  .object({
    properties: z
      .any()
      .nullable()
      .meta({ description: 'The custom properties associated with the subscription relationship.' })
      .exactOptional(),
    recipients: z
      .array(RecipientRequestSchema)
      .meta({
        description:
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      }),
  })
  .meta({
    description: 'A request to upsert subscriptions for a set of recipients.',
    examples: [{ properties: { key: 'value' }, recipients: ['user_1', 'user_2'] }],
  })

export type UpsertSubscriptionsRequest = z.infer<typeof UpsertSubscriptionsRequestSchema>

export const GuideResetRequestSchema = z
  .object({
    guide_key: z.string().meta({ description: 'The key of the guide.' }),
    tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
  })
  .meta({
    description: "A request to reset a guide's engagement state.",
    examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
  })

export type GuideResetRequest = z.infer<typeof GuideResetRequestSchema>

export const BatchMessagesStatusRequestSchema = z
  .object({
    message_ids: z
      .array(z.string().meta({ description: 'The message ID to update the status of.' }))
      .meta({ description: 'The message IDs to update the status of.' }),
  })
  .meta({
    description: 'Request to update the status of multiple messages in batch.',
    examples: [{ message_ids: ['2w3YUpTTOxuDvZFji8OMsKrG176', '2w3YVRbPXMIh8Zq6oBFcVDA5xes'] }],
  })

export type BatchMessagesStatusRequest = z.infer<typeof BatchMessagesStatusRequestSchema>

export const ListTenantsResponseSchema = z
  .object({
    entries: z.array(TenantSchema).meta({ description: 'A list of tenants.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListTenantsResponse = z.infer<typeof ListTenantsResponseSchema>

export const CancelRequestSchema = z
  .object({
    cancellation_key: z
      .string()
      .meta({
        description:
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      }),
    name: z.string().meta({ description: 'The key of the workflow to cancel.' }),
    recipients: z
      .array(RecipientReferenceSchema)
      .meta({
        description:
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
    examples: [{ cancellation_key: 'comment_123', name: 'new-comment', recipients: ['user_456'] }],
  })

export type CancelRequest = z.infer<typeof CancelRequestSchema>

export const WorkflowRecipientRunDetailSchema = z
  .intersection(
    WorkflowRecipientRunSchema,
    z.object({
      events: z
        .array(WorkflowRecipientRunEventSchema)
        .meta({ description: 'A list of events that occurred during the workflow recipient run.' }),
    }),
  )
  .meta({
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
  })

export type WorkflowRecipientRunDetail = z.infer<typeof WorkflowRecipientRunDetailSchema>

export const GuideSeenRequestSchema = z
  .object({
    channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
    content: z.any().meta({ description: 'The content of the guide.' }),
    data: z.any().meta({ description: 'The data of the guide.' }).exactOptional(),
    guide_id: z.uuid().meta({ description: 'The unique identifier for the guide.' }),
    guide_key: z.string().meta({ description: 'The key of the guide.' }),
    guide_step_ref: z.string().meta({ description: 'The step reference of the guide.' }),
    tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
  })
  .meta({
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
  })

export type GuideSeenRequest = z.infer<typeof GuideSeenRequestSchema>

export const ListAudienceMembersResponseSchema = z
  .object({
    entries: z.array(AudienceMemberSchema).meta({ description: 'A list of audience members.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListAudienceMembersResponse = z.infer<typeof ListAudienceMembersResponseSchema>

export const BulkSetObjectRequestSchema = z
  .looseObject({
    channel_data: z
      .xor([InlineChannelDataRequestSchema, z.any().nullable()])
      .meta({
        description:
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the resource was created.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier for the object.' }),
    name: z
      .string()
      .nullable()
      .meta({ description: 'An optional name for the object.' })
      .exactOptional(),
    preferences: z
      .xor([InlinePreferenceSetRequestSchema, z.any().nullable()])
      .meta({
        description: 'An optional set of [preferences](/concepts/preferences) for the object.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'A custom [Object](/concepts/objects) entity which belongs to a collection.',
    examples: [{ id: 'project_1', name: 'My project' }],
  })

export type BulkSetObjectRequest = z.infer<typeof BulkSetObjectRequestSchema>

export const BulkPreferenceSetRequestSchema = z
  .object({
    categories: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the category and the values are the preference settings for that category.',
            examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the category and the values are the preference settings for that category.',
      })
      .exactOptional(),
    channel_types: z
      .union([PreferenceSetChannelTypesSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
      })
      .exactOptional(),
    channels: z
      .union([PreferenceSetChannelsSchema, z.any().nullable()])
      .meta({
        description:
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
      })
      .exactOptional(),
    commercial_subscribed: z
      .union([z.boolean(), PreferenceSetCommercialSubscribedSettingSchema, z.any().nullable()])
      .meta({
        description:
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Identifier for the preference set to update. Can be `default` or a tenant ID.',
        examples: ['default'],
      })
      .exactOptional(),
    workflows: z
      .union([
        z
          .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
          .meta({
            description:
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            examples: [
              {
                'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                'welcome-sequence': true,
              },
            ],
          }),
        z.any().nullable(),
      ])
      .meta({
        description:
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type BulkPreferenceSetRequest = z.infer<typeof BulkPreferenceSetRequestSchema>

export const BulkSetUserPreferencesRequestSchema = z
  .object({
    preferences: BulkPreferenceSetRequestSchema,
    user_ids: z
      .array(z.string().meta({ description: 'The unique identifier of the user.' }))
      .meta({ description: 'A list of user IDs.' }),
  })
  .meta({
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
  })

export type BulkSetUserPreferencesRequest = z.infer<typeof BulkSetUserPreferencesRequestSchema>

export const BulkSetTenantsRequestSchema = z
  .object({
    tenants: z
      .array(InlineTenantRequestSchema)
      .meta({ description: 'The tenants to be upserted.' }),
  })
  .meta({
    description: 'A request to set tenants in bulk.',
    examples: [{ tenants: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] }],
  })

export type BulkSetTenantsRequest = z.infer<typeof BulkSetTenantsRequestSchema>

export const PreferenceSetRequestWorkflowsSchema = z
  .record(z.string(), PreferenceSetWorkflowCategorySettingSchema)
  .meta({
    description:
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    examples: [
      {
        'dinosaurs-loose': { channel_types: { email: false, sms: true } },
        'welcome-sequence': true,
      },
    ],
  })

export type PreferenceSetRequestWorkflows = z.infer<typeof PreferenceSetRequestWorkflowsSchema>

export const UserReferenceSchema = z
  .string()
  .meta({
    description: 'The ID of the user which is used as the reference for the recipient.',
    examples: ['user_123'],
  })

export type UserReference = z.infer<typeof UserReferenceSchema>

export const ChannelDataRequestSchema = z
  .object({
    data: z
      .xor([
        PushChannelDataTokensOnlySchema,
        PushChannelDataDevicesOnlySchema,
        AWSSNSPushChannelDataTargetARNsOnlySchema,
        AWSSNSPushChannelDataDevicesOnlySchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ])
      .meta({ description: 'Channel data for a given channel type.' }),
  })
  .meta({
    description: 'A request to set channel data for a type of channel.',
    examples: [{ data: { tokens: ['push_token_1'] } }],
  })

export type ChannelDataRequest = z.infer<typeof ChannelDataRequestSchema>

export const GuideUnarchivedRequestSchema = z
  .object({
    guide_key: z.string().meta({ description: 'The key of the guide.' }),
    tenant: z.string().meta({ description: 'The tenant ID of the guide.' }).exactOptional(),
  })
  .meta({
    description: 'A request to mark a guide as unarchived.',
    examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }],
  })

export type GuideUnarchivedRequest = z.infer<typeof GuideUnarchivedRequestSchema>

export const ListObjectsResponseSchema = z
  .object({
    entries: z.array(ObjectSchema).meta({ description: 'A list of objects.' }),
    page_info: PageInfoSchema,
  })
  .meta({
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
  })

export type ListObjectsResponse = z.infer<typeof ListObjectsResponseSchema>

export const BulkOperationSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['BulkOperation'] }),
    completed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the bulk operation was completed.' })
      .exactOptional(),
    error_count: z
      .int()
      .meta({ description: 'The number of failed operations.', examples: [0] })
      .exactOptional(),
    error_items: z
      .array(
        z.object({
          collection: z
            .string()
            .nullable()
            .meta({ description: 'The collection this object belongs to.' })
            .exactOptional(),
          id: z.string().meta({ description: 'Unique identifier for the object.' }),
        }),
      )
      .meta({ description: 'A list of items that failed to be processed.' })
      .exactOptional(),
    estimated_total_rows: z
      .int()
      .meta({ description: 'The estimated total number of rows to process.', examples: [1000] }),
    failed_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the bulk operation failed.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Unique identifier for the bulk operation.' }),
    inserted_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Timestamp when the resource was created.' }),
    name: z
      .string()
      .meta({ description: 'The name of the bulk operation.', examples: ['Bulk operation name'] }),
    processed_rows: z
      .int()
      .meta({ description: 'The number of rows processed so far.', examples: [0] }),
    progress_path: z
      .url()
      .meta({ description: "The URI to the bulk operation's progress." })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp when the bulk operation was started.' })
      .exactOptional(),
    status: z
      .enum(['queued', 'processing', 'completed', 'failed'])
      .meta({ description: 'The status of the bulk operation.', examples: ['queued'] }),
    success_count: z
      .int()
      .meta({ description: 'The number of successful operations.', examples: [0] }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The timestamp when the resource was last updated.' }),
  })
  .meta({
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
  })

export type BulkOperation = z.infer<typeof BulkOperationSchema>

export const DeleteSubscriptionsRequestSchema = z
  .object({
    recipients: z
      .array(RecipientReferenceSchema)
      .meta({
        description:
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      }),
  })
  .meta({
    description: 'A request to delete subscriptions for a set of recipients.',
    examples: [{ recipients: ['user_123'] }],
  })

export type DeleteSubscriptionsRequest = z.infer<typeof DeleteSubscriptionsRequestSchema>

export const AWSSNSPushChannelDataFullSchema = z
  .object({
    devices: z
      .array(
        z.object({
          locale: z
            .string()
            .nullable()
            .meta({
              description:
                'The locale of the object. Used for [message localization](/concepts/translations).',
            })
            .exactOptional(),
          target_arn: z
            .string()
            .meta({
              description:
                'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
            }),
          timezone: z
            .string()
            .nullable()
            .meta({
              description:
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      }),
    target_arns: z
      .array(
        z
          .string()
          .meta({
            description:
              'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
          }),
      )
      .meta({
        description:
          'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      }),
  })
  .meta({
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
  })

export type AWSSNSPushChannelDataFull = z.infer<typeof AWSSNSPushChannelDataFullSchema>

export const ChannelDataSchema = z
  .object({
    __typename: z
      .string()
      .meta({ description: 'The typename of the schema.', examples: ['ChannelData'] }),
    channel_id: z.uuid().meta({ description: 'The unique identifier for the channel.' }),
    data: z
      .xor([
        PushChannelDataFullSchema,
        AWSSNSPushChannelDataFullSchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ])
      .meta({ description: 'Channel data for a given channel type.' }),
    provider: z
      .enum([
        'push_fcm',
        'push_apns',
        'push_aws_sns',
        'push_expo',
        'push_one_signal',
        'chat_slack',
        'chat_ms_teams',
        'chat_discord',
        'http_knock_webhook',
      ])
      .meta({ description: 'The type of provider.', examples: ['push_fcm'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type ChannelData = z.infer<typeof ChannelDataSchema>

export const BulkDeleteObjectsRequestSchema = z
  .object({
    object_ids: z.array(z.string()).meta({ description: 'List of object IDs to delete.' }),
  })
  .meta({
    description: 'Request body for bulk deleting objects.',
    examples: [{ object_ids: ['obj_123', 'obj_456', 'obj_789'] }],
  })

export type BulkDeleteObjectsRequest = z.infer<typeof BulkDeleteObjectsRequestSchema>

export const BatchMessagesInteractedRequestSchema = z
  .object({
    message_ids: z
      .array(z.string())
      .meta({ description: 'The message IDs to batch mark as interacted with.' }),
    metadata: z
      .any()
      .nullable()
      .meta({ description: 'Metadata about the interaction.', examples: [{ key: 'value' }] })
      .exactOptional(),
  })
  .meta({
    description: 'A request to batch mark messages as interacted with.',
    examples: [{ message_ids: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'], metadata: { key: 'value' } }],
  })

export type BatchMessagesInteractedRequest = z.infer<typeof BatchMessagesInteractedRequestSchema>

export const BulkSetObjectsRequestSchema = z
  .object({
    objects: z.array(BulkSetObjectRequestSchema).meta({ description: 'A list of objects.' }),
  })
  .meta({
    description: 'A request to set objects in bulk.',
    examples: [{ objects: [{ id: 'project_1', name: 'My project' }] }],
  })

export type BulkSetObjectsRequest = z.infer<typeof BulkSetObjectsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1ObjectsCollectionIdHandler = defineHandler({
  param: z.object({ collection: z.string(), id: z.string() }),
  response: ObjectSchema,
})

export const putV1ObjectsCollectionIdHandler = defineHandler({
  param: z.object({ collection: z.string(), id: z.string() }),
  json: SetObjectRequestSchema,
  response: ObjectSchema,
})

export const deleteV1ObjectsCollectionIdHandler = defineHandler({
  param: z.object({ collection: z.string(), id: z.string() }),
})

export const putV1UsersUserIdGuidesMessagesInteractedHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideInteractedRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1IntegrationsCensusCustomDestinationHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
    jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
    method: z.string().meta({ description: 'The method name to execute.' }),
    params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The request ID.' }).exactOptional(),
    result: z.any().meta({ description: 'The result of the RPC call.' }).exactOptional(),
  }),
})

export const getV1UsersUserIdSubscriptionsHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preferences')),
      )
      .exactOptional(),
    'objects[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([
              z
                .string()
                .meta({
                  description:
                    'The ID of the user which is used as the reference for the recipient.',
                  examples: ['user_123'],
                }),
              z
                .object({
                  collection: z
                    .string()
                    .meta({
                      description: 'The collection the recipient object belongs to.',
                      examples: ['projects'],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'An identifier for the recipient object.',
                      examples: ['project_123'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'A reference to a recipient object.',
                  examples: [{ collection: 'projects', id: 'project_123' }],
                }),
            ])
            .meta({
              description:
                'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
              examples: ['user_123'],
            }),
        ),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListSubscriptionsResponseSchema,
})

export const postV1WorkflowsKeyCancelHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: CancelWorkflowRequestSchema,
})

export const putV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideArchivedRequestSchema,
  response: GuideActionResponseSchema,
})

export const deleteV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideUnarchivedRequestSchema,
  response: GuideActionResponseSchema,
})

export const putV1UsersUserIdPreferencesIdChannelTypesHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1MessagesHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tenant: z.string().exactOptional(),
    channel_id: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'queued',
            'sent',
            'delivered',
            'delivery_attempted',
            'undelivered',
            'not_sent',
            'bounced',
          ]),
        ),
      )
      .exactOptional(),
    engagement_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    message_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflow_categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    workflow_run_id: z.uuid().exactOptional(),
    workflow_recipient_run_id: z.uuid().exactOptional(),
    trigger_data: z.string().exactOptional(),
    'inserted_at.gt': z.string().exactOptional(),
    'inserted_at.gte': z.string().exactOptional(),
    'inserted_at.lt': z.string().exactOptional(),
    'inserted_at.lte': z.string().exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const putV1UsersUserIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ProvidersMsTeamsChannelIdChannelsHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    ms_teams_tenant_object: z.string(),
    team_id: z.string(),
    'query_options.$filter': z.string().exactOptional(),
    'query_options.$select': z.string().exactOptional(),
  }),
  response: ChannelsForMsTeamsProviderResponseSchema,
})

export const putV1MessagesMessageIdInteractedHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  json: MessageInteractedRequestSchema,
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1MessagesMessageIdEventsHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListMessageEventsResponseSchema,
})

export const getV1UsersUserIdMessagesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tenant: z.string().exactOptional(),
    channel_id: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'queued',
            'sent',
            'delivered',
            'delivery_attempted',
            'undelivered',
            'not_sent',
            'bounced',
          ]),
        ),
      )
      .exactOptional(),
    engagement_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    message_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflow_categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    workflow_run_id: z.uuid().exactOptional(),
    workflow_recipient_run_id: z.uuid().exactOptional(),
    trigger_data: z.string().exactOptional(),
    'inserted_at.gt': z.string().exactOptional(),
    'inserted_at.gte': z.string().exactOptional(),
    'inserted_at.lt': z.string().exactOptional(),
    'inserted_at.lte': z.string().exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const putV1ProvidersSlackChannelIdRevokeAccessHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ access_token_object: z.string() }),
  response: z
    .object({
      ok: z
        .string()
        .meta({ description: 'OK response.', examples: ['ok'] })
        .exactOptional(),
    })
    .meta({
      description: 'A response indicating the operation was successful.',
      examples: [{ ok: 'ok' }],
    }),
})

export const postV1ObjectsCollectionBulkDeleteHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  json: BulkDeleteObjectsRequestSchema,
  response: BulkOperationSchema,
})

export const putV1UsersUserIdPreferencesIdWorkflowsHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1UsersUserIdGuidesChannelIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), channel_id: z.uuid() }),
  query: z.object({
    tenant: z.string().exactOptional(),
    data: z.string().exactOptional(),
    type: z.string().exactOptional(),
  }),
  response: GuidesResponseSchema,
})

export const getV1UsersUserIdSchedulesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  query: z.object({
    workflow: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListSchedulesResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1UsersUserIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1MessagesMessageIdContentHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageContentsSchema,
})

export const getV1ProvidersMsTeamsChannelIdAuthCheckHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ ms_teams_tenant_object: z.string() }),
  response: MsTeamsAuthCheckResponseSchema,
})

export const putV1ProvidersMsTeamsChannelIdRevokeAccessHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ ms_teams_tenant_object: z.string() }),
  response: z
    .object({
      ok: z
        .string()
        .meta({ description: 'OK response.', examples: ['ok'] })
        .exactOptional(),
    })
    .meta({
      description: 'A response indicating the operation was successful.',
      examples: [{ ok: 'ok' }],
    }),
})

export const getV1UsersUserIdFeedsIdSettingsHandler = defineHandler({
  param: z.object({ user_id: z.string(), id: z.uuid() }),
  response: UserInAppFeedSettingsResponseSchema,
})

export const putV1UsersUserIdGuidesEngagementsResetHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideResetRequestSchema,
  response: GuideActionResponseSchema,
})

export const getV1ObjectsCollectionObjectIdPreferencesHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string() }),
  response: z
    .array(PreferenceSetSchema)
    .meta({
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
    }),
})

export const getV1MessagesMessageIdActivitiesHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  query: z.object({
    trigger_data: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListActivitiesResponseSchema,
})

export const getV1TenantsHandler = defineHandler({
  query: z.object({
    tenant_id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListTenantsResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ObjectsCollectionIdMessagesHandler = defineHandler({
  param: z.object({ collection: z.string(), id: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tenant: z.string().exactOptional(),
    channel_id: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
            'queued',
            'sent',
            'delivered',
            'delivery_attempted',
            'undelivered',
            'not_sent',
            'bounced',
          ]),
        ),
      )
      .exactOptional(),
    engagement_status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    message_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    workflow_categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    source: z.string().exactOptional(),
    workflow_run_id: z.uuid().exactOptional(),
    workflow_recipient_run_id: z.uuid().exactOptional(),
    trigger_data: z.string().exactOptional(),
    'inserted_at.gt': z.string().exactOptional(),
    'inserted_at.gte': z.string().exactOptional(),
    'inserted_at.lt': z.string().exactOptional(),
    'inserted_at.lte': z.string().exactOptional(),
  }),
  response: ListMessagesResponseSchema,
})

export const postV1NotifyHandler = defineHandler({
  json: NotifyRequestSchema,
  response: NotifyResponseSchema,
})

export const postV1MessagesBatchArchivedHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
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
    }),
})

export const getV1UsersUserIdFeedsIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), id: z.uuid() }),
  query: z.object({
    status: z.enum(['unread', 'read', 'unseen', 'seen', 'all']).exactOptional(),
    source: z.string().exactOptional(),
    tenant: z.string().exactOptional(),
    has_tenant: z.stringbool().exactOptional(),
    workflow_categories: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    archived: z.enum(['exclude', 'include', 'only']).exactOptional(),
    trigger_data: z.string().exactOptional(),
    locale: z.string().exactOptional(),
    exclude: z.string().exactOptional(),
    mode: z.enum(['compact', 'rich']).default('rich').exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'inserted_at.gt': z.string().exactOptional(),
    'inserted_at.gte': z.string().exactOptional(),
    'inserted_at.lt': z.string().exactOptional(),
    'inserted_at.lte': z.string().exactOptional(),
  }),
  response: UserInAppFeedResponseSchema,
})

export const postV1MessagesBatchUnarchivedHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const getV1ProvidersMsTeamsChannelIdTeamsHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    ms_teams_tenant_object: z.string(),
    'query_options.$filter': z.string().exactOptional(),
    'query_options.$select': z.string().exactOptional(),
    'query_options.$top': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'query_options.$skiptoken': z.string().exactOptional(),
  }),
  response: TeamsForMsTeamsProviderResponseSchema,
})

export const postV1UsersUserIdMergeHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: MergeUserRequestSchema,
  response: UserSchema,
})

export const postV1ObjectsCollectionBulkSubscriptionsDeleteHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  json: BulkDeleteSubscriptionsRequestSchema,
  response: BulkOperationSchema,
})

export const putV1UsersUserIdPreferencesIdCategoriesHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ObjectsCollectionHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preferences')),
      )
      .exactOptional(),
  }),
  response: ListObjectsResponseSchema,
})

export const getV1UsersHandler = defineHandler({
  query: z.object({
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preferences')),
      )
      .exactOptional(),
    order: z.enum(['asc', 'desc']).exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListUsersResponseSchema,
})

export const getV1WorkflowRecipientRunsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: WorkflowRecipientRunDetailSchema,
})

export const putV1MessagesMessageIdSeenHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const deleteV1MessagesMessageIdSeenHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1ProvidersSlackChannelIdAuthCheckHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({ access_token_object: z.string() }),
  response: SlackAuthCheckResponseSchema,
})

export const postV1UsersBulkDeleteHandler = defineHandler({
  json: BulkDeleteUsersRequestSchema,
  response: BulkOperationSchema,
})

export const postV1NotifyCancelHandler = defineHandler({ json: CancelRequestSchema })

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const postV1UsersBulkIdentifyHandler = defineHandler({
  json: BulkIdentifyUsersRequestSchema,
  response: BulkOperationSchema,
})

export const postV1TenantsBulkSetHandler = defineHandler({
  json: BulkSetTenantsRequestSchema,
  response: BulkOperationSchema,
})

export const getV1AudiencesKeyMembersHandler = defineHandler({
  param: z.object({ key: z.string() }),
  response: ListAudienceMembersResponseSchema,
})

export const postV1AudiencesKeyMembersHandler = defineHandler({
  param: z.object({ key: z.string() }),
  query: z.object({ create_audience: z.stringbool().exactOptional() }),
  json: AddAudienceMembersRequestSchema,
})

export const deleteV1AudiencesKeyMembersHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: RemoveAudienceMembersRequestSchema,
})

export const putV1MessagesMessageIdArchivedHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const deleteV1MessagesMessageIdArchivedHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const postV1WorkflowsKeyTriggerHandler = defineHandler({
  param: z.object({ key: z.string() }),
  json: TriggerWorkflowRequestSchema,
  response: TriggerWorkflowResponseSchema,
})

export const putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideArchivedRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1TenantsBulkDeleteHandler = defineHandler({
  query: z.object({
    tenant_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: BulkOperationSchema,
})

export const deleteV1MessagesMessageIdUnreadHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: UserSchema,
})

export const putV1UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: IdentifyUserRequestSchema,
  response: UserSchema,
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
})

export const postV1MessagesBatchInteractedHandler = defineHandler({
  json: BatchMessagesInteractedRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const getV1TenantsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ resolve_full_preference_settings: z.stringbool().exactOptional() }),
  response: TenantSchema,
})

export const putV1TenantsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ resolve_full_preference_settings: z.stringbool().exactOptional() }),
  json: SetTenantRequestSchema,
  response: SetTenantResponseSchema,
})

export const deleteV1TenantsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const putV1UsersUserIdGuidesMessagesSeenHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideSeenRequestSchema,
  response: GuideActionResponseSchema,
})

export const deleteV1MessagesMessageIdUnseenHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string() }),
  query: z.object({
    mode: z.enum(['recipient', 'object']).default('object').exactOptional(),
    include: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.literal('preferences')),
      )
      .exactOptional(),
    'recipients[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([
              z
                .string()
                .meta({
                  description:
                    'The ID of the user which is used as the reference for the recipient.',
                  examples: ['user_123'],
                }),
              z
                .object({
                  collection: z
                    .string()
                    .meta({
                      description: 'The collection the recipient object belongs to.',
                      examples: ['projects'],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'An identifier for the recipient object.',
                      examples: ['project_123'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'A reference to a recipient object.',
                  examples: [{ collection: 'projects', id: 'project_123' }],
                }),
            ])
            .meta({
              description:
                'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
              examples: ['user_123'],
            }),
        ),
      )
      .exactOptional(),
    'objects[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ObjectReferenceSchema),
      )
      .exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListSubscriptionsResponseSchema,
})

export const postV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string() }),
  json: UpsertSubscriptionsRequestSchema,
  response: SubscriptionsResponseSchema,
})

export const deleteV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string() }),
  json: DeleteSubscriptionsRequestSchema,
  response: SubscriptionsResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1MessagesMessageIdReadHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const deleteV1MessagesMessageIdReadHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1UsersUserIdPreferenceCenterConfigHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: PreferenceCenterConfigWithMetadataSchema,
})

export const getV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), channel_id: z.uuid() }),
  response: ChannelDataSchema,
})

export const putV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), channel_id: z.uuid() }),
  json: ChannelDataRequestSchema,
  response: ChannelDataSchema,
})

export const deleteV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ user_id: z.string(), channel_id: z.uuid() }),
})

export const putV1UsersUserIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1SchedulesHandler = defineHandler({
  query: z.object({
    workflow: z.string(),
    'recipients[]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .union([
              z
                .string()
                .meta({
                  description:
                    'The ID of the user which is used as the reference for the recipient.',
                  examples: ['user_123'],
                }),
              z
                .object({
                  collection: z
                    .string()
                    .meta({
                      description: 'The collection the recipient object belongs to.',
                      examples: ['projects'],
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({
                      description: 'An identifier for the recipient object.',
                      examples: ['project_123'],
                    })
                    .exactOptional(),
                })
                .meta({
                  description: 'A reference to a recipient object.',
                  examples: [{ collection: 'projects', id: 'project_123' }],
                }),
            ])
            .meta({
              description:
                'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
              examples: ['user_123'],
            }),
        ),
      )
      .meta({ description: 'A list of recipient references to filter by.' })
      .exactOptional(),
    tenant: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListSchedulesResponseSchema,
})

export const putV1SchedulesHandler = defineHandler({
  json: UpdateSchedulesRequestSchema,
  response: SchedulesResponseSchema,
})

export const postV1SchedulesHandler = defineHandler({
  json: CreateSchedulesRequestSchema,
  response: SchedulesResponseSchema,
})

export const deleteV1SchedulesHandler = defineHandler({
  json: DeleteSchedulesRequestSchema,
  response: SchedulesResponseSchema,
})

export const getV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: z.object({
    object_id: z.string(),
    collection: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
  response: PreferenceSetSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: z.object({
    object_id: z.string(),
    collection: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
  json: PreferenceSetRequestSchema,
  response: PreferenceSetSchema,
})

export const deleteV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: z.object({
    object_id: z.string(),
    collection: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
})

export const putV1UsersUserIdGuidesMessagesMessageIdSeenHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideSeenRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1ObjectsCollectionBulkSetHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  json: BulkSetObjectsRequestSchema,
  response: BulkOperationSchema,
})

export const postV1IntegrationsHightouchEmbeddedDestinationHandler = defineHandler({
  json: z.object({
    id: z.string().meta({ description: 'The unique identifier for the RPC request.' }),
    jsonrpc: z.string().meta({ description: 'The JSON-RPC version.' }),
    method: z.string().meta({ description: 'The method name to execute.' }),
    params: z.any().meta({ description: 'The parameters for the method.' }).exactOptional(),
  }),
  response: z.object({
    id: z.string().meta({ description: 'The request ID.' }).exactOptional(),
    result: z.any().meta({ description: 'The result of the RPC call.' }).exactOptional(),
  }),
})

export const postV1MessagesBatchUnseenHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const getV1ObjectsCollectionIdSchedulesHandler = defineHandler({
  param: z.object({ id: z.string(), collection: z.string() }),
  query: z.object({
    tenant: z.string().exactOptional(),
    workflow: z.string().exactOptional(),
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListSchedulesResponseSchema,
})

export const postV1SchedulesBulkCreateHandler = defineHandler({
  json: BulkCreateSchedulesRequestSchema,
  response: BulkOperationSchema,
})

export const getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
  response: ChannelDataSchema,
})

export const putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
  json: ChannelDataRequestSchema,
  response: ChannelDataSchema,
})

export const deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: z.object({ object_id: z.string(), collection: z.string(), channel_id: z.uuid() }),
})

export const postV1MessagesBatchUnreadHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const getV1ProvidersSlackChannelIdChannelsHandler = defineHandler({
  param: z.object({ channel_id: z.string() }),
  query: z.object({
    access_token_object: z.string(),
    'query_options.cursor': z.string().exactOptional(),
    'query_options.limit': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'query_options.exclude_archived': z.stringbool().exactOptional(),
    'query_options.types': z.string().exactOptional(),
    'query_options.team_id': z.string().exactOptional(),
  }),
  response: ChannelsForSlackProviderResponseSchema,
})

export const getV1WorkflowRecipientRunsHandler = defineHandler({
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    workflow: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'])),
      )
      .exactOptional(),
    tenant: z.string().exactOptional(),
    has_errors: z.stringbool().exactOptional(),
    recipient: z
      .union([
        z
          .string()
          .meta({
            description: 'The ID of the user which is used as the reference for the recipient.',
            examples: ['user_123'],
          }),
        z
          .object({
            collection: z
              .string()
              .meta({
                description: 'The collection the recipient object belongs to.',
                examples: ['projects'],
              })
              .exactOptional(),
            id: z
              .string()
              .meta({
                description: 'An identifier for the recipient object.',
                examples: ['project_123'],
              })
              .exactOptional(),
          })
          .meta({
            description: 'A reference to a recipient object.',
            examples: [{ collection: 'projects', id: 'project_123' }],
          }),
      ])
      .meta({
        description:
          'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
        examples: ['user_123'],
      })
      .exactOptional(),
    starting_at: z.iso.datetime({ offset: true }).exactOptional(),
    ending_at: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: ListWorkflowRecipientRunsResponseSchema,
})

export const postV1MessagesBatchSeenHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const postV1UsersBulkPreferencesHandler = defineHandler({
  json: BulkSetUserPreferencesRequestSchema,
  response: BulkOperationSchema,
})

export const postV1MessagesBatchReadHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: z
    .array(
      MessageSchema.meta({
        examples: [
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
    )
    .meta({
      description: 'The list of messages that were updated.',
      examples: [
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
})

export const getV1MessagesBatchContentHandler = defineHandler({
  query: z.object({
    message_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  response: z
    .array(MessageContentsSchema)
    .meta({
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
    }),
})

export const getV1MessagesMessageIdDeliveryLogsHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  query: z.object({
    after: z.string().exactOptional(),
    before: z.string().exactOptional(),
    page_size: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ListMessageDeliveryLogsResponseSchema,
})

export const putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  json: GuideInteractedRequestSchema,
  response: GuideActionResponseSchema,
})

export const getV1MessagesMessageIdHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema,
})

export const postV1ChannelsChannelIdMessagesBulkActionHandler = defineHandler({
  param: z.object({
    channel_id: z.uuid(),
    action: z.enum([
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
  json: BulkUpdateMessagesForChannelRequestSchema,
  response: BulkOperationSchema,
})

export const deleteV1MessagesMessageIdUnarchivedHandler = defineHandler({
  param: z.object({ message_id: z.string() }),
  response: MessageSchema.meta({
    examples: [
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
})

export const getV1BulkOperationsIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: BulkOperationSchema,
})

export const getV1UsersUserIdPreferencesHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: z
    .array(PreferenceSetSchema)
    .meta({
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
    }),
})

export const getV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: z.object({
    user_id: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
  query: z.object({ tenant: z.string().exactOptional() }),
  response: PreferenceSetSchema,
})

export const putV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: z.object({
    user_id: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
  json: PreferenceSetRequestSchema,
  response: PreferenceSetSchema,
})

export const deleteV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: z.object({
    user_id: z.string(),
    id: z
      .string()
      .default('default')
      .meta({ examples: ['default'] }),
  }),
})

export const postV1ObjectsCollectionBulkSubscriptionsAddHandler = defineHandler({
  param: z.object({ collection: z.string() }),
  json: BulkUpsertSubscriptionsRequestSchema,
  response: BulkOperationSchema,
})

export const postV1UsersUserIdPreferenceCenterSignedUrlHandler = defineHandler({
  param: z.object({ user_id: z.string() }),
  response: PreferenceCenterSignedUrlResponseSchema,
})
