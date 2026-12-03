import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'avatar?': type('string | null').describe('A URL for the avatar of the user.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The creation date of the user from your system.'),
  'email?': type('string | null').describe('The primary email address for the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'name?': type('string | null').describe('Display name of the user.'),
  'phone_number?': type('string | null').describe(
    'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
  ),
  'timezone?': type('string | null').describe(
    'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
  '+': 'delete',
}).describe(
  'A [User](/concepts/users) represents an individual in your system who can receive notifications through Knock. Users are the most common recipients of notifications and are always referenced by your internal identifier.',
)

export type User = typeof UserSchema.infer

export const ObjectSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  collection: type('string').describe('The collection this object belongs to.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the resource was created.'),
  id: type('string').describe('Unique identifier for the object.'),
  'properties?': type('unknown').describe('The custom properties associated with the object.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
}).describe('A custom [Object](/concepts/objects) entity which belongs to a collection.')

export type Object = typeof ObjectSchema.infer

export const RecipientSchema = type(UserSchema)
  .or(ObjectSchema)
  .describe('A recipient of a notification, which is either a user or an object.')

export type Recipient = typeof RecipientSchema.infer

export const ActivitySchema = type({
  '__typename?': type('string').describe('The typename of the schema.'),
  'actor?': type(RecipientSchema)
    .or('unknown | null')
    .describe('The actor who performed the activity.'),
  'data?': type('unknown | null').describe(
    'The workflow trigger `data` payload associated with the activity.',
  ),
  'id?': type('string').describe('Unique identifier for the activity.'),
  'inserted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the activity was created.'),
  'recipient?': RecipientSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the activity was last updated.'),
}).describe(
  'An activity associated with a workflow trigger request. Messages produced after a [batch step](/designing-workflows/batch-function) can be associated with one or more activities. Non-batched messages will always be associated with a single activity.',
)

export type Activity = typeof ActivitySchema.infer

export const MessageInAppFeedContentBlockSchema = type({
  content: type('string').describe('The content of the block in a message in an app feed.'),
  name: type('string').describe('The name of the block in a message in an app feed.'),
  rendered: type('string').describe('The rendered HTML version of the content.'),
  type: type("'markdown' | 'text'").describe('The type of block in a message in an app feed.'),
}).describe('A block in a message in an app feed.')

export type MessageInAppFeedContentBlock = typeof MessageInAppFeedContentBlockSchema.infer

export const MessageInAppFeedButtonSetBlockSchema = type({
  buttons: type(
    type({
      action: type('string').describe('The action to take when the button is clicked.'),
      label: type('string').describe('The label of the button.'),
      name: type('string').describe('The name of the button.'),
    }).describe('A button in an in app feed message.'),
  )
    .array()
    .describe('A list of buttons in an in app feed message.'),
  name: type('string').describe('The name of the button set in a message in an app feed.'),
  type: type("'button_set'").describe('The type of block in a message in an app feed.'),
}).describe('A button set block in a message in an app feed.')

export type MessageInAppFeedButtonSetBlock = typeof MessageInAppFeedButtonSetBlockSchema.infer

export const InAppFeedItemSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  activities: type(ActivitySchema)
    .array()
    .describe('List of activities associated with this feed item.'),
  actors: type(RecipientSchema).array().describe('List of actors associated with this feed item.'),
  'archived_at?': type('string | null').describe('Timestamp when the feed item was archived.'),
  blocks: type(
    type(MessageInAppFeedContentBlockSchema)
      .or(MessageInAppFeedButtonSetBlockSchema)
      .describe('A content block for the feed, can be content or a button set.'),
  )
    .array()
    .describe('Content blocks that make up the feed item.'),
  'clicked_at?': type('string | null').describe('Timestamp when the feed item was clicked.'),
  data: type('unknown | null').describe('Additional data associated with the feed item.'),
  id: type('string').describe('Unique identifier for the feed.'),
  inserted_at: type('string').describe('Timestamp when the resource was created.'),
  'interacted_at?': type('string | null').describe(
    'Timestamp when the feed item was interacted with.',
  ),
  'link_clicked_at?': type('string | null').describe(
    'Timestamp when a link within the feed item was clicked.',
  ),
  'read_at?': type('string | null').describe('Timestamp when the feed item was marked as read.'),
  'seen_at?': type('string | null').describe('Timestamp when the feed item was marked as seen.'),
  source: type({
    __typename: type('string').describe('The typename of the schema.'),
    categories: type('string[]').describe('Categories this workflow belongs to.'),
    key: type('string').describe('The key of the workflow.'),
    version_id: type('string.uuid').describe('The workflow version ID.'),
  }).describe('Source information for the feed item.'),
  tenant: type('string | null').describe('Tenant ID that the feed item belongs to.'),
  total_activities: type('number.integer').describe(
    'Total number of activities related to this feed item.',
  ),
  total_actors: type('number.integer').describe(
    'Total number of actors related to this feed item.',
  ),
  updated_at: type('string').describe('The timestamp when the resource was last updated.'),
}).describe("An in-app feed message in a user's feed.")

export type InAppFeedItem = typeof InAppFeedItemSchema.infer

export const PageInfoSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'after?': type('string | null').describe('The cursor to fetch entries after.'),
  'before?': type('string | null').describe('The cursor to fetch entries before.'),
  page_size: type('number.integer').describe('The number of items per page (defaults to 50).'),
}).describe('Pagination information for a list of resources.')

export type PageInfo = typeof PageInfoSchema.infer

export const UserInAppFeedResponseSchema = type({
  entries: type(InAppFeedItemSchema).array().describe("The list of feed items in the user's feed."),
  meta: type({
    __typename: type('string').describe('The typename of the schema.'),
    total_count: type('number.integer').describe(
      "The total number of feed items in the user's feed.",
    ),
    unread_count: type('number.integer').describe(
      "The number of unread feed items in the user's feed.",
    ),
    unseen_count: type('number.integer').describe(
      "The number of unseen feed items in the user's feed.",
    ),
  }).describe("The metadata for the user's feed."),
  page_info: PageInfoSchema,
  vars: type('unknown').describe('Additional variables for the feed item.'),
}).describe('A paginated list of feed items.')

export type UserInAppFeedResponse = typeof UserInAppFeedResponseSchema.infer

export const ConditionSchema = type({
  argument: type('string | null').describe(
    'The argument value to compare against in the condition.',
  ),
  operator: type
    .enumerated(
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
    )
    .describe('The operator to use in the condition evaluation.'),
  variable: type('string').describe('The variable to be evaluated in the condition.'),
}).describe('A condition to be evaluated.')

export type Condition = typeof ConditionSchema.infer

export const PreferenceSetChannelTypeSettingSchema = type({
  conditions: type(ConditionSchema)
    .array()
    .describe('A list of conditions to apply to a channel type.'),
}).describe(
  'A set of settings for a channel type. Currently, this can only be a list of conditions to apply.',
)

export type PreferenceSetChannelTypeSetting = typeof PreferenceSetChannelTypeSettingSchema.infer

export const PreferenceSetChannelTypesSchema = type({
  'chat?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
  'email?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
  'http?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
  'in_app_feed?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
  'push?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
  'sms?': type('boolean')
    .or(PreferenceSetChannelTypeSettingSchema)
    .describe('Whether the channel type is enabled for the preference set.'),
}).describe('Channel type preferences.')

export type PreferenceSetChannelTypes = typeof PreferenceSetChannelTypesSchema.infer

export const PreferenceSetChannelSettingSchema = type({
  conditions: type(ConditionSchema)
    .array()
    .describe('A list of conditions to apply to a specific channel.'),
}).describe(
  'A set of settings for a specific channel. Currently, this can only be a list of conditions to apply.',
)

export type PreferenceSetChannelSetting = typeof PreferenceSetChannelSettingSchema.infer

export const PreferenceSetChannelsSchema = type({
  '[string]': type('boolean')
    .or(PreferenceSetChannelSettingSchema)
    .describe(
      'Whether the specific channel (by channel_id) is enabled for the preference set, or a settings object with conditions.',
    ),
}).describe('Channel preferences.')

export type PreferenceSetChannels = typeof PreferenceSetChannelsSchema.infer

export const PreferenceSetWorkflowCategorySettingSchema = type('boolean')
  .or(
    type({
      'channel_types?': type(PreferenceSetChannelTypesSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel type and the values are the preference settings for that channel type.',
        ),
      'channels?': type(PreferenceSetChannelsSchema)
        .or('unknown | null')
        .describe(
          'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
        ),
      'conditions?': type(type(ConditionSchema).array())
        .or('null')
        .describe('A list of conditions to apply to a channel type.'),
    }).describe(
      'The settings object for a workflow or category, where you can specify channel types or conditions.',
    ),
  )
  .describe('Workflow or category preferences within a preference set')

export type PreferenceSetWorkflowCategorySetting =
  typeof PreferenceSetWorkflowCategorySettingSchema.infer

export const PreferenceSetCommercialSubscribedSettingSchema = type({
  conditions: type(ConditionSchema)
    .array()
    .describe('A list of conditions to apply to the commercial subscribed preference.'),
}).describe(
  'A set of settings for the commercial subscribed preference. Currently, this can only be a list of conditions to apply.',
)

export type PreferenceSetCommercialSubscribedSetting =
  typeof PreferenceSetCommercialSubscribedSettingSchema.infer

export const PreferenceSetRequestSchema = type({
  '__persistence_strategy__?': type("'merge' | 'replace'").describe(
    "Controls how the preference set is persisted. 'replace' will completely replace the preference set, 'merge' will merge with existing preferences.",
  ),
  'categories?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  'channel_types?': type(PreferenceSetChannelTypesSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel type and the values are the preference settings for that channel type.',
    ),
  'channels?': type(PreferenceSetChannelsSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    ),
  'commercial_subscribed?': type(type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema))
    .or('unknown | null')
    .describe(
      'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    ),
  'workflows?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
}).describe('A request to set a preference set for a recipient.')

export type PreferenceSetRequest = typeof PreferenceSetRequestSchema.infer

export const ChannelsForSlackProviderResponseSchema = type({
  next_cursor: type('string | null').describe(
    'Paginate through collections of data by setting the cursor parameter to a next_cursor attribute returned by a previous request\'s response_metadata. Default value fetches the first "page" of the collection.',
  ),
  slack_channels: type(
    type({
      context_team_id: type('string').describe('The team ID that the Slack channel belongs to.'),
      id: type('string').describe('A Slack channel ID from the Slack provider.'),
      is_im: type('boolean').describe('Whether the Slack channel is an IM channel.'),
      is_private: type('boolean').describe('Whether the Slack channel is private.'),
      name: type('string').describe('Slack channel name.'),
    }).describe('A Slack channel.'),
  )
    .array()
    .describe('List of Slack channels.'),
}).describe('The response from a Slack provider request, containing a list of channels.')

export type ChannelsForSlackProviderResponse = typeof ChannelsForSlackProviderResponseSchema.infer

export const AudienceMemberSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  added_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  'tenant?': type('string | null').describe('The unique identifier for the tenant.'),
  user: UserSchema,
  user_id: type('string').describe('The unique identifier of the user.'),
}).describe('An audience member.')

export type AudienceMember = typeof AudienceMemberSchema.infer

export const SubscriptionSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  object: ObjectSchema,
  'properties?': type('unknown | null').describe(
    'The custom properties associated with the subscription relationship.',
  ),
  recipient: RecipientSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
}).describe('A subscription object.')

export type Subscription = typeof SubscriptionSchema.infer

export const RecipientReferenceSchema = type(
  type('string').describe('The ID of the user which is used as the reference for the recipient.'),
)
  .or(
    type({
      'collection?': type('string').describe('The collection the recipient object belongs to.'),
      'id?': type('string').describe('An identifier for the recipient object.'),
    }).describe('A reference to a recipient object.'),
  )
  .describe(
    'A reference to a recipient, either a user identifier (string) or an object reference (ID, collection).',
  )

export type RecipientReference = typeof RecipientReferenceSchema.infer

export const PushChannelDataTokensOnlySchema = type({
  tokens: type(type('string').describe('The device token to send the push notification to.'))
    .array()
    .describe('A list of push channel tokens.'),
}).describe('Push channel data.')

export type PushChannelDataTokensOnly = typeof PushChannelDataTokensOnlySchema.infer

export const PushChannelDataDevicesOnlySchema = type({
  devices: type(
    type({
      'locale?': type('string | null').describe(
        'The locale of the object. Used for [message localization](/concepts/translations).',
      ),
      'timezone?': type('string | null').describe(
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
      token: type('string').describe('The device token to send the push notification to.'),
    }),
  )
    .array()
    .describe(
      'A list of devices. Each device contains a token, and optionally a locale and timezone.',
    ),
}).describe('Push channel data.')

export type PushChannelDataDevicesOnly = typeof PushChannelDataDevicesOnlySchema.infer

export const AWSSNSPushChannelDataTargetARNsOnlySchema = type({
  target_arns: type(
    type('string').describe(
      'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    ),
  )
    .array()
    .describe(
      'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    ),
}).describe('AWS SNS push channel data.')

export type AWSSNSPushChannelDataTargetARNsOnly =
  typeof AWSSNSPushChannelDataTargetARNsOnlySchema.infer

export const AWSSNSPushChannelDataDevicesOnlySchema = type({
  devices: type(
    type({
      'locale?': type('string | null').describe(
        'The locale of the object. Used for [message localization](/concepts/translations).',
      ),
      target_arn: type('string').describe(
        'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      ),
      'timezone?': type('string | null').describe(
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
    }),
  )
    .array()
    .describe(
      'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
    ),
}).describe('AWS SNS push channel data.')

export type AWSSNSPushChannelDataDevicesOnly = typeof AWSSNSPushChannelDataDevicesOnlySchema.infer

export const OneSignalChannelDataPlayerIdsOnlySchema = type({
  player_ids: type(type('string.uuid').describe('OneSignal player ID.'))
    .array()
    .describe('A list of OneSignal player IDs.'),
}).describe('OneSignal channel data.')

export type OneSignalChannelDataPlayerIdsOnly = typeof OneSignalChannelDataPlayerIdsOnlySchema.infer

export const SlackTokenConnectionSchema = type({
  'access_token?': type('string | null').describe('A Slack access token.'),
  'channel_id?': type('string | null').describe('A Slack channel ID from the Slack provider.'),
  'channel_name?': type('string | null').describe('Slack channel name.'),
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
  'user_id?': type('string | null').describe('A Slack user ID from the Slack provider.'),
}).describe('A Slack connection token.')

export type SlackTokenConnection = typeof SlackTokenConnectionSchema.infer

export const SlackIncomingWebhookConnectionSchema = type({
  incoming_webhook: type({
    url: type('string').describe('The URL of the incoming webhook for a Slack connection.'),
  }).describe('A Slack connection incoming webhook.'),
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
}).describe('A Slack connection incoming webhook.')

export type SlackIncomingWebhookConnection = typeof SlackIncomingWebhookConnectionSchema.infer

export const SlackChannelDataSchema = type({
  connections: type(
    type(SlackTokenConnectionSchema)
      .or(SlackIncomingWebhookConnectionSchema)
      .describe('A Slack connection, either an access token or an incoming webhook'),
  )
    .array()
    .describe('List of Slack channel connections.'),
  'token?': type(type({ access_token: type('string | null').describe('A Slack access token.') }))
    .or('null')
    .describe('A Slack connection token.'),
}).describe('Slack channel data.')

export type SlackChannelData = typeof SlackChannelDataSchema.infer

export const MsTeamsTokenConnectionSchema = type({
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
  'ms_teams_channel_id?': type('string.uuid | null').describe('Microsoft Teams channel ID.'),
  'ms_teams_team_id?': type('string.uuid | null').describe('Microsoft Teams team ID.'),
  'ms_teams_tenant_id?': type('string.uuid | null').describe('Microsoft Teams tenant ID.'),
  'ms_teams_user_id?': type('string.uuid | null').describe('Microsoft Teams user ID.'),
}).describe('Microsoft Teams token connection.')

export type MsTeamsTokenConnection = typeof MsTeamsTokenConnectionSchema.infer

export const MsTeamsIncomingWebhookConnectionSchema = type({
  incoming_webhook: type({
    url: type('string').describe('Microsoft Teams incoming webhook URL.'),
  }).describe('Microsoft Teams incoming webhook.'),
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
}).describe('Microsoft Teams incoming webhook connection.')

export type MsTeamsIncomingWebhookConnection = typeof MsTeamsIncomingWebhookConnectionSchema.infer

export const MsTeamsChannelDataSchema = type({
  connections: type(type(MsTeamsTokenConnectionSchema).or(MsTeamsIncomingWebhookConnectionSchema))
    .array()
    .describe('List of Microsoft Teams connections.'),
  'ms_teams_tenant_id?': type('string.uuid | null').describe('Microsoft Teams tenant ID.'),
}).describe('Microsoft Teams channel data.')

export type MsTeamsChannelData = typeof MsTeamsChannelDataSchema.infer

export const DiscordChannelConnectionSchema = type({
  channel_id: type('string').describe('Discord channel ID.'),
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
}).describe('Discord channel connection.')

export type DiscordChannelConnection = typeof DiscordChannelConnectionSchema.infer

export const DiscordIncomingWebhookConnectionSchema = type({
  incoming_webhook: type({ url: type('string').describe('Incoming webhook URL.') }).describe(
    'Discord incoming webhook object.',
  ),
  'knock_tenant_id?': type('string | null').describe(
    'An optional Knock tenant ID (`knock_tenant_id`) that scopes this connection. Distinct from provider-specific tenant IDs. When a workflow is triggered with this tenant, Knock prefers this connection over untagged connections.',
  ),
}).describe('Discord incoming webhook connection.')

export type DiscordIncomingWebhookConnection = typeof DiscordIncomingWebhookConnectionSchema.infer

export const DiscordChannelDataSchema = type({
  connections: type(
    type(DiscordChannelConnectionSchema)
      .or(DiscordIncomingWebhookConnectionSchema)
      .describe(
        'Discord channel connection, either a channel connection or an incoming webhook connection.',
      ),
  )
    .array()
    .describe('List of Discord channel connections.'),
}).describe('Discord channel data.')

export type DiscordChannelData = typeof DiscordChannelDataSchema.infer

export const InlineChannelDataRequestSchema = type({
  '[string]': type(
    type(
      type(
        type(
          type(
            type(type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema)).or(
              AWSSNSPushChannelDataTargetARNsOnlySchema,
            ),
          ).or(AWSSNSPushChannelDataDevicesOnlySchema),
        ).or(OneSignalChannelDataPlayerIdsOnlySchema),
      ).or(SlackChannelDataSchema),
    ).or(MsTeamsChannelDataSchema),
  )
    .or(DiscordChannelDataSchema)
    .describe('Channel data for a given channel type.'),
}).describe('A request to set channel data for a type of channel inline.')

export type InlineChannelDataRequest = typeof InlineChannelDataRequestSchema.infer

export const InlinePreferenceSetRequestSchema = type({
  '[string]': PreferenceSetRequestSchema,
}).describe(
  'Inline set preferences for a recipient, where the key is the preference set id. Preferences that are set inline will be merged into any existing preferences rather than replacing them.',
)

export type InlinePreferenceSetRequest = typeof InlinePreferenceSetRequestSchema.infer

export const TenantRequestSchema = type({
  'channel_data?': type('unknown | null')
    .or(InlineChannelDataRequestSchema)
    .describe('The channel data for the tenant.'),
  id: type('string').describe('The unique identifier for the tenant.'),
  'name?': type('string | null').describe('An optional name for the tenant.'),
  'preferences?': type('unknown | null')
    .or(InlinePreferenceSetRequestSchema)
    .describe('The preferences for the tenant.'),
  'settings?': type({
    'branding?': type({
      'dark_icon_url?': type('string | null').describe(
        'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
      ),
      'dark_logo_url?': type('string | null').describe(
        'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
      ),
      'dark_primary_color?': type('string | null').describe(
        'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
      ),
      'dark_primary_color_contrast?': type('string | null').describe(
        'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
      ),
      'icon_url?': type('string | null').describe(
        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
      ),
      'logo_url?': type('string | null').describe(
        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
      ),
      'primary_color?': type('string | null').describe(
        'The primary color for the tenant, provided as a hex value.',
      ),
      'primary_color_contrast?': type('string | null').describe(
        'The primary color contrast for the tenant, provided as a hex value.',
      ),
    }).describe('The branding for the tenant.'),
    'preference_set?': type('unknown | null')
      .or(PreferenceSetRequestSchema)
      .describe('The preference set for the tenant. Used to override the default preference set.'),
  }).describe('The settings for the tenant. Includes branding and preference set.'),
  '+': 'delete',
}).describe(
  'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
)

export type TenantRequest = typeof TenantRequestSchema.infer

export const InlineTenantRequestSchema = type(
  type('string').describe('The unique identifier for the tenant.'),
)
  .or(TenantRequestSchema)
  .describe('An request to set a tenant inline.')

export type InlineTenantRequest = typeof InlineTenantRequestSchema.infer

export const ScheduleRepeatRuleSchema = type({
  '__typename?': type('string').describe('The typename of the schema.'),
  'day_of_month?': type('number.integer | null').describe(
    'The day of the month to repeat the schedule.',
  ),
  'days?': type(
    type(
      type("'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun'").describe(
        'An identifier for a day of the week.',
      ),
    ).array(),
  )
    .or('null')
    .describe('The days of the week to repeat the schedule.'),
  frequency: type("'daily' | 'weekly' | 'monthly' | 'hourly'").describe(
    'The frequency of the schedule.',
  ),
  'hours?': type('number.integer | null').describe('The hour of the day to repeat the schedule.'),
  'interval?': type('number.integer').describe('The interval of the schedule.'),
  'minutes?': type('number.integer | null').describe(
    'The minute of the hour to repeat the schedule.',
  ),
}).describe('The repeat rule for the schedule.')

export type ScheduleRepeatRule = typeof ScheduleRepeatRuleSchema.infer

export const ScheduleSchema = type({
  '__typename?': type('string').describe('The typename of the schema.'),
  'actor?': type(RecipientSchema)
    .or('unknown | null')
    .describe(
      'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    ),
  'data?': type('unknown | null').describe(
    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
  ),
  id: type('string.uuid').describe('Unique identifier for the schedule.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  'last_occurrence_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The last occurrence of the schedule.'),
  'next_occurrence_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The next occurrence of the schedule.'),
  recipient: RecipientSchema,
  repeats: type(ScheduleRepeatRuleSchema).array().describe('The repeat rule for the schedule.'),
  'tenant?': type('string | null').describe(
    'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
  workflow: type('string').describe('The workflow the schedule is applied to.'),
}).describe('A schedule represents a recurring workflow execution.')

export type Schedule = typeof ScheduleSchema.infer

export const SchedulesResponseSchema = type(ScheduleSchema).array().describe('A list of schedules.')

export type SchedulesResponse = typeof SchedulesResponseSchema.infer

export const PreferenceSetSchema = type({
  'categories?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  'channel_types?': type(PreferenceSetChannelTypesSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel type and the values are the preference settings for that channel type.',
    ),
  'channels?': type(PreferenceSetChannelsSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    ),
  'commercial_subscribed?': type(type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema))
    .or('unknown | null')
    .describe(
      'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    ),
  id: type('string').describe('Unique identifier for the preference set.'),
  'workflows?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
}).describe(
  'A preference set represents a specific set of notification preferences for a recipient. A recipient can have multiple preference sets.',
)

export type PreferenceSet = typeof PreferenceSetSchema.infer

export const TenantSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  id: type('string').describe('The unique identifier for the tenant.'),
  'name?': type('string | null').describe('An optional name for the tenant.'),
  'settings?': type(
    type({
      'branding?': type(
        type({
          'dark_icon_url?': type('string.url | null').describe(
            'The icon URL for the tenant in dark mode. Falls back to `icon_url` if unset.',
          ),
          'dark_logo_url?': type('string.url | null').describe(
            'The logo URL for the tenant in dark mode. Falls back to `logo_url` if unset.',
          ),
          'dark_primary_color?': type('string | null').describe(
            'The primary color for the tenant in dark mode, provided as a hex value. Defaults to `#FFFFFF`.',
          ),
          'dark_primary_color_contrast?': type('string | null').describe(
            'The primary color contrast for the tenant in dark mode, provided as a hex value. Defaults to `#000000`.',
          ),
          'icon_url?': type('string.url | null').describe(
            'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
          ),
          'logo_url?': type('string.url | null').describe(
            'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
          ),
          'primary_color?': type('string | null').describe(
            'The primary color for the tenant, provided as a hex value.',
          ),
          'primary_color_contrast?': type('string | null').describe(
            'The primary color contrast for the tenant, provided as a hex value.',
          ),
        }),
      )
        .or('null')
        .describe('The branding for the tenant.'),
      'preference_set?': type(PreferenceSetSchema)
        .or('unknown | null')
        .describe(
          'The preference set for the tenant. Used to override the default preference set.',
        ),
    }),
  )
    .or('null')
    .describe('The settings for the tenant. Includes branding and preference set.'),
  '+': 'delete',
}).describe('A tenant entity.')

export type Tenant = typeof TenantSchema.infer

export const ListUserPreferenceSetsResponseSchema = type(PreferenceSetSchema)
  .array()
  .describe('A list of preference sets for the user.')

export type ListUserPreferenceSetsResponse = typeof ListUserPreferenceSetsResponseSchema.infer

export const PreferenceCenterSignedUrlResponseSchema = type({
  token: type('string').describe(
    'The signed JWT token for the preference center, usable as the `/p/{token}` path segment.',
  ),
  url: type('string').describe('The full URL to the preference center for the user.'),
}).describe('A signed preference center URL and token for a user.')

export type PreferenceCenterSignedUrlResponse = typeof PreferenceCenterSignedUrlResponseSchema.infer

export const CancelWorkflowRequestSchema = type({
  cancellation_key: type('string').describe(
    'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  ),
  'recipients?': type(type(RecipientReferenceSchema).array())
    .or('null')
    .describe(
      'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
    ),
}).describe(
  'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
)

export type CancelWorkflowRequest = typeof CancelWorkflowRequestSchema.infer

export const GuidesResponseSchema = type({
  entries: type(
    type({
      '__typename?': type('string').describe('The typename of the schema.'),
      'activation_url_patterns?': type(
        type({
          'directive?': type('string').describe(
            "The directive for the URL pattern ('allow' or 'block')",
          ),
          'pathname?': type('string').describe(
            'The pathname pattern to match (supports wildcards like /*)',
          ),
          'search?': type('string').describe('The search query params to match'),
        }),
      )
        .array()
        .describe(
          "A list of URL Patterns to evaluate user's current location to activate the guide, if matched",
        ),
      'activation_url_rules?': type(
        type({
          'argument?': type('string').describe('The value to compare against'),
          'directive?': type('string').describe(
            "The directive for the URL rule ('allow' or 'block')",
          ),
          'operator?': type('string').describe(
            "The comparison operator ('contains' or 'equal_to')",
          ),
          'variable?': type('string').describe("The variable to evaluate ('pathname')"),
        }),
      )
        .array()
        .describe(
          "A list of URL rules to evaluate user's current location to activate the guide, if matched",
        ),
      'active?': type('boolean').describe('Whether the guide is active.'),
      'bypass_global_group_limit?': 'boolean',
      'channel_id?': 'string.uuid',
      'dashboard_url?': type('string').describe('URL to this guide in the Knock dashboard'),
      'id?': type('string.uuid').describe('The unique identifier for the guide.'),
      'inserted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'key?': type('string').describe('The key of the guide.'),
      'semver?': 'string',
      'steps?': type(
        type({
          'content?': 'unknown',
          'message?': type({
            'archived_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'id?': 'string | null',
            'interacted_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'link_clicked_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'read_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'seen_at?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
          }),
          'ref?': 'string',
          'schema_key?': 'string',
          'schema_semver?': 'string',
          'schema_variant_key?': 'string',
        }),
      ).array(),
      'type?': type('string').describe('The type of the guide.'),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .array()
    .describe('A list of guides.'),
  guide_group_display_logs: type({
    '[string]': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }).describe('A map of guide group keys to their last display timestamps.'),
  guide_groups: type(
    type({
      '__typename?': 'string',
      'display_interval?': 'number.integer',
      'display_sequence?': 'string[]',
      'inserted_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'key?': 'string',
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
    .array()
    .describe('A list of guide groups with their display sequences and intervals.'),
  ineligible_guides: type(
    type({
      key: type('string').describe("The guide's key identifier"),
      message: type('string').describe('Human-readable explanation of ineligibility'),
      reason: type(
        "'guide_not_active' | 'marked_as_archived' | 'target_conditions_not_met' | 'not_in_target_audience'",
      ).describe('Reason code for ineligibility'),
    }),
  )
    .array()
    .describe('Markers for guides the user is not eligible to see.'),
}).describe('A response for a list of guides.')

export type GuidesResponse = typeof GuidesResponseSchema.infer

export const InlineIdentifyUserRequestSchema = type({
  'avatar?': type('string | null').describe('A URL for the avatar of the user.'),
  'channel_data?': type(InlineChannelDataRequestSchema)
    .or('null')
    .describe(
      "Channel-specific information that's needed to deliver a notification to an end provider.",
    ),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The creation date of the user from your system.'),
  'email?': type('string | null').describe('The primary email address for the user.'),
  id: type('string').describe('The unique identifier of the user.'),
  'locale?': type('string | null').describe(
    'The locale of the user. Used for [message localization](/concepts/translations).',
  ),
  'name?': type('string | null').describe('Display name of the user.'),
  'phone_number?': type('string | null').describe(
    'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
  ),
  'preferences?': type(InlinePreferenceSetRequestSchema)
    .or('null')
    .describe('A set of preferences for the user.'),
  'timezone?': type('string | null').describe(
    'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
  ),
  '+': 'delete',
}).describe(
  "A set of parameters to inline-identify a user with. Inline identifying the user will ensure that the user is available before the request is executed in Knock. It will perform an upsert for the user you're supplying, replacing any properties specified.",
)

export type InlineIdentifyUserRequest = typeof InlineIdentifyUserRequestSchema.infer

export const MessageSmsContentSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  body: type('string').describe('The content body of the SMS message.'),
  to: type('string').describe('The phone number the SMS was sent to.'),
}).describe('The content of an SMS message.')

export type MessageSmsContent = typeof MessageSmsContentSchema.infer

export const PreferenceSetRequestCategoriesSchema = type({
  '[string]': PreferenceSetWorkflowCategorySettingSchema,
}).describe(
  'An object where the key is the category and the values are the preference settings for that category.',
)

export type PreferenceSetRequestCategories = typeof PreferenceSetRequestCategoriesSchema.infer

export const PreferenceSetWorkflowCategorySettingObjectSchema = type({
  'channel_types?': type(PreferenceSetChannelTypesSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel type and the values are the preference settings for that channel type.',
    ),
  'channels?': type(PreferenceSetChannelsSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    ),
  'conditions?': type(type(ConditionSchema).array())
    .or('null')
    .describe('A list of conditions to apply to a channel type.'),
}).describe(
  'The settings object for a workflow or category, where you can specify channel types or conditions.',
)

export type PreferenceSetWorkflowCategorySettingObject =
  typeof PreferenceSetWorkflowCategorySettingObjectSchema.infer

export const InlineIdentifyObjectRequestSchema = type({
  'channel_data?': type(InlineChannelDataRequestSchema)
    .or('unknown | null')
    .describe(
      'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
    ),
  collection: type('string').describe('The collection this object belongs to.'),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the resource was created.'),
  id: type('string').describe('Unique identifier for the object.'),
  'name?': type('string | null').describe('An optional name for the object.'),
  'preferences?': type(InlinePreferenceSetRequestSchema)
    .or('unknown | null')
    .describe('An optional set of [preferences](/concepts/preferences) for the object.'),
  '+': 'delete',
}).describe('A custom [Object](/concepts/objects) entity which belongs to a collection.')

export type InlineIdentifyObjectRequest = typeof InlineIdentifyObjectRequestSchema.infer

export const TeamsForMsTeamsProviderResponseSchema = type({
  ms_teams_teams: type(
    type({
      'description?': type('string | null').describe('Microsoft Teams team description.'),
      displayName: type('string').describe('Microsoft Teams team display name.'),
      id: type('string').describe('Microsoft Teams team ID.'),
    }),
  )
    .array()
    .describe('List of Microsoft Teams teams.'),
  skip_token: type('string | null').describe(
    '[OData param](https://learn.microsoft.com/en-us/graph/query-parameters) passed to the Microsoft Graph API to retrieve the next page of results.',
  ),
}).describe('The response from a Microsoft Teams provider request, containing a list of teams.')

export type TeamsForMsTeamsProviderResponse = typeof TeamsForMsTeamsProviderResponseSchema.infer

export const SlackChannelDataTokenObjectSchema = type(
  type({ access_token: type('string | null').describe('A Slack access token.') }),
)
  .or('null')
  .describe('A Slack connection token.')

export type SlackChannelDataTokenObject = typeof SlackChannelDataTokenObjectSchema.infer

export const PreferenceCenterConfigRowSchema = type({
  'channel_types?': type(
    type(
      "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http' | 'log' | 'deferred_log'",
    ).array(),
  )
    .or('null')
    .describe(
      'The list of channel types this preference is scoped to. An empty list (or `null`) means the preference applies to all channel types. Present for `workflow`, `category`, and `channel_types` types.',
    ),
  'description?': type('string').describe('A description shown below the preference row name.'),
  'identifier?': type('string | null').describe(
    'The category name, workflow key, or channel ID this row controls (e.g. `marketing`, `new-project-mentions`, or a channel UUID). Present for `workflow`, `channel`, and `category` types.',
  ),
  name: type('string').describe('The display name of the preference row.'),
  type: type(
    "'workflow' | 'channel' | 'category' | 'channel_types' | 'commercial_subscribed'",
  ).describe(
    'The type of this preference row. `workflow` targets a workflow, `channel` targets a specific channel, `category` targets a workflow category, `channel_types` controls per-channel-type opt-in/out, and `commercial_subscribed` is the commercial notification toggle.',
  ),
}).describe('A preference row in the preference center configuration.')

export type PreferenceCenterConfigRow = typeof PreferenceCenterConfigRowSchema.infer

export const PreferenceCenterConfigDataSchema = type({
  body: type('string').describe('The body text displayed below the title.'),
  rows: type(PreferenceCenterConfigRowSchema)
    .array()
    .describe('An ordered list of rows to display in the preference center.'),
  'show_account_name?': type('boolean').describe(
    'Whether the account name should be displayed in the preference center.',
  ),
  title: type('string').describe('The title displayed at the top of the preference center.'),
}).describe('The preference center configuration data containing the rows to display.')

export type PreferenceCenterConfigData = typeof PreferenceCenterConfigDataSchema.infer

export const BulkIdentifyUsersRequestSchema = type({
  users: type(InlineIdentifyUserRequestSchema).array().describe('A list of users.'),
}).describe('A request to identify a list of users.')

export type BulkIdentifyUsersRequest = typeof BulkIdentifyUsersRequestSchema.infer

export const MergeUserRequestSchema = type({
  from_user_id: type('string').describe('The user ID to merge from.'),
}).describe('A set of parameters to merge one user into another.')

export type MergeUserRequest = typeof MergeUserRequestSchema.infer

export const RecipientRequestSchema = type(
  type(
    type('string').describe('The ID of the user which is used as the reference for the recipient.'),
  ).or(InlineIdentifyUserRequestSchema),
)
  .or(InlineIdentifyObjectRequestSchema)
  .describe(
    'Specifies a recipient in a request. This can either be a user identifier (string), an inline user request (object), or an inline object request, which is determined by the presence of a `collection` property.',
  )

export type RecipientRequest = typeof RecipientRequestSchema.infer

export const CreateSchedulesRequestSchema = type({
  'actor?': type(RecipientRequestSchema)
    .or('unknown | null')
    .describe(
      'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    ),
  'data?': type('unknown | null').describe(
    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
  ),
  'ending_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The ending date and time for the schedule.'),
  recipients: type(RecipientRequestSchema)
    .array()
    .describe('The recipients to set the schedule for. Limited to 100 recipients per request.'),
  'repeats?': type(ScheduleRepeatRuleSchema).array().describe('The repeat rule for the schedule.'),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The starting date and time for the schedule.'),
  'tenant?': type(InlineTenantRequestSchema)
    .or('unknown | null')
    .describe(
      'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    ),
  workflow: type('string').describe('The key of the workflow.'),
}).describe('A request to create a schedule.')

export type CreateSchedulesRequest = typeof CreateSchedulesRequestSchema.infer

export const MessageEventSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'data?': type('unknown | null').describe(
    'The data associated with the message event. Only present for some event types.',
  ),
  id: type('string').describe('The unique identifier for the message event.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the event was created.'),
  recipient: RecipientReferenceSchema,
  type: type
    .enumerated(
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
    )
    .describe('The type of event that occurred.'),
}).describe(
  'A message event. Occurs when a message [delivery or engagement status](/send-notifications/message-statuses) changes.',
)

export type MessageEvent = typeof MessageEventSchema.infer

export const BulkUpsertSubscriptionsRequestSchema = type({
  subscriptions: type(
    type({
      id: type('string').describe('Unique identifier for the object.'),
      'properties?': type('unknown | null').describe(
        'The custom properties associated with the subscription relationship.',
      ),
      recipients: type(RecipientRequestSchema)
        .array()
        .describe(
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        ),
    }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
  )
    .array()
    .describe('A nested list of subscriptions.'),
}).describe(
  'A request to upsert subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
)

export type BulkUpsertSubscriptionsRequest = typeof BulkUpsertSubscriptionsRequestSchema.infer

export const MessageInteractedRequestSchema = type({
  'metadata?': type('unknown').describe('Metadata about the interaction.'),
}).describe('A request to mark a message as interacted with.')

export type MessageInteractedRequest = typeof MessageInteractedRequestSchema.infer

export const ListUsersResponseSchema = type({
  'entries?': type(UserSchema).array().describe('A list of users.'),
  'page_info?': PageInfoSchema,
}).describe('A paginated list of users.')

export type ListUsersResponse = typeof ListUsersResponseSchema.infer

export const PreferenceSetCategoriesSchema = type({
  '[string]': PreferenceSetWorkflowCategorySettingSchema,
}).describe(
  'An object where the key is the category and the values are the preference settings for that category.',
)

export type PreferenceSetCategories = typeof PreferenceSetCategoriesSchema.infer

export const MessageSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'actors?': type(RecipientReferenceSchema)
    .array()
    .describe(
      'One or more actors that are associated with this message. Note: this is a list that can contain up to 10 actors if the message is produced from a [batch](/designing-workflows/batch-function).',
    ),
  'archived_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was archived.'),
  'channel?': type({
    created_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The timestamp of when the channel was created.'),
    id: type('string').describe('The unique identifier for the channel.'),
    'key?': type('string | null').describe(
      'Unique identifier for the channel within a project (immutable once created).',
    ),
    'name?': type('string | null').describe('The human-readable name of the channel.'),
    provider: type('string').describe(
      'The ID of the provider that this channel uses to deliver messages.',
    ),
    type: type(
      "'email' | 'in_app' | 'in_app_feed' | 'in_app_guide' | 'sms' | 'push' | 'chat' | 'http'",
    ).describe('The type of channel, determining what kind of messages it can send.'),
    updated_at: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('The timestamp of when the channel was last updated.'),
  }).describe('A configured channel, which is a way to route messages to a provider.'),
  channel_id: type('string.uuid').describe('Deprecated, use channel.id instead.'),
  'clicked_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was clicked.'),
  'data?': type('unknown | null').describe(
    'Data associated with the message’s workflow run. Includes the workflow trigger request’s `data` payload merged with any additional data returned by a [fetch function](/designing-workflows/fetch-function). For messages produced after a [batch step](/designing-workflows/batch-function), includes the payload `data` from the most-recent trigger request (the final `activity` in the batch).',
  ),
  engagement_statuses: type(
    type("'seen' | 'read' | 'interacted' | 'link_clicked' | 'archived'").describe(
      'An engagement status for a message. Can be one of: read, seen, interacted, link_clicked, archived.',
    ),
  )
    .array()
    .describe('A list of engagement statuses.'),
  id: type('string').describe('The unique identifier for the message.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  'interacted_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was interacted with.'),
  'link_clicked_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when a link in the message was clicked.'),
  'metadata?': type('unknown | null').describe('The metadata associated with the message.'),
  'read_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was read.'),
  recipient: RecipientReferenceSchema,
  'recipient_snapshot?': type(
    type({
      'channel_id?': type('string | null').describe(
        'The chat channel the message was delivered to (chat channels)',
      ),
      'email?': type('string | null').describe(
        'The email address the message was delivered to (email channels)',
      ),
      'name?': type('string | null').describe('The recipient name at send time (email channels)'),
      'user_id?': type('string | null').describe(
        'The chat user the message was direct-messaged to (chat channels)',
      ),
      'via_incoming_webhook?': type('boolean | null').describe(
        'Whether the chat message was delivered via an incoming webhook',
      ),
    }),
  )
    .or('null')
    .describe(
      'The destination the message was delivered to, captured at send time. Email channels carry `email`/`name`; chat channels carry the destination `channel_id` or `user_id`, or `via_incoming_webhook`. Null when no snapshot was captured.',
    ),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was scheduled to be sent.'),
  'seen_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the message was seen.'),
  source: type({
    __typename: 'string',
    'branch_path?': type(
      type(
        type({
          branch_id: type('string.uuid').describe('The ID of the branch taken.'),
          step_ref: type('string').describe('The reference of the branching step.'),
          step_type: type('string').describe('The type of the branching step.'),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'The branch ancestry of the step that generated the message, outermost first. Each segment is the branching step and the branch taken. Omitted when the step is not nested under a branch.',
      ),
    categories: type('string[]').describe('The categories associated with the message.'),
    key: type('string').describe('The key of the workflow or guide that triggered the message.'),
    'step_ref?': type('string | null').describe(
      'The step reference for the step in the workflow that generated the message.',
    ),
    'type?': type("'broadcast' | 'workflow' | 'guide'").describe(
      'Whether this message was generated from a workflow, broadcast, or guide.',
    ),
    version_id: type('string.uuid').describe(
      'The ID of the version of the workflow or guide that triggered the message.',
    ),
    'workflow_recipient_run_id?': type('string.uuid | null').describe(
      'The unique identifier for the workflow recipient run that generated this message. Only present for workflow/broadcast messages.',
    ),
    'workflow_run_id?': type('string.uuid | null').describe(
      'The unique identifier for the workflow run that generated this message. Only present for workflow/broadcast messages.',
    ),
  }).describe('The workflow or guide that triggered the message.'),
  status: type(
    "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
  ).describe('The message delivery status.'),
  'tenant?': type('string | null').describe(
    'The ID of the `tenant` associated with the message. Only present when a `tenant` is provided on a workflow trigger request.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
  'workflow?': type('string | null').describe(
    'The key of the workflow that generated the message.',
  ),
}).describe('Represents a single message that was generated by a workflow for a given channel.')

export type Message = typeof MessageSchema.infer

export const ListMessagesResponseSchema = type({
  items: type(MessageSchema).array().describe('A list of messages.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of messages.')

export type ListMessagesResponse = typeof ListMessagesResponseSchema.infer

export const WorkflowRecipientRunTriggerSourceSchema = type({
  'audience_key?': type('string | null').describe(
    'The key of the audience that triggered the workflow.',
  ),
  'cancellation_key?': type('string | null').describe(
    'The cancellation key provided when the workflow was triggered via the API.',
  ),
  'schedule_id?': type('string | null').describe(
    'The ID of the schedule that triggered the workflow.',
  ),
  type: type(
    "'api' | 'audience' | 'schedule' | 'broadcast' | 'workflow_step' | 'integration' | 'rehearsal'",
  ).describe(
    'The type of trigger source. One of `api`, `audience`, `schedule`, `broadcast`, `workflow_step`, `integration`, or `rehearsal`.',
  ),
}).describe('Describes how the workflow was triggered.')

export type WorkflowRecipientRunTriggerSource = typeof WorkflowRecipientRunTriggerSourceSchema.infer

export const GuideArchivedRequestSchema = type({
  channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
  guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
  guide_key: type('string').describe('The key of the guide.'),
  guide_step_ref: type('string').describe('The step reference of the guide.'),
  'is_final?': type('boolean').describe('Whether the guide is final.'),
  'tenant?': type('string').describe('The tenant ID of the guide.'),
  'unthrottled?': type('boolean').describe(
    "Whether the guide bypasses its guide group's throttle settings. When true, archiving the guide does not open a new throttle window.",
  ),
}).describe('A request to mark a guide as archived.')

export type GuideArchivedRequest = typeof GuideArchivedRequestSchema.infer

export const MessageEmailContentSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'bcc?': type('string | null').describe('The BCC email addresses.'),
  'cc?': type('string | null').describe('The CC email addresses.'),
  from: type('string').describe("The sender's email address."),
  html_body: type('string').describe('The HTML body of the email message.'),
  'reply_to?': type('string | null').describe('The reply-to email address.'),
  subject_line: type('string').describe('The subject line of the email message.'),
  text_body: type('string').describe('The text body of the email message.'),
  to: type('string').describe("The recipient's email address."),
}).describe('The content of an email message.')

export type MessageEmailContent = typeof MessageEmailContentSchema.infer

export const MessagePushContentSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  body: type('string').describe('The content body of the push notification.'),
  'data?': type('unknown | null').describe('Additional data payload for the push notification.'),
  title: type('string').describe('The title of the push notification.'),
  token: type('string').describe('The device token to send the push notification to.'),
}).describe('Push channel data.')

export type MessagePushContent = typeof MessagePushContentSchema.infer

export const BlockSchema = type({
  content: type('string').describe('The actual content of the block.'),
  name: type('string').describe('The name of the block for identification.'),
  type: type("'text' | 'markdown'").describe(
    'The type of block in a message in a chat (text or markdown).',
  ),
}).describe('A block in a message in a chat.')

export type Block = typeof BlockSchema.infer

export const MessageChatContentSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  connection: type('unknown').describe(
    'The channel data connection from the recipient to the underlying provider.',
  ),
  'metadata?': type('unknown | null').describe(
    'Additional metadata associated with the chat message.',
  ),
  template: type({
    'blocks?': type(type(BlockSchema).array())
      .or('null')
      .describe('The blocks of the message in a chat.'),
    'json_content?': type('unknown | null').describe('The JSON content of the message.'),
    'summary?': type('string | null').describe('The summary of the chat message.'),
  }).describe('The template structure for the chat message.'),
}).describe('The content of a chat message.')

export type MessageChatContent = typeof MessageChatContentSchema.infer

export const MessageInAppFeedContentSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  blocks: type(
    type(MessageInAppFeedContentBlockSchema)
      .or(MessageInAppFeedButtonSetBlockSchema)
      .describe('A block in a message in an app feed.'),
  )
    .array()
    .describe('The blocks of the message in an app feed.'),
}).describe('The content of an in-app feed message.')

export type MessageInAppFeedContent = typeof MessageInAppFeedContentSchema.infer

export const MessageContentsSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  data: type(
    type(
      type(type(MessageEmailContentSchema).or(MessageSmsContentSchema)).or(
        MessagePushContentSchema,
      ),
    ).or(MessageChatContentSchema),
  )
    .or(MessageInAppFeedContentSchema)
    .describe('Content data specific to the channel type.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the message content was created.'),
  message_id: type('string').describe('The unique identifier for the message content.'),
}).describe('The content of a message.')

export type MessageContents = typeof MessageContentsSchema.infer

export const BatchGetMessageContentsResponseSchema = type(MessageContentsSchema)
  .array()
  .describe('A list of `MessageContents`')

export type BatchGetMessageContentsResponse = typeof BatchGetMessageContentsResponseSchema.infer

export const ListSchedulesResponseSchema = type({
  entries: type(ScheduleSchema).array().describe('A list of schedules.'),
  page_info: PageInfoSchema,
}).describe('A response containing a list of schedules.')

export type ListSchedulesResponse = typeof ListSchedulesResponseSchema.infer

export const PreferenceCenterBrandingConfigSchema = type({
  'icon_url?': type('string.url | null').describe(
    'The icon URL for the preference center. Must point to a valid image with an image MIME type.',
  ),
  'logo_url?': type('string.url | null').describe(
    'The logo URL for the preference center. Must point to a valid image with an image MIME type.',
  ),
  'primary_color?': type('string | null').describe(
    'The primary color for the preference center, provided as a hex value.',
  ),
  'primary_color_contrast?': type('string | null').describe(
    'The primary color contrast for the preference center, provided as a hex value.',
  ),
}).describe('The branding for the preference center, sourced from public environment variables.')

export type PreferenceCenterBrandingConfig = typeof PreferenceCenterBrandingConfigSchema.infer

export const PreferenceCenterConfigWithMetadataSchema = type({
  account_name: type('string | null').describe(
    'The name of the account that the preference center is associated with.',
  ),
  branding: type(PreferenceCenterBrandingConfigSchema)
    .and(
      type({
        'dark?': PreferenceCenterBrandingConfigSchema.describe(
          'Optional branding overrides to apply when the preference center is rendered in dark mode. Falls back to the base branding for any unset keys.',
        ),
      }),
    )
    .describe('The branding for the preference center, sourced from public environment variables.'),
  config: PreferenceCenterConfigDataSchema,
  enabled: type('boolean').describe(
    'Whether the preference center is enabled for this environment.',
  ),
  'knock_branding_required?': type('boolean').describe(
    'Whether Knock branding is required in the preference center.',
  ),
  user_email: type('string | null').describe(
    'A display label for the user that the preference center is associated with, resolved as email, then user id.',
  ),
}).describe(
  'The preference center configuration for an environment. Controls whether the preference center is enabled and defines the rows displayed in the UI.',
)

export type PreferenceCenterConfigWithMetadata =
  typeof PreferenceCenterConfigWithMetadataSchema.infer

export const WorkflowRecipientRunEventSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'attempt?': type('number.integer').describe(
    'The attempt number of the workflow recipient run event. Increments for each retry.',
  ),
  'data?': type('unknown | null').describe('Event-specific data associated with the event.'),
  event: type('string').describe('The type of event that occurred.'),
  id: type('string').describe('The unique identifier for the event.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  status: type("'ok' | 'error'").describe(
    'Whether the event represents a successful or error state.',
  ),
  'step_ref?': type('string | null').describe(
    'The reference of the workflow step associated with this event.',
  ),
  'step_type?': type('string | null').describe(
    'The type of workflow step associated with this event.',
  ),
}).describe('An event that occurred during a workflow recipient run.')

export type WorkflowRecipientRunEvent = typeof WorkflowRecipientRunEventSchema.infer

export const DeleteSchedulesRequestSchema = type({
  schedule_ids: type(type('string').describe('Unique identifier for the schedule.'))
    .array()
    .describe('A list of schedule IDs.'),
}).describe('A request to delete a schedule.')

export type DeleteSchedulesRequest = typeof DeleteSchedulesRequestSchema.infer

export const SetObjectRequestSchema = type({
  'channel_data?': InlineChannelDataRequestSchema,
  'locale?': type('string | null').describe(
    'The locale of the object. Used for [message localization](/concepts/translations).',
  ),
  'name?': type('string | null').describe('An optional name for the object.'),
  'preferences?': InlinePreferenceSetRequestSchema,
  'timezone?': type('string | null').describe(
    'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
  ),
  '+': 'delete',
}).describe(
  'A set of parameters to set an object with. Does not include the object id or collection.',
)

export type SetObjectRequest = typeof SetObjectRequestSchema.infer

export const BulkUpdateMessagesForChannelRequestSchema = type({
  'archived?': type("'exclude' | 'include' | 'only'").describe(
    'Limits the results to messages with the given archived status.',
  ),
  'delivery_status?': type(
    "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
  ).describe('Limits the results to messages with the given delivery status.'),
  'engagement_status?': type(
    "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
  ).describe('Limits the results to messages with the given engagement status.'),
  'has_tenant?': type('boolean').describe(
    'Limits the results to messages that have a tenant or not.',
  ),
  'newer_than?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Limits the results to messages inserted after the given date.'),
  'older_than?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Limits the results to messages inserted before the given date.'),
  'recipient_ids?': type('string[]').describe(
    'Limits the results to messages with the given recipient IDs.',
  ),
  'tenants?': type('string[]').describe(
    'Limits the results to messages with the given tenant IDs.',
  ),
  'trigger_data?': type('string').describe(
    'Limits the results to only messages that were generated with the given data. See [trigger data filtering](/api-reference/overview/trigger-data-filtering) for more information.',
  ),
  'workflows?': type('string[]').describe(
    'Limits the results to messages with the given workflow keys.',
  ),
}).describe(
  "Updates message statuses in a specified channel. Use the `channel_id` parameter to target the channel and the `status` parameter to define what the status should be changed to (e.g. `archive`, `unarchive`). Apply to all messages or use filters to target a subset. For in-app channels, messages can be updated indefinitely via this operation. For all other channel types, messages outside the account's retention window will not be updated as part of this operation.",
)

export type BulkUpdateMessagesForChannelRequest =
  typeof BulkUpdateMessagesForChannelRequestSchema.infer

export const GuideActionResponseSchema = type({
  status: type('string').describe("The status of a guide's action."),
}).describe('A response for a guide action.')

export type GuideActionResponse = typeof GuideActionResponseSchema.infer

export const BulkDeleteUsersRequestSchema = type({
  user_ids: type(type('string').describe('The unique identifier of the user.'))
    .array()
    .describe('A list of user IDs.'),
}).describe('A request to delete users in bulk.')

export type BulkDeleteUsersRequest = typeof BulkDeleteUsersRequestSchema.infer

export const TriggerWorkflowRequestSchema = type({
  'actor?': type(RecipientRequestSchema)
    .or('unknown | null')
    .describe(
      'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    ),
  'cancellation_key?': type('string | null').describe(
    'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  ),
  'data?': type('unknown | null').describe(
    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
  ),
  recipients: type(RecipientRequestSchema)
    .array()
    .describe(
      'The recipients to trigger the workflow for. Can inline identify users, objects, or use a list of user IDs. Limited to 1,000 recipients.',
    ),
  'settings?': type(
    type({
      'sandbox_mode?': type('boolean | null').describe(
        'When set to true, overrides the sandbox mode for all channels in this workflow run, messages are not delivered to the underlying providers. If false or not set, the workflow delivers messages normally.',
      ),
      'skip_delay?': type('boolean | null').describe(
        'When set to true, skips all delay steps in the workflow for this trigger request. If false or not set, delay steps execute normally.',
      ),
    }),
  )
    .or('null')
    .describe('Optional settings that control how this workflow trigger is executed.'),
  'tenant?': type(InlineTenantRequestSchema)
    .or('unknown | null')
    .describe(
      'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    ),
}).describe('A request to trigger a notification workflow.')

export type TriggerWorkflowRequest = typeof TriggerWorkflowRequestSchema.infer

export const BatchListMessagesResponseSchema = type(MessageSchema)
  .array()
  .describe('The list of messages that were updated.')

export type BatchListMessagesResponse = typeof BatchListMessagesResponseSchema.infer

export const AudienceMemberRequestSchema = type({
  'tenant?': type('string | null').describe('The unique identifier for the tenant.'),
  user: InlineIdentifyUserRequestSchema.describe(
    'A user object. At minimum must contain an `id` property.',
  ),
}).describe('An audience member.')

export type AudienceMemberRequest = typeof AudienceMemberRequestSchema.infer

export const RemoveAudienceMembersRequestSchema = type({
  members: type(AudienceMemberRequestSchema)
    .array()
    .describe(
      'A list of audience members to remove. You can remove up to 1,000 members per request.',
    ),
}).describe('A request to remove a list of audience members.')

export type RemoveAudienceMembersRequest = typeof RemoveAudienceMembersRequestSchema.infer

export const UserInAppFeedSettingsResponseSchema = type({
  features: type({
    branding_required: type('boolean').describe(
      "Whether branding is required for the user's feed.",
    ),
  }).describe("Features configuration for the user's feed."),
}).describe("The response for the user's feed settings.")

export type UserInAppFeedSettingsResponse = typeof UserInAppFeedSettingsResponseSchema.infer

export const SetTenantRequestSchema = type({
  'channel_data?': type('unknown | null')
    .or(InlineChannelDataRequestSchema)
    .describe('The channel data for the tenant.'),
  'name?': type('string | null').describe('An optional name for the tenant.'),
  'settings?': type({
    'branding?': type({
      'icon_url?': type('string | null').describe(
        'The icon URL for the tenant. Must point to a valid image with an image MIME type.',
      ),
      'logo_url?': type('string | null').describe(
        'The logo URL for the tenant. Must point to a valid image with an image MIME type.',
      ),
      'primary_color?': type('string | null').describe(
        'The primary color for the tenant, provided as a hex value.',
      ),
      'primary_color_contrast?': type('string | null').describe(
        'The primary color contrast for the tenant, provided as a hex value.',
      ),
    }).describe('The branding for the tenant.'),
    'preference_set?': type('unknown | null')
      .or(PreferenceSetRequestSchema)
      .describe('The preference set for the tenant. Used to override the default preference set.'),
  }).describe('The settings for the tenant. Includes branding and preference set.'),
  '+': 'delete',
}).describe(
  'A tenant to be set in the system. You can supply any additional properties on the tenant object.',
)

export type SetTenantRequest = typeof SetTenantRequestSchema.infer

export const ObjectReferenceSchema = type({
  'collection?': type('string').describe('The collection the recipient object belongs to.'),
  'id?': type('string').describe('An identifier for the recipient object.'),
}).describe('A reference to a recipient object.')

export type ObjectReference = typeof ObjectReferenceSchema.infer

export const GuideInteractedRequestSchema = type({
  channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
  guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
  guide_key: type('string').describe('The key of the guide.'),
  guide_step_ref: type('string').describe('The step reference of the guide.'),
  'metadata?': type('unknown').describe('Metadata about the interaction.'),
  'tenant?': type('string').describe('The tenant ID of the guide.'),
}).describe('A request to mark a guide as interacted with.')

export type GuideInteractedRequest = typeof GuideInteractedRequestSchema.infer

export const AuthenticationErrorSchema = type({
  code: type('string').describe('The error code.'),
  message: type('string').describe('The error message.'),
  status: type('number.integer').describe('The HTTP status code.'),
  type: type('string').describe('The error type.'),
}).describe('Authentication error response')

export type AuthenticationError = typeof AuthenticationErrorSchema.infer

export const NotifyResponseSchema = type({
  result_id: type('string').describe(
    'This value allows you to track individual messages associated with this trigger request.',
  ),
}).describe('The response from triggering a workflow.')

export type NotifyResponse = typeof NotifyResponseSchema.infer

export const BulkCreateSchedulesRequestSchema = type({
  schedules: type(
    type({
      'actor?': type(RecipientRequestSchema)
        .or('unknown | null')
        .describe(
          'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
        ),
      'data?': type('unknown | null').describe(
        'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
      ),
      'ending_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The ending date and time for the schedule.'),
      'recipient?': RecipientRequestSchema,
      'repeats?': type(ScheduleRepeatRuleSchema)
        .array()
        .describe('The repeat rule for the schedule.'),
      'scheduled_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The starting date and time for the schedule.'),
      'tenant?': type(InlineTenantRequestSchema)
        .or('unknown | null')
        .describe(
          'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
        ),
      workflow: type('string').describe('The key of the workflow.'),
    }).describe('A schedule represents a recurring workflow execution.'),
  )
    .array()
    .describe('A list of schedules.'),
}).describe(
  'A request to bulk create schedules. Accepts a list of schedules to create. Each schedule must have a single recipient. The recipients do not have to be unique.',
)

export type BulkCreateSchedulesRequest = typeof BulkCreateSchedulesRequestSchema.infer

export const SubscriptionsResponseSchema = type(SubscriptionSchema)
  .array()
  .describe('A response containing a list of subscriptions.')

export type SubscriptionsResponse = typeof SubscriptionsResponseSchema.infer

export const ListObjectPreferenceSetsResponseSchema = type(PreferenceSetSchema)
  .array()
  .describe('A list of preference sets for the object')

export type ListObjectPreferenceSetsResponse = typeof ListObjectPreferenceSetsResponseSchema.infer

export const MessageDeliveryLogResponseSchema = type({
  'body?': type('string | unknown').describe(
    'The body content that was received with the response.',
  ),
  'headers?': type('unknown | null').describe('The headers that were received with the response.'),
  'status?': type('number.integer').describe('The HTTP status code of the response.'),
}).describe('A message delivery log response.')

export type MessageDeliveryLogResponse = typeof MessageDeliveryLogResponseSchema.infer

export const ChannelsForMsTeamsProviderResponseSchema = type({
  ms_teams_channels: type(
    type({
      'createdDateTime?': type('string').describe('Microsoft Teams channel created date and time.'),
      'description?': type('string | null').describe('Microsoft Teams channel description.'),
      displayName: type('string').describe('Microsoft Teams channel name.'),
      id: type('string').describe('Microsoft Teams channel ID.'),
      'isArchived?': type('boolean').describe('Whether the Microsoft Teams channel is archived.'),
      'membershipType?': type('string').describe('Microsoft Teams channel membership type.'),
    }),
  )
    .array()
    .describe('List of Microsoft Teams channels.'),
}).describe('The response from a Microsoft Teams provider request, containing a list of channels.')

export type ChannelsForMsTeamsProviderResponse =
  typeof ChannelsForMsTeamsProviderResponseSchema.infer

export const MessageDeliveryLogRequestSchema = type({
  'body?': type('string | unknown').describe('The body content that was sent with the request.'),
  'headers?': type('unknown | null').describe('The headers that were sent with the request.'),
  'host?': type('string').describe('The host to which the request was sent.'),
  'method?': type("'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'").describe(
    'The HTTP method used for the request.',
  ),
  'path?': type('string').describe('The path of the URL that was requested.'),
  'query?': type('string | null').describe('The query string of the URL that was requested.'),
}).describe('A message delivery log request.')

export type MessageDeliveryLogRequest = typeof MessageDeliveryLogRequestSchema.infer

export const MessageDeliveryLogSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  environment_id: type('string.uuid').describe(
    'The ID of the environment in which the message delivery occurred.',
  ),
  id: type('string').describe('The unique identifier for the message delivery log.'),
  inserted_at: type('string').describe('Timestamp when the message delivery log was created.'),
  request: MessageDeliveryLogRequestSchema,
  response: MessageDeliveryLogResponseSchema,
  service_name: type('string').describe('The name of the service that processed the delivery.'),
}).describe(
  'A message delivery log contains a `request` from Knock to a downstream provider and the `response` that was returned.',
)

export type MessageDeliveryLog = typeof MessageDeliveryLogSchema.infer

export const ListMessageDeliveryLogsResponseSchema = type({
  items: type(MessageDeliveryLogSchema)
    .array()
    .describe(
      'Returns a paginated list of delivery logs from the downstream provider for the specified message. For Knock in-app channels, the delivery logs will always be an empty list.',
    ),
  page_info: PageInfoSchema,
}).describe('A message delivery log response.')

export type ListMessageDeliveryLogsResponse = typeof ListMessageDeliveryLogsResponseSchema.infer

export const PushChannelDataFullSchema = type({
  devices: type(
    type({
      'locale?': type('string | null').describe(
        'The locale of the object. Used for [message localization](/concepts/translations).',
      ),
      'timezone?': type('string | null').describe(
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
      token: type('string').describe('The device token to send the push notification to.'),
    }),
  )
    .array()
    .describe(
      'A list of devices. Each device contains a token, and optionally a locale and timezone.',
    ),
  tokens: type(type('string').describe('The device token to send the push notification to.'))
    .array()
    .describe('A list of push channel tokens.'),
}).describe('Push channel data.')

export type PushChannelDataFull = typeof PushChannelDataFullSchema.infer

export const NotifyRequestSchema = type({
  actor: RecipientReferenceSchema,
  'cancellation_key?': type('string | null').describe(
    'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  ),
  'data?': type('unknown | null').describe(
    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
  ),
  name: type('string').describe('The key of the workflow to trigger.'),
  recipients: type(RecipientReferenceSchema).array().describe('A list of recipients.'),
}).describe('A request to trigger a notification workflow.')

export type NotifyRequest = typeof NotifyRequestSchema.infer

export const MsTeamsAuthCheckResponseSchema = type({
  connection: type({
    'ms_teams_tenant_id?': type('string | null').describe(
      'The Microsoft Teams tenant ID for the connected tenant.',
    ),
    ok: type('boolean').describe('Whether the Microsoft Teams connection is valid.'),
    'reason?': type('string | null').describe(
      'The reason for the Microsoft Teams connection if it is not valid.',
    ),
  }).describe('A Microsoft Teams connection object.'),
}).describe('The response from a Microsoft Teams auth check request.')

export type MsTeamsAuthCheckResponse = typeof MsTeamsAuthCheckResponseSchema.infer

export const SlackAuthCheckResponseSchema = type({
  connection: type({
    ok: type('boolean').describe('Whether the Slack connection is valid.'),
    'reason?': type('string | null').describe(
      'The reason for the Slack connection if it is not valid.',
    ),
  }).describe('A Slack connection object.'),
}).describe('The response from a Slack auth check request.')

export type SlackAuthCheckResponse = typeof SlackAuthCheckResponseSchema.infer

export const IdentifyUserRequestSchema = type({
  'avatar?': type('string | null').describe('A URL for the avatar of the user.'),
  'channel_data?': type(InlineChannelDataRequestSchema)
    .or('null')
    .describe(
      "Channel-specific information that's needed to deliver a notification to an end provider.",
    ),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The creation date of the user from your system.'),
  'email?': type('string | null').describe('The primary email address for the user.'),
  'locale?': type('string | null').describe(
    'The locale of the user. Used for [message localization](/concepts/translations).',
  ),
  'name?': type('string | null').describe('Display name of the user.'),
  'phone_number?': type('string | null').describe(
    'The [E.164](https://www.twilio.com/docs/glossary/what-e164) phone number of the user (required for SMS channels).',
  ),
  'preferences?': type(InlinePreferenceSetRequestSchema)
    .or('null')
    .describe('A set of preferences for the user.'),
  'timezone?': type('string | null').describe(
    'The timezone of the user. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
  ),
  '+': 'delete',
}).describe(
  "A set of parameters to identify a user with. Does not include the user ID, as that's specified elsewhere in the request. You can supply any additional properties you'd like to upsert for the user.",
)

export type IdentifyUserRequest = typeof IdentifyUserRequestSchema.infer

export const SetTenantResponseSchema = TenantSchema.describe('The response from setting a tenant.')

export type SetTenantResponse = typeof SetTenantResponseSchema.infer

export const WorkflowRecipientRunSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'actor?': type(RecipientReferenceSchema)
    .or('unknown | null')
    .describe('The actor who triggered the workflow recipient run.'),
  'error_count?': type('number.integer').describe(
    'The number of errors encountered during the workflow recipient run.',
  ),
  id: type('string.uuid').describe(
    'The unique identifier for the workflow recipient run (per-recipient).',
  ),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  recipient: RecipientReferenceSchema,
  status: type(
    "'queued' | 'processing' | 'paused' | 'completed' | 'cancelled' | 'exited'",
  ).describe(
    'The current status of the workflow recipient run. One of `queued`, `processing`, `paused`, `completed`, or `cancelled`.',
  ),
  'tenant?': type('string | null').describe(
    'The tenant associated with the workflow recipient run.',
  ),
  trigger_source: WorkflowRecipientRunTriggerSourceSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
  workflow: type('string').describe('The key of the workflow that was executed.'),
  workflow_run_id: type('string.uuid').describe(
    'The identifier for the top-level workflow run shared across all recipients in a single trigger.',
  ),
}).describe(
  'A workflow recipient run represents an individual execution of a workflow for a specific recipient.',
)

export type WorkflowRecipientRun = typeof WorkflowRecipientRunSchema.infer

export const ListWorkflowRecipientRunsResponseSchema = type({
  items: type(WorkflowRecipientRunSchema).array().describe('A list of workflow recipient runs.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of workflow recipient runs.')

export type ListWorkflowRecipientRunsResponse = typeof ListWorkflowRecipientRunsResponseSchema.infer

export const PreferenceSetWorkflowsSchema = type({
  '[string]': PreferenceSetWorkflowCategorySettingSchema,
}).describe(
  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
)

export type PreferenceSetWorkflows = typeof PreferenceSetWorkflowsSchema.infer

export const ListSubscriptionsResponseSchema = type({
  entries: type(SubscriptionSchema).array().describe('A list of subscriptions.'),
  page_info: PageInfoSchema,
}).describe('A response containing a list of subscriptions.')

export type ListSubscriptionsResponse = typeof ListSubscriptionsResponseSchema.infer

export const SuccessResponseSchema = type({
  'ok?': type('string').describe('OK response.'),
}).describe('A response indicating the operation was successful.')

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const UserRecipientSchema = type('string').describe(
  'The ID of the user which is used as the reference for the recipient.',
)

export type UserRecipient = typeof UserRecipientSchema.infer

export const ListActivitiesResponseSchema = type({
  items: type(ActivitySchema).array().describe('A list of activities.'),
  page_info: PageInfoSchema,
}).describe(
  'Returns a paginated list of `activities` associated with a given message. For messages produced after a [batch step](/designing-workflows/batch-function), this will contain one or more activities. Non-batched messages will always return a single activity.',
)

export type ListActivitiesResponse = typeof ListActivitiesResponseSchema.infer

export const UpdateSchedulesRequestSchema = type({
  'actor?': type(RecipientReferenceSchema)
    .or('unknown | null')
    .describe(
      'A map of properties describing a user or an object to identify in Knock and mark as who or what performed the action.',
    ),
  'data?': type('unknown | null').describe(
    'An optional map of data to pass into the workflow execution. There is a 10MB limit on the size of the full `data` payload. Any individual string value greater than 1024 bytes in length will be [truncated](/developer-tools/api-logs#log-truncation) in your logs.',
  ),
  'ending_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The ending date and time for the schedule.'),
  'repeats?': type(ScheduleRepeatRuleSchema).array().describe('The repeat rule for the schedule.'),
  schedule_ids: type(type('string.uuid').describe('Unique identifier for the schedule.'))
    .array()
    .describe('A list of schedule IDs.'),
  'scheduled_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The starting date and time for the schedule.'),
  'tenant?': type(InlineTenantRequestSchema)
    .or('unknown | null')
    .describe(
      'The tenant to trigger the workflow for. Triggering with a tenant will use any tenant-level overrides associated with the tenant object, and all messages produced from workflow runs will be tagged with the tenant.',
    ),
}).describe('A request to update a schedule.')

export type UpdateSchedulesRequest = typeof UpdateSchedulesRequestSchema.infer

export const ListMessageEventsResponseSchema = type({
  items: type(MessageEventSchema).array().describe('A list of message events.'),
  page_info: PageInfoSchema,
}).describe(
  'Returns a paginated list of [delivery and engagement](/send-notifications/message-statuses) events for the specified message.',
)

export type ListMessageEventsResponse = typeof ListMessageEventsResponseSchema.infer

export const BulkDeleteSubscriptionsRequestSchema = type({
  subscriptions: type(
    type({
      id: type('string').describe('Unique identifier for the object.'),
      recipients: type(RecipientReferenceSchema)
        .array()
        .describe(
          'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
        ),
    }).describe('A list of subscriptions. 1 subscribed-to id, and N subscriber recipients.'),
  )
    .array()
    .describe('A nested list of subscriptions.'),
}).describe(
  'A request to delete subscriptions for many groups of 1 subscribed-to object, N subscriber recipients.',
)

export type BulkDeleteSubscriptionsRequest = typeof BulkDeleteSubscriptionsRequestSchema.infer

export const AddAudienceMembersRequestSchema = type({
  members: type(AudienceMemberRequestSchema)
    .array()
    .describe('A list of audience members to add. You can add up to 1,000 members per request.'),
}).describe('A request to add a list of audience members.')

export type AddAudienceMembersRequest = typeof AddAudienceMembersRequestSchema.infer

export const TriggerWorkflowResponseSchema = type({
  workflow_run_id: type('string.uuid').describe(
    'This value allows you to track individual messages associated with this trigger request.',
  ),
}).describe('The response from triggering a workflow.')

export type TriggerWorkflowResponse = typeof TriggerWorkflowResponseSchema.infer

export const UpsertSubscriptionsRequestSchema = type({
  'properties?': type('unknown | null').describe(
    'The custom properties associated with the subscription relationship.',
  ),
  recipients: type(RecipientRequestSchema)
    .array()
    .describe(
      'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    ),
}).describe('A request to upsert subscriptions for a set of recipients.')

export type UpsertSubscriptionsRequest = typeof UpsertSubscriptionsRequestSchema.infer

export const GuideResetRequestSchema = type({
  guide_key: type('string').describe('The key of the guide.'),
  'tenant?': type('string').describe('The tenant ID of the guide.'),
}).describe("A request to reset a guide's engagement state.")

export type GuideResetRequest = typeof GuideResetRequestSchema.infer

export const BatchMessagesStatusRequestSchema = type({
  message_ids: type(type('string').describe('The message ID to update the status of.'))
    .array()
    .describe('The message IDs to update the status of.'),
}).describe('Request to update the status of multiple messages in batch.')

export type BatchMessagesStatusRequest = typeof BatchMessagesStatusRequestSchema.infer

export const ListTenantsResponseSchema = type({
  entries: type(TenantSchema).array().describe('A list of tenants.'),
  page_info: PageInfoSchema,
}).describe('A response containing a list of tenants.')

export type ListTenantsResponse = typeof ListTenantsResponseSchema.infer

export const CancelRequestSchema = type({
  cancellation_key: type('string').describe(
    'A key that is used to reference a specific workflow trigger request when issuing a [workflow cancellation](/send-notifications/canceling-workflows) request. Must be provided while triggering a workflow in order to enable subsequent cancellation. Should be unique across trigger requests to avoid unintentional cancellations.',
  ),
  name: type('string').describe('The key of the workflow to cancel.'),
  'recipients?': type(RecipientReferenceSchema)
    .array()
    .describe(
      'A list of recipients to cancel the notification for. If omitted, cancels for all recipients associated with the cancellation key.',
    ),
}).describe(
  'When invoked using a specific workflow key and cancellation key, will cancel any queued workflow runs associated with that key/cancellation key pair. Can optionally provide one or more recipients to scope the request to.',
)

export type CancelRequest = typeof CancelRequestSchema.infer

export const WorkflowRecipientRunDetailSchema = type(WorkflowRecipientRunSchema)
  .and(
    type({
      events: type(WorkflowRecipientRunEventSchema)
        .array()
        .describe('A list of events that occurred during the workflow recipient run.'),
    }),
  )
  .describe('A single workflow recipient run with its events.')

export type WorkflowRecipientRunDetail = typeof WorkflowRecipientRunDetailSchema.infer

export const GuideSeenRequestSchema = type({
  channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
  content: type('unknown').describe('The content of the guide.'),
  'data?': type('unknown').describe('The data of the guide.'),
  guide_id: type('string.uuid').describe('The unique identifier for the guide.'),
  guide_key: type('string').describe('The key of the guide.'),
  guide_step_ref: type('string').describe('The step reference of the guide.'),
  'tenant?': type('string').describe('The tenant ID of the guide.'),
}).describe('A request to mark a guide as seen.')

export type GuideSeenRequest = typeof GuideSeenRequestSchema.infer

export const ListAudienceMembersResponseSchema = type({
  entries: type(AudienceMemberSchema).array().describe('A list of audience members.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of audience members.')

export type ListAudienceMembersResponse = typeof ListAudienceMembersResponseSchema.infer

export const BulkSetObjectRequestSchema = type({
  'channel_data?': type(InlineChannelDataRequestSchema)
    .or('unknown | null')
    .describe(
      'An optional set of [channel data](/managing-recipients/setting-channel-data) for the object. This is a list of `ChannelData` objects.',
    ),
  'created_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the resource was created.'),
  id: type('string').describe('Unique identifier for the object.'),
  'name?': type('string | null').describe('An optional name for the object.'),
  'preferences?': type(InlinePreferenceSetRequestSchema)
    .or('unknown | null')
    .describe('An optional set of [preferences](/concepts/preferences) for the object.'),
  '+': 'delete',
}).describe('A custom [Object](/concepts/objects) entity which belongs to a collection.')

export type BulkSetObjectRequest = typeof BulkSetObjectRequestSchema.infer

export const BulkPreferenceSetRequestSchema = type({
  'categories?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the category and the values are the preference settings for that category.',
    ),
  'channel_types?': type(PreferenceSetChannelTypesSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel type and the values are the preference settings for that channel type.',
    ),
  'channels?': type(PreferenceSetChannelsSchema)
    .or('unknown | null')
    .describe(
      'An object where the key is the channel ID and the values are the preference settings for that channel ID.',
    ),
  'commercial_subscribed?': type(type('boolean').or(PreferenceSetCommercialSubscribedSettingSchema))
    .or('unknown | null')
    .describe(
      'Whether the recipient is subscribed to commercial communications. When false, the recipient will not receive commercial workflow notifications. Can also be set to a settings object with conditions that are evaluated at notification send time.',
    ),
  'id?': type('string').describe(
    'Identifier for the preference set to update. Can be `default` or a tenant ID.',
  ),
  'workflows?': type(
    type({ '[string]': PreferenceSetWorkflowCategorySettingSchema }).describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
  )
    .or('unknown | null')
    .describe(
      'An object where the key is the workflow key and the values are the preference settings for that workflow.',
    ),
}).describe(
  'A preference set to apply in a bulk operation. Always replaces existing preferences for the specified set.',
)

export type BulkPreferenceSetRequest = typeof BulkPreferenceSetRequestSchema.infer

export const BulkSetUserPreferencesRequestSchema = type({
  preferences: BulkPreferenceSetRequestSchema,
  user_ids: type(type('string').describe('The unique identifier of the user.'))
    .array()
    .describe('A list of user IDs.'),
}).describe('A request to set preferences for a set of users in bulk.')

export type BulkSetUserPreferencesRequest = typeof BulkSetUserPreferencesRequestSchema.infer

export const BulkSetTenantsRequestSchema = type({
  tenants: type(InlineTenantRequestSchema).array().describe('The tenants to be upserted.'),
}).describe('A request to set tenants in bulk.')

export type BulkSetTenantsRequest = typeof BulkSetTenantsRequestSchema.infer

export const PreferenceSetRequestWorkflowsSchema = type({
  '[string]': PreferenceSetWorkflowCategorySettingSchema,
}).describe(
  'An object where the key is the workflow key and the values are the preference settings for that workflow.',
)

export type PreferenceSetRequestWorkflows = typeof PreferenceSetRequestWorkflowsSchema.infer

export const UserReferenceSchema = type('string').describe(
  'The ID of the user which is used as the reference for the recipient.',
)

export type UserReference = typeof UserReferenceSchema.infer

export const ChannelDataRequestSchema = type({
  data: type(
    type(
      type(
        type(
          type(
            type(type(PushChannelDataTokensOnlySchema).or(PushChannelDataDevicesOnlySchema)).or(
              AWSSNSPushChannelDataTargetARNsOnlySchema,
            ),
          ).or(AWSSNSPushChannelDataDevicesOnlySchema),
        ).or(OneSignalChannelDataPlayerIdsOnlySchema),
      ).or(SlackChannelDataSchema),
    ).or(MsTeamsChannelDataSchema),
  )
    .or(DiscordChannelDataSchema)
    .describe('Channel data for a given channel type.'),
}).describe('A request to set channel data for a type of channel.')

export type ChannelDataRequest = typeof ChannelDataRequestSchema.infer

export const GuideUnarchivedRequestSchema = type({
  guide_key: type('string').describe('The key of the guide.'),
  'tenant?': type('string').describe('The tenant ID of the guide.'),
}).describe('A request to mark a guide as unarchived.')

export type GuideUnarchivedRequest = typeof GuideUnarchivedRequestSchema.infer

export const ListObjectsResponseSchema = type({
  entries: type(ObjectSchema).array().describe('A list of objects.'),
  page_info: PageInfoSchema,
}).describe('A paginated list of objects in a collection.')

export type ListObjectsResponse = typeof ListObjectsResponseSchema.infer

export const BulkOperationSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  'completed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the bulk operation was completed.'),
  'error_count?': type('number.integer').describe('The number of failed operations.'),
  'error_items?': type(
    type({
      'collection?': type('string | null').describe('The collection this object belongs to.'),
      id: type('string').describe('Unique identifier for the object.'),
    }),
  )
    .array()
    .describe('A list of items that failed to be processed.'),
  estimated_total_rows: type('number.integer').describe(
    'The estimated total number of rows to process.',
  ),
  'failed_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the bulk operation failed.'),
  id: type('string.uuid').describe('Unique identifier for the bulk operation.'),
  inserted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the resource was created.'),
  name: type('string').describe('The name of the bulk operation.'),
  processed_rows: type('number.integer').describe('The number of rows processed so far.'),
  'progress_path?': type('string.url').describe("The URI to the bulk operation's progress."),
  'started_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('Timestamp when the bulk operation was started.'),
  status: type("'queued' | 'processing' | 'completed' | 'failed'").describe(
    'The status of the bulk operation.',
  ),
  success_count: type('number.integer').describe('The number of successful operations.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the resource was last updated.'),
}).describe('A bulk operation entity.')

export type BulkOperation = typeof BulkOperationSchema.infer

export const DeleteSubscriptionsRequestSchema = type({
  recipients: type(RecipientReferenceSchema)
    .array()
    .describe(
      'The recipients of the subscription. You can subscribe up to 100 recipients to an object at a time.',
    ),
}).describe('A request to delete subscriptions for a set of recipients.')

export type DeleteSubscriptionsRequest = typeof DeleteSubscriptionsRequestSchema.infer

export const AWSSNSPushChannelDataFullSchema = type({
  devices: type(
    type({
      'locale?': type('string | null').describe(
        'The locale of the object. Used for [message localization](/concepts/translations).',
      ),
      target_arn: type('string').describe(
        'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
      ),
      'timezone?': type('string | null').describe(
        'The timezone of the object. Must be a valid [tz database time zone string](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones). Used for [recurring schedules](/concepts/schedules#scheduling-workflows-with-recurring-schedules-for-recipients).',
      ),
    }),
  )
    .array()
    .describe(
      'A list of devices. Each device contains a target_arn, and optionally a locale and timezone.',
    ),
  target_arns: type(
    type('string').describe(
      'The ARN of a platform endpoint associated with a platform application and a device token. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    ),
  )
    .array()
    .describe(
      'A list of platform endpoint ARNs. See [Setting up an Amazon SNS platform endpoint for mobile notifications](https://docs.aws.amazon.com/sns/latest/dg/mobile-platform-endpoint.html).',
    ),
}).describe('AWS SNS push channel data.')

export type AWSSNSPushChannelDataFull = typeof AWSSNSPushChannelDataFullSchema.infer

export const ChannelDataSchema = type({
  __typename: type('string').describe('The typename of the schema.'),
  channel_id: type('string.uuid').describe('The unique identifier for the channel.'),
  data: type(
    type(
      type(
        type(type(PushChannelDataFullSchema).or(AWSSNSPushChannelDataFullSchema)).or(
          OneSignalChannelDataPlayerIdsOnlySchema,
        ),
      ).or(SlackChannelDataSchema),
    ).or(MsTeamsChannelDataSchema),
  )
    .or(DiscordChannelDataSchema)
    .describe('Channel data for a given channel type.'),
  'provider?': type(
    "'push_fcm' | 'push_apns' | 'push_aws_sns' | 'push_expo' | 'push_one_signal' | 'chat_slack' | 'chat_ms_teams' | 'chat_discord' | 'http_knock_webhook'",
  ).describe('The type of provider.'),
}).describe('Channel data for a given channel type.')

export type ChannelData = typeof ChannelDataSchema.infer

export const BulkDeleteObjectsRequestSchema = type({
  object_ids: type('string[]').describe('List of object IDs to delete.'),
}).describe('Request body for bulk deleting objects.')

export type BulkDeleteObjectsRequest = typeof BulkDeleteObjectsRequestSchema.infer

export const BatchMessagesInteractedRequestSchema = type({
  message_ids: type('string[]').describe('The message IDs to batch mark as interacted with.'),
  'metadata?': type('unknown | null').describe('Metadata about the interaction.'),
}).describe('A request to batch mark messages as interacted with.')

export type BatchMessagesInteractedRequest = typeof BatchMessagesInteractedRequestSchema.infer

export const BulkSetObjectsRequestSchema = type({
  objects: type(BulkSetObjectRequestSchema).array().describe('A list of objects.'),
}).describe('A request to set objects in bulk.')

export type BulkSetObjectsRequest = typeof BulkSetObjectsRequestSchema.infer

export const BearerAuthSecurityScheme = { bearerFormat: 'JWT', scheme: 'bearer', type: 'http' }

export const getV1ObjectsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const putV1ObjectsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
  json: { '~standard': SetObjectRequestSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const deleteV1ObjectsCollectionIdHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
})

export const putV1UsersUserIdGuidesMessagesInteractedHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideInteractedRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const postV1IntegrationsCensusCustomDestinationHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the RPC request.'),
      jsonrpc: type('string').describe('The JSON-RPC version.'),
      method: type('string').describe('The method name to execute.'),
      'params?': type('unknown').describe('The parameters for the method.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('The request ID.'),
      'result?': type('unknown').describe('The result of the RPC call.'),
    })['~standard'],
  },
})

export const getV1UsersUserIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'objects[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RecipientReferenceSchema).array(),
      ),
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListSubscriptionsResponseSchema['~standard'] },
})

export const postV1WorkflowsKeyCancelHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': CancelWorkflowRequestSchema['~standard'] },
})

export const putV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideArchivedRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const deleteV1UsersUserIdGuidesMessagesArchivedHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideUnarchivedRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdChannelTypesHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1MessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': 'string',
      'channel_id?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': 'string',
      'workflow_run_id?': 'string.uuid',
      'workflow_recipient_run_id?': 'string.uuid',
      'trigger_data?': 'string',
      'inserted_at.gt?': 'string',
      'inserted_at.gte?': 'string',
      'inserted_at.lt?': 'string',
      'inserted_at.lte?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1ProvidersMsTeamsChannelIdChannelsHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      ms_teams_tenant_object: 'string',
      team_id: 'string',
      'query_options.$filter?': 'string',
      'query_options.$select?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChannelsForMsTeamsProviderResponseSchema['~standard'] },
})

export const putV1MessagesMessageIdInteractedHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  json: { '~standard': MessageInteractedRequestSchema['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1MessagesMessageIdEventsHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListMessageEventsResponseSchema['~standard'] },
})

export const getV1UsersUserIdMessagesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': 'string',
      'channel_id?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': 'string',
      'workflow_run_id?': 'string.uuid',
      'workflow_recipient_run_id?': 'string.uuid',
      'trigger_data?': 'string',
      'inserted_at.gt?': 'string',
      'inserted_at.gte?': 'string',
      'inserted_at.lt?': 'string',
      'inserted_at.lte?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const putV1ProvidersSlackChannelIdRevokeAccessHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ access_token_object: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'ok?': type('string').describe('OK response.') }).describe(
      'A response indicating the operation was successful.',
    )['~standard'],
  },
})

export const postV1ObjectsCollectionBulkDeleteHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: { '~standard': BulkDeleteObjectsRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdWorkflowsHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1UsersUserIdGuidesChannelIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', channel_id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({ 'tenant?': 'string', 'data?': 'string', 'type?': 'string' })['~standard'],
  },
  response: { '~standard': GuidesResponseSchema['~standard'] },
})

export const getV1UsersUserIdSchedulesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'workflow?': 'string',
      'tenant?': 'string',
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListSchedulesResponseSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdCategoriesKeyHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1MessagesMessageIdContentHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageContentsSchema['~standard'] },
})

export const getV1ProvidersMsTeamsChannelIdAuthCheckHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ ms_teams_tenant_object: 'string' })['~standard'] },
  response: { '~standard': MsTeamsAuthCheckResponseSchema['~standard'] },
})

export const putV1ProvidersMsTeamsChannelIdRevokeAccessHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ ms_teams_tenant_object: 'string' })['~standard'] },
  response: {
    '~standard': type({ 'ok?': type('string').describe('OK response.') }).describe(
      'A response indicating the operation was successful.',
    )['~standard'],
  },
})

export const getV1UsersUserIdFeedsIdSettingsHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', id: 'string.uuid' })['~standard'] },
  response: { '~standard': UserInAppFeedSettingsResponseSchema['~standard'] },
})

export const putV1UsersUserIdGuidesEngagementsResetHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideResetRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const getV1ObjectsCollectionObjectIdPreferencesHandler = defineHandler({
  param: { '~standard': type({ object_id: 'string', collection: 'string' })['~standard'] },
  response: {
    '~standard': type(PreferenceSetSchema)
      .array()
      .describe('A list of preference sets for the object')['~standard'],
  },
})

export const getV1MessagesMessageIdActivitiesHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'trigger_data?': 'string',
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListActivitiesResponseSchema['~standard'] },
})

export const getV1TenantsHandler = defineHandler({
  query: {
    '~standard': type({
      'tenant_id?': 'string',
      'name?': 'string',
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListTenantsResponseSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1ObjectsCollectionIdMessagesHandler = defineHandler({
  param: { '~standard': type({ collection: 'string', id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tenant?': 'string',
      'channel_id?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'queued' | 'sent' | 'delivered' | 'delivery_attempted' | 'undelivered' | 'not_sent' | 'bounced'",
        ).array(),
      ),
      'engagement_status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'link_clicked' | 'interacted'",
        ).array(),
      ),
      'message_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'source?': 'string',
      'workflow_run_id?': 'string.uuid',
      'workflow_recipient_run_id?': 'string.uuid',
      'trigger_data?': 'string',
      'inserted_at.gt?': 'string',
      'inserted_at.gte?': 'string',
      'inserted_at.lt?': 'string',
      'inserted_at.lte?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListMessagesResponseSchema['~standard'] },
})

export const postV1NotifyHandler = defineHandler({
  json: { '~standard': NotifyRequestSchema['~standard'] },
  response: { '~standard': NotifyResponseSchema['~standard'] },
})

export const postV1MessagesBatchArchivedHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1UsersUserIdFeedsIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', id: 'string.uuid' })['~standard'] },
  query: {
    '~standard': type({
      'status?': "'unread' | 'read' | 'unseen' | 'seen' | 'all'",
      'source?': 'string',
      'tenant?': 'string',
      'has_tenant?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'workflow_categories?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'archived?': "'exclude' | 'include' | 'only'",
      'trigger_data?': 'string',
      'locale?': 'string',
      'exclude?': 'string',
      'mode?': "'compact' | 'rich'",
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'inserted_at.gt?': 'string',
      'inserted_at.gte?': 'string',
      'inserted_at.lt?': 'string',
      'inserted_at.lte?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserInAppFeedResponseSchema['~standard'] },
})

export const postV1MessagesBatchUnarchivedHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1ProvidersMsTeamsChannelIdTeamsHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      ms_teams_tenant_object: 'string',
      'query_options.$filter?': 'string',
      'query_options.$select?': 'string',
      'query_options.$top?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_options.$skiptoken?': 'string',
    })['~standard'],
  },
  response: { '~standard': TeamsForMsTeamsProviderResponseSchema['~standard'] },
})

export const postV1UsersUserIdMergeHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': MergeUserRequestSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const postV1ObjectsCollectionBulkSubscriptionsDeleteHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: { '~standard': BulkDeleteSubscriptionsRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdCategoriesHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1ObjectsCollectionHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
    })['~standard'],
  },
  response: { '~standard': ListObjectsResponseSchema['~standard'] },
})

export const getV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'order?': "'asc' | 'desc'",
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListUsersResponseSchema['~standard'] },
})

export const getV1WorkflowRecipientRunsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WorkflowRecipientRunDetailSchema['~standard'] },
})

export const putV1MessagesMessageIdSeenHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV1MessagesMessageIdSeenHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1ProvidersSlackChannelIdAuthCheckHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: { '~standard': type({ access_token_object: 'string' })['~standard'] },
  response: { '~standard': SlackAuthCheckResponseSchema['~standard'] },
})

export const postV1UsersBulkDeleteHandler = defineHandler({
  json: { '~standard': BulkDeleteUsersRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const postV1NotifyCancelHandler = defineHandler({
  json: { '~standard': CancelRequestSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesTypeHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdChannelTypesHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const postV1UsersBulkIdentifyHandler = defineHandler({
  json: { '~standard': BulkIdentifyUsersRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const postV1TenantsBulkSetHandler = defineHandler({
  json: { '~standard': BulkSetTenantsRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const getV1AudiencesKeyMembersHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  response: { '~standard': ListAudienceMembersResponseSchema['~standard'] },
})

export const postV1AudiencesKeyMembersHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'create_audience?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AddAudienceMembersRequestSchema['~standard'] },
})

export const deleteV1AudiencesKeyMembersHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': RemoveAudienceMembersRequestSchema['~standard'] },
})

export const putV1MessagesMessageIdArchivedHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV1MessagesMessageIdArchivedHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postV1WorkflowsKeyTriggerHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
  json: { '~standard': TriggerWorkflowRequestSchema['~standard'] },
  response: { '~standard': TriggerWorkflowResponseSchema['~standard'] },
})

export const putV1UsersUserIdGuidesMessagesMessageIdArchivedHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideArchivedRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const postV1TenantsBulkDeleteHandler = defineHandler({
  query: {
    '~standard': type({
      tenant_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const deleteV1MessagesMessageIdUnreadHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const putV1UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': IdentifyUserRequestSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteV1UsersUserIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
})

export const postV1MessagesBatchInteractedHandler = defineHandler({
  json: { '~standard': BatchMessagesInteractedRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1TenantsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'resolve_full_preference_settings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': TenantSchema['~standard'] },
})

export const putV1TenantsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'resolve_full_preference_settings?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  json: { '~standard': SetTenantRequestSchema['~standard'] },
  response: { '~standard': SetTenantResponseSchema['~standard'] },
})

export const deleteV1TenantsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const putV1UsersUserIdGuidesMessagesSeenHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideSeenRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const deleteV1MessagesMessageIdUnseenHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ object_id: 'string', collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': "'recipient' | 'object'",
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to("'preferences'[]"),
      'recipients[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RecipientReferenceSchema).array(),
      ),
      'objects[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ObjectReferenceSchema).array(),
      ),
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListSubscriptionsResponseSchema['~standard'] },
})

export const postV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ object_id: 'string', collection: 'string' })['~standard'] },
  json: { '~standard': UpsertSubscriptionsRequestSchema['~standard'] },
  response: { '~standard': SubscriptionsResponseSchema['~standard'] },
})

export const deleteV1ObjectsCollectionObjectIdSubscriptionsHandler = defineHandler({
  param: { '~standard': type({ object_id: 'string', collection: 'string' })['~standard'] },
  json: { '~standard': DeleteSubscriptionsRequestSchema['~standard'] },
  response: { '~standard': SubscriptionsResponseSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1MessagesMessageIdReadHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const deleteV1MessagesMessageIdReadHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1UsersUserIdPreferenceCenterConfigHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': PreferenceCenterConfigWithMetadataSchema['~standard'] },
})

export const getV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', channel_id: 'string.uuid' })['~standard'] },
  response: { '~standard': ChannelDataSchema['~standard'] },
})

export const putV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', channel_id: 'string.uuid' })['~standard'] },
  json: { '~standard': ChannelDataRequestSchema['~standard'] },
  response: { '~standard': ChannelDataSchema['~standard'] },
})

export const deleteV1UsersUserIdChannelDataChannelIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', channel_id: 'string.uuid' })['~standard'] },
})

export const putV1UsersUserIdPreferencesIdWorkflowsKeyHandler = defineHandler({
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const getV1SchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      workflow: 'string',
      'recipients[]?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(RecipientReferenceSchema).array(),
        )
        .describe('A list of recipient references to filter by.'),
      'tenant?': 'string',
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListSchedulesResponseSchema['~standard'] },
})

export const putV1SchedulesHandler = defineHandler({
  json: { '~standard': UpdateSchedulesRequestSchema['~standard'] },
  response: { '~standard': SchedulesResponseSchema['~standard'] },
})

export const postV1SchedulesHandler = defineHandler({
  json: { '~standard': CreateSchedulesRequestSchema['~standard'] },
  response: { '~standard': SchedulesResponseSchema['~standard'] },
})

export const deleteV1SchedulesHandler = defineHandler({
  json: { '~standard': DeleteSchedulesRequestSchema['~standard'] },
  response: { '~standard': SchedulesResponseSchema['~standard'] },
})

export const getV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', id: 'string' })['~standard'],
  },
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', id: 'string' })['~standard'],
  },
  json: { '~standard': PreferenceSetRequestSchema['~standard'] },
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const deleteV1ObjectsCollectionObjectIdPreferencesIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', id: 'string' })['~standard'],
  },
})

export const putV1UsersUserIdGuidesMessagesMessageIdSeenHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideSeenRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const postV1ObjectsCollectionBulkSetHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: { '~standard': BulkSetObjectsRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const postV1IntegrationsHightouchEmbeddedDestinationHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe('The unique identifier for the RPC request.'),
      jsonrpc: type('string').describe('The JSON-RPC version.'),
      method: type('string').describe('The method name to execute.'),
      'params?': type('unknown').describe('The parameters for the method.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('The request ID.'),
      'result?': type('unknown').describe('The result of the RPC call.'),
    })['~standard'],
  },
})

export const postV1MessagesBatchUnseenHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1ObjectsCollectionIdSchedulesHandler = defineHandler({
  param: { '~standard': type({ id: 'string', collection: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'tenant?': 'string',
      'workflow?': 'string',
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListSchedulesResponseSchema['~standard'] },
})

export const postV1SchedulesBulkCreateHandler = defineHandler({
  json: { '~standard': BulkCreateSchedulesRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const getV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' })[
      '~standard'
    ],
  },
  response: { '~standard': ChannelDataSchema['~standard'] },
})

export const putV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' })[
      '~standard'
    ],
  },
  json: { '~standard': ChannelDataRequestSchema['~standard'] },
  response: { '~standard': ChannelDataSchema['~standard'] },
})

export const deleteV1ObjectsCollectionObjectIdChannelDataChannelIdHandler = defineHandler({
  param: {
    '~standard': type({ object_id: 'string', collection: 'string', channel_id: 'string.uuid' })[
      '~standard'
    ],
  },
})

export const postV1MessagesBatchUnreadHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1ProvidersSlackChannelIdChannelsHandler = defineHandler({
  param: { '~standard': type({ channel_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      access_token_object: 'string',
      'query_options.cursor?': 'string',
      'query_options.limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'query_options.exclude_archived?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'query_options.types?': 'string',
      'query_options.team_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': ChannelsForSlackProviderResponseSchema['~standard'] },
})

export const getV1WorkflowRecipientRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'workflow?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'queued' | 'processing' | 'paused' | 'completed' | 'cancelled' | 'exited'").array(),
      ),
      'tenant?': 'string',
      'has_errors?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'recipient?': RecipientReferenceSchema,
      'starting_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'ending_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': ListWorkflowRecipientRunsResponseSchema['~standard'] },
})

export const postV1MessagesBatchSeenHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const postV1UsersBulkPreferencesHandler = defineHandler({
  json: { '~standard': BulkSetUserPreferencesRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const postV1MessagesBatchReadHandler = defineHandler({
  json: { '~standard': BatchMessagesStatusRequestSchema['~standard'] },
  response: {
    '~standard': type(MessageSchema).array().describe('The list of messages that were updated.')[
      '~standard'
    ],
  },
})

export const getV1MessagesBatchContentHandler = defineHandler({
  query: {
    '~standard': type({
      message_ids: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type(MessageContentsSchema).array().describe('A list of `MessageContents`')[
      '~standard'
    ],
  },
})

export const getV1MessagesMessageIdDeliveryLogsHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'after?': 'string',
      'before?': 'string',
      'page_size?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ListMessageDeliveryLogsResponseSchema['~standard'] },
})

export const putV1UsersUserIdGuidesMessagesMessageIdInteractedHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  json: { '~standard': GuideInteractedRequestSchema['~standard'] },
  response: { '~standard': GuideActionResponseSchema['~standard'] },
})

export const getV1MessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const postV1ChannelsChannelIdMessagesBulkActionHandler = defineHandler({
  param: {
    '~standard': type({
      channel_id: 'string.uuid',
      action:
        "'seen' | 'unseen' | 'read' | 'unread' | 'archived' | 'unarchived' | 'interacted' | 'archive' | 'unarchive' | 'delete'",
    })['~standard'],
  },
  json: { '~standard': BulkUpdateMessagesForChannelRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const deleteV1MessagesMessageIdUnarchivedHandler = defineHandler({
  param: { '~standard': type({ message_id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getV1BulkOperationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string.uuid' })['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const getV1UsersUserIdPreferencesHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: {
    '~standard': type(PreferenceSetSchema)
      .array()
      .describe('A list of preference sets for the user.')['~standard'],
  },
})

export const getV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', id: 'string' })['~standard'] },
  query: { '~standard': type({ 'tenant?': 'string' })['~standard'] },
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const putV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', id: 'string' })['~standard'] },
  json: { '~standard': PreferenceSetRequestSchema['~standard'] },
  response: { '~standard': PreferenceSetSchema['~standard'] },
})

export const deleteV1UsersUserIdPreferencesIdHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string', id: 'string' })['~standard'] },
})

export const postV1ObjectsCollectionBulkSubscriptionsAddHandler = defineHandler({
  param: { '~standard': type({ collection: 'string' })['~standard'] },
  json: { '~standard': BulkUpsertSubscriptionsRequestSchema['~standard'] },
  response: { '~standard': BulkOperationSchema['~standard'] },
})

export const postV1UsersUserIdPreferenceCenterSignedUrlHandler = defineHandler({
  param: { '~standard': type({ user_id: 'string' })['~standard'] },
  response: { '~standard': PreferenceCenterSignedUrlResponseSchema['~standard'] },
})
