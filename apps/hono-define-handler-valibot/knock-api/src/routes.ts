import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserSchema = v.pipe(
  v.looseObject({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['User'] }),
    ),
    avatar: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A URL for the avatar of the user.')),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The creation date of the user from your system.'),
      ),
    ),
    email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The primary email address for the user.')),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
    name: v.optional(v.pipe(v.nullable(v.string()), v.description('Display name of the user.'))),
    phone_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        ),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
    ),
  }),
  v.description(
    'A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier.',
  ),
  v.metadata({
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
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ObjectSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['Object'] }),
    ),
    collection: v.pipe(v.string(), v.description('The collection this object belongs to.')),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the resource was created.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
    properties: v.optional(
      v.pipe(v.any(), v.description('The custom properties associated with the object.')),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
    ),
  }),
  v.description('A custom [Object](/concepts/objects) entity which belongs to a collection.'),
  v.metadata({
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
  }),
)

export type Object = v.InferOutput<typeof ObjectSchema>

export const RecipientSchema = v.pipe(
  v.union([UserSchema, ObjectSchema]),
  v.description('A recipient of a notification, which is either a user or an object.'),
  v.metadata({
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
  }),
)

export type Recipient = v.InferOutput<typeof RecipientSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({
      __typename: v.pipe(
        v.string(),
        v.description('The typename of the schema.'),
        v.metadata({ examples: ['Activity'] }),
      ),
      actor: v.pipe(
        v.union([RecipientSchema, v.nullable(v.any())]),
        v.description('The actor who performed the activity.'),
      ),
      data: v.pipe(
        v.nullable(v.any()),
        v.description('The workflow trigger `data` payload associated with the activity.'),
      ),
      id: v.pipe(
        v.string(),
        v.description('Unique identifier for the activity.'),
        v.metadata({ examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'] }),
      ),
      inserted_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the activity was created.'),
      ),
      recipient: RecipientSchema,
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Timestamp when the activity was last updated.'),
      ),
    }),
  ),
  v.description(
    'An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity.',
  ),
  v.metadata({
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
  }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const MessageInAppFeedContentBlockSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The content of the block in a message in an app feed.'),
    ),
    name: v.pipe(v.string(), v.description('The name of the block in a message in an app feed.')),
    rendered: v.pipe(v.string(), v.description('The rendered HTML version of the content.')),
    type: v.pipe(
      v.picklist(['markdown', 'text']),
      v.description('The type of block in a message in an app feed.'),
    ),
  }),
  v.description('A block in a message in an app feed.'),
  v.metadata({
    examples: [
      {
        content: 'This is a message in an app feed',
        name: 'body',
        rendered: '<p>This is a message in an app feed</p>',
        type: 'markdown',
      },
    ],
  }),
)

export type MessageInAppFeedContentBlock = v.InferOutput<typeof MessageInAppFeedContentBlockSchema>

export const MessageInAppFeedButtonSetBlockSchema = v.pipe(
  v.object({
    buttons: v.pipe(
      v.array(
        v.pipe(
          v.object({
            action: v.pipe(
              v.string(),
              v.description('The action to take when the button is clicked.'),
            ),
            label: v.pipe(v.string(), v.description('The label of the button.')),
            name: v.pipe(v.string(), v.description('The name of the button.')),
          }),
          v.description('A button in an in app feed message.'),
        ),
      ),
      v.description('A list of buttons in an in app feed message.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the button set in a message in an app feed.'),
    ),
    type: v.pipe(
      v.literal('button_set'),
      v.description('The type of block in a message in an app feed.'),
    ),
  }),
  v.description('A button set block in a message in an app feed.'),
  v.metadata({
    examples: [
      {
        buttons: [{ action: 'action_1', label: 'Action 1', name: 'primary' }],
        name: 'actions',
        type: 'button_set',
      },
    ],
  }),
)

export type MessageInAppFeedButtonSetBlock = v.InferOutput<
  typeof MessageInAppFeedButtonSetBlockSchema
>

export const InAppFeedItemSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['FeedItem'] }),
    ),
    activities: v.pipe(
      v.array(ActivitySchema),
      v.description('List of activities associated with this feed item.'),
    ),
    actors: v.pipe(
      v.array(RecipientSchema),
      v.description('List of actors associated with this feed item.'),
    ),
    archived_at: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Timestamp when the feed item was archived.')),
    ),
    blocks: v.pipe(
      v.array(
        v.pipe(
          v.union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema]),
          v.description('A content block for the feed, can be content or a button set.'),
        ),
      ),
      v.description('Content blocks that make up the feed item.'),
    ),
    clicked_at: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Timestamp when the feed item was clicked.')),
    ),
    data: v.pipe(
      v.nullable(v.any()),
      v.description('Additional data associated with the feed item.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the feed.'),
      v.metadata({ examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'] }),
    ),
    inserted_at: v.pipe(v.string(), v.description('Timestamp when the resource was created.')),
    interacted_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp when the feed item was interacted with.'),
      ),
    ),
    link_clicked_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp when a link within the feed item was clicked.'),
      ),
    ),
    read_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp when the feed item was marked as read.'),
      ),
    ),
    seen_at: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Timestamp when the feed item was marked as seen.'),
      ),
    ),
    source: v.pipe(
      v.object({
        __typename: v.pipe(
          v.string(),
          v.description('The typename of the schema.'),
          v.metadata({ examples: ['Workflow'] }),
        ),
        categories: v.pipe(
          v.array(v.string()),
          v.description('Categories this workflow belongs to.'),
        ),
        key: v.pipe(v.string(), v.description('The key of the workflow.')),
        version_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The workflow version ID.'),
        ),
      }),
      v.description('Source information for the feed item.'),
    ),
    tenant: v.pipe(
      v.nullable(v.string()),
      v.description('Tenant ID that the feed item belongs to.'),
    ),
    total_activities: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of activities related to this feed item.'),
      v.metadata({ examples: [10] }),
    ),
    total_actors: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of actors related to this feed item.'),
      v.metadata({ examples: [5] }),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('The timestamp when the resource was last updated.'),
    ),
  }),
  v.description("An in-app feed message in a user's feed."),
  v.metadata({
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
  }),
)

export type InAppFeedItem = v.InferOutput<typeof InAppFeedItemSchema>

export const PageInfoSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['PageInfo'] }),
    ),
    after: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The cursor to fetch entries after.')),
    ),
    before: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The cursor to fetch entries before.')),
    ),
    page_size: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of items per page (defaults to 50).'),
    ),
  }),
  v.description('Pagination information for a list of resources.'),
  v.metadata({ examples: [{ __typename: 'PageInfo', after: null, before: null, page_size: 25 }] }),
)

export type PageInfo = v.InferOutput<typeof PageInfoSchema>

export const UserInAppFeedResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(InAppFeedItemSchema),
      v.description("The list of feed items in the user's feed."),
    ),
    meta: v.pipe(
      v.object({
        __typename: v.pipe(
          v.string(),
          v.description('The typename of the schema.'),
          v.metadata({ examples: ['FeedMetadata'] }),
        ),
        total_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The total number of feed items in the user's feed."),
          v.metadata({ examples: [100] }),
        ),
        unread_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The number of unread feed items in the user's feed."),
          v.metadata({ examples: [10] }),
        ),
        unseen_count: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The number of unseen feed items in the user's feed."),
          v.metadata({ examples: [5] }),
        ),
      }),
      v.description("The metadata for the user's feed."),
      v.metadata({
        examples: [
          { __typename: 'FeedMetadata', total_count: 100, unread_count: 10, unseen_count: 5 },
        ],
      }),
    ),
    page_info: PageInfoSchema,
    vars: v.pipe(v.any(), v.description('Additional variables for the feed item.')),
  }),
  v.description('A paginated list of feed items.'),
  v.metadata({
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
  }),
)

export type UserInAppFeedResponse = v.InferOutput<typeof UserInAppFeedResponseSchema>

export const ConditionSchema = v.pipe(
  v.object({
    argument: v.pipe(
      v.nullable(v.string()),
      v.description('The argument value to compare against in the condition.'),
      v.metadata({ examples: ['some_property'] }),
    ),
    operator: v.pipe(
      v.picklist([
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
      ]),
      v.description('The operator to use in the condition evaluation.'),
      v.metadata({ examples: ['equal_to'] }),
    ),
    variable: v.pipe(
      v.string(),
      v.description('The variable to be evaluated in the condition.'),
      v.metadata({ examples: ['recipient.property'] }),
    ),
  }),
  v.description('A condition to be evaluated.'),
  v.metadata({
    examples: [
      { argument: 'frog_genome', operator: 'contains', variable: 'specimen.dna_sequence' },
    ],
  }),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const PreferenceSetChannelTypeSettingSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ConditionSchema),
      v.description('A list of conditions to apply to a channel type.'),
    ),
  }),
  v.description(
    'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
  ),
  v.metadata({
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  }),
)

export type PreferenceSetChannelTypeSetting = v.InferOutput<
  typeof PreferenceSetChannelTypeSettingSchema
>

export const PreferenceSetChannelTypesSchema = v.pipe(
  v.partial(
    v.object({
      chat: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
      email: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
      http: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
      in_app_feed: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
      push: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
      sms: v.pipe(
        v.union([v.boolean(), PreferenceSetChannelTypeSettingSchema]),
        v.description('Whether the channel type is enabled for the preference set.'),
      ),
    }),
  ),
  v.description('Channel type preferences.'),
  v.metadata({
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
  }),
)

export type PreferenceSetChannelTypes = v.InferOutput<typeof PreferenceSetChannelTypesSchema>

export const PreferenceSetChannelSettingSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ConditionSchema),
      v.description('A list of conditions to apply to a specific channel.'),
    ),
  }),
  v.description(
    'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
  ),
  v.metadata({
    examples: [
      {
        conditions: [{ argument: 'US', operator: 'equal_to', variable: 'recipient.country_code' }],
      },
    ],
  }),
)

export type PreferenceSetChannelSetting = v.InferOutput<typeof PreferenceSetChannelSettingSchema>

export const PreferenceSetChannelsSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.union([v.boolean(), PreferenceSetChannelSettingSchema]),
      v.description(
        'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
      ),
    ),
  ),
  v.description('Channel preferences.'),
  v.metadata({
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
  }),
)

export type PreferenceSetChannels = v.InferOutput<typeof PreferenceSetChannelsSchema>

export const PreferenceSetWorkflowCategorySettingSchema = v.pipe(
  v.union([
    v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    v.pipe(
      v.partial(
        v.object({
          channel_types: v.pipe(
            v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel type and the values are the preference settings for that channel type.',
            ),
          ),
          channels: v.pipe(
            v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
            v.description(
              'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
            ),
          ),
          conditions: v.pipe(
            v.nullable(v.array(ConditionSchema)),
            v.description('A list of conditions to apply to a channel type.'),
          ),
        }),
      ),
      v.description(
        'The settings object for a workflow or category, where you can specify channel types or conditions.',
      ),
      v.metadata({
        examples: [
          {
            channel_types: { email: false },
            channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
            conditions: null,
          },
        ],
      }),
    ),
  ]),
  v.description('Workflow or category preferences within a preference set'),
  v.metadata({
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
      },
    ],
  }),
)

export type PreferenceSetWorkflowCategorySetting = v.InferOutput<
  typeof PreferenceSetWorkflowCategorySettingSchema
>

export const PreferenceSetCommercialSubscribedSettingSchema = v.pipe(
  v.object({
    conditions: v.pipe(
      v.array(ConditionSchema),
      v.description('A list of conditions to apply to the commercial subscribed preference.'),
    ),
  }),
  v.description(
    'A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply.',
  ),
  v.metadata({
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
  }),
)

export type PreferenceSetCommercialSubscribedSetting = v.InferOutput<
  typeof PreferenceSetCommercialSubscribedSettingSchema
>

export const PreferenceSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      __persistence_strategy__: v.pipe(
        v.picklist(['merge', 'replace']),
        v.description(
          "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
        ),
      ),
      categories: v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the category and the values are the preference settings for that category.',
            ),
            v.metadata({
              examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
            }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      ),
      channel_types: v.pipe(
        v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      ),
      channels: v.pipe(
        v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      ),
      commercial_subscribed: v.pipe(
        v.union([v.boolean(), PreferenceSetCommercialSubscribedSettingSchema, v.nullable(v.any())]),
        v.description(
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        ),
      ),
      workflows: v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            ),
            v.metadata({
              examples: [
                {
                  'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                  'welcome-sequence': true,
                },
              ],
            }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
      ),
    }),
  ),
  v.description('A request to set a preference set for a recipient.'),
  v.metadata({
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
  }),
)

export type PreferenceSetRequest = v.InferOutput<typeof PreferenceSetRequestSchema>

export const ChannelsForSlackProviderResponseSchema = v.pipe(
  v.object({
    next_cursor: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
      ),
    ),
    slack_channels: v.pipe(
      v.array(
        v.pipe(
          v.object({
            context_team_id: v.pipe(
              v.string(),
              v.description('The team ID that the Slack channel belongs to.'),
            ),
            id: v.pipe(v.string(), v.description('A Slack channel ID from the Slack provider.')),
            is_im: v.pipe(
              v.boolean(),
              v.description('Whether the Slack channel is an IM channel.'),
            ),
            is_private: v.pipe(v.boolean(), v.description('Whether the Slack channel is private.')),
            name: v.pipe(v.string(), v.description('Slack channel name.')),
          }),
          v.description('A Slack channel.'),
        ),
      ),
      v.description('List of Slack channels.'),
    ),
  }),
  v.description('The response from a Slack provider request, containing a list of channels.'),
  v.metadata({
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
  }),
)

export type ChannelsForSlackProviderResponse = v.InferOutput<
  typeof ChannelsForSlackProviderResponseSchema
>

export const AudienceMemberSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['AudienceMember'] }),
    ),
    added_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier for the tenant.'),
        v.metadata({ examples: ['acme_corp'] }),
      ),
    ),
    user: UserSchema,
    user_id: v.pipe(
      v.string(),
      v.description('The unique identifier of the user.'),
      v.metadata({ examples: ['user_123'] }),
    ),
  }),
  v.description('An audience member.'),
  v.metadata({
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
  }),
)

export type AudienceMember = v.InferOutput<typeof AudienceMemberSchema>

export const SubscriptionSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['Subscription'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
      v.metadata({ examples: ['2021-01-01T00:00:00Z'] }),
    ),
    object: ObjectSchema,
    properties: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The custom properties associated with the subscription relationship.'),
      ),
    ),
    recipient: RecipientSchema,
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
      v.metadata({ examples: ['2021-01-01T00:00:00Z'] }),
    ),
  }),
  v.description('A subscription object.'),
  v.metadata({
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
  }),
)

export type Subscription = v.InferOutput<typeof SubscriptionSchema>

export const RecipientReferenceSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.description('The ID of the user which is used as the reference for the recipient.'),
      v.metadata({ examples: ['user_123'] }),
    ),
    v.pipe(
      v.partial(
        v.object({
          collection: v.pipe(
            v.string(),
            v.description('The collection the recipient object belongs to.'),
            v.metadata({ examples: ['projects'] }),
          ),
          id: v.pipe(
            v.string(),
            v.description('An identifier for the recipient object.'),
            v.metadata({ examples: ['project_123'] }),
          ),
        }),
      ),
      v.description('A reference to a recipient object.'),
      v.metadata({ examples: [{ collection: 'projects', id: 'project_123' }] }),
    ),
  ]),
  v.description(
    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
  ),
  v.metadata({ examples: ['user_123'] }),
)

export type RecipientReference = v.InferOutput<typeof RecipientReferenceSchema>

export const PushChannelDataTokensOnlySchema = v.pipe(
  v.object({
    tokens: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('The device token to send the push notification to.')),
      ),
      v.description('A list of push channel tokens.'),
    ),
  }),
  v.description('Push channel data.'),
  v.metadata({ examples: [{ tokens: ['push_token_1', 'push_token_2'] }] }),
)

export type PushChannelDataTokensOnly = v.InferOutput<typeof PushChannelDataTokensOnlySchema>

export const PushChannelDataDevicesOnlySchema = v.pipe(
  v.object({
    devices: v.pipe(
      v.array(
        v.object({
          locale: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The locale of the object. Used for [message localization](/concepts/translations).',
              ),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
              ),
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description('The device token to send the push notification to.'),
          ),
        }),
      ),
      v.description(
        'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      ),
    ),
  }),
  v.description('Push channel data.'),
  v.metadata({
    examples: [
      { devices: [{ locale: 'en-US', timezone: 'America/Los_Angeles', token: 'push_token_1' }] },
    ],
  }),
)

export type PushChannelDataDevicesOnly = v.InferOutput<typeof PushChannelDataDevicesOnlySchema>

export const AWSSNSPushChannelDataTargetARNsOnlySchema = v.pipe(
  v.object({
    target_arns: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
          ),
        ),
      ),
      v.description(
        'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      ),
      v.metadata({
        examples: [
          [
            'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
          ],
        ],
      }),
    ),
  }),
  v.description('AWS SNS push channel data.'),
  v.metadata({
    examples: [
      {
        target_arns: [
          'arn:aws:sns:us-west-2:123456789012:endpoint/GCM/gcmpushapp/5e3e9847-3183-3f18-a7e8-671c3a57d4b3',
        ],
      },
    ],
  }),
)

export type AWSSNSPushChannelDataTargetARNsOnly = v.InferOutput<
  typeof AWSSNSPushChannelDataTargetARNsOnlySchema
>

export const AWSSNSPushChannelDataDevicesOnlySchema = v.pipe(
  v.object({
    devices: v.pipe(
      v.array(
        v.object({
          locale: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The locale of the object. Used for [message localization](/concepts/translations).',
              ),
            ),
          ),
          target_arn: v.pipe(
            v.string(),
            v.description(
              'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
              ),
            ),
          ),
        }),
      ),
      v.description(
        'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      ),
    ),
  }),
  v.description('AWS SNS push channel data.'),
  v.metadata({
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
  }),
)

export type AWSSNSPushChannelDataDevicesOnly = v.InferOutput<
  typeof AWSSNSPushChannelDataDevicesOnlySchema
>

export const OneSignalChannelDataPlayerIdsOnlySchema = v.pipe(
  v.object({
    player_ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('OneSignal player ID.'),
        ),
      ),
      v.description('A list of OneSignal player IDs.'),
      v.metadata({ examples: [['123e4567-e89b-12d3-a456-426614174000']] }),
    ),
  }),
  v.description('OneSignal channel data.'),
  v.metadata({ examples: [{ player_ids: ['123e4567-e89b-12d3-a456-426614174000'] }] }),
)

export type OneSignalChannelDataPlayerIdsOnly = v.InferOutput<
  typeof OneSignalChannelDataPlayerIdsOnlySchema
>

export const SlackTokenConnectionSchema = v.pipe(
  v.partial(
    v.object({
      access_token: v.pipe(
        v.nullable(v.string()),
        v.description('A Slack access token.'),
        v.metadata({ examples: ['xoxb-1234567890'] }),
      ),
      channel_id: v.pipe(
        v.nullable(v.string()),
        v.description('A Slack channel ID from the Slack provider.'),
        v.metadata({ examples: ['C01234567890'] }),
      ),
      channel_name: v.pipe(
        v.nullable(v.string()),
        v.description('Slack channel name.'),
        v.metadata({ examples: ['team-alerts'] }),
      ),
      knock_tenant_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
      user_id: v.pipe(
        v.nullable(v.string()),
        v.description('A Slack user ID from the Slack provider.'),
        v.metadata({ examples: ['U01234567890'] }),
      ),
    }),
  ),
  v.description('A Slack connection token.'),
  v.metadata({
    examples: [
      {
        access_token: 'xoxb-1234567890',
        channel_id: 'C01234567890',
        channel_name: 'team-alerts',
        knock_tenant_id: 'starfleet',
        user_id: 'U01234567890',
      },
    ],
  }),
)

export type SlackTokenConnection = v.InferOutput<typeof SlackTokenConnectionSchema>

export const SlackIncomingWebhookConnectionSchema = v.pipe(
  v.object({
    incoming_webhook: v.pipe(
      v.object({
        url: v.pipe(
          v.string(),
          v.description('The URL of the incoming webhook for a Slack connection.'),
          v.metadata({
            examples: ['https://hooks.slack.com/services/T01234567890/B01234567890/1234567890'],
          }),
        ),
      }),
      v.description('A Slack connection incoming webhook.'),
    ),
    knock_tenant_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
    ),
  }),
  v.description('A Slack connection incoming webhook.'),
  v.metadata({
    examples: [
      {
        incoming_webhook: {
          url: 'https://hooks.slack.com/services/T01234567890/B01234567890/1234567890',
        },
        knock_tenant_id: 'starfleet',
      },
    ],
  }),
)

export type SlackIncomingWebhookConnection = v.InferOutput<
  typeof SlackIncomingWebhookConnectionSchema
>

export const SlackChannelDataSchema = v.pipe(
  v.object({
    connections: v.pipe(
      v.array(
        v.pipe(
          v.union([SlackTokenConnectionSchema, SlackIncomingWebhookConnectionSchema]),
          v.description('A Slack connection, either an access token or an incoming webhook'),
        ),
      ),
      v.description('List of Slack channel connections.'),
    ),
    token: v.optional(
      v.pipe(
        v.nullable(
          v.object({
            access_token: v.pipe(
              v.nullable(v.string()),
              v.description('A Slack access token.'),
              v.metadata({ examples: ['xoxb-1234567890'] }),
            ),
          }),
        ),
        v.description('A Slack connection token.'),
        v.metadata({ examples: [{ access_token: 'xoxb-1234567890' }] }),
      ),
    ),
  }),
  v.description('Slack channel data.'),
  v.metadata({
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
  }),
)

export type SlackChannelData = v.InferOutput<typeof SlackChannelDataSchema>

export const MsTeamsTokenConnectionSchema = v.pipe(
  v.partial(
    v.object({
      knock_tenant_id: v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
      ms_teams_channel_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Microsoft Teams channel ID.'),
      ),
      ms_teams_team_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Microsoft Teams team ID.'),
      ),
      ms_teams_tenant_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Microsoft Teams tenant ID.'),
      ),
      ms_teams_user_id: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Microsoft Teams user ID.'),
      ),
    }),
  ),
  v.description('Microsoft Teams token connection.'),
  v.metadata({
    examples: [
      {
        knock_tenant_id: 'starfleet',
        ms_teams_channel_id: '123e4567-e89b-12d3-a456-426614174000',
        ms_teams_team_id: '123e4567-e89b-12d3-a456-426614174000',
        ms_teams_tenant_id: null,
        ms_teams_user_id: null,
      },
    ],
  }),
)

export type MsTeamsTokenConnection = v.InferOutput<typeof MsTeamsTokenConnectionSchema>

export const MsTeamsIncomingWebhookConnectionSchema = v.pipe(
  v.object({
    incoming_webhook: v.pipe(
      v.object({
        url: v.pipe(
          v.string(),
          v.description('Microsoft Teams incoming webhook URL.'),
          v.metadata({ examples: ['https://example.com/webhook'] }),
        ),
      }),
      v.description('Microsoft Teams incoming webhook.'),
    ),
    knock_tenant_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
    ),
  }),
  v.description('Microsoft Teams incoming webhook connection.'),
  v.metadata({
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  }),
)

export type MsTeamsIncomingWebhookConnection = v.InferOutput<
  typeof MsTeamsIncomingWebhookConnectionSchema
>

export const MsTeamsChannelDataSchema = v.pipe(
  v.object({
    connections: v.pipe(
      v.array(v.union([MsTeamsTokenConnectionSchema, MsTeamsIncomingWebhookConnectionSchema])),
      v.description('List of Microsoft Teams connections.'),
    ),
    ms_teams_tenant_id: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        v.description('Microsoft Teams tenant ID.'),
        v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
      ),
    ),
  }),
  v.description('Microsoft Teams channel data.'),
  v.metadata({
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
  }),
)

export type MsTeamsChannelData = v.InferOutput<typeof MsTeamsChannelDataSchema>

export const DiscordChannelConnectionSchema = v.pipe(
  v.object({
    channel_id: v.pipe(
      v.string(),
      v.description('Discord channel ID.'),
      v.metadata({ examples: ['123456789012345678'] }),
    ),
    knock_tenant_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
    ),
  }),
  v.description('Discord channel connection.'),
  v.metadata({ examples: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] }),
)

export type DiscordChannelConnection = v.InferOutput<typeof DiscordChannelConnectionSchema>

export const DiscordIncomingWebhookConnectionSchema = v.pipe(
  v.object({
    incoming_webhook: v.pipe(
      v.object({
        url: v.pipe(
          v.string(),
          v.description('Incoming webhook URL.'),
          v.metadata({ examples: ['https://example.com/webhook'] }),
        ),
      }),
      v.description('Discord incoming webhook object.'),
    ),
    knock_tenant_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
        ),
        v.metadata({ examples: ['starfleet'] }),
      ),
    ),
  }),
  v.description('Discord incoming webhook connection.'),
  v.metadata({
    examples: [
      { incoming_webhook: { url: 'https://example.com/webhook' }, knock_tenant_id: 'starfleet' },
    ],
  }),
)

export type DiscordIncomingWebhookConnection = v.InferOutput<
  typeof DiscordIncomingWebhookConnectionSchema
>

export const DiscordChannelDataSchema = v.pipe(
  v.object({
    connections: v.pipe(
      v.array(
        v.pipe(
          v.union([DiscordChannelConnectionSchema, DiscordIncomingWebhookConnectionSchema]),
          v.description(
            'Discord channel connection, either a channel connection or an incoming webhook connection.',
          ),
        ),
      ),
      v.description('List of Discord channel connections.'),
    ),
  }),
  v.description('Discord channel data.'),
  v.metadata({
    examples: [
      { connections: [{ channel_id: '123456789012345678', knock_tenant_id: 'starfleet' }] },
    ],
  }),
)

export type DiscordChannelData = v.InferOutput<typeof DiscordChannelDataSchema>

export const InlineChannelDataRequestSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.union([
        PushChannelDataTokensOnlySchema,
        PushChannelDataDevicesOnlySchema,
        AWSSNSPushChannelDataTargetARNsOnlySchema,
        AWSSNSPushChannelDataDevicesOnlySchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ]),
      v.description('Channel data for a given channel type.'),
    ),
  ),
  v.description('A request to set channel data for a type of channel inline.'),
  v.metadata({
    examples: [{ '97c5837d-c65c-4d54-aa39-080eeb81c69d': { tokens: ['push_token_xxx'] } }],
  }),
)

export type InlineChannelDataRequest = v.InferOutput<typeof InlineChannelDataRequestSchema>

export const InlinePreferenceSetRequestSchema = v.pipe(
  v.record(v.string(), PreferenceSetRequestSchema),
  v.description(
    'Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them.',
  ),
  v.metadata({
    examples: [
      {
        default: {
          categories: { transactional: { channel_types: { email: false } } },
          channel_types: { email: true },
        },
      },
    ],
  }),
)

export type InlinePreferenceSetRequest = v.InferOutput<typeof InlinePreferenceSetRequestSchema>

export const TenantRequestSchema = v.pipe(
  v.looseObject({
    channel_data: v.optional(
      v.pipe(
        v.union([v.nullable(v.any()), InlineChannelDataRequestSchema]),
        v.description('The channel data for the tenant.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier for the tenant.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional name for the tenant.')),
    ),
    preferences: v.optional(
      v.pipe(
        v.union([v.nullable(v.any()), InlinePreferenceSetRequestSchema]),
        v.description('The preferences for the tenant.'),
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.partial(
          v.object({
            branding: v.pipe(
              v.partial(
                v.object({
                  dark_icon_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                    ),
                  ),
                  dark_logo_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                    ),
                  ),
                  dark_primary_color: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                    ),
                  ),
                  dark_primary_color_contrast: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                    ),
                  ),
                  icon_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    ),
                  ),
                  logo_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    ),
                  ),
                  primary_color: v.pipe(
                    v.nullable(v.string()),
                    v.description('The primary color for the tenant, provided as a hex value.'),
                  ),
                  primary_color_contrast: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The primary color contrast for the tenant, provided as a hex value.',
                    ),
                  ),
                }),
              ),
              v.description('The branding for the tenant.'),
            ),
            preference_set: v.pipe(
              v.union([v.nullable(v.any()), PreferenceSetRequestSchema]),
              v.description(
                'The preference set for the tenant. Used to override the default preference set.',
              ),
            ),
          }),
        ),
        v.description('The settings for the tenant. Includes branding and preference set.'),
      ),
    ),
  }),
  v.description(
    'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  ),
  v.metadata({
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
  }),
)

export type TenantRequest = v.InferOutput<typeof TenantRequestSchema>

export const InlineTenantRequestSchema = v.pipe(
  v.union([
    v.pipe(v.string(), v.description('The unique identifier for the tenant.')),
    TenantRequestSchema,
  ]),
  v.description('An request to set a tenant inline.'),
  v.metadata({ examples: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] }),
)

export type InlineTenantRequest = v.InferOutput<typeof InlineTenantRequestSchema>

export const ScheduleRepeatRuleSchema = v.pipe(
  v.object({
    __typename: v.optional(
      v.pipe(
        v.string(),
        v.description('The typename of the schema.'),
        v.metadata({ examples: ['ScheduleRepeat'] }),
      ),
    ),
    day_of_month: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The day of the month to repeat the schedule.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    days: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.pipe(
              v.picklist(['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']),
              v.description('An identifier for a day of the week.'),
            ),
          ),
        ),
        v.description('The days of the week to repeat the schedule.'),
        v.metadata({ examples: [['mon', 'tue', 'wed', 'thu', 'fri']] }),
      ),
    ),
    frequency: v.pipe(
      v.picklist(['daily', 'weekly', 'monthly', 'hourly']),
      v.description('The frequency of the schedule.'),
      v.metadata({ examples: ['daily'] }),
    ),
    hours: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The hour of the day to repeat the schedule.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    interval: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1),
      v.description('The interval of the schedule.'),
      v.metadata({ examples: [1] }),
    ),
    minutes: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The minute of the hour to repeat the schedule.'),
        v.metadata({ examples: [0] }),
      ),
    ),
  }),
  v.description('The repeat rule for the schedule.'),
  v.metadata({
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
  }),
)

export type ScheduleRepeatRule = v.InferOutput<typeof ScheduleRepeatRuleSchema>

export const ScheduleSchema = v.pipe(
  v.object({
    __typename: v.optional(
      v.pipe(
        v.string(),
        v.description('The typename of the schema.'),
        v.metadata({ examples: ['Schedule'] }),
      ),
    ),
    actor: v.optional(
      v.pipe(
        v.union([RecipientSchema, v.nullable(v.any())]),
        v.description(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the schedule.'),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
    ),
    last_occurrence_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The last occurrence of the schedule.'),
      ),
    ),
    next_occurrence_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The next occurrence of the schedule.'),
      ),
    ),
    recipient: RecipientSchema,
    repeats: v.pipe(
      v.array(ScheduleRepeatRuleSchema),
      v.description('The repeat rule for the schedule.'),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
    ),
    workflow: v.pipe(v.string(), v.description('The workflow the schedule is applied to.')),
  }),
  v.description('A schedule represents a recurring workflow execution.'),
  v.metadata({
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
  }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const SchedulesResponseSchema = v.pipe(
  v.array(ScheduleSchema),
  v.description('A list of schedules.'),
  v.metadata({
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
  }),
)

export type SchedulesResponse = v.InferOutput<typeof SchedulesResponseSchema>

export const PreferenceSetSchema = v.pipe(
  v.object({
    categories: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the category and the values are the preference settings for that category.',
            ),
            v.metadata({ examples: [{ marketing: { channel_types: { email: false } } }] }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      ),
    ),
    channel_types: v.optional(
      v.pipe(
        v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      ),
    ),
    channels: v.optional(
      v.pipe(
        v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      ),
    ),
    commercial_subscribed: v.optional(
      v.pipe(
        v.union([v.boolean(), PreferenceSetCommercialSubscribedSettingSchema, v.nullable(v.any())]),
        v.description(
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique identifier for the preference set.'),
      v.metadata({ examples: ['default'] }),
    ),
    workflows: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            ),
            v.metadata({ examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }] }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
      ),
    ),
  }),
  v.description(
    'A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets.',
  ),
  v.metadata({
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
  }),
)

export type PreferenceSet = v.InferOutput<typeof PreferenceSetSchema>

export const TenantSchema = v.pipe(
  v.looseObject({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['Tenant'] }),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier for the tenant.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional name for the tenant.')),
    ),
    settings: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              branding: v.pipe(
                v.nullable(
                  v.partial(
                    v.object({
                      dark_icon_url: v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
                        ),
                        v.metadata({
                          examples: ['https://example.com/trex_silhouette_icon_dark.png'],
                        }),
                      ),
                      dark_logo_url: v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
                        ),
                        v.metadata({
                          examples: ['https://example.com/amber_fossil_logo_dark.png'],
                        }),
                      ),
                      dark_primary_color: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
                        ),
                        v.metadata({ examples: ['#FFFFFF'] }),
                      ),
                      dark_primary_color_contrast: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
                        ),
                        v.metadata({ examples: ['#000000'] }),
                      ),
                      icon_url: v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                        ),
                        v.metadata({ examples: ['https://example.com/trex_silhouette_icon.png'] }),
                      ),
                      logo_url: v.pipe(
                        v.nullable(v.pipe(v.string(), v.url())),
                        v.description(
                          'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                        ),
                        v.metadata({ examples: ['https://example.com/amber_fossil_logo.png'] }),
                      ),
                      primary_color: v.pipe(
                        v.nullable(v.string()),
                        v.description('The primary color for the tenant, provided as a hex value.'),
                        v.metadata({ examples: ['#DF1A22'] }),
                      ),
                      primary_color_contrast: v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'The primary color contrast for the tenant, provided as a hex value.',
                        ),
                        v.metadata({ examples: ['#FFDE00'] }),
                      ),
                    }),
                  ),
                ),
                v.description('The branding for the tenant.'),
              ),
              preference_set: v.pipe(
                v.union([PreferenceSetSchema, v.nullable(v.any())]),
                v.description(
                  'The preference set for the tenant. Used to override the default preference set.',
                ),
              ),
            }),
          ),
        ),
        v.description('The settings for the tenant. Includes branding and preference set.'),
      ),
    ),
  }),
  v.description('A tenant entity.'),
  v.metadata({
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
  }),
)

export type Tenant = v.InferOutput<typeof TenantSchema>

export const ListUserPreferenceSetsResponseSchema = v.pipe(
  v.array(PreferenceSetSchema),
  v.description('A list of preference sets for the user.'),
  v.metadata({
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
)

export type ListUserPreferenceSetsResponse = v.InferOutput<
  typeof ListUserPreferenceSetsResponseSchema
>

export const PreferenceCenterSignedUrlResponseSchema = v.pipe(
  v.object({
    token: v.pipe(
      v.string(),
      v.description(
        'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
      ),
      v.metadata({ examples: ['eyJhbGciOiJIUzI1NiJ9...'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The full URL to the preference center for the user.'),
      v.metadata({ examples: ['https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...'] }),
    ),
  }),
  v.description('A signed preference center URL and token for a user.'),
  v.metadata({
    examples: [
      { token: 'eyJhbGciOiJIUzI1NiJ9...', url: 'https://p.knock.app/p/eyJhbGciOiJIUzI1NiJ9...' },
    ],
  }),
)

export type PreferenceCenterSignedUrlResponse = v.InferOutput<
  typeof PreferenceCenterSignedUrlResponseSchema
>

export const CancelWorkflowRequestSchema = v.pipe(
  v.object({
    cancellation_key: v.pipe(
      v.string(),
      v.description(
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      ),
    ),
    recipients: v.optional(
      v.pipe(
        v.nullable(v.array(RecipientReferenceSchema)),
        v.description(
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        ),
      ),
    ),
  }),
  v.description(
    'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  ),
  v.metadata({ examples: [{ cancellation_key: 'cancel-workflow-123', recipients: ['jhammond'] }] }),
)

export type CancelWorkflowRequest = v.InferOutput<typeof CancelWorkflowRequestSchema>

export const GuidesResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(
      v.array(
        v.partial(
          v.object({
            __typename: v.pipe(v.string(), v.description('The typename of the schema.')),
            activation_url_patterns: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    directive: v.pipe(
                      v.string(),
                      v.description("The directive for the URL pattern ('allow' or 'block')"),
                    ),
                    pathname: v.pipe(
                      v.string(),
                      v.description('The pathname pattern to match (supports wildcards like /*)'),
                    ),
                    search: v.pipe(v.string(), v.description('The search query params to match')),
                  }),
                ),
              ),
              v.description(
                "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
              ),
            ),
            activation_url_rules: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    argument: v.pipe(v.string(), v.description('The value to compare against')),
                    directive: v.pipe(
                      v.string(),
                      v.description("The directive for the URL rule ('allow' or 'block')"),
                    ),
                    operator: v.pipe(
                      v.string(),
                      v.description("The comparison operator ('contains' or 'equal_to')"),
                    ),
                    variable: v.pipe(
                      v.string(),
                      v.description("The variable to evaluate ('pathname')"),
                    ),
                  }),
                ),
              ),
              v.description(
                "A list of URL rules to evaluate user's current location to activate the guide, if matched",
              ),
            ),
            active: v.pipe(v.boolean(), v.description('Whether the guide is active.')),
            bypass_global_group_limit: v.boolean(),
            channel_id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            dashboard_url: v.pipe(
              v.string(),
              v.description('URL to this guide in the Knock dashboard'),
            ),
            id: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
              v.description('The unique identifier for the guide.'),
            ),
            inserted_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            key: v.pipe(v.string(), v.description('The key of the guide.')),
            semver: v.string(),
            steps: v.array(
              v.partial(
                v.object({
                  content: v.any(),
                  message: v.partial(
                    v.object({
                      archived_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      id: v.nullable(v.string()),
                      interacted_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      link_clicked_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      read_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      seen_at: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                    }),
                  ),
                  ref: v.string(),
                  schema_key: v.string(),
                  schema_semver: v.string(),
                  schema_variant_key: v.string(),
                }),
              ),
            ),
            type: v.pipe(v.string(), v.description('The type of the guide.')),
            updated_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
      v.description('A list of guides.'),
    ),
    guide_group_display_logs: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('A map of guide group keys to their last display timestamps.'),
    ),
    guide_groups: v.pipe(
      v.array(
        v.partial(
          v.object({
            __typename: v.string(),
            display_interval: v.pipe(v.number(), v.integer()),
            display_sequence: v.array(v.string()),
            inserted_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            key: v.string(),
            updated_at: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
      v.description('A list of guide groups with their display sequences and intervals.'),
    ),
    ineligible_guides: v.pipe(
      v.array(
        v.object({
          key: v.pipe(v.string(), v.description("The guide's key identifier")),
          message: v.pipe(v.string(), v.description('Human-readable explanation of ineligibility')),
          reason: v.pipe(
            v.picklist([
              'guide_not_active',
              'marked_as_archived',
              'target_conditions_not_met',
              'not_in_target_audience',
            ]),
            v.description('Reason code for ineligibility'),
          ),
        }),
      ),
      v.description('Markers for guides the user is not eligible to see.'),
    ),
  }),
  v.description('A response for a list of guides.'),
  v.metadata({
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
  }),
)

export type GuidesResponse = v.InferOutput<typeof GuidesResponseSchema>

export const InlineIdentifyUserRequestSchema = v.pipe(
  v.looseObject({
    avatar: v.optional(
      v.pipe(v.nullable(v.string()), v.description('A URL for the avatar of the user.')),
    ),
    channel_data: v.optional(
      v.pipe(
        v.nullable(InlineChannelDataRequestSchema),
        v.description(
          "Channel-specific information that's needed to deliver a notification to an end provider.",
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The creation date of the user from your system.'),
      ),
    ),
    email: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The primary email address for the user.')),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier of the user.')),
    locale: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The locale of the user. Used for [message localization](/concepts/translations).',
        ),
      ),
    ),
    name: v.optional(v.pipe(v.nullable(v.string()), v.description('Display name of the user.'))),
    phone_number: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        ),
      ),
    ),
    preferences: v.optional(
      v.pipe(
        v.nullable(InlinePreferenceSetRequestSchema),
        v.description('A set of preferences for the user.'),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      ),
    ),
  }),
  v.description(
    "A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified.",
  ),
  v.metadata({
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
  }),
)

export type InlineIdentifyUserRequest = v.InferOutput<typeof InlineIdentifyUserRequestSchema>

export const MessageSmsContentSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageSmsContent'] }),
    ),
    body: v.pipe(v.string(), v.description('The content body of the SMS message.')),
    to: v.pipe(v.string(), v.description('The phone number the SMS was sent to.')),
  }),
  v.description('The content of an SMS message.'),
  v.metadata({
    examples: [
      {
        __typename: 'MessageSmsContent',
        body: 'ALERT: Security systems offline in Sector B. Evacuate immediately. Proceed to emergency bunker. DO NOT attempt to approach the paddocks. Response team dispatched.',
        to: '+15553982647',
      },
    ],
  }),
)

export type MessageSmsContent = v.InferOutput<typeof MessageSmsContentSchema>

export const PreferenceSetRequestCategoriesSchema = v.pipe(
  v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
  v.description(
    'An object where the key is the category and the values are the preference settings for that category.',
  ),
  v.metadata({
    examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
  }),
)

export type PreferenceSetRequestCategories = v.InferOutput<
  typeof PreferenceSetRequestCategoriesSchema
>

export const PreferenceSetWorkflowCategorySettingObjectSchema = v.pipe(
  v.partial(
    v.object({
      channel_types: v.pipe(
        v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      ),
      channels: v.pipe(
        v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      ),
      conditions: v.pipe(
        v.nullable(v.array(ConditionSchema)),
        v.description('A list of conditions to apply to a channel type.'),
      ),
    }),
  ),
  v.description(
    'The settings object for a workflow or category, where you can specify channel types or conditions.',
  ),
  v.metadata({
    examples: [
      {
        channel_types: { email: false },
        channels: { 'aef6e715-df82-4ab6-b61e-b743e249f7b6': true },
        conditions: null,
      },
    ],
  }),
)

export type PreferenceSetWorkflowCategorySettingObject = v.InferOutput<
  typeof PreferenceSetWorkflowCategorySettingObjectSchema
>

export const InlineIdentifyObjectRequestSchema = v.pipe(
  v.looseObject({
    channel_data: v.optional(
      v.pipe(
        v.union([InlineChannelDataRequestSchema, v.nullable(v.any())]),
        v.description(
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
        ),
      ),
    ),
    collection: v.pipe(v.string(), v.description('The collection this object belongs to.')),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the resource was created.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional name for the object.')),
    ),
    preferences: v.optional(
      v.pipe(
        v.union([InlinePreferenceSetRequestSchema, v.nullable(v.any())]),
        v.description('An optional set of [preferences](/concepts/preferences) for the object.'),
      ),
    ),
  }),
  v.description('A custom [Object](/concepts/objects) entity which belongs to a collection.'),
  v.metadata({ examples: [{ collection: 'projects', id: 'project_1', name: 'My project' }] }),
)

export type InlineIdentifyObjectRequest = v.InferOutput<typeof InlineIdentifyObjectRequestSchema>

export const TeamsForMsTeamsProviderResponseSchema = v.pipe(
  v.object({
    ms_teams_teams: v.pipe(
      v.array(
        v.object({
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Microsoft Teams team description.')),
          ),
          displayName: v.pipe(v.string(), v.description('Microsoft Teams team display name.')),
          id: v.pipe(v.string(), v.description('Microsoft Teams team ID.')),
        }),
      ),
      v.description('List of Microsoft Teams teams.'),
    ),
    skip_token: v.pipe(
      v.nullable(v.string()),
      v.description(
        '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
      ),
    ),
  }),
  v.description(
    'The response from a Microsoft Teams provider request, containing a list of teams.',
  ),
  v.metadata({
    examples: [
      {
        ms_teams_teams: [{ displayName: 'Engineering Team', id: 'team-id-1' }],
        skip_token: 'token-for-next-page',
      },
    ],
  }),
)

export type TeamsForMsTeamsProviderResponse = v.InferOutput<
  typeof TeamsForMsTeamsProviderResponseSchema
>

export const SlackChannelDataTokenObjectSchema = v.pipe(
  v.nullable(
    v.object({
      access_token: v.pipe(
        v.nullable(v.string()),
        v.description('A Slack access token.'),
        v.metadata({ examples: ['xoxb-1234567890'] }),
      ),
    }),
  ),
  v.description('A Slack connection token.'),
  v.metadata({ examples: [{ access_token: 'xoxb-1234567890' }] }),
)

export type SlackChannelDataTokenObject = v.InferOutput<typeof SlackChannelDataTokenObjectSchema>

export const PreferenceCenterConfigRowSchema = v.pipe(
  v.object({
    channel_types: v.optional(
      v.pipe(
        v.nullable(
          v.array(
            v.picklist([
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
        ),
        v.description(
          'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
        ),
        v.metadata({ examples: [['email', 'sms']] }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('A description shown below the preference row name.'),
        v.metadata({ examples: ['Opt out of receiving comment and reply notifications'] }),
      ),
    ),
    identifier: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
        ),
        v.metadata({ examples: ['new-project-mentions'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The display name of the preference row.'),
      v.metadata({ examples: ['Comments and replies'] }),
    ),
    type: v.pipe(
      v.picklist(['workflow', 'channel', 'category', 'channel_types', 'commercial_subscribed']),
      v.description(
        'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
      ),
    ),
  }),
  v.description('A preference row in the preference center configuration.'),
  v.metadata({
    examples: [
      {
        channel_types: [],
        description: 'Opt out of receiving comment and reply notifications',
        identifier: 'comments',
        name: 'Comments and replies',
        type: 'category',
      },
    ],
  }),
)

export type PreferenceCenterConfigRow = v.InferOutput<typeof PreferenceCenterConfigRowSchema>

export const PreferenceCenterConfigDataSchema = v.pipe(
  v.object({
    body: v.pipe(
      v.string(),
      v.description('The body text displayed below the title.'),
      v.metadata({ examples: ['Choose which notifications you want to receive.'] }),
    ),
    rows: v.pipe(
      v.array(PreferenceCenterConfigRowSchema),
      v.description('An ordered list of rows to display in the preference center.'),
    ),
    show_account_name: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the account name should be displayed in the preference center.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The title displayed at the top of the preference center.'),
      v.metadata({ examples: ['Notification preferences'] }),
    ),
  }),
  v.description('The preference center configuration data containing the rows to display.'),
  v.metadata({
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
  }),
)

export type PreferenceCenterConfigData = v.InferOutput<typeof PreferenceCenterConfigDataSchema>

export const BulkIdentifyUsersRequestSchema = v.pipe(
  v.object({
    users: v.pipe(v.array(InlineIdentifyUserRequestSchema), v.description('A list of users.')),
  }),
  v.description('A request to identify a list of users.'),
  v.metadata({
    examples: [
      {
        users: [
          { email: 'jane@ingen.net', id: 'user_1', name: 'Jane Doe', timezone: 'America/New_York' },
        ],
      },
    ],
  }),
)

export type BulkIdentifyUsersRequest = v.InferOutput<typeof BulkIdentifyUsersRequestSchema>

export const MergeUserRequestSchema = v.pipe(
  v.object({ from_user_id: v.pipe(v.string(), v.description('The user ID to merge from.')) }),
  v.description('A set of parameters to merge one user into another.'),
  v.metadata({ examples: [{ from_user_id: 'user_1' }] }),
)

export type MergeUserRequest = v.InferOutput<typeof MergeUserRequestSchema>

export const RecipientRequestSchema = v.pipe(
  v.union([
    v.pipe(
      v.string(),
      v.description('The ID of the user which is used as the reference for the recipient.'),
      v.metadata({ examples: ['user_123'] }),
    ),
    InlineIdentifyUserRequestSchema,
    InlineIdentifyObjectRequestSchema,
  ]),
  v.description(
    'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
  ),
  v.metadata({ examples: [{ id: 'user_1' }] }),
)

export type RecipientRequest = v.InferOutput<typeof RecipientRequestSchema>

export const CreateSchedulesRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientRequestSchema, v.nullable(v.any())]),
        v.description(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
      ),
    ),
    ending_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The ending date and time for the schedule.'),
      ),
    ),
    recipients: v.pipe(
      v.array(RecipientRequestSchema),
      v.description(
        'The recipients to set the schedule for. Limited to 100 recipients per request.',
      ),
    ),
    repeats: v.optional(
      v.pipe(v.array(ScheduleRepeatRuleSchema), v.description('The repeat rule for the schedule.')),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The starting date and time for the schedule.'),
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.union([InlineTenantRequestSchema, v.nullable(v.any())]),
        v.description(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
      ),
    ),
    workflow: v.pipe(v.string(), v.description('The key of the workflow.')),
  }),
  v.description('A request to create a schedule.'),
  v.metadata({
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
  }),
)

export type CreateSchedulesRequest = v.InferOutput<typeof CreateSchedulesRequestSchema>

export const MessageEventSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageEvent'] }),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'The data associated with the message event. Only present for some event types.',
        ),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the message event.'),
      v.metadata({ examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the event was created.'),
      v.metadata({ examples: ['2021-01-01T00:00:00Z'] }),
    ),
    recipient: RecipientReferenceSchema,
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('The type of event that occurred.'),
      v.metadata({ examples: ['message.sent'] }),
    ),
  }),
  v.description(
    'A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes.',
  ),
  v.metadata({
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
  }),
)

export type MessageEvent = v.InferOutput<typeof MessageEventSchema>

export const BulkUpsertSubscriptionsRequestSchema = v.pipe(
  v.object({
    subscriptions: v.pipe(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
            properties: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  'The custom properties associated with the subscription relationship.',
                ),
              ),
            ),
            recipients: v.pipe(
              v.array(RecipientRequestSchema),
              v.description(
                'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              ),
            ),
          }),
          v.description(
            'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
          ),
        ),
      ),
      v.description('A nested list of subscriptions.'),
    ),
  }),
  v.description(
    'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  ),
  v.metadata({
    examples: [
      { subscriptions: [{ id: 'project-1', properties: null, recipients: [{ id: 'user_1' }] }] },
    ],
  }),
)

export type BulkUpsertSubscriptionsRequest = v.InferOutput<
  typeof BulkUpsertSubscriptionsRequestSchema
>

export const MessageInteractedRequestSchema = v.pipe(
  v.partial(
    v.object({
      metadata: v.pipe(
        v.any(),
        v.description('Metadata about the interaction.'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    }),
  ),
  v.description('A request to mark a message as interacted with.'),
  v.metadata({ examples: [{ metadata: { key: 'value' } }] }),
)

export type MessageInteractedRequest = v.InferOutput<typeof MessageInteractedRequestSchema>

export const ListUsersResponseSchema = v.pipe(
  v.partial(
    v.object({
      entries: v.pipe(v.array(UserSchema), v.description('A list of users.')),
      page_info: PageInfoSchema,
    }),
  ),
  v.description('A paginated list of users.'),
  v.metadata({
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
  }),
)

export type ListUsersResponse = v.InferOutput<typeof ListUsersResponseSchema>

export const PreferenceSetCategoriesSchema = v.pipe(
  v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
  v.description(
    'An object where the key is the category and the values are the preference settings for that category.',
  ),
  v.metadata({ examples: [{ marketing: { channel_types: { email: false } } }] }),
)

export type PreferenceSetCategories = v.InferOutput<typeof PreferenceSetCategoriesSchema>

export const MessageSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['Message'] }),
    ),
    actors: v.optional(
      v.pipe(
        v.array(RecipientReferenceSchema),
        v.description(
          'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
        ),
      ),
    ),
    archived_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was archived.'),
      ),
    ),
    channel: v.optional(
      v.pipe(
        v.object({
          created_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp of when the channel was created.'),
          ),
          id: v.pipe(v.string(), v.description('The unique identifier for the channel.')),
          key: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'Unique identifier for the channel within a project (immutable once created).',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('The human-readable name of the channel.'),
            ),
          ),
          provider: v.pipe(
            v.string(),
            v.description('The ID of the provider that this channel uses to deliver messages.'),
          ),
          type: v.pipe(
            v.picklist([
              'email',
              'in_app',
              'in_app_feed',
              'in_app_guide',
              'sms',
              'push',
              'chat',
              'http',
            ]),
            v.description('The type of channel, determining what kind of messages it can send.'),
          ),
          updated_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The timestamp of when the channel was last updated.'),
          ),
        }),
        v.description('A configured channel, which is a way to route messages to a provider.'),
        v.metadata({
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
        }),
      ),
    ),
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Deprecated, use channel.id instead.'),
      v.metadata({ deprecated: true }),
    ),
    clicked_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was clicked.'),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
        ),
      ),
    ),
    engagement_statuses: v.pipe(
      v.array(
        v.pipe(
          v.picklist(['seen', 'read', 'interacted', 'link_clicked', 'archived']),
          v.description(
            'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
          ),
        ),
      ),
      v.description('A list of engagement statuses.'),
      v.metadata({ examples: [['read', 'seen']] }),
    ),
    id: v.pipe(v.string(), v.description('The unique identifier for the message.')),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
    ),
    interacted_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was interacted with.'),
      ),
    ),
    link_clicked_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when a link in the message was clicked.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The metadata associated with the message.'),
        v.metadata({ examples: [{ external_id: '123e4567-e89b-12d3-a456-426614174000' }] }),
      ),
    ),
    read_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was read.'),
      ),
    ),
    recipient: RecipientReferenceSchema,
    recipient_snapshot: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              channel_id: v.pipe(
                v.nullable(v.string()),
                v.description('The chat channel the message was delivered to (chat channels)'),
              ),
              email: v.pipe(
                v.nullable(v.string()),
                v.description('The email address the message was delivered to (email channels)'),
              ),
              name: v.pipe(
                v.nullable(v.string()),
                v.description('The recipient name at send time (email channels)'),
              ),
              user_id: v.pipe(
                v.nullable(v.string()),
                v.description('The chat user the message was direct-messaged to (chat channels)'),
              ),
              via_incoming_webhook: v.pipe(
                v.nullable(v.boolean()),
                v.description('Whether the chat message was delivered via an incoming webhook'),
              ),
            }),
          ),
        ),
        v.description(
          'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
        ),
      ),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was scheduled to be sent.'),
      ),
    ),
    seen_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the message was seen.'),
      ),
    ),
    source: v.pipe(
      v.object({
        __typename: v.pipe(v.string(), v.metadata({ examples: ['NotificationSource'] })),
        branch_path: v.optional(
          v.pipe(
            v.nullable(
              v.array(
                v.object({
                  branch_id: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                      ),
                    ),
                    v.description('The ID of the branch taken.'),
                  ),
                  step_ref: v.pipe(
                    v.string(),
                    v.description('The reference of the branching step.'),
                  ),
                  step_type: v.pipe(v.string(), v.description('The type of the branching step.')),
                }),
              ),
            ),
            v.description(
              'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
            ),
          ),
        ),
        categories: v.pipe(
          v.array(v.string()),
          v.description('The categories associated with the message.'),
        ),
        key: v.pipe(
          v.string(),
          v.description('The key of the workflow or guide that triggered the message.'),
        ),
        step_ref: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The step reference for the step in the workflow that generated the message.',
            ),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['broadcast', 'workflow', 'guide']),
            v.description(
              'Whether this message was generated from a workflow, broadcast, or guide.',
            ),
          ),
        ),
        version_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description(
            'The ID of the version of the workflow or guide that triggered the message.',
          ),
        ),
        workflow_recipient_run_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
            ),
          ),
        ),
        workflow_run_id: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                ),
              ),
            ),
            v.description(
              'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
            ),
          ),
        ),
      }),
      v.description('The workflow or guide that triggered the message.'),
      v.metadata({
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
    ),
    status: v.pipe(
      v.picklist([
        'queued',
        'sent',
        'delivered',
        'delivery_attempted',
        'undelivered',
        'not_sent',
        'bounced',
      ]),
      v.description('The message delivery status.'),
      v.metadata({ examples: ['sent'] }),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
        ),
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
    ),
    workflow: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The key of the workflow that generated the message.'),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  v.description(
    'Represents a single message that was generated by a workflow for a given channel.',
  ),
  v.metadata({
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
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ListMessagesResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(MessageSchema), v.description('A list of messages.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of messages.'),
  v.metadata({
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
  }),
)

export type ListMessagesResponse = v.InferOutput<typeof ListMessagesResponseSchema>

export const WorkflowRecipientRunTriggerSourceSchema = v.pipe(
  v.object({
    audience_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The key of the audience that triggered the workflow.'),
      ),
    ),
    cancellation_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The cancellation key provided when the workflow was triggered via the API.'),
      ),
    ),
    schedule_id: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the schedule that triggered the workflow.'),
      ),
    ),
    type: v.pipe(
      v.picklist([
        'api',
        'audience',
        'schedule',
        'broadcast',
        'workflow_step',
        'integration',
        'rehearsal',
      ]),
      v.description(
        'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
      ),
    ),
  }),
  v.description('Describes how the workflow was triggered.'),
  v.metadata({ examples: [{ cancellation_key: 'comment-123-user-456', type: 'api' }] }),
)

export type WorkflowRecipientRunTriggerSource = v.InferOutput<
  typeof WorkflowRecipientRunTriggerSourceSchema
>

export const GuideArchivedRequestSchema = v.pipe(
  v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the channel.'),
    ),
    guide_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the guide.'),
    ),
    guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
    guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
    is_final: v.optional(v.pipe(v.boolean(), v.description('Whether the guide is final.'))),
    tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
    unthrottled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
        ),
      ),
    ),
  }),
  v.description('A request to mark a guide as archived.'),
  v.metadata({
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
  }),
)

export type GuideArchivedRequest = v.InferOutput<typeof GuideArchivedRequestSchema>

export const MessageEmailContentSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageEmailContent'] }),
    ),
    bcc: v.optional(v.pipe(v.nullable(v.string()), v.description('The BCC email addresses.'))),
    cc: v.optional(v.pipe(v.nullable(v.string()), v.description('The CC email addresses.'))),
    from: v.pipe(v.string(), v.description("The sender's email address.")),
    html_body: v.pipe(v.string(), v.description('The HTML body of the email message.')),
    reply_to: v.optional(
      v.pipe(v.nullable(v.string()), v.description('The reply-to email address.')),
    ),
    subject_line: v.pipe(v.string(), v.description('The subject line of the email message.')),
    text_body: v.pipe(v.string(), v.description('The text body of the email message.')),
    to: v.pipe(v.string(), v.description("The recipient's email address.")),
  }),
  v.description('The content of an email message.'),
  v.metadata({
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
  }),
)

export type MessageEmailContent = v.InferOutput<typeof MessageEmailContentSchema>

export const MessagePushContentSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessagePushContent'] }),
    ),
    body: v.pipe(v.string(), v.description('The content body of the push notification.')),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('Additional data payload for the push notification.'),
      ),
    ),
    title: v.pipe(v.string(), v.description('The title of the push notification.')),
    token: v.pipe(v.string(), v.description('The device token to send the push notification to.')),
  }),
  v.description('Push channel data.'),
  v.metadata({
    examples: [
      {
        __typename: 'MessagePushContent',
        body: 'Multiple assets out of containment in Sector 5. Take shelter immediately!',
        data: { asset_type: 'carnivore', severity: 'high' },
        title: 'URGENT: Asset Containment Alert',
        token: 'ingen-security-1234567890',
      },
    ],
  }),
)

export type MessagePushContent = v.InferOutput<typeof MessagePushContentSchema>

export const BlockSchema = v.pipe(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('The actual content of the block.'),
      v.metadata({ examples: ['Hello, world!'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the block for identification.'),
      v.metadata({ examples: ['greeting'] }),
    ),
    type: v.pipe(
      v.picklist(['text', 'markdown']),
      v.description('The type of block in a message in a chat (text or markdown).'),
      v.metadata({ examples: ['text'] }),
    ),
  }),
  v.description('A block in a message in a chat.'),
  v.metadata({ examples: [{ content: 'Hello, world!', name: 'greeting', type: 'text' }] }),
)

export type Block = v.InferOutput<typeof BlockSchema>

export const MessageChatContentSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageChatContent'] }),
    ),
    connection: v.pipe(
      v.any(),
      v.description('The channel data connection from the recipient to the underlying provider.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('Additional metadata associated with the chat message.'),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    template: v.pipe(
      v.partial(
        v.object({
          blocks: v.pipe(
            v.nullable(v.array(BlockSchema)),
            v.description('The blocks of the message in a chat.'),
          ),
          json_content: v.pipe(
            v.nullable(v.any()),
            v.description('The JSON content of the message.'),
          ),
          summary: v.pipe(
            v.nullable(v.string()),
            v.description('The summary of the chat message.'),
          ),
        }),
      ),
      v.description('The template structure for the chat message.'),
    ),
  }),
  v.description('The content of a chat message.'),
  v.metadata({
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
  }),
)

export type MessageChatContent = v.InferOutput<typeof MessageChatContentSchema>

export const MessageInAppFeedContentSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageInAppFeedContent'] }),
    ),
    blocks: v.pipe(
      v.array(
        v.pipe(
          v.union([MessageInAppFeedContentBlockSchema, MessageInAppFeedButtonSetBlockSchema]),
          v.description('A block in a message in an app feed.'),
        ),
      ),
      v.description('The blocks of the message in an app feed.'),
    ),
  }),
  v.description('The content of an in-app feed message.'),
  v.metadata({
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
  }),
)

export type MessageInAppFeedContent = v.InferOutput<typeof MessageInAppFeedContentSchema>

export const MessageContentsSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageContent'] }),
    ),
    data: v.pipe(
      v.union([
        MessageEmailContentSchema,
        MessageSmsContentSchema,
        MessagePushContentSchema,
        MessageChatContentSchema,
        MessageInAppFeedContentSchema,
      ]),
      v.description('Content data specific to the channel type.'),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the message content was created.'),
      v.metadata({ examples: ['2021-01-01T00:00:00Z'] }),
    ),
    message_id: v.pipe(
      v.string(),
      v.description('The unique identifier for the message content.'),
      v.metadata({ examples: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'] }),
    ),
  }),
  v.description('The content of a message.'),
  v.metadata({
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
  }),
)

export type MessageContents = v.InferOutput<typeof MessageContentsSchema>

export const BatchGetMessageContentsResponseSchema = v.pipe(
  v.array(MessageContentsSchema),
  v.description('A list of `MessageContents`'),
  v.metadata({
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
)

export type BatchGetMessageContentsResponse = v.InferOutput<
  typeof BatchGetMessageContentsResponseSchema
>

export const ListSchedulesResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ScheduleSchema), v.description('A list of schedules.')),
    page_info: PageInfoSchema,
  }),
  v.description('A response containing a list of schedules.'),
  v.metadata({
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
  }),
)

export type ListSchedulesResponse = v.InferOutput<typeof ListSchedulesResponseSchema>

export const PreferenceCenterBrandingConfigSchema = v.pipe(
  v.partial(
    v.object({
      icon_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
        ),
        v.metadata({ examples: ['https://example.com/icon.png'] }),
      ),
      logo_url: v.pipe(
        v.nullable(v.pipe(v.string(), v.url())),
        v.description(
          'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
        ),
        v.metadata({ examples: ['https://example.com/logo.png'] }),
      ),
      primary_color: v.pipe(
        v.nullable(v.string()),
        v.description('The primary color for the preference center, provided as a hex value.'),
        v.metadata({ examples: ['#0EA5E9'] }),
      ),
      primary_color_contrast: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The primary color contrast for the preference center, provided as a hex value.',
        ),
        v.metadata({ examples: ['#0F172A'] }),
      ),
    }),
  ),
  v.description(
    'The branding for the preference center, sourced from public environment variables.',
  ),
  v.metadata({
    examples: [
      {
        icon_url: 'https://example.com/icon.png',
        logo_url: 'https://example.com/logo.png',
        primary_color: '#0EA5E9',
        primary_color_contrast: '#0F172A',
      },
    ],
  }),
)

export type PreferenceCenterBrandingConfig = v.InferOutput<
  typeof PreferenceCenterBrandingConfigSchema
>

export const PreferenceCenterConfigWithMetadataSchema = v.pipe(
  v.object({
    account_name: v.pipe(
      v.nullable(v.string()),
      v.description('The name of the account that the preference center is associated with.'),
      v.metadata({ examples: ['Acme Inc.'] }),
    ),
    branding: v.pipe(
      v.intersect([
        PreferenceCenterBrandingConfigSchema,
        v.partial(
          v.object({
            dark: v.pipe(
              PreferenceCenterBrandingConfigSchema,
              v.description(
                'Optional branding overrides to apply when the preference center is rendered in dark mode. Falls back to the base branding for any unset keys.',
              ),
            ),
          }),
        ),
      ]),
      v.description(
        'The branding for the preference center, sourced from public environment variables.',
      ),
    ),
    config: PreferenceCenterConfigDataSchema,
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the preference center is enabled for this environment.'),
      v.metadata({ examples: [true] }),
    ),
    knock_branding_required: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether Knock branding is required in the preference center.'),
        v.metadata({ examples: [false] }),
      ),
    ),
    user_email: v.pipe(
      v.nullable(v.string()),
      v.description(
        'A display label for the user that the preference center is associated with, resolved as email, then user id.',
      ),
      v.metadata({ examples: ['user@example.com'] }),
    ),
  }),
  v.description(
    'The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI.',
  ),
  v.metadata({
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
  }),
)

export type PreferenceCenterConfigWithMetadata = v.InferOutput<
  typeof PreferenceCenterConfigWithMetadataSchema
>

export const WorkflowRecipientRunEventSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['WorkflowRecipientRunEvent'] }),
    ),
    attempt: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The attempt number of the workflow recipient run event. Increments for each retry.',
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    data: v.optional(
      v.pipe(v.nullable(v.any()), v.description('Event-specific data associated with the event.')),
    ),
    event: v.pipe(
      v.string(),
      v.description('The type of event that occurred.'),
      v.metadata({ examples: ['message_enqueued'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the event.'),
      v.metadata({ examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'] }),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    status: v.pipe(
      v.picklist(['ok', 'error']),
      v.description('Whether the event represents a successful or error state.'),
      v.metadata({ examples: ['ok'] }),
    ),
    step_ref: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The reference of the workflow step associated with this event.'),
        v.metadata({ examples: ['email_step_1'] }),
      ),
    ),
    step_type: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The type of workflow step associated with this event.'),
        v.metadata({ examples: ['channel'] }),
      ),
    ),
  }),
  v.description('An event that occurred during a workflow recipient run.'),
  v.metadata({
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
  }),
)

export type WorkflowRecipientRunEvent = v.InferOutput<typeof WorkflowRecipientRunEventSchema>

export const DeleteSchedulesRequestSchema = v.pipe(
  v.object({
    schedule_ids: v.pipe(
      v.array(v.pipe(v.string(), v.description('Unique identifier for the schedule.'))),
      v.description('A list of schedule IDs.'),
    ),
  }),
  v.description('A request to delete a schedule.'),
  v.metadata({ examples: [{ schedule_ids: ['123e4567-e89b-12d3-a456-426614174000'] }] }),
)

export type DeleteSchedulesRequest = v.InferOutput<typeof DeleteSchedulesRequestSchema>

export const SetObjectRequestSchema = v.pipe(
  v.partial(
    v.looseObject({
      channel_data: InlineChannelDataRequestSchema,
      locale: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The locale of the object. Used for [message localization](/concepts/translations).',
        ),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('An optional name for the object.')),
      preferences: InlinePreferenceSetRequestSchema,
      timezone: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      ),
    }),
  ),
  v.description(
    'A set of parameters to set an object with. Does not include the object id or collection.',
  ),
  v.metadata({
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
  }),
)

export type SetObjectRequest = v.InferOutput<typeof SetObjectRequestSchema>

export const BulkUpdateMessagesForChannelRequestSchema = v.pipe(
  v.partial(
    v.object({
      archived: v.pipe(
        v.picklist(['exclude', 'include', 'only']),
        v.description('Limits the results to messages with the given archived status.'),
      ),
      delivery_status: v.pipe(
        v.picklist([
          'queued',
          'sent',
          'delivered',
          'delivery_attempted',
          'undelivered',
          'not_sent',
          'bounced',
        ]),
        v.description('Limits the results to messages with the given delivery status.'),
      ),
      engagement_status: v.pipe(
        v.picklist([
          'seen',
          'unseen',
          'read',
          'unread',
          'archived',
          'unarchived',
          'link_clicked',
          'interacted',
        ]),
        v.description('Limits the results to messages with the given engagement status.'),
      ),
      has_tenant: v.pipe(
        v.boolean(),
        v.description('Limits the results to messages that have a tenant or not.'),
      ),
      newer_than: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Limits the results to messages inserted after the given date.'),
      ),
      older_than: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Limits the results to messages inserted before the given date.'),
      ),
      recipient_ids: v.pipe(
        v.array(v.string()),
        v.description('Limits the results to messages with the given recipient IDs.'),
      ),
      tenants: v.pipe(
        v.array(v.string()),
        v.description('Limits the results to messages with the given tenant IDs.'),
      ),
      trigger_data: v.pipe(
        v.string(),
        v.description(
          'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
        ),
      ),
      workflows: v.pipe(
        v.array(v.string()),
        v.description('Limits the results to messages with the given workflow keys.'),
      ),
    }),
  ),
  v.description(
    "Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation.",
  ),
  v.metadata({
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
  }),
)

export type BulkUpdateMessagesForChannelRequest = v.InferOutput<
  typeof BulkUpdateMessagesForChannelRequestSchema
>

export const GuideActionResponseSchema = v.pipe(
  v.object({
    status: v.pipe(
      v.string(),
      v.description("The status of a guide's action."),
      v.metadata({ examples: ['ok'] }),
    ),
  }),
  v.description('A response for a guide action.'),
  v.metadata({ examples: [{ status: 'ok' }] }),
)

export type GuideActionResponse = v.InferOutput<typeof GuideActionResponseSchema>

export const BulkDeleteUsersRequestSchema = v.pipe(
  v.object({
    user_ids: v.pipe(
      v.array(v.pipe(v.string(), v.description('The unique identifier of the user.'))),
      v.description('A list of user IDs.'),
    ),
  }),
  v.description('A request to delete users in bulk.'),
  v.metadata({ examples: [{ user_ids: ['user_1', 'user_2'] }] }),
)

export type BulkDeleteUsersRequest = v.InferOutput<typeof BulkDeleteUsersRequestSchema>

export const TriggerWorkflowRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientRequestSchema, v.nullable(v.any())]),
        v.description(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      ),
    ),
    cancellation_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
      ),
    ),
    recipients: v.pipe(
      v.array(RecipientRequestSchema),
      v.description(
        'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
      ),
    ),
    settings: v.optional(
      v.pipe(
        v.nullable(
          v.partial(
            v.object({
              sandbox_mode: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
                ),
              ),
              skip_delay: v.pipe(
                v.nullable(v.boolean()),
                v.description(
                  'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
                ),
              ),
            }),
          ),
        ),
        v.description('Optional settings that control how this workflow trigger is executed.'),
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.union([InlineTenantRequestSchema, v.nullable(v.any())]),
        v.description(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
      ),
    ),
  }),
  v.description('A request to trigger a notification workflow.'),
  v.metadata({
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
  }),
)

export type TriggerWorkflowRequest = v.InferOutput<typeof TriggerWorkflowRequestSchema>

export const BatchListMessagesResponseSchema = v.pipe(
  v.array(
    v.pipe(
      MessageSchema,
      v.metadata({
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
    ),
  ),
  v.description('The list of messages that were updated.'),
  v.metadata({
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
)

export type BatchListMessagesResponse = v.InferOutput<typeof BatchListMessagesResponseSchema>

export const AudienceMemberRequestSchema = v.pipe(
  v.object({
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier for the tenant.'),
        v.metadata({ examples: ['ingen_isla_nublar'] }),
      ),
    ),
    user: v.pipe(
      InlineIdentifyUserRequestSchema,
      v.description('A user object. At minimum must contain an `id` property.'),
    ),
  }),
  v.description('An audience member.'),
  v.metadata({
    examples: [
      {
        tenant: 'ingen_isla_nublar',
        user: { email: 'ellie@ingen.net', id: 'dr_sattler', name: 'Dr. Ellie Sattler' },
      },
    ],
  }),
)

export type AudienceMemberRequest = v.InferOutput<typeof AudienceMemberRequestSchema>

export const RemoveAudienceMembersRequestSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.array(AudienceMemberRequestSchema),
      v.description(
        'A list of audience members to remove. You can remove up to 1,000 members per request.',
      ),
    ),
  }),
  v.description('A request to remove a list of audience members.'),
  v.metadata({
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
  }),
)

export type RemoveAudienceMembersRequest = v.InferOutput<typeof RemoveAudienceMembersRequestSchema>

export const UserInAppFeedSettingsResponseSchema = v.pipe(
  v.object({
    features: v.pipe(
      v.object({
        branding_required: v.pipe(
          v.boolean(),
          v.description("Whether branding is required for the user's feed."),
        ),
      }),
      v.description("Features configuration for the user's feed."),
    ),
  }),
  v.description("The response for the user's feed settings."),
  v.metadata({ examples: [{ features: { branding_required: true } }] }),
)

export type UserInAppFeedSettingsResponse = v.InferOutput<
  typeof UserInAppFeedSettingsResponseSchema
>

export const SetTenantRequestSchema = v.pipe(
  v.partial(
    v.looseObject({
      channel_data: v.pipe(
        v.union([v.nullable(v.any()), InlineChannelDataRequestSchema]),
        v.description('The channel data for the tenant.'),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('An optional name for the tenant.')),
      settings: v.pipe(
        v.partial(
          v.object({
            branding: v.pipe(
              v.partial(
                v.object({
                  icon_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
                    ),
                  ),
                  logo_url: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
                    ),
                  ),
                  primary_color: v.pipe(
                    v.nullable(v.string()),
                    v.description('The primary color for the tenant, provided as a hex value.'),
                  ),
                  primary_color_contrast: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'The primary color contrast for the tenant, provided as a hex value.',
                    ),
                  ),
                }),
              ),
              v.description('The branding for the tenant.'),
            ),
            preference_set: v.pipe(
              v.union([v.nullable(v.any()), PreferenceSetRequestSchema]),
              v.description(
                'The preference set for the tenant. Used to override the default preference set.',
              ),
            ),
          }),
        ),
        v.description('The settings for the tenant. Includes branding and preference set.'),
      ),
    }),
  ),
  v.description(
    'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
  ),
  v.metadata({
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
  }),
)

export type SetTenantRequest = v.InferOutput<typeof SetTenantRequestSchema>

export const ObjectReferenceSchema = v.pipe(
  v.partial(
    v.object({
      collection: v.pipe(
        v.string(),
        v.description('The collection the recipient object belongs to.'),
        v.metadata({ examples: ['projects'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('An identifier for the recipient object.'),
        v.metadata({ examples: ['project_123'] }),
      ),
    }),
  ),
  v.description('A reference to a recipient object.'),
  v.metadata({ examples: [{ collection: 'projects', id: 'project_123' }] }),
)

export type ObjectReference = v.InferOutput<typeof ObjectReferenceSchema>

export const GuideInteractedRequestSchema = v.pipe(
  v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the channel.'),
    ),
    guide_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the guide.'),
    ),
    guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
    guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
    metadata: v.optional(v.pipe(v.any(), v.description('Metadata about the interaction.'))),
    tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
  }),
  v.description('A request to mark a guide as interacted with.'),
  v.metadata({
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
  }),
)

export type GuideInteractedRequest = v.InferOutput<typeof GuideInteractedRequestSchema>

export const AuthenticationErrorSchema = v.pipe(
  v.object({
    code: v.pipe(
      v.string(),
      v.description('The error code.'),
      v.metadata({ examples: ['authorization'] }),
    ),
    message: v.pipe(
      v.string(),
      v.description('The error message.'),
      v.metadata({ examples: ['Access token not set.'] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The HTTP status code.'),
      v.metadata({ examples: [403] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The error type.'),
      v.metadata({ examples: ['authentication_error'] }),
    ),
  }),
  v.description('Authentication error response'),
  v.metadata({
    examples: [
      {
        code: 'authorization',
        message: 'Access token not set.',
        status: 403,
        type: 'authentication_error',
      },
    ],
  }),
)

export type AuthenticationError = v.InferOutput<typeof AuthenticationErrorSchema>

export const NotifyResponseSchema = v.pipe(
  v.object({
    result_id: v.pipe(
      v.string(),
      v.description(
        'This value allows you to track individual messages associated with this trigger request.',
      ),
    ),
  }),
  v.description('The response from triggering a workflow.'),
  v.metadata({ examples: [{ result_id: 'wf_1234567890abcdef' }] }),
)

export type NotifyResponse = v.InferOutput<typeof NotifyResponseSchema>

export const BulkCreateSchedulesRequestSchema = v.pipe(
  v.object({
    schedules: v.pipe(
      v.array(
        v.pipe(
          v.object({
            actor: v.optional(
              v.pipe(
                v.union([RecipientRequestSchema, v.nullable(v.any())]),
                v.description(
                  'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
                ),
              ),
            ),
            data: v.optional(
              v.pipe(
                v.nullable(v.any()),
                v.description(
                  'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
                ),
              ),
            ),
            ending_at: v.optional(
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('The ending date and time for the schedule.'),
              ),
            ),
            recipient: v.optional(RecipientRequestSchema),
            repeats: v.optional(
              v.pipe(
                v.array(ScheduleRepeatRuleSchema),
                v.description('The repeat rule for the schedule.'),
              ),
            ),
            scheduled_at: v.optional(
              v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('The starting date and time for the schedule.'),
              ),
            ),
            tenant: v.optional(
              v.pipe(
                v.union([InlineTenantRequestSchema, v.nullable(v.any())]),
                v.description(
                  'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
                ),
              ),
            ),
            workflow: v.pipe(v.string(), v.description('The key of the workflow.')),
          }),
          v.description('A schedule represents a recurring workflow execution.'),
        ),
      ),
      v.description('A list of schedules.'),
    ),
  }),
  v.description(
    'A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique.',
  ),
  v.metadata({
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
  }),
)

export type BulkCreateSchedulesRequest = v.InferOutput<typeof BulkCreateSchedulesRequestSchema>

export const SubscriptionsResponseSchema = v.pipe(
  v.array(SubscriptionSchema),
  v.description('A response containing a list of subscriptions.'),
  v.metadata({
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
  }),
)

export type SubscriptionsResponse = v.InferOutput<typeof SubscriptionsResponseSchema>

export const ListObjectPreferenceSetsResponseSchema = v.pipe(
  v.array(PreferenceSetSchema),
  v.description('A list of preference sets for the object'),
  v.metadata({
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
)

export type ListObjectPreferenceSetsResponse = v.InferOutput<
  typeof ListObjectPreferenceSetsResponseSchema
>

export const MessageDeliveryLogResponseSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.union([v.string(), v.any()]),
        v.description('The body content that was received with the response.'),
      ),
      headers: v.pipe(
        v.nullable(v.any()),
        v.description('The headers that were received with the response.'),
      ),
      status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The HTTP status code of the response.'),
        v.metadata({ examples: [200] }),
      ),
    }),
  ),
  v.description('A message delivery log response.'),
  v.metadata({
    examples: [
      { body: { success: true }, headers: { 'Content-Type': 'application/json' }, status: 200 },
    ],
  }),
)

export type MessageDeliveryLogResponse = v.InferOutput<typeof MessageDeliveryLogResponseSchema>

export const ChannelsForMsTeamsProviderResponseSchema = v.pipe(
  v.object({
    ms_teams_channels: v.pipe(
      v.array(
        v.object({
          createdDateTime: v.optional(
            v.pipe(v.string(), v.description('Microsoft Teams channel created date and time.')),
          ),
          description: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Microsoft Teams channel description.')),
          ),
          displayName: v.pipe(v.string(), v.description('Microsoft Teams channel name.')),
          id: v.pipe(v.string(), v.description('Microsoft Teams channel ID.')),
          isArchived: v.optional(
            v.pipe(v.boolean(), v.description('Whether the Microsoft Teams channel is archived.')),
          ),
          membershipType: v.optional(
            v.pipe(v.string(), v.description('Microsoft Teams channel membership type.')),
          ),
        }),
      ),
      v.description('List of Microsoft Teams channels.'),
    ),
  }),
  v.description(
    'The response from a Microsoft Teams provider request, containing a list of channels.',
  ),
  v.metadata({
    examples: [{ ms_teams_channels: [{ displayName: 'General', id: 'channel-id-1' }] }],
  }),
)

export type ChannelsForMsTeamsProviderResponse = v.InferOutput<
  typeof ChannelsForMsTeamsProviderResponseSchema
>

export const MessageDeliveryLogRequestSchema = v.pipe(
  v.partial(
    v.object({
      body: v.pipe(
        v.union([v.string(), v.any()]),
        v.description('The body content that was sent with the request.'),
      ),
      headers: v.pipe(
        v.nullable(v.any()),
        v.description('The headers that were sent with the request.'),
      ),
      host: v.pipe(
        v.string(),
        v.description('The host to which the request was sent.'),
        v.metadata({ examples: ['localhost'] }),
      ),
      method: v.pipe(
        v.picklist(['GET', 'POST', 'PUT', 'DELETE', 'PATCH']),
        v.description('The HTTP method used for the request.'),
        v.metadata({ examples: ['GET'] }),
      ),
      path: v.pipe(
        v.string(),
        v.description('The path of the URL that was requested.'),
        v.metadata({ examples: ['/'] }),
      ),
      query: v.pipe(
        v.nullable(v.string()),
        v.description('The query string of the URL that was requested.'),
        v.metadata({ examples: ['?foo=bar'] }),
      ),
    }),
  ),
  v.description('A message delivery log request.'),
  v.metadata({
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
  }),
)

export type MessageDeliveryLogRequest = v.InferOutput<typeof MessageDeliveryLogRequestSchema>

export const MessageDeliveryLogSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['MessageDeliveryLog'] }),
    ),
    environment_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the environment in which the message delivery occurred.'),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the message delivery log.'),
      v.metadata({ examples: ['2FVHPWxRqNuXQ9krvNP5A6Z4qXe'] }),
    ),
    inserted_at: v.pipe(
      v.string(),
      v.description('Timestamp when the message delivery log was created.'),
      v.metadata({ examples: ['2021-01-01T00:00:00Z'] }),
    ),
    request: MessageDeliveryLogRequestSchema,
    response: MessageDeliveryLogResponseSchema,
    service_name: v.pipe(
      v.string(),
      v.description('The name of the service that processed the delivery.'),
      v.metadata({ examples: ['Postmark'] }),
    ),
  }),
  v.description(
    'A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned.',
  ),
  v.metadata({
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
  }),
)

export type MessageDeliveryLog = v.InferOutput<typeof MessageDeliveryLogSchema>

export const ListMessageDeliveryLogsResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(MessageDeliveryLogSchema),
      v.description(
        'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
      ),
    ),
    page_info: PageInfoSchema,
  }),
  v.description('A message delivery log response.'),
  v.metadata({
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
  }),
)

export type ListMessageDeliveryLogsResponse = v.InferOutput<
  typeof ListMessageDeliveryLogsResponseSchema
>

export const PushChannelDataFullSchema = v.pipe(
  v.object({
    devices: v.pipe(
      v.array(
        v.object({
          locale: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The locale of the object. Used for [message localization](/concepts/translations).',
              ),
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
              ),
            ),
          ),
          token: v.pipe(
            v.string(),
            v.description('The device token to send the push notification to.'),
          ),
        }),
      ),
      v.description(
        'A list of devices. Each device contains a token, and optionally a locale and timezone.',
      ),
    ),
    tokens: v.pipe(
      v.array(
        v.pipe(v.string(), v.description('The device token to send the push notification to.')),
      ),
      v.description('A list of push channel tokens.'),
    ),
  }),
  v.description('Push channel data.'),
  v.metadata({
    examples: [
      {
        devices: [{ locale: 'en-US', timezone: null, token: 'push_token_1' }],
        tokens: ['push_token_1', 'push_token_2'],
      },
    ],
  }),
)

export type PushChannelDataFull = v.InferOutput<typeof PushChannelDataFullSchema>

export const NotifyRequestSchema = v.pipe(
  v.object({
    actor: RecipientReferenceSchema,
    cancellation_key: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
      ),
    ),
    name: v.pipe(v.string(), v.description('The key of the workflow to trigger.')),
    recipients: v.pipe(v.array(RecipientReferenceSchema), v.description('A list of recipients.')),
  }),
  v.description('A request to trigger a notification workflow.'),
  v.metadata({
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
  }),
)

export type NotifyRequest = v.InferOutput<typeof NotifyRequestSchema>

export const MsTeamsAuthCheckResponseSchema = v.pipe(
  v.object({
    connection: v.pipe(
      v.object({
        ms_teams_tenant_id: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The Microsoft Teams tenant ID for the connected tenant.'),
          ),
        ),
        ok: v.pipe(v.boolean(), v.description('Whether the Microsoft Teams connection is valid.')),
        reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason for the Microsoft Teams connection if it is not valid.'),
          ),
        ),
      }),
      v.description('A Microsoft Teams connection object.'),
    ),
  }),
  v.description('The response from a Microsoft Teams auth check request.'),
  v.metadata({
    examples: [{ connection: { ms_teams_tenant_id: 'a Microsoft Teams tenant ID', ok: true } }],
  }),
)

export type MsTeamsAuthCheckResponse = v.InferOutput<typeof MsTeamsAuthCheckResponseSchema>

export const SlackAuthCheckResponseSchema = v.pipe(
  v.object({
    connection: v.pipe(
      v.object({
        ok: v.pipe(v.boolean(), v.description('Whether the Slack connection is valid.')),
        reason: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The reason for the Slack connection if it is not valid.'),
          ),
        ),
      }),
      v.description('A Slack connection object.'),
    ),
  }),
  v.description('The response from a Slack auth check request.'),
  v.metadata({ examples: [{ connection: { ok: true } }] }),
)

export type SlackAuthCheckResponse = v.InferOutput<typeof SlackAuthCheckResponseSchema>

export const IdentifyUserRequestSchema = v.pipe(
  v.partial(
    v.looseObject({
      avatar: v.pipe(v.nullable(v.string()), v.description('A URL for the avatar of the user.')),
      channel_data: v.pipe(
        v.nullable(InlineChannelDataRequestSchema),
        v.description(
          "Channel-specific information that's needed to deliver a notification to an end provider.",
        ),
      ),
      created_at: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The creation date of the user from your system.'),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description('The primary email address for the user.'),
      ),
      locale: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The locale of the user. Used for [message localization](/concepts/translations).',
        ),
      ),
      name: v.pipe(v.nullable(v.string()), v.description('Display name of the user.')),
      phone_number: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
        ),
      ),
      preferences: v.pipe(
        v.nullable(InlinePreferenceSetRequestSchema),
        v.description('A set of preferences for the user.'),
      ),
      timezone: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
        ),
      ),
    }),
  ),
  v.description(
    "A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user.",
  ),
  v.metadata({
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
  }),
)

export type IdentifyUserRequest = v.InferOutput<typeof IdentifyUserRequestSchema>

export const SetTenantResponseSchema = v.pipe(
  v.union([TenantSchema]),
  v.description('The response from setting a tenant.'),
  v.metadata({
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
  }),
)

export type SetTenantResponse = v.InferOutput<typeof SetTenantResponseSchema>

export const WorkflowRecipientRunSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['WorkflowRecipientRun'] }),
    ),
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, v.nullable(v.any())]),
        v.description('The actor who triggered the workflow recipient run.'),
      ),
    ),
    error_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of errors encountered during the workflow recipient run.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the workflow recipient run (per-recipient).'),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
      v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
    ),
    recipient: RecipientReferenceSchema,
    status: v.pipe(
      v.picklist(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited']),
      v.description(
        'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
      ),
      v.metadata({ examples: ['completed'] }),
    ),
    tenant: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The tenant associated with the workflow recipient run.'),
        v.metadata({ examples: ['tenant_abc'] }),
      ),
    ),
    trigger_source: WorkflowRecipientRunTriggerSourceSchema,
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
      v.metadata({ examples: ['2025-01-01T00:05:00Z'] }),
    ),
    workflow: v.pipe(
      v.string(),
      v.description('The key of the workflow that was executed.'),
      v.metadata({ examples: ['comment-created'] }),
    ),
    workflow_run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
      ),
    ),
  }),
  v.description(
    'A workflow recipient run represents an individual execution of a workflow for a specific recipient.',
  ),
  v.metadata({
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
  }),
)

export type WorkflowRecipientRun = v.InferOutput<typeof WorkflowRecipientRunSchema>

export const ListWorkflowRecipientRunsResponseSchema = v.pipe(
  v.object({
    items: v.pipe(
      v.array(WorkflowRecipientRunSchema),
      v.description('A list of workflow recipient runs.'),
    ),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of workflow recipient runs.'),
  v.metadata({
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
  }),
)

export type ListWorkflowRecipientRunsResponse = v.InferOutput<
  typeof ListWorkflowRecipientRunsResponseSchema
>

export const PreferenceSetWorkflowsSchema = v.pipe(
  v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
  v.description(
    'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  ),
  v.metadata({ examples: [{ 'dinosaurs-loose': { channel_types: { email: false } } }] }),
)

export type PreferenceSetWorkflows = v.InferOutput<typeof PreferenceSetWorkflowsSchema>

export const ListSubscriptionsResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(SubscriptionSchema), v.description('A list of subscriptions.')),
    page_info: PageInfoSchema,
  }),
  v.description('A response containing a list of subscriptions.'),
  v.metadata({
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
  }),
)

export type ListSubscriptionsResponse = v.InferOutput<typeof ListSubscriptionsResponseSchema>

export const SuccessResponseSchema = v.pipe(
  v.partial(
    v.object({
      ok: v.pipe(v.string(), v.description('OK response.'), v.metadata({ examples: ['ok'] })),
    }),
  ),
  v.description('A response indicating the operation was successful.'),
  v.metadata({ examples: [{ ok: 'ok' }] }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const UserRecipientSchema = v.pipe(
  v.string(),
  v.description('The ID of the user which is used as the reference for the recipient.'),
  v.metadata({ examples: ['user_123'] }),
)

export type UserRecipient = v.InferOutput<typeof UserRecipientSchema>

export const ListActivitiesResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(ActivitySchema), v.description('A list of activities.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity.',
  ),
  v.metadata({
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
  }),
)

export type ListActivitiesResponse = v.InferOutput<typeof ListActivitiesResponseSchema>

export const UpdateSchedulesRequestSchema = v.pipe(
  v.object({
    actor: v.optional(
      v.pipe(
        v.union([RecipientReferenceSchema, v.nullable(v.any())]),
        v.description(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      ),
    ),
    data: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description(
          'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
        ),
      ),
    ),
    ending_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The ending date and time for the schedule.'),
      ),
    ),
    repeats: v.optional(
      v.pipe(v.array(ScheduleRepeatRuleSchema), v.description('The repeat rule for the schedule.')),
    ),
    schedule_ids: v.pipe(
      v.array(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Unique identifier for the schedule.'),
        ),
      ),
      v.description('A list of schedule IDs.'),
    ),
    scheduled_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('The starting date and time for the schedule.'),
      ),
    ),
    tenant: v.optional(
      v.pipe(
        v.union([InlineTenantRequestSchema, v.nullable(v.any())]),
        v.description(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
      ),
    ),
  }),
  v.description('A request to update a schedule.'),
  v.metadata({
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
  }),
)

export type UpdateSchedulesRequest = v.InferOutput<typeof UpdateSchedulesRequestSchema>

export const ListMessageEventsResponseSchema = v.pipe(
  v.object({
    items: v.pipe(v.array(MessageEventSchema), v.description('A list of message events.')),
    page_info: PageInfoSchema,
  }),
  v.description(
    'Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message.',
  ),
  v.metadata({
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
  }),
)

export type ListMessageEventsResponse = v.InferOutput<typeof ListMessageEventsResponseSchema>

export const BulkDeleteSubscriptionsRequestSchema = v.pipe(
  v.object({
    subscriptions: v.pipe(
      v.array(
        v.pipe(
          v.object({
            id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
            recipients: v.pipe(
              v.array(RecipientReferenceSchema),
              v.description(
                'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
              ),
            ),
          }),
          v.description(
            'A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.',
          ),
        ),
      ),
      v.description('A nested list of subscriptions.'),
    ),
  }),
  v.description(
    'A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
  ),
  v.metadata({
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
  }),
)

export type BulkDeleteSubscriptionsRequest = v.InferOutput<
  typeof BulkDeleteSubscriptionsRequestSchema
>

export const AddAudienceMembersRequestSchema = v.pipe(
  v.object({
    members: v.pipe(
      v.array(AudienceMemberRequestSchema),
      v.description(
        'A list of audience members to add. You can add up to 1,000 members per request.',
      ),
    ),
  }),
  v.description('A request to add a list of audience members.'),
  v.metadata({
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
  }),
)

export type AddAudienceMembersRequest = v.InferOutput<typeof AddAudienceMembersRequestSchema>

export const TriggerWorkflowResponseSchema = v.pipe(
  v.object({
    workflow_run_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'This value allows you to track individual messages associated with this trigger request.',
      ),
      v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
    ),
  }),
  v.description('The response from triggering a workflow.'),
  v.metadata({ examples: [{ workflow_run_id: '123e4567-e89b-12d3-a456-426614174000' }] }),
)

export type TriggerWorkflowResponse = v.InferOutput<typeof TriggerWorkflowResponseSchema>

export const UpsertSubscriptionsRequestSchema = v.pipe(
  v.object({
    properties: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('The custom properties associated with the subscription relationship.'),
      ),
    ),
    recipients: v.pipe(
      v.array(RecipientRequestSchema),
      v.description(
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      ),
    ),
  }),
  v.description('A request to upsert subscriptions for a set of recipients.'),
  v.metadata({ examples: [{ properties: { key: 'value' }, recipients: ['user_1', 'user_2'] }] }),
)

export type UpsertSubscriptionsRequest = v.InferOutput<typeof UpsertSubscriptionsRequestSchema>

export const GuideResetRequestSchema = v.pipe(
  v.object({
    guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
    tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
  }),
  v.description("A request to reset a guide's engagement state."),
  v.metadata({ examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }] }),
)

export type GuideResetRequest = v.InferOutput<typeof GuideResetRequestSchema>

export const BatchMessagesStatusRequestSchema = v.pipe(
  v.object({
    message_ids: v.pipe(
      v.array(v.pipe(v.string(), v.description('The message ID to update the status of.'))),
      v.description('The message IDs to update the status of.'),
    ),
  }),
  v.description('Request to update the status of multiple messages in batch.'),
  v.metadata({
    examples: [{ message_ids: ['2w3YUpTTOxuDvZFji8OMsKrG176', '2w3YVRbPXMIh8Zq6oBFcVDA5xes'] }],
  }),
)

export type BatchMessagesStatusRequest = v.InferOutput<typeof BatchMessagesStatusRequestSchema>

export const ListTenantsResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(TenantSchema), v.description('A list of tenants.')),
    page_info: PageInfoSchema,
  }),
  v.description('A response containing a list of tenants.'),
  v.metadata({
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
  }),
)

export type ListTenantsResponse = v.InferOutput<typeof ListTenantsResponseSchema>

export const CancelRequestSchema = v.pipe(
  v.object({
    cancellation_key: v.pipe(
      v.string(),
      v.description(
        'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The key of the workflow to cancel.')),
    recipients: v.optional(
      v.pipe(
        v.array(RecipientReferenceSchema),
        v.description(
          'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
        ),
      ),
    ),
  }),
  v.description(
    'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
  ),
  v.metadata({
    examples: [{ cancellation_key: 'comment_123', name: 'new-comment', recipients: ['user_456'] }],
  }),
)

export type CancelRequest = v.InferOutput<typeof CancelRequestSchema>

export const WorkflowRecipientRunDetailSchema = v.pipe(
  v.intersect([
    WorkflowRecipientRunSchema,
    v.object({
      events: v.pipe(
        v.array(WorkflowRecipientRunEventSchema),
        v.description('A list of events that occurred during the workflow recipient run.'),
      ),
    }),
  ]),
  v.description('A single workflow recipient run with its events.'),
  v.metadata({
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
  }),
)

export type WorkflowRecipientRunDetail = v.InferOutput<typeof WorkflowRecipientRunDetailSchema>

export const GuideSeenRequestSchema = v.pipe(
  v.object({
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the channel.'),
    ),
    content: v.pipe(v.any(), v.description('The content of the guide.')),
    data: v.optional(v.pipe(v.any(), v.description('The data of the guide.'))),
    guide_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the guide.'),
    ),
    guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
    guide_step_ref: v.pipe(v.string(), v.description('The step reference of the guide.')),
    tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
  }),
  v.description('A request to mark a guide as seen.'),
  v.metadata({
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
  }),
)

export type GuideSeenRequest = v.InferOutput<typeof GuideSeenRequestSchema>

export const ListAudienceMembersResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(AudienceMemberSchema), v.description('A list of audience members.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of audience members.'),
  v.metadata({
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
  }),
)

export type ListAudienceMembersResponse = v.InferOutput<typeof ListAudienceMembersResponseSchema>

export const BulkSetObjectRequestSchema = v.pipe(
  v.looseObject({
    channel_data: v.optional(
      v.pipe(
        v.union([InlineChannelDataRequestSchema, v.nullable(v.any())]),
        v.description(
          'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the resource was created.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
    name: v.optional(
      v.pipe(v.nullable(v.string()), v.description('An optional name for the object.')),
    ),
    preferences: v.optional(
      v.pipe(
        v.union([InlinePreferenceSetRequestSchema, v.nullable(v.any())]),
        v.description('An optional set of [preferences](/concepts/preferences) for the object.'),
      ),
    ),
  }),
  v.description('A custom [Object](/concepts/objects) entity which belongs to a collection.'),
  v.metadata({ examples: [{ id: 'project_1', name: 'My project' }] }),
)

export type BulkSetObjectRequest = v.InferOutput<typeof BulkSetObjectRequestSchema>

export const BulkPreferenceSetRequestSchema = v.pipe(
  v.partial(
    v.object({
      categories: v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the category and the values are the preference settings for that category.',
            ),
            v.metadata({
              examples: [{ marketing: { channel_types: { email: false } }, transactional: true }],
            }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the category and the values are the preference settings for that category.',
        ),
      ),
      channel_types: v.pipe(
        v.union([PreferenceSetChannelTypesSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      ),
      channels: v.pipe(
        v.union([PreferenceSetChannelsSchema, v.nullable(v.any())]),
        v.description(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      ),
      commercial_subscribed: v.pipe(
        v.union([v.boolean(), PreferenceSetCommercialSubscribedSettingSchema, v.nullable(v.any())]),
        v.description(
          'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Identifier for the preference set to update. Can be `default` or a tenant ID.',
        ),
        v.metadata({ examples: ['default'] }),
      ),
      workflows: v.pipe(
        v.union([
          v.pipe(
            v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
            v.description(
              'An object where the key is the workflow key and the values are the preference settings for that workflow.',
            ),
            v.metadata({
              examples: [
                {
                  'dinosaurs-loose': { channel_types: { email: false, sms: true } },
                  'welcome-sequence': true,
                },
              ],
            }),
          ),
          v.nullable(v.any()),
        ]),
        v.description(
          'An object where the key is the workflow key and the values are the preference settings for that workflow.',
        ),
      ),
    }),
  ),
  v.description(
    'A preference set to apply in a bulk operation. Always replaces existing preferences for the specified set.',
  ),
  v.metadata({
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
  }),
)

export type BulkPreferenceSetRequest = v.InferOutput<typeof BulkPreferenceSetRequestSchema>

export const BulkSetUserPreferencesRequestSchema = v.pipe(
  v.object({
    preferences: BulkPreferenceSetRequestSchema,
    user_ids: v.pipe(
      v.array(v.pipe(v.string(), v.description('The unique identifier of the user.'))),
      v.description('A list of user IDs.'),
    ),
  }),
  v.description('A request to set preferences for a set of users in bulk.'),
  v.metadata({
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
  }),
)

export type BulkSetUserPreferencesRequest = v.InferOutput<
  typeof BulkSetUserPreferencesRequestSchema
>

export const BulkSetTenantsRequestSchema = v.pipe(
  v.object({
    tenants: v.pipe(
      v.array(InlineTenantRequestSchema),
      v.description('The tenants to be upserted.'),
    ),
  }),
  v.description('A request to set tenants in bulk.'),
  v.metadata({ examples: [{ tenants: [{ id: 'tenant_1', name: 'Acme Corp, Inc.' }] }] }),
)

export type BulkSetTenantsRequest = v.InferOutput<typeof BulkSetTenantsRequestSchema>

export const PreferenceSetRequestWorkflowsSchema = v.pipe(
  v.record(v.string(), PreferenceSetWorkflowCategorySettingSchema),
  v.description(
    'An object where the key is the workflow key and the values are the preference settings for that workflow.',
  ),
  v.metadata({
    examples: [
      {
        'dinosaurs-loose': { channel_types: { email: false, sms: true } },
        'welcome-sequence': true,
      },
    ],
  }),
)

export type PreferenceSetRequestWorkflows = v.InferOutput<
  typeof PreferenceSetRequestWorkflowsSchema
>

export const UserReferenceSchema = v.pipe(
  v.string(),
  v.description('The ID of the user which is used as the reference for the recipient.'),
  v.metadata({ examples: ['user_123'] }),
)

export type UserReference = v.InferOutput<typeof UserReferenceSchema>

export const ChannelDataRequestSchema = v.pipe(
  v.object({
    data: v.pipe(
      v.union([
        PushChannelDataTokensOnlySchema,
        PushChannelDataDevicesOnlySchema,
        AWSSNSPushChannelDataTargetARNsOnlySchema,
        AWSSNSPushChannelDataDevicesOnlySchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ]),
      v.description('Channel data for a given channel type.'),
    ),
  }),
  v.description('A request to set channel data for a type of channel.'),
  v.metadata({ examples: [{ data: { tokens: ['push_token_1'] } }] }),
)

export type ChannelDataRequest = v.InferOutput<typeof ChannelDataRequestSchema>

export const GuideUnarchivedRequestSchema = v.pipe(
  v.object({
    guide_key: v.pipe(v.string(), v.description('The key of the guide.')),
    tenant: v.optional(v.pipe(v.string(), v.description('The tenant ID of the guide.'))),
  }),
  v.description('A request to mark a guide as unarchived.'),
  v.metadata({ examples: [{ guide_key: 'tour_notification', tenant: 'ingen_isla_nublar' }] }),
)

export type GuideUnarchivedRequest = v.InferOutput<typeof GuideUnarchivedRequestSchema>

export const ListObjectsResponseSchema = v.pipe(
  v.object({
    entries: v.pipe(v.array(ObjectSchema), v.description('A list of objects.')),
    page_info: PageInfoSchema,
  }),
  v.description('A paginated list of objects in a collection.'),
  v.metadata({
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
  }),
)

export type ListObjectsResponse = v.InferOutput<typeof ListObjectsResponseSchema>

export const BulkOperationSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['BulkOperation'] }),
    ),
    completed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the bulk operation was completed.'),
      ),
    ),
    error_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of failed operations.'),
        v.metadata({ examples: [0] }),
      ),
    ),
    error_items: v.optional(
      v.pipe(
        v.array(
          v.object({
            collection: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description('The collection this object belongs to.'),
              ),
            ),
            id: v.pipe(v.string(), v.description('Unique identifier for the object.')),
          }),
        ),
        v.description('A list of items that failed to be processed.'),
      ),
    ),
    estimated_total_rows: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The estimated total number of rows to process.'),
      v.metadata({ examples: [1000] }),
    ),
    failed_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the bulk operation failed.'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Unique identifier for the bulk operation.'),
    ),
    inserted_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Timestamp when the resource was created.'),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the bulk operation.'),
      v.metadata({ examples: ['Bulk operation name'] }),
    ),
    processed_rows: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of rows processed so far.'),
      v.metadata({ examples: [0] }),
    ),
    progress_path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description("The URI to the bulk operation's progress."),
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp when the bulk operation was started.'),
      ),
    ),
    status: v.pipe(
      v.picklist(['queued', 'processing', 'completed', 'failed']),
      v.description('The status of the bulk operation.'),
      v.metadata({ examples: ['queued'] }),
    ),
    success_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of successful operations.'),
      v.metadata({ examples: [0] }),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the resource was last updated.'),
    ),
  }),
  v.description('A bulk operation entity.'),
  v.metadata({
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
  }),
)

export type BulkOperation = v.InferOutput<typeof BulkOperationSchema>

export const DeleteSubscriptionsRequestSchema = v.pipe(
  v.object({
    recipients: v.pipe(
      v.array(RecipientReferenceSchema),
      v.description(
        'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
      ),
    ),
  }),
  v.description('A request to delete subscriptions for a set of recipients.'),
  v.metadata({ examples: [{ recipients: ['user_123'] }] }),
)

export type DeleteSubscriptionsRequest = v.InferOutput<typeof DeleteSubscriptionsRequestSchema>

export const AWSSNSPushChannelDataFullSchema = v.pipe(
  v.object({
    devices: v.pipe(
      v.array(
        v.object({
          locale: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The locale of the object. Used for [message localization](/concepts/translations).',
              ),
            ),
          ),
          target_arn: v.pipe(
            v.string(),
            v.description(
              'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
            ),
          ),
          timezone: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
              ),
            ),
          ),
        }),
      ),
      v.description(
        'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
      ),
    ),
    target_arns: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.description(
            'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
          ),
        ),
      ),
      v.description(
        'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      ),
    ),
  }),
  v.description('AWS SNS push channel data.'),
  v.metadata({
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
  }),
)

export type AWSSNSPushChannelDataFull = v.InferOutput<typeof AWSSNSPushChannelDataFullSchema>

export const ChannelDataSchema = v.pipe(
  v.object({
    __typename: v.pipe(
      v.string(),
      v.description('The typename of the schema.'),
      v.metadata({ examples: ['ChannelData'] }),
    ),
    channel_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The unique identifier for the channel.'),
    ),
    data: v.pipe(
      v.union([
        PushChannelDataFullSchema,
        AWSSNSPushChannelDataFullSchema,
        OneSignalChannelDataPlayerIdsOnlySchema,
        SlackChannelDataSchema,
        MsTeamsChannelDataSchema,
        DiscordChannelDataSchema,
      ]),
      v.description('Channel data for a given channel type.'),
    ),
    provider: v.optional(
      v.pipe(
        v.picklist([
          'push_fcm',
          'push_apns',
          'push_aws_sns',
          'push_expo',
          'push_one_signal',
          'chat_slack',
          'chat_ms_teams',
          'chat_discord',
          'http_knock_webhook',
        ]),
        v.description('The type of provider.'),
        v.metadata({ examples: ['push_fcm'] }),
      ),
    ),
  }),
  v.description('Channel data for a given channel type.'),
  v.metadata({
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
  }),
)

export type ChannelData = v.InferOutput<typeof ChannelDataSchema>

export const BulkDeleteObjectsRequestSchema = v.pipe(
  v.object({
    object_ids: v.pipe(v.array(v.string()), v.description('List of object IDs to delete.')),
  }),
  v.description('Request body for bulk deleting objects.'),
  v.metadata({ examples: [{ object_ids: ['obj_123', 'obj_456', 'obj_789'] }] }),
)

export type BulkDeleteObjectsRequest = v.InferOutput<typeof BulkDeleteObjectsRequestSchema>

export const BatchMessagesInteractedRequestSchema = v.pipe(
  v.object({
    message_ids: v.pipe(
      v.array(v.string()),
      v.description('The message IDs to batch mark as interacted with.'),
    ),
    metadata: v.optional(
      v.pipe(
        v.nullable(v.any()),
        v.description('Metadata about the interaction.'),
        v.metadata({ examples: [{ key: 'value' }] }),
      ),
    ),
  }),
  v.description('A request to batch mark messages as interacted with.'),
  v.metadata({
    examples: [{ message_ids: ['1jNaXzB2RZX3LY8wVQnfCKyPnv7'], metadata: { key: 'value' } }],
  }),
)

export type BatchMessagesInteractedRequest = v.InferOutput<
  typeof BatchMessagesInteractedRequestSchema
>

export const BulkSetObjectsRequestSchema = v.pipe(
  v.object({
    objects: v.pipe(v.array(BulkSetObjectRequestSchema), v.description('A list of objects.')),
  }),
  v.description('A request to set objects in bulk.'),
  v.metadata({ examples: [{ objects: [{ id: 'project_1', name: 'My project' }] }] }),
)

export type BulkSetObjectsRequest = v.InferOutput<typeof BulkSetObjectsRequestSchema>

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1ObjectsCollectionIdHandler = defineHandler({
  param: v.object({ collection: v.string(), id: v.string() }),
  response: ObjectSchema,
})

export const putV1ObjectsCollectionIdHandler = defineHandler({
  param: v.object({ collection: v.string(), id: v.string() }),
  json: SetObjectRequestSchema,
  response: ObjectSchema,
})

export const deleteV1ObjectsCollectionIdHandler = defineHandler({
  param: v.object({ collection: v.string(), id: v.string() }),
})

export const putV1UsersUserIdGuidesMessagesInteractedHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideInteractedRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1IntegrationsCensusCustomDestinationHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
    jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
    method: v.pipe(v.string(), v.description('The method name to execute.')),
    params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The request ID.')),
      result: v.pipe(v.any(), v.description('The result of the RPC call.')),
    }),
  ),
})

export const getV1UsersUserIdSubscriptionsHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('preferences')),
      ),
      'objects[]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RecipientReferenceSchema),
      ),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListSubscriptionsResponseSchema,
})

export const postV1WorkflowsKeyCancelHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: CancelWorkflowRequestSchema,
})

export const putV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideArchivedRequestSchema,
  response: GuideActionResponseSchema,
})

export const deleteV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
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
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      tenant: v.string(),
      channel_id: v.string(),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      engagement_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      message_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      workflow_categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      source: v.string(),
      workflow_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      workflow_recipient_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trigger_data: v.string(),
      'inserted_at.gt': v.string(),
      'inserted_at.gte': v.string(),
      'inserted_at.lt': v.string(),
      'inserted_at.lte': v.string(),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const putV1UsersUserIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ProvidersMsTeamsChannelIdChannelsHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({
    ms_teams_tenant_object: v.string(),
    team_id: v.string(),
    'query_options.$filter': v.optional(v.string()),
    'query_options.$select': v.optional(v.string()),
  }),
  response: ChannelsForMsTeamsProviderResponseSchema,
})

export const putV1MessagesMessageIdInteractedHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  json: MessageInteractedRequestSchema,
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1MessagesMessageIdEventsHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListMessageEventsResponseSchema,
})

export const getV1UsersUserIdMessagesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      tenant: v.string(),
      channel_id: v.string(),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      engagement_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      message_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      workflow_categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      source: v.string(),
      workflow_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      workflow_recipient_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trigger_data: v.string(),
      'inserted_at.gt': v.string(),
      'inserted_at.gte': v.string(),
      'inserted_at.lt': v.string(),
      'inserted_at.lte': v.string(),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const putV1ProvidersSlackChannelIdRevokeAccessHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({ access_token_object: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        ok: v.pipe(v.string(), v.description('OK response.'), v.metadata({ examples: ['ok'] })),
      }),
    ),
    v.description('A response indicating the operation was successful.'),
    v.metadata({ examples: [{ ok: 'ok' }] }),
  ),
})

export const postV1ObjectsCollectionBulkDeleteHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  json: BulkDeleteObjectsRequestSchema,
  response: BulkOperationSchema,
})

export const putV1UsersUserIdPreferencesIdWorkflowsHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1UsersUserIdGuidesChannelIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ tenant: v.string(), data: v.string(), type: v.string() })),
  response: GuidesResponseSchema,
})

export const getV1UsersUserIdSchedulesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  query: v.partial(
    v.object({
      workflow: v.string(),
      tenant: v.string(),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListSchedulesResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1UsersUserIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1MessagesMessageIdContentHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: MessageContentsSchema,
})

export const getV1ProvidersMsTeamsChannelIdAuthCheckHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({ ms_teams_tenant_object: v.string() }),
  response: MsTeamsAuthCheckResponseSchema,
})

export const putV1ProvidersMsTeamsChannelIdRevokeAccessHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({ ms_teams_tenant_object: v.string() }),
  response: v.pipe(
    v.partial(
      v.object({
        ok: v.pipe(v.string(), v.description('OK response.'), v.metadata({ examples: ['ok'] })),
      }),
    ),
    v.description('A response indicating the operation was successful.'),
    v.metadata({ examples: [{ ok: 'ok' }] }),
  ),
})

export const getV1UsersUserIdFeedsIdSettingsHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserInAppFeedSettingsResponseSchema,
})

export const putV1UsersUserIdGuidesEngagementsResetHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideResetRequestSchema,
  response: GuideActionResponseSchema,
})

export const getV1ObjectsCollectionObjectIdPreferencesHandler = defineHandler({
  param: v.object({ object_id: v.string(), collection: v.string() }),
  response: v.pipe(
    v.array(PreferenceSetSchema),
    v.description('A list of preference sets for the object'),
    v.metadata({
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
  ),
})

export const getV1MessagesMessageIdActivitiesHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  query: v.partial(
    v.object({
      trigger_data: v.string(),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListActivitiesResponseSchema,
})

export const getV1TenantsHandler = defineHandler({
  query: v.partial(
    v.object({
      tenant_id: v.string(),
      name: v.string(),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListTenantsResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ObjectsCollectionIdMessagesHandler = defineHandler({
  param: v.object({ collection: v.string(), id: v.string() }),
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      tenant: v.string(),
      channel_id: v.string(),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      engagement_status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      message_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      workflow_categories: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      source: v.string(),
      workflow_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      workflow_recipient_run_id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      trigger_data: v.string(),
      'inserted_at.gt': v.string(),
      'inserted_at.gte': v.string(),
      'inserted_at.lt': v.string(),
      'inserted_at.lte': v.string(),
    }),
  ),
  response: ListMessagesResponseSchema,
})

export const postV1NotifyHandler = defineHandler({
  json: NotifyRequestSchema,
  response: NotifyResponseSchema,
})

export const postV1MessagesBatchArchivedHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1UsersUserIdFeedsIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    status: v.optional(v.picklist(['unread', 'read', 'unseen', 'seen', 'all'])),
    source: v.optional(v.string()),
    tenant: v.optional(v.string()),
    has_tenant: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    workflow_categories: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    archived: v.optional(v.picklist(['exclude', 'include', 'only'])),
    trigger_data: v.optional(v.string()),
    locale: v.optional(v.string()),
    exclude: v.optional(v.string()),
    mode: v.optional(v.picklist(['compact', 'rich']), 'rich'),
    after: v.optional(v.string()),
    before: v.optional(v.string()),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'inserted_at.gt': v.optional(v.string()),
    'inserted_at.gte': v.optional(v.string()),
    'inserted_at.lt': v.optional(v.string()),
    'inserted_at.lte': v.optional(v.string()),
  }),
  response: UserInAppFeedResponseSchema,
})

export const postV1MessagesBatchUnarchivedHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1ProvidersMsTeamsChannelIdTeamsHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({
    ms_teams_tenant_object: v.string(),
    'query_options.$filter': v.optional(v.string()),
    'query_options.$select': v.optional(v.string()),
    'query_options.$top': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'query_options.$skiptoken': v.optional(v.string()),
  }),
  response: TeamsForMsTeamsProviderResponseSchema,
})

export const postV1UsersUserIdMergeHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: MergeUserRequestSchema,
  response: UserSchema,
})

export const postV1ObjectsCollectionBulkSubscriptionsDeleteHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  json: BulkDeleteSubscriptionsRequestSchema,
  response: BulkOperationSchema,
})

export const putV1UsersUserIdPreferencesIdCategoriesHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1ObjectsCollectionHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('preferences')),
      ),
    }),
  ),
  response: ListObjectsResponseSchema,
})

export const getV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      include: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('preferences')),
      ),
      order: v.picklist(['asc', 'desc']),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListUsersResponseSchema,
})

export const getV1WorkflowRecipientRunsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: WorkflowRecipientRunDetailSchema,
})

export const putV1MessagesMessageIdSeenHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const deleteV1MessagesMessageIdSeenHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1ProvidersSlackChannelIdAuthCheckHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({ access_token_object: v.string() }),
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
  param: v.object({ key: v.string() }),
  response: ListAudienceMembersResponseSchema,
})

export const postV1AudiencesKeyMembersHandler = defineHandler({
  param: v.object({ key: v.string() }),
  query: v.partial(
    v.object({
      create_audience: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AddAudienceMembersRequestSchema,
})

export const deleteV1AudiencesKeyMembersHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: RemoveAudienceMembersRequestSchema,
})

export const putV1MessagesMessageIdArchivedHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const deleteV1MessagesMessageIdArchivedHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const postV1WorkflowsKeyTriggerHandler = defineHandler({
  param: v.object({ key: v.string() }),
  json: TriggerWorkflowRequestSchema,
  response: TriggerWorkflowResponseSchema,
})

export const putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideArchivedRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1TenantsBulkDeleteHandler = defineHandler({
  query: v.object({
    tenant_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: BulkOperationSchema,
})

export const deleteV1MessagesMessageIdUnreadHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1UsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: UserSchema,
})

export const putV1UsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: IdentifyUserRequestSchema,
  response: UserSchema,
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
})

export const postV1MessagesBatchInteractedHandler = defineHandler({
  json: BatchMessagesInteractedRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1TenantsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      resolve_full_preference_settings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TenantSchema,
})

export const putV1TenantsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      resolve_full_preference_settings: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: SetTenantRequestSchema,
  response: SetTenantResponseSchema,
})

export const deleteV1TenantsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const putV1UsersUserIdGuidesMessagesSeenHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideSeenRequestSchema,
  response: GuideActionResponseSchema,
})

export const deleteV1MessagesMessageIdUnseenHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: v.object({ object_id: v.string(), collection: v.string() }),
  query: v.object({
    mode: v.optional(v.picklist(['recipient', 'object']), 'object'),
    include: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.literal('preferences')),
      ),
    ),
    'recipients[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RecipientReferenceSchema),
      ),
    ),
    'objects[]': v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ObjectReferenceSchema),
      ),
    ),
    after: v.optional(v.string()),
    before: v.optional(v.string()),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: ListSubscriptionsResponseSchema,
})

export const postV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: v.object({ object_id: v.string(), collection: v.string() }),
  json: UpsertSubscriptionsRequestSchema,
  response: SubscriptionsResponseSchema,
})

export const deleteV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: v.object({ object_id: v.string(), collection: v.string() }),
  json: DeleteSubscriptionsRequestSchema,
  response: SubscriptionsResponseSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const putV1MessagesMessageIdReadHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const deleteV1MessagesMessageIdReadHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1UsersUserIdPreferenceCenterConfigHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: PreferenceCenterConfigWithMetadataSchema,
})

export const getV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ChannelDataSchema,
})

export const putV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ChannelDataRequestSchema,
  response: ChannelDataSchema,
})

export const deleteV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const putV1UsersUserIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: PreferenceSetSchema,
})

export const getV1SchedulesHandler = defineHandler({
  query: v.object({
    workflow: v.string(),
    'recipients[]': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(RecipientReferenceSchema),
        ),
        v.description('A list of recipient references to filter by.'),
      ),
    ),
    tenant: v.optional(v.string()),
    after: v.optional(v.string()),
    before: v.optional(v.string()),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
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
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
  response: PreferenceSetSchema,
})

export const putV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
  json: PreferenceSetRequestSchema,
  response: PreferenceSetSchema,
})

export const deleteV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
})

export const putV1UsersUserIdGuidesMessagesMessageIdSeenHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideSeenRequestSchema,
  response: GuideActionResponseSchema,
})

export const postV1ObjectsCollectionBulkSetHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  json: BulkSetObjectsRequestSchema,
  response: BulkOperationSchema,
})

export const postV1IntegrationsHightouchEmbeddedDestinationHandler = defineHandler({
  json: v.object({
    id: v.pipe(v.string(), v.description('The unique identifier for the RPC request.')),
    jsonrpc: v.pipe(v.string(), v.description('The JSON-RPC version.')),
    method: v.pipe(v.string(), v.description('The method name to execute.')),
    params: v.optional(v.pipe(v.any(), v.description('The parameters for the method.'))),
  }),
  response: v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The request ID.')),
      result: v.pipe(v.any(), v.description('The result of the RPC call.')),
    }),
  ),
})

export const postV1MessagesBatchUnseenHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1ObjectsCollectionIdSchedulesHandler = defineHandler({
  param: v.object({ id: v.string(), collection: v.string() }),
  query: v.partial(
    v.object({
      tenant: v.string(),
      workflow: v.string(),
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListSchedulesResponseSchema,
})

export const postV1SchedulesBulkCreateHandler = defineHandler({
  json: BulkCreateSchedulesRequestSchema,
  response: BulkOperationSchema,
})

export const getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ChannelDataSchema,
})

export const putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: ChannelDataRequestSchema,
  response: ChannelDataSchema,
})

export const deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: v.object({
    object_id: v.string(),
    collection: v.string(),
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const postV1MessagesBatchUnreadHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1ProvidersSlackChannelIdChannelsHandler = defineHandler({
  param: v.object({ channel_id: v.string() }),
  query: v.object({
    access_token_object: v.string(),
    'query_options.cursor': v.optional(v.string()),
    'query_options.limit': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    'query_options.exclude_archived': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'query_options.types': v.optional(v.string()),
    'query_options.team_id': v.optional(v.string()),
  }),
  response: ChannelsForSlackProviderResponseSchema,
})

export const getV1WorkflowRecipientRunsHandler = defineHandler({
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      workflow: v.string(),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['queued', 'processing', 'paused', 'completed', 'cancelled', 'exited'])),
      ),
      tenant: v.string(),
      has_errors: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      recipient: RecipientReferenceSchema,
      starting_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ending_at: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: ListWorkflowRecipientRunsResponseSchema,
})

export const postV1MessagesBatchSeenHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const postV1UsersBulkPreferencesHandler = defineHandler({
  json: BulkSetUserPreferencesRequestSchema,
  response: BulkOperationSchema,
})

export const postV1MessagesBatchReadHandler = defineHandler({
  json: BatchMessagesStatusRequestSchema,
  response: v.pipe(
    v.array(
      v.pipe(
        MessageSchema,
        v.metadata({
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
      ),
    ),
    v.description('The list of messages that were updated.'),
    v.metadata({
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
  ),
})

export const getV1MessagesBatchContentHandler = defineHandler({
  query: v.object({
    message_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
  }),
  response: v.pipe(
    v.array(MessageContentsSchema),
    v.description('A list of `MessageContents`'),
    v.metadata({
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
  ),
})

export const getV1MessagesMessageIdDeliveryLogsHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  query: v.partial(
    v.object({
      after: v.string(),
      before: v.string(),
      page_size: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ListMessageDeliveryLogsResponseSchema,
})

export const putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  json: GuideInteractedRequestSchema,
  response: GuideActionResponseSchema,
})

export const getV1MessagesMessageIdHandler = defineHandler({
  param: v.object({ message_id: v.string() }),
  response: MessageSchema,
})

export const postV1ChannelsChannelIdMessagesBulkActionHandler = defineHandler({
  param: v.object({
    channel_id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    action: v.picklist([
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
  param: v.object({ message_id: v.string() }),
  response: v.pipe(
    MessageSchema,
    v.metadata({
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
  ),
})

export const getV1BulkOperationsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BulkOperationSchema,
})

export const getV1UsersUserIdPreferencesHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: v.pipe(
    v.array(PreferenceSetSchema),
    v.description('A list of preference sets for the user.'),
    v.metadata({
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
  ),
})

export const getV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
  query: v.partial(v.object({ tenant: v.string() })),
  response: PreferenceSetSchema,
})

export const putV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
  json: PreferenceSetRequestSchema,
  response: PreferenceSetSchema,
})

export const deleteV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: v.object({
    user_id: v.string(),
    id: v.pipe(v.optional(v.string(), 'default'), v.metadata({ examples: ['default'] })),
  }),
})

export const postV1ObjectsCollectionBulkSubscriptionsAddHandler = defineHandler({
  param: v.object({ collection: v.string() }),
  json: BulkUpsertSubscriptionsRequestSchema,
  response: BulkOperationSchema,
})

export const postV1UsersUserIdPreferenceCenterSignedUrlHandler = defineHandler({
  param: v.object({ user_id: v.string() }),
  response: PreferenceCenterSignedUrlResponseSchema,
})
