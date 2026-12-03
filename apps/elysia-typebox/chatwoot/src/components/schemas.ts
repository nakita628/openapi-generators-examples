import { t } from 'elysia'

export const RequestErrorSchema = t.Object({
  field: t.Optional(t.String()),
  message: t.Optional(t.String()),
  code: t.Optional(t.String()),
})

export const BadRequestErrorSchema = t.Object(
  { description: t.Optional(t.String()), errors: t.Optional(t.Array(RequestErrorSchema)) },
  { title: 'data' },
)

export const GenericIdSchema = t.Object({ id: t.Optional(t.Number()) })

export const CannedResponseSchema = t.Object({
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'ID of the canned response' }),
  ),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Account Id' })),
  short_code: t.Optional(
    t.String({ description: 'Short Code for quick access of the canned response' }),
  ),
  content: t.Optional(t.String({ description: 'Message content for canned response' })),
  created_at: t.Optional(
    t.String({ description: 'The date and time when the canned response was created' }),
  ),
  updated_at: t.Optional(
    t.String({ description: 'The date and time when the canned response was updated' }),
  ),
})

export const CustomAttributeSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Identifier' })),
  attribute_display_name: t.Optional(t.String({ description: 'Attribute display name' })),
  attribute_display_type: t.Optional(
    t.String({
      description:
        'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
    }),
  ),
  attribute_description: t.Optional(t.String({ description: 'Attribute description' })),
  attribute_key: t.Optional(t.String({ description: 'Attribute unique key value' })),
  regex_pattern: t.Optional(t.String({ description: 'Regex pattern' })),
  regex_cue: t.Optional(t.String({ description: 'Regex cue' })),
  attribute_values: t.Optional(t.String({ description: 'Attribute values' })),
  attribute_model: t.Optional(
    t.String({ description: 'Attribute type(conversation_attribute/contact_attribute)' }),
  ),
  default_value: t.Optional(t.String({ description: 'Attribute default value' })),
  created_at: t.Optional(
    t.String({ description: 'The date and time when the custom attribute was created' }),
  ),
  updated_at: t.Optional(
    t.String({ description: 'The date and time when the custom attribute was updated' }),
  ),
})

export const AutomationRuleItemSchema = t.Object({
  id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The ID of the automation rule' }),
  ),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Account Id' })),
  name: t.Optional(
    t.String({ example: 'Add label on message create event', description: 'The name of the rule' }),
  ),
  description: t.Optional(
    t.String({
      example:
        'Add label support and sales on message create event if incoming message content contains text help',
      description: 'Description to give more context about the rule',
    }),
  ),
  event_name: t.Optional(
    t.UnionEnum(['conversation_created', 'conversation_updated', 'message_created'], {
      example: 'message_created',
      description:
        'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
      default: undefined,
    }),
  ),
  conditions: t.Optional(
    t.Array(
      t.Object(
        {
          values: t.Optional(t.Array(t.String())),
          attribute_key: t.Optional(t.String()),
          query_operator: t.Optional(t.String()),
          filter_operator: t.Optional(t.String()),
        },
        {
          example: {
            attribute_key: 'content',
            filter_operator: 'contains',
            values: ['help'],
            query_operator: 'and',
          },
        },
      ),
      { description: 'Array of conditions on which conversation/message filter would work' },
    ),
  ),
  actions: t.Optional(
    t.Array(
      t.Object(
        { action_name: t.Optional(t.String()), action_params: t.Optional(t.Array(t.String())) },
        { example: { action_name: 'add_label', action_params: ['support', 'sales'] } },
      ),
      { description: 'Array of actions which we perform when condition matches' },
    ),
  ),
  created_on: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The timestamp when the rule was created',
    }),
  ),
  active: t.Optional(t.Boolean({ description: 'Enable/disable automation rule' })),
})

export const AutomationRuleSchema = t.Object({
  payload: t.Optional(
    t.Union(
      [
        t.Array(AutomationRuleItemSchema, {
          description: 'Array of automation rules (for listing endpoint)',
        }),
        AutomationRuleItemSchema,
      ],
      { description: 'Response payload that contains automation rule(s)' },
    ),
  ),
})

export const PortalConfigSchema = t.Object(
  {
    allowed_locales: t.Optional(
      t.Array(
        t.Object({
          code: t.Optional(t.String({ description: 'The language code' })),
          articles_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of articles in this locale',
            }),
          ),
          categories_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of categories in this locale',
            }),
          ),
        }),
        { description: 'List of allowed locales for the portal' },
      ),
    ),
  },
  { description: 'Configuration settings for the portal' },
)

export const InboxSchema = t.Object({
  id: t.Optional(t.Number({ description: 'ID of the inbox' })),
  name: t.Optional(t.String({ description: 'The name of the inbox' })),
  website_url: t.Optional(t.Union([t.String({ description: 'Website URL' }), t.Null()])),
  page_id: t.Optional(
    t.Union([t.String({ description: 'Facebook Page ID associated with the inbox' }), t.Null()]),
  ),
  instagram_id: t.Optional(
    t.Union([
      t.String({ description: 'Instagram account ID associated with the inbox' }),
      t.Null(),
    ]),
  ),
  business_id: t.Optional(
    t.Union([t.String({ description: 'TikTok business ID associated with the inbox' }), t.Null()]),
  ),
  provider_name: t.Optional(
    t.Union([
      t.String({ description: 'Provider username or page name associated with the social inbox' }),
      t.Null(),
    ]),
  ),
  profile_id: t.Optional(
    t.Union([t.String({ description: 'X profile ID associated with the inbox' }), t.Null()]),
  ),
  line_channel_id: t.Optional(
    t.Union([t.String({ description: 'LINE channel ID associated with the inbox' }), t.Null()]),
  ),
  email: t.Optional(
    t.Union([t.String({ description: 'Email address associated with the inbox' }), t.Null()]),
  ),
  bot_name: t.Optional(
    t.Union([t.String({ description: 'Telegram bot name associated with the inbox' }), t.Null()]),
  ),
  inbox_identifier: t.Optional(
    t.Union([
      t.String({ description: 'Public identifier associated with an API inbox' }),
      t.Null(),
    ]),
  ),
  channel_type: t.Optional(t.String({ description: 'The type of the inbox' })),
  avatar_url: t.Optional(t.String({ description: 'The avatar image of the inbox' })),
  widget_color: t.Optional(
    t.Union([
      t.String({ description: 'Widget Color used for customization of the widget' }),
      t.Null(),
    ]),
  ),
  website_token: t.Optional(t.Union([t.String({ description: 'Website Token' }), t.Null()])),
  enable_auto_assignment: t.Optional(
    t.Boolean({ description: 'The flag which shows whether Auto Assignment is enabled or not' }),
  ),
  web_widget_script: t.Optional(
    t.Union([t.String({ description: 'Script used to load the website widget' }), t.Null()]),
  ),
  welcome_title: t.Optional(
    t.Union([t.String({ description: 'Welcome title to be displayed on the widget' }), t.Null()]),
  ),
  welcome_tagline: t.Optional(
    t.Union([t.String({ description: 'Welcome tagline to be displayed on the widget' }), t.Null()]),
  ),
  greeting_enabled: t.Optional(
    t.Boolean({ description: 'The flag which shows whether greeting is enabled' }),
  ),
  greeting_message: t.Optional(
    t.Union([
      t.String({ description: 'A greeting message when the user starts the conversation' }),
      t.Null(),
    ]),
  ),
  channel_id: t.Optional(t.Number({ description: 'ID of the channel this inbox belongs to' })),
  working_hours_enabled: t.Optional(
    t.Boolean({ description: 'The flag which shows whether working hours feature is enabled' }),
  ),
  enable_email_collect: t.Optional(
    t.Boolean({ description: 'The flag to enable collecting email from contacts' }),
  ),
  csat_survey_enabled: t.Optional(t.Boolean({ description: 'The flag to enable CSAT survey' })),
  auto_assignment_config: t.Optional(
    t.Object({}, { description: 'Configuration settings for auto assignment' }),
  ),
  out_of_office_message: t.Optional(
    t.Union([t.String({ description: 'Message to show when agents are out of office' }), t.Null()]),
  ),
  working_hours: t.Optional(
    t.Array(
      t.Object({
        day_of_week: t.Optional(
          t.Number({ description: 'Day of the week (0-6, where 0 is Sunday)' }),
        ),
        closed_all_day: t.Optional(
          t.Boolean({ description: 'Whether the inbox is closed for the entire day' }),
        ),
        open_hour: t.Optional(
          t.Union([t.Number({ description: 'Hour when inbox opens (0-23)' }), t.Null()]),
        ),
        open_minutes: t.Optional(
          t.Union([
            t.Number({ description: 'Minutes of the hour when inbox opens (0-59)' }),
            t.Null(),
          ]),
        ),
        close_hour: t.Optional(
          t.Union([t.Number({ description: 'Hour when inbox closes (0-23)' }), t.Null()]),
        ),
        close_minutes: t.Optional(
          t.Union([
            t.Number({ description: 'Minutes of the hour when inbox closes (0-59)' }),
            t.Null(),
          ]),
        ),
        open_all_day: t.Optional(
          t.Boolean({ description: 'Whether the inbox is open for the entire day' }),
        ),
      }),
      { description: 'Configuration for working hours of the inbox' },
    ),
  ),
  timezone: t.Optional(t.String({ description: 'Timezone configuration for the inbox' })),
  callback_webhook_url: t.Optional(
    t.Union([t.String({ description: 'Webhook URL for callbacks' }), t.Null()]),
  ),
  allow_messages_after_resolved: t.Optional(
    t.Boolean({ description: 'Whether to allow messages after a conversation is resolved' }),
  ),
  lock_to_single_conversation: t.Optional(
    t.Boolean({ description: 'Whether to lock a contact to a single conversation' }),
  ),
  sender_name_type: t.Optional(
    t.String({ description: 'Type of sender name to display (e.g., friendly)' }),
  ),
  business_name: t.Optional(
    t.Union([t.String({ description: 'Business name associated with the inbox' }), t.Null()]),
  ),
  branded_email_layout: t.Optional(
    t.Union([
      t.String({
        description:
          'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
      }),
      t.Null(),
    ]),
  ),
  hmac_mandatory: t.Optional(
    t.Union([t.Boolean({ description: 'Whether HMAC verification is mandatory' }), t.Null()]),
  ),
  selected_feature_flags: t.Optional(
    t.Union([
      t.Array(t.String(), { description: 'Selected feature flags for the inbox' }),
      t.Null(),
    ]),
  ),
  reply_time: t.Optional(t.Union([t.String({ description: 'Expected reply time' }), t.Null()])),
  messaging_service_sid: t.Optional(
    t.Union([t.String({ description: 'Messaging service SID for SMS providers' }), t.Null()]),
  ),
  phone_number: t.Optional(
    t.Union([t.String({ description: 'Phone number associated with the inbox' }), t.Null()]),
  ),
  medium: t.Optional(t.String({ description: 'Medium of communication (e.g., sms, email)' })),
  provider: t.Optional(t.Union([t.String({ description: 'Provider of the channel' }), t.Null()])),
})

export const PortalLogoSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the logo file' })),
  portal_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'ID of the portal this logo belongs to' }),
  ),
  file_type: t.Optional(t.String({ description: 'MIME type of the file' })),
  account_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'ID of the account' }),
  ),
  file_url: t.Optional(t.String({ description: 'URL to access the logo file' })),
  blob_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the blob' })),
  filename: t.Optional(t.String({ description: 'Name of the file' })),
})

export const PortalMetaSchema = t.Object({
  all_articles_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of articles' }),
  ),
  archived_articles_count: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Number of archived articles' }),
      t.Null(),
    ]),
  ),
  published_count: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Number of published articles' }),
      t.Null(),
    ]),
  ),
  draft_articles_count: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Number of draft articles' }),
      t.Null(),
    ]),
  ),
  categories_count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of categories' }),
  ),
  default_locale: t.Optional(t.String({ description: 'Default locale for the portal' })),
})

export const PortalItemSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The ID of the portal' })),
  archived: t.Optional(t.Boolean({ description: 'Whether the portal is archived' })),
  color: t.Optional(t.String({ description: 'The color code for the portal' })),
  config: t.Optional(PortalConfigSchema),
  custom_domain: t.Optional(t.String({ description: 'Custom domain for the portal' })),
  header_text: t.Optional(t.String({ description: 'The header text for the portal' })),
  homepage_link: t.Optional(t.String({ description: 'Homepage link for the portal' })),
  name: t.Optional(t.String({ description: 'Name of the portal' })),
  slug: t.Optional(t.String({ description: 'URL slug for the portal' })),
  page_title: t.Optional(t.String({ description: 'Page title for the portal' })),
  account_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'ID of the account the portal belongs to',
    }),
  ),
  inbox: t.Optional(InboxSchema),
  logo: t.Optional(PortalLogoSchema),
  meta: t.Optional(PortalMetaSchema),
})

export const PortalSchema = t.Object({ payload: t.Optional(t.Array(PortalItemSchema)) })

export const PortalSingleSchema = t.Object({ payload: t.Optional(PortalItemSchema) })

export const CategorySchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String({ description: 'The text content.' })),
  locale: t.Optional(t.String()),
  name: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  portal_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  associated_category_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
    }),
  ),
  parent_category_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
    }),
  ),
})

export const ArticleSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  content: t.Optional(t.String({ description: 'The text content.' })),
  meta: t.Optional(t.Object({})),
  position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.UnionEnum(['draft', 'published', 'archived'], { default: undefined })),
  title: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  views: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  portal_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  author_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  category_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  folder_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  associated_article_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
    }),
  ),
})

export const InboxContactSchema = t.Object({
  id: t.Optional(t.Number({ description: 'ID of the inbox' })),
  avatar_url: t.Optional(t.String({ description: 'The avatar image of the inbox' })),
  channel_id: t.Optional(t.Number({ description: 'The ID of the channel' })),
  name: t.Optional(t.String({ description: 'The name of the inbox' })),
  channel_type: t.Optional(t.String({ description: 'The type of the inbox' })),
  provider: t.Optional(t.String({ description: 'The provider of the inbox' })),
})

export const ContactInboxesSchema = t.Object({
  source_id: t.Optional(t.String({ description: 'Contact Inbox Source Id' })),
  inbox: t.Optional(InboxContactSchema),
})

export const ContactSchema = t.Object({
  payload: t.Optional(
    t.Array(
      t.Object({
        additional_attributes: t.Optional(
          t.Object(
            {},
            { description: 'The object containing additional attributes related to the contact' },
          ),
        ),
        availability_status: t.Optional(
          t.String({ description: 'The availability status of the contact' }),
        ),
        email: t.Optional(t.String({ description: 'The email address of the contact' })),
        id: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The ID of the contact' }),
        ),
        name: t.Optional(t.String({ description: 'The name of the contact' })),
        phone_number: t.Optional(t.String({ description: 'The phone number of the contact' })),
        blocked: t.Optional(t.Boolean({ description: 'Whether the contact is blocked' })),
        identifier: t.Optional(t.String({ description: 'The identifier of the contact' })),
        thumbnail: t.Optional(t.String({ description: 'The thumbnail of the contact' })),
        custom_attributes: t.Optional(
          t.Object(
            {},
            {
              example: { attribute_key: 'attribute_value', signed_up_at: 'dd/mm/yyyy' },
              description: 'The custom attributes of the contact',
            },
          ),
        ),
        last_activity_at: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'The last activity at of the contact',
          }),
        ),
        created_at: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'The created at of the contact' }),
        ),
        contact_inboxes: t.Optional(t.Array(ContactInboxesSchema)),
      }),
    ),
  ),
})

export const MessageSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the message' })),
  content: t.Optional(t.String({ description: 'The text content of the message' })),
  account_id: t.Optional(t.Number({ description: 'The ID of the account' })),
  inbox_id: t.Optional(t.Number({ description: 'The ID of the inbox' })),
  conversation_id: t.Optional(t.Number({ description: 'The ID of the conversation' })),
  message_type: t.Optional(
    t.UnionEnum([0, 1, 2, 3], { description: 'The type of the message', default: undefined }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The time at which message was created' }),
  ),
  updated_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'The time at which message was updated',
      }),
      t.String({ description: 'The time at which message was updated' }),
    ]),
  ),
  private: t.Optional(
    t.Boolean({ description: 'The flags which shows whether the message is private or not' }),
  ),
  status: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('sent'),
          t.Literal('delivered'),
          t.Literal('read'),
          t.Literal('failed'),
          t.Null(),
        ],
        { description: 'The status of the message' },
      ),
      t.Null(),
    ]),
  ),
  source_id: t.Optional(
    t.Union([t.String({ description: 'The source ID of the message' }), t.Null()]),
  ),
  content_type: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('text'),
          t.Literal('input_text'),
          t.Literal('input_textarea'),
          t.Literal('input_email'),
          t.Literal('input_select'),
          t.Literal('cards'),
          t.Literal('form'),
          t.Literal('article'),
          t.Literal('incoming_email'),
          t.Literal('input_csat'),
          t.Literal('integrations'),
          t.Literal('sticker'),
          t.Literal('voice_call'),
          t.Null(),
        ],
        { description: 'The type of the template message' },
      ),
      t.Null(),
    ]),
  ),
  content_attributes: t.Optional(
    t.Object({}, { description: 'The content attributes for each content_type' }),
  ),
  sender_type: t.Optional(
    t.Union([
      t.Union(
        [
          t.Literal('Contact'),
          t.Literal('User'),
          t.Literal('AgentBot'),
          t.Literal('Captain::Assistant'),
          t.Null(),
        ],
        { description: 'The type of the sender' },
      ),
      t.Null(),
    ]),
  ),
  sender_id: t.Optional(t.Union([t.Number({ description: 'The ID of the sender' }), t.Null()])),
  external_source_ids: t.Optional(
    t.Object({}, { description: 'The external source IDs of the message' }),
  ),
  additional_attributes: t.Optional(
    t.Object({}, { description: 'The additional attributes of the message' }),
  ),
  processed_message_content: t.Optional(
    t.Union([t.String({ description: 'The processed message content' }), t.Null()]),
  ),
  sentiment: t.Optional(
    t.Union([t.Object({}, { description: 'The sentiment of the message' }), t.Null()]),
  ),
  conversation: t.Optional(
    t.Union([t.Object({}, { description: 'The conversation object' }), t.Null()]),
  ),
  attachment: t.Optional(
    t.Union([t.Object({}, { description: 'The file object attached to the image' }), t.Null()]),
  ),
  sender: t.Optional(t.Object({}, { description: 'User/Agent/AgentBot object' })),
})

export const ConversationSchema = t.Object({
  id: t.Optional(t.Number({ description: 'ID of the conversation' })),
  messages: t.Optional(t.Array(MessageSchema)),
  account_id: t.Optional(t.Number({ description: 'Account Id' })),
  uuid: t.Optional(t.String({ description: 'UUID of the conversation' })),
  additional_attributes: t.Optional(
    t.Object(
      {},
      { description: 'The object containing additional attributes related to the conversation' },
    ),
  ),
  agent_last_seen_at: t.Optional(t.Number({ description: 'The last activity at of the agent' })),
  assignee_last_seen_at: t.Optional(
    t.Number({ description: 'The last activity at of the assignee' }),
  ),
  can_reply: t.Optional(t.Boolean({ description: 'Whether the conversation can be replied to' })),
  contact_last_seen_at: t.Optional(
    t.Number({ description: 'The last activity at of the contact' }),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {},
      {
        description:
          'The object to save custom attributes for conversation, accepts custom attributes key and value',
      },
    ),
  ),
  inbox_id: t.Optional(t.Number({ description: 'ID of the inbox' })),
  labels: t.Optional(t.Array(t.String(), { description: 'The labels of the conversation' })),
  muted: t.Optional(t.Boolean({ description: 'Whether the conversation is muted' })),
  snoozed_until: t.Optional(
    t.Union([
      t.Number({ description: 'The time at which the conversation will be unmuted' }),
      t.Null(),
    ]),
  ),
  status: t.Optional(
    t.UnionEnum(['open', 'resolved', 'pending'], {
      description: 'The status of the conversation',
      default: undefined,
    }),
  ),
  created_at: t.Optional(t.Number({ description: 'The time at which conversation was created' })),
  updated_at: t.Optional(t.Number({ description: 'The time at which conversation was updated' })),
  timestamp: t.Optional(t.Number({ description: 'The time at which conversation was created' })),
  first_reply_created_at: t.Optional(
    t.Union([t.Number({ description: 'The time at which the first reply was created' }), t.Null()]),
  ),
  unread_count: t.Optional(t.Number({ description: 'The number of unread messages' })),
  last_non_activity_message: t.Optional(
    t.Union([MessageSchema, t.Null()], { description: 'The last non activity message' }),
  ),
  last_message_at: t.Optional(
    t.Union([
      t.Number({ description: 'Unix timestamp of the most recent public, non-activity message.' }),
      t.Null(),
    ]),
  ),
  last_activity_at: t.Optional(
    t.Number({ description: 'The last activity at of the conversation' }),
  ),
  priority: t.Optional(
    t.Union([t.String({ description: 'The priority of the conversation' }), t.Null()]),
  ),
  waiting_since: t.Optional(
    t.Union([
      t.Number({ description: 'The time at which the conversation was waiting' }),
      t.Null(),
    ]),
  ),
  sla_policy_id: t.Optional(
    t.Union([t.Number({ description: 'The ID of the SLA policy' }), t.Null()]),
  ),
  applied_sla: t.Optional(t.Object({}, { description: 'The applied SLA' })),
  sla_events: t.Optional(t.Array(t.Object({}, { description: 'SLA event objects' }))),
})

export const UserSchema = t.Object({
  id: t.Optional(t.Number()),
  access_token: t.Optional(t.String()),
  account_id: t.Optional(t.Number()),
  available_name: t.Optional(t.String()),
  avatar_url: t.Optional(t.String()),
  confirmed: t.Optional(t.Boolean()),
  display_name: t.Optional(t.Union([t.String(), t.Null()])),
  message_signature: t.Optional(t.Union([t.String(), t.Null()])),
  email: t.Optional(t.String()),
  hmac_identifier: t.Optional(t.String()),
  inviter_id: t.Optional(t.Union([t.Number(), t.Null()])),
  name: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  pubsub_token: t.Optional(t.String()),
  role: t.Optional(t.UnionEnum(['agent', 'administrator'], { default: undefined })),
  ui_settings: t.Optional(t.Object({})),
  uid: t.Optional(t.String()),
  type: t.Optional(t.Union([t.String(), t.Null()])),
  custom_attributes: t.Optional(
    t.Object(
      {},
      {
        description:
          'Available for users who are created through platform APIs and has custom attributes associated.',
      },
    ),
  ),
  accounts: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Number()),
        name: t.Optional(t.String()),
        status: t.Optional(t.String()),
        active_at: t.Optional(t.Union([t.Date(), t.Null()])),
        role: t.Optional(t.UnionEnum(['administrator', 'agent'], { default: undefined })),
        permissions: t.Optional(t.Array(t.String())),
        availability: t.Optional(t.String()),
        availability_status: t.Optional(t.String()),
        auto_offline: t.Optional(t.Boolean()),
        custom_role_id: t.Optional(t.Union([t.Number(), t.Null()])),
        custom_role: t.Optional(t.Union([t.Object({}), t.Null()])),
      }),
    ),
  ),
})

export const AgentSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  availability_status: t.ReadonlyOptional(
    t.UnionEnum(['online', 'busy', 'offline'], {
      description:
        "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
      readOnly: true,
      default: undefined,
    }),
  ),
  auto_offline: t.Optional(
    t.Boolean({
      description: 'Whether the agent is automatically marked offline when they are away.',
    }),
  ),
  confirmed: t.Optional(
    t.Boolean({ description: 'Whether the agent has confirmed their email address.' }),
  ),
  email: t.Optional(t.String({ description: 'The email of the agent' })),
  available_name: t.Optional(t.String({ description: 'The available name of the agent' })),
  name: t.Optional(t.String({ description: 'The name of the agent' })),
  role: t.Optional(
    t.UnionEnum(['agent', 'administrator'], {
      description: 'The role of the agent',
      default: undefined,
    }),
  ),
  thumbnail: t.Optional(t.String({ description: 'The thumbnail of the agent' })),
  custom_role_id: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'The custom role id of the agent' }),
      t.Null(),
    ]),
  ),
})

export const BrandedEmailLayoutSchema = t.Object({
  branded_email_layout: t.Optional(
    t.Union([
      t.String({
        example: '<html><body>{{ content_for_layout }}</body></html>',
        description: 'Account-scoped Liquid HTML layout for branded email replies.',
      }),
      t.Null(),
    ]),
  ),
})

export const AgentBotSchema = t.Object({
  id: t.Optional(t.Number({ description: 'ID of the agent bot' })),
  name: t.Optional(t.String({ description: 'The name of the agent bot' })),
  description: t.Optional(t.String({ description: 'The description about the agent bot' })),
  thumbnail: t.Optional(t.String({ description: 'The thumbnail of the agent bot' })),
  outgoing_url: t.Optional(t.String({ description: 'The webhook URL for the bot' })),
  bot_type: t.Optional(t.String({ description: 'The type of the bot' })),
  bot_config: t.Optional(t.Object({}, { description: 'The configuration of the bot' })),
  account_id: t.Optional(t.Number({ description: "Account ID if it's an account specific bot" })),
  access_token: t.Optional(t.String({ description: 'The access token for the bot' })),
  system_bot: t.Optional(t.Boolean({ description: 'Whether the bot is a system bot' })),
})

export const ContactableInboxesSchema = t.Object({
  source_id: t.Optional(t.String({ description: 'Contact Inbox Source Id' })),
  inbox: t.Optional(InboxSchema),
})

export const CustomFilterSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the custom filter' })),
  name: t.Optional(t.String({ description: 'The name of the custom filter' })),
  type: t.Optional(
    t.UnionEnum(['conversation', 'contact', 'report'], {
      description: 'The description about the custom filter',
      default: undefined,
    }),
  ),
  query: t.Optional(
    t.Object({}, { description: 'A query that needs to be saved as a custom filter' }),
  ),
  created_at: t.Optional(
    t.Date({ description: 'The time at which the custom filter was created' }),
  ),
  updated_at: t.Optional(
    t.Date({ description: 'The time at which the custom filter was updated' }),
  ),
})

export const WebhookSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the webhook' })),
  url: t.Optional(t.String({ description: 'The url to which the events will be send' })),
  name: t.Optional(t.String({ description: 'The name of the webhook' })),
  subscriptions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'conversation_created',
          'conversation_status_changed',
          'conversation_updated',
          'contact_created',
          'contact_updated',
          'message_created',
          'message_updated',
          'webwidget_triggered',
          'conversation_typing_on',
          'conversation_typing_off',
          'article_created',
          'article_updated',
          'article_deleted',
        ],
        { default: undefined },
      ),
      { description: 'The list of subscribed events' },
    ),
  ),
  secret: t.Optional(
    t.Union([
      t.String({
        description:
          'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
      }),
      t.Null(),
    ]),
  ),
  account_id: t.Optional(
    t.Number({ description: 'The id of the account which the webhook object belongs to' }),
  ),
})

export const AccountSchema = t.Object({
  id: t.Optional(t.Number({ description: 'Account ID' })),
  name: t.Optional(t.String({ description: 'Name of the account' })),
  role: t.Optional(
    t.UnionEnum(['administrator', 'agent'], {
      description: 'The user role in the account',
      default: undefined,
    }),
  ),
})

export const AccountDetailSchema = t.Object({
  id: t.Optional(t.Number({ description: 'Account ID' })),
  name: t.Optional(t.String({ description: 'Name of the account' })),
  locale: t.Optional(t.String({ description: 'The locale of the account' })),
  domain: t.Optional(t.String({ description: 'The domain of the account' })),
  support_email: t.Optional(t.String({ description: 'The support email of the account' })),
  status: t.Optional(t.String({ description: 'The status of the account' })),
  created_at: t.Optional(t.Date({ description: 'The creation date of the account' })),
  cache_keys: t.Optional(t.Object({}, { description: 'Cache keys for the account' })),
  features: t.Optional(t.Object({}, { description: 'Enabled features for the account' })),
  settings: t.Optional(
    t.Object(
      {
        auto_resolve_after: t.Optional(
          t.Number({ description: 'Auto resolve conversations after specified minutes' }),
        ),
        auto_resolve_message: t.Optional(
          t.String({ description: 'Message to send when auto resolving' }),
        ),
        auto_resolve_ignore_waiting: t.Optional(
          t.Boolean({ description: 'Whether to ignore waiting conversations for auto resolve' }),
        ),
      },
      { description: 'Account settings' },
    ),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {
        plan_name: t.Optional(
          t.Union([t.String({ description: 'Subscription plan name' }), t.Null()]),
        ),
        subscribed_quantity: t.Optional(
          t.Union([t.Number({ description: 'Subscribed quantity' }), t.Null()]),
        ),
        subscription_status: t.Optional(
          t.Union([t.String({ description: 'Subscription status' }), t.Null()]),
        ),
        subscription_ends_on: t.Optional(
          t.Union([t.Date({ description: 'Subscription end date' }), t.Null()]),
        ),
        industry: t.Optional(t.String({ description: 'Industry type' })),
        company_size: t.Optional(t.String({ description: 'Company size' })),
        timezone: t.Optional(t.String({ description: 'Account timezone' })),
        logo: t.Optional(t.String({ description: 'Account logo URL' })),
        onboarding_step: t.Optional(t.String({ description: 'Current onboarding step' })),
        marked_for_deletion_at: t.Optional(
          t.Date({ description: 'When account was marked for deletion' }),
        ),
        marked_for_deletion_reason: t.Optional(
          t.String({ description: 'Reason for account deletion' }),
        ),
      },
      { description: 'Custom attributes of the account' },
    ),
  ),
})

export const AccountShowResponseSchema = t.Intersect([
  AccountDetailSchema,
  t.Object({
    latest_chatwoot_version: t.Optional(
      t.Union([
        t.String({ example: '3.0.0', description: 'Latest version of Chatwoot available' }),
        t.Null(),
      ]),
    ),
    subscribed_features: t.Optional(
      t.Array(t.String(), {
        description: 'List of subscribed enterprise features (if enterprise edition is enabled)',
      }),
    ),
  }),
])

export const AccountUserSchema = t.Array(
  t.Object({
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the account' }),
    ),
    user_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID of the user' }),
    ),
    role: t.Optional(t.String({ description: 'whether user is an administrator or agent' })),
  }),
  { description: 'Array of account users' },
)

export const PlatformAccountSchema = t.Object({
  id: t.Optional(t.Number({ description: 'Account ID' })),
  name: t.Optional(t.String({ description: 'Name of the account' })),
})

export const TeamSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the team' })),
  name: t.Optional(t.String({ description: 'The name of the team' })),
  description: t.Optional(
    t.Union([t.String({ description: 'The description about the team' }), t.Null()]),
  ),
  allow_auto_assign: t.Optional(
    t.Boolean({
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
    }),
  ),
  icon: t.Optional(t.String({ description: 'An emoji or icon shown next to the team' })),
  icon_color: t.Optional(t.String({ description: 'The color used for the team icon' })),
  account_id: t.Optional(
    t.Number({ description: 'The ID of the account with the team is a part of' }),
  ),
  is_member: t.Optional(
    t.Boolean({ description: 'This field shows whether the current user is a part of the team' }),
  ),
})

export const LabelSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the label' })),
  title: t.Optional(t.String({ description: 'The title of the label' })),
  description: t.Optional(t.String({ description: 'The description of the label' })),
  color: t.Optional(t.String({ description: 'Hex color code for the label' })),
  show_on_sidebar: t.Optional(
    t.Boolean({ description: 'Whether the label should appear in the sidebar' }),
  ),
})

export const IntegrationsAppSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the integration' })),
  name: t.Optional(t.String({ description: 'The name of the integration' })),
  description: t.Optional(t.String({ description: 'The description about the team' })),
  hook_type: t.Optional(
    t.String({ description: 'Whether the integration is an account or inbox integration' }),
  ),
  enabled: t.Optional(
    t.Boolean({ description: 'Whether the integration is enabled for the account' }),
  ),
  allow_multiple_hooks: t.Optional(
    t.Boolean({ description: 'Whether multiple hooks can be created for the integration' }),
  ),
  hooks: t.Optional(
    t.Array(t.Object({}), { description: 'If there are any hooks created for this integration' }),
  ),
})

export const IntegrationsHookSchema = t.Object({
  id: t.Optional(t.String({ description: 'The ID of the integration hook' })),
  app_id: t.Optional(t.String({ description: 'The ID of the integration app' })),
  inbox_id: t.Optional(t.String({ description: 'Inbox ID if its an Inbox integration' })),
  account_id: t.Optional(t.String({ description: 'Account ID of the integration' })),
  status: t.Optional(
    t.Boolean({ description: 'Whether the integration hook is enabled for the account' }),
  ),
  hook_type: t.Optional(
    t.Boolean({ description: 'Whether its an account or inbox integration hook' }),
  ),
  settings: t.Optional(
    t.Object({}, { description: 'The associated settings for the integration' }),
  ),
})

export const AuditLogSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unique identifier for the audit log entry',
    }),
  ),
  auditable_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The ID of the audited object' }),
  ),
  auditable_type: t.Optional(
    t.String({ description: 'The type of the audited object (e.g., Conversation, Contact, User)' }),
  ),
  auditable: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'The audited object data. Null for message deletion entries, which are served without the message payload.',
        },
      ),
      t.Null(),
    ]),
  ),
  associated_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the associated object (typically the account ID)',
    }),
  ),
  associated_type: t.Optional(t.String({ description: 'The type of the associated object' })),
  user_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The ID of the user who performed the action',
    }),
  ),
  user_type: t.Optional(t.String({ description: 'The type of user who performed the action' })),
  username: t.Optional(
    t.String({ description: 'The email/username of the user who performed the action' }),
  ),
  action: t.Optional(
    t.UnionEnum(['create', 'update', 'destroy'], {
      description: 'The action performed on the object',
      default: undefined,
    }),
  ),
  audited_changes: t.Optional(
    t.Object({}, { description: 'JSON object containing the changes made to the audited object' }),
  ),
  version: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Version number of the audit log entry' }),
  ),
  comment: t.Optional(
    t.Union([
      t.String({ description: 'Optional comment associated with the audit log entry' }),
      t.Null(),
    ]),
  ),
  request_uuid: t.Optional(
    t.String({ description: 'UUID to identify the request that generated this audit log' }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Unix timestamp when the audit log entry was created',
    }),
  ),
  remote_address: t.Optional(
    t.Union([
      t.String({
        description:
          'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
      }),
      t.Null(),
    ]),
  ),
  location: t.Optional(
    t.Union([
      t.String({
        description:
          'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
      }),
      t.Null(),
    ]),
  ),
})

export const PublicContactSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the contact' })),
  source_id: t.Optional(t.String({ description: 'The session identifier of the contact' })),
  name: t.Optional(
    t.Union([t.String({ description: 'Name of the contact when available' }), t.Null()]),
  ),
  email: t.Optional(t.Union([t.String({ description: 'Email of the contact' }), t.Null()])),
  phone_number: t.Optional(
    t.Union([t.String({ description: 'Phone number of the contact' }), t.Null()]),
  ),
  pubsub_token: t.Optional(
    t.String({ description: 'The token to be used to connect to chatwoot websocket' }),
  ),
})

export const PublicContactRecordSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the contact' })),
    name: t.Optional(
      t.Union([t.String({ description: 'Name of the contact when available' }), t.Null()]),
    ),
    email: t.Optional(t.Union([t.String({ description: 'Email of the contact' }), t.Null()])),
    phone_number: t.Optional(
      t.Union([t.String({ description: 'Phone number of the contact' }), t.Null()]),
    ),
    identifier: t.Optional(
      t.Union([t.String({ description: 'Identifier of the contact' }), t.Null()]),
    ),
    blocked: t.Optional(t.Boolean({ description: 'Whether the contact is blocked' })),
    additional_attributes: t.Optional(
      t.Union([
        t.Object({}, { description: 'Additional attributes of the contact when present' }),
        t.Null(),
      ]),
    ),
    custom_attributes: t.Optional(
      t.Union([
        t.Object({}, { description: 'Custom attributes of the contact when present' }),
        t.Null(),
      ]),
    ),
    contact_type: t.Optional(
      t.Union([t.String({ description: 'Contact type of the contact when available' }), t.Null()]),
    ),
    country_code: t.Optional(
      t.Union([t.String({ description: 'Country code of the contact' }), t.Null()]),
    ),
    last_activity_at: t.Optional(
      t.Union([
        t.String({ description: 'Last activity timestamp of the contact in ISO 8601 format' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.String({ description: 'Created timestamp of the contact in ISO 8601 format' }),
        t.Null(),
      ]),
    ),
    updated_at: t.Optional(
      t.Union([
        t.String({ description: 'Updated timestamp of the contact in ISO 8601 format' }),
        t.Null(),
      ]),
    ),
    last_name: t.Optional(
      t.Union([t.String({ description: 'Last name of the contact' }), t.Null()]),
    ),
    middle_name: t.Optional(
      t.Union([t.String({ description: 'Middle name of the contact' }), t.Null()]),
    ),
    location: t.Optional(t.Union([t.String({ description: 'Location of the contact' }), t.Null()])),
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Account id of the contact' }),
    ),
    company_id: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Company id of the contact' }),
        t.Null(),
      ]),
    ),
    label_list: t.Optional(t.Array(t.String(), { description: 'Labels applied to the contact' })),
  },
  {
    description:
      'Full serialized contact record returned when the public API renders a Contact model directly.',
  },
)

export const PublicMessageAttachmentSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the attachment' })),
    message_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the parent message' }),
    ),
    file_type: t.Optional(
      t.UnionEnum(
        [
          'image',
          'audio',
          'video',
          'file',
          'location',
          'fallback',
          'share',
          'story_mention',
          'contact',
          'ig_reel',
          'ig_post',
          'ig_story',
          'embed',
        ],
        { description: 'Type of the attached file', default: undefined },
      ),
    ),
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Id of the account' }),
    ),
    extension: t.Optional(t.Union([t.String({ description: 'File extension' }), t.Null()])),
    data_url: t.Optional(
      t.Union([
        t.String({
          description:
            'URL of the file. Can be null when an attachment variant has no external URL.',
        }),
        t.Null(),
      ]),
    ),
    thumb_url: t.Optional(t.String({ description: 'URL of the file thumbnail' })),
    file_size: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'File size in bytes' }),
    ),
    width: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Width of the attachment when available',
        }),
        t.Null(),
      ]),
    ),
    height: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Height of the attachment when available',
        }),
        t.Null(),
      ]),
    ),
    coordinates_lat: t.Optional(t.Number({ description: 'Latitude for location attachments' })),
    coordinates_long: t.Optional(t.Number({ description: 'Longitude for location attachments' })),
    fallback_title: t.Optional(
      t.Union([
        t.String({
          description:
            'Fallback title for location, fallback, and contact attachments when available',
        }),
        t.Null(),
      ]),
    ),
    meta: t.Optional(t.Object({}, { description: 'Metadata for contact attachments' })),
    transcribed_text: t.Optional(
      t.String({ description: 'Transcribed text for audio attachments' }),
    ),
  },
  { description: 'Attachment payload. Available fields vary by attachment file_type.' },
)

export const PublicMessageSenderSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the sender' })),
    name: t.Optional(
      t.Union([t.String({ description: 'Name of the sender when available' }), t.Null()]),
    ),
    avatar_url: t.Optional(
      t.String({
        description:
          'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
      }),
    ),
    thumbnail: t.Optional(
      t.String({
        description:
          'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(['contact', 'user', 'agent_bot', 'captain_assistant'], {
        description: 'Type of the sender',
        default: undefined,
      }),
    ),
    available_name: t.Optional(
      t.Union([t.String({ description: 'Display name for user senders' }), t.Null()]),
    ),
    availability_status: t.Optional(
      t.Union([t.String({ description: 'Availability status for user senders' }), t.Null()]),
    ),
    email: t.Optional(
      t.Union([
        t.String({ description: 'Email of the sender when the sender is a contact' }),
        t.Null(),
      ]),
    ),
    phone_number: t.Optional(
      t.Union([
        t.String({ description: 'Phone number of the sender when the sender is a contact' }),
        t.Null(),
      ]),
    ),
    identifier: t.Optional(
      t.Union([
        t.String({ description: 'Identifier of the sender when the sender is a contact' }),
        t.Null(),
      ]),
    ),
    blocked: t.Optional(
      t.Boolean({ description: 'Whether the sender is blocked when the sender is a contact' }),
    ),
    additional_attributes: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Additional attributes when the sender is a contact and available' },
        ),
        t.Null(),
      ]),
    ),
    custom_attributes: t.Optional(
      t.Union([
        t.Object(
          {},
          { description: 'Custom attributes when the sender is a contact and available' },
        ),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({ description: 'Description when the sender is a captain assistant' }),
        t.Null(),
      ]),
    ),
    created_at: t.Optional(
      t.Union([
        t.String({
          description:
            'Created timestamp in ISO 8601 format when the sender is a captain assistant',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
  },
)

export const PublicMessageSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the message' })),
  content: t.Optional(
    t.Union([
      t.String({
        description: 'Text content of the message. Can be null for attachment-only messages.',
      }),
      t.Null(),
    ]),
  ),
  message_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
    }),
  ),
  content_type: t.Optional(t.String({ description: 'Content type of the message' })),
  content_attributes: t.Optional(
    t.Object({}, { description: 'Additional content attributes of the message' }),
  ),
  created_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Created at Unix timestamp of the message',
    }),
  ),
  conversation_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Display Id of the conversation the message belongs to',
    }),
  ),
  attachments: t.Optional(
    t.Array(PublicMessageAttachmentSchema, { description: 'Attachments if any' }),
  ),
  sender: t.Optional(PublicMessageSenderSchema),
})

export const PublicConversationSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Id of the conversation' })),
  uuid: t.Optional(t.String({ description: 'UUID of the conversation' })),
  inbox_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The inbox id of the conversation' }),
  ),
  contact_last_seen_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp of when the contact last seen the conversation (Unix timestamp)',
    }),
  ),
  status: t.Optional(
    t.UnionEnum(['open', 'resolved', 'pending', 'snoozed'], {
      description: 'The status of the conversation',
      default: undefined,
    }),
  ),
  agent_last_seen_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp of when the agent last seen the conversation (Unix timestamp)',
    }),
  ),
  messages: t.Optional(
    t.Array(PublicMessageSchema, { description: 'Messages in the conversation' }),
  ),
  contact: t.Optional(PublicContactRecordSchema),
})

export const PublicInboxSchema = t.Object({
  identifier: t.Optional(t.String({ description: 'Inbox identifier' })),
  name: t.Optional(t.String({ description: 'Name of the inbox' })),
  timezone: t.Optional(t.String({ description: 'The timezone defined on the inbox' })),
  working_hours: t.Optional(
    t.Array(
      t.Object({
        day_of_week: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Day of the week as a number. Sunday -> 0, Saturday -> 6',
          }),
        ),
        open_all_day: t.Optional(
          t.Boolean({ description: 'Whether or not the business is open the whole day' }),
        ),
        closed_all_day: t.Optional(
          t.Boolean({ description: 'Whether or not the business is closed the whole day' }),
        ),
        open_hour: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Opening hour. Can be null if closed all day',
          }),
        ),
        open_minutes: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Opening minute. Can be null if closed all day',
          }),
        ),
        close_hour: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Closing hour. Can be null if closed all day',
          }),
        ),
        close_minutes: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Closing minute. Can be null if closed all day',
          }),
        ),
      }),
      { description: 'The working hours defined on the inbox' },
    ),
  ),
  working_hours_enabled: t.Optional(
    t.Boolean({ description: 'Whether of not the working hours are enabled on the inbox' }),
  ),
  csat_survey_enabled: t.Optional(
    t.Boolean({
      description: 'Whether of not the Customer Satisfaction survey is enabled on the inbox',
    }),
  ),
  greeting_enabled: t.Optional(
    t.Boolean({ description: 'Whether of not the Greeting Message is enabled on the inbox' }),
  ),
  identity_validation_enabled: t.Optional(
    t.Boolean({
      description: 'Whether of not the User Identity Validation is enforced on the inbox',
    }),
  ),
})

export const AccountCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'My Account', description: 'Name of the account' })),
  locale: t.Optional(t.String({ example: 'en', description: 'The locale of the account' })),
  domain: t.Optional(
    t.String({ example: 'example.com', description: 'The domain of the account' }),
  ),
  support_email: t.Optional(
    t.String({ example: 'support@example.com', description: 'The support email of the account' }),
  ),
  status: t.Optional(
    t.UnionEnum(['active', 'suspended'], {
      example: 'active',
      description: 'The status of the account',
      default: undefined,
    }),
  ),
  limits: t.Optional(t.Object({}, { example: {}, description: 'The limits of the account' })),
  custom_attributes: t.Optional(
    t.Object({}, { example: {}, description: 'The custom attributes of the account' }),
  ),
})

export const AccountUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'My Account', description: 'Name of the account' })),
  locale: t.Optional(t.String({ example: 'en', description: 'The locale of the account' })),
  domain: t.Optional(
    t.String({ example: 'example.com', description: 'The domain of the account' }),
  ),
  support_email: t.Optional(
    t.String({ example: 'support@example.com', description: 'The support email of the account' }),
  ),
  auto_resolve_after: t.Optional(
    t.Union([
      t.Integer({
        minimum: 10,
        maximum: 1439856,
        example: 1440,
        description: 'Auto resolve conversations after specified minutes',
      }),
      t.Null(),
    ]),
  ),
  auto_resolve_message: t.Optional(
    t.Union([
      t.String({
        example: 'This conversation has been automatically resolved due to inactivity',
        description: 'Message to send when auto resolving',
      }),
      t.Null(),
    ]),
  ),
  auto_resolve_ignore_waiting: t.Optional(
    t.Union([
      t.Boolean({
        example: false,
        description: 'Whether to ignore waiting conversations for auto resolve',
      }),
      t.Null(),
    ]),
  ),
  industry: t.Optional(t.String({ example: 'Technology', description: 'Industry type' })),
  company_size: t.Optional(t.String({ example: '50-100', description: 'Company size' })),
  timezone: t.Optional(t.String({ example: 'UTC', description: 'Account timezone' })),
})

export const AccountUserCreateUpdatePayloadSchema = t.Object({
  user_id: t.Integer({ maximum: 9007199254740991, example: 1, description: 'The ID of the user' }),
  role: t.String({
    example: 'administrator',
    description: 'whether user is an administrator or agent',
  }),
})

export const PlatformAgentBotCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'My Agent Bot', description: 'The name of the agent bot' })),
  description: t.Optional(
    t.String({
      example: 'This is a sample agent bot',
      description: 'The description of the agent bot',
    }),
  ),
  outgoing_url: t.Optional(
    t.String({
      example: 'https://example.com/webhook',
      description: 'The webhook URL for the bot',
    }),
  ),
  account_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The account ID to associate the agent bot with',
    }),
  ),
  avatar: t.Optional(
    t.File({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: t.Optional(
    t.String({
      example: 'https://example.com/avatar.png',
      description: 'The url to a jpeg, png file for the agent bot avatar',
    }),
  ),
})

export const AgentBotCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'My Agent Bot', description: 'The name of the agent bot' })),
  description: t.Optional(
    t.String({
      example: 'This is a sample agent bot',
      description: 'The description of the agent bot',
    }),
  ),
  outgoing_url: t.Optional(
    t.String({
      example: 'https://example.com/webhook',
      description: 'The webhook URL for the bot',
    }),
  ),
  avatar: t.Optional(
    t.File({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: t.Optional(
    t.String({
      example: 'https://example.com/avatar.png',
      description: 'The url to a jpeg, png file for the agent bot avatar',
    }),
  ),
  bot_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'The type of the bot (0 for webhook)',
    }),
  ),
  bot_config: t.Optional(
    t.Object({}, { example: {}, description: 'The configuration for the bot' }),
  ),
})

export const UserCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Daniel', description: 'Name of the user' })),
  display_name: t.Optional(t.String({ example: 'Dan', description: 'Display name of the user' })),
  email: t.Optional(t.String({ example: 'daniel@acme.inc', description: 'Email of the user' })),
  password: t.Optional(
    t.String({
      example: 'Password2!',
      description:
        'Password must contain uppercase, lowercase letters, number and a special character',
    }),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {},
      { example: {}, description: 'Custom attributes you want to associate with the user' },
    ),
  ),
})

export const CannedResponseCreateUpdatePayloadSchema = t.Object({
  content: t.Optional(
    t.String({
      example: 'Hello, {{contact.name}}! Welcome to our service.',
      description: 'Message content for canned response',
    }),
  ),
  short_code: t.Optional(
    t.String({
      example: 'welcome',
      description: 'Short Code for quick access of the canned response',
    }),
  ),
})

export const CustomAttributeCreateUpdatePayloadSchema = t.Object({
  attribute_display_name: t.Optional(
    t.String({ example: 'Custom Attribute', description: 'Attribute display name' }),
  ),
  attribute_display_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description:
        'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
    }),
  ),
  attribute_description: t.Optional(
    t.String({ example: 'This is a custom attribute', description: 'Attribute description' }),
  ),
  attribute_key: t.Optional(
    t.String({ example: 'custom_attribute', description: 'Attribute unique key value' }),
  ),
  attribute_values: t.Optional(
    t.Array(t.String(), { example: ['value1', 'value2'], description: 'Attribute values' }),
  ),
  attribute_model: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 0,
      description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
    }),
  ),
  regex_pattern: t.Optional(
    t.String({
      example: '^[a-zA-Z0-9]+$',
      description:
        'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
    }),
  ),
  regex_cue: t.Optional(
    t.String({
      example: 'Please enter a valid value',
      description:
        'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
    }),
  ),
})

export const AgentCreatePayloadSchema = t.Object({
  name: t.String({ example: 'John Doe', description: 'Full Name of the agent' }),
  email: t.String({ example: 'john.doe@acme.inc', description: 'Email of the Agent' }),
  role: t.UnionEnum(['agent', 'administrator'], {
    example: 'agent',
    description: 'Whether its administrator or agent',
    default: undefined,
  }),
  availability: t.Optional(
    t.UnionEnum(['online', 'busy', 'offline'], {
      example: 'online',
      description: 'The configured availability of the agent.',
      default: undefined,
    }),
  ),
  auto_offline: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the agent is automatically marked offline when they are away.',
    }),
  ),
})

export const AgentUpdatePayloadSchema = t.Object({
  role: t.UnionEnum(['agent', 'administrator'], {
    example: 'agent',
    description: 'Whether its administrator or agent',
    default: undefined,
  }),
  availability: t.Optional(
    t.UnionEnum(['online', 'busy', 'offline'], {
      example: 'online',
      description: 'The configured availability of the agent.',
      default: undefined,
    }),
  ),
  auto_offline: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the agent is automatically marked offline when they are away.',
    }),
  ),
})

export const ContactCreatePayloadSchema = t.Object({
  inbox_id: t.Number({ example: 1, description: 'ID of the inbox to which the contact belongs' }),
  name: t.Optional(t.String({ example: 'Alice', description: 'name of the contact' })),
  email: t.Optional(t.String({ example: 'alice@acme.inc', description: 'email of the contact' })),
  blocked: t.Optional(
    t.Boolean({ example: false, description: 'whether the contact is blocked or not' }),
  ),
  phone_number: t.Optional(
    t.String({ example: '+123456789', description: 'phone number of the contact' }),
  ),
  avatar: t.Optional(
    t.File({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: t.Optional(
    t.String({
      example: 'https://example.com/avatar.png',
      description: 'The url to a jpeg, png file for the contact avatar',
    }),
  ),
  identifier: t.Optional(
    t.String({
      example: '1234567890',
      description: 'A unique identifier for the contact in external system',
    }),
  ),
  additional_attributes: t.Optional(
    t.Object(
      {},
      {
        example: { type: 'customer', age: 30 },
        description:
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      },
    ),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {},
      {
        example: {},
        description:
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      },
    ),
  ),
})

export const ContactUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Alice', description: 'name of the contact' })),
  email: t.Optional(t.String({ example: 'alice@acme.inc', description: 'email of the contact' })),
  blocked: t.Optional(
    t.Boolean({ example: false, description: 'whether the contact is blocked or not' }),
  ),
  phone_number: t.Optional(
    t.String({ example: '+123456789', description: 'phone number of the contact' }),
  ),
  avatar: t.Optional(
    t.File({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: t.Optional(
    t.String({
      example: 'https://example.com/avatar.png',
      description: 'The url to a jpeg, png file for the contact avatar',
    }),
  ),
  identifier: t.Optional(
    t.String({
      example: '1234567890',
      description: 'A unique identifier for the contact in external system',
    }),
  ),
  additional_attributes: t.Optional(
    t.Object(
      {},
      {
        example: { type: 'customer', age: 30 },
        description:
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      },
    ),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {},
      {
        example: {},
        description:
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      },
    ),
  ),
})

export const ConversationCreatePayloadSchema = t.Object({
  source_id: t.String({ example: '1234567890', description: 'Conversation source id' }),
  inbox_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
    }),
  ),
  contact_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Contact Id for which conversation is created',
    }),
  ),
  additional_attributes: t.Optional(
    t.Object(
      {},
      {
        example: {
          browser: 'Chrome',
          browser_version: '89.0.4389.82',
          os: 'Windows',
          os_version: '10',
        },
        description: 'Lets you specify attributes like browser information',
      },
    ),
  ),
  custom_attributes: t.Optional(
    t.Object(
      {},
      {
        example: { attribute_key: 'attribute_value', priority_conversation_number: 3 },
        description:
          'The object to save custom attributes for conversation, accepts custom attributes key and value',
      },
    ),
  ),
  status: t.Optional(
    t.UnionEnum(['open', 'resolved', 'pending'], {
      example: 'open',
      description: "Specify the conversation whether it's pending, open, closed",
      default: undefined,
    }),
  ),
  assignee_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Agent Id for assigning a conversation to an agent',
    }),
  ),
  team_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Team Id for assigning a conversation to a team\\',
    }),
  ),
  snoozed_until: t.Optional(
    t.Date({ example: '2030-07-21T17:32:28Z', description: 'Snoozed until date time' }),
  ),
  message: t.Optional(
    t.Object(
      {
        content: t.String({
          example: 'Hello, how can I help you?',
          description: 'The content of the message',
        }),
        template_params: t.Optional(
          t.Object(
            {
              name: t.Optional(
                t.String({
                  example: 'sample_issue_resolution',
                  description: 'Name of the template',
                }),
              ),
              category: t.Optional(
                t.String({ example: 'UTILITY', description: 'Category of the template' }),
              ),
              language: t.Optional(
                t.String({ example: 'en_US', description: 'Language of the template' }),
              ),
              processed_params: t.Optional(
                t.Object(
                  {},
                  {
                    example: { '1': 'Chatwoot' },
                    description: 'The processed param values for template variables in template',
                  },
                ),
              ),
            },
            { description: 'The template params for the message in case of whatsapp Channel' },
          ),
        ),
      },
      { description: 'The initial message to be sent to the conversation' },
    ),
  ),
})

export const ConversationMessageCreatePayloadSchema = t.Object({
  content: t.String({
    example: 'Hello, how can I help you?',
    description: 'The content of the message',
  }),
  message_type: t.Optional(
    t.UnionEnum(['outgoing', 'incoming'], {
      example: 'outgoing',
      description: 'The type of the message',
      default: undefined,
    }),
  ),
  private: t.Optional(
    t.Boolean({ example: false, description: 'Flag to identify if it is a private note' }),
  ),
  content_type: t.Optional(
    t.UnionEnum(['text', 'input_email', 'cards', 'input_select', 'form', 'article'], {
      example: 'text',
      description: 'Content type of the message',
      default: undefined,
    }),
  ),
  content_attributes: t.Optional(
    t.Object(
      {},
      {
        example: {
          items: [
            {
              title: 'Option 1',
              value: 'option_1',
              description: 'Optional WhatsApp list row subtitle',
            },
          ],
        },
        description:
          'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
      },
    ),
  ),
  source_id: t.Optional(
    t.String({
      example: 'external-message-123',
      description:
        'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
    }),
  ),
  sender_type: t.Optional(
    t.Literal('AgentBot', {
      example: 'AgentBot',
      description: 'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
    }),
  ),
  sender_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Agent bot ID when `sender_type` is `AgentBot`.',
    }),
  ),
  echo_id: t.Optional(
    t.String({
      example: 'client-message-123',
      description:
        'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
    }),
  ),
  campaign_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The campaign id to which the message belongs',
    }),
  ),
  template_params: t.Optional(
    t.Object(
      {
        name: t.String({
          example: 'purchase_receipt',
          description:
            'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
        }),
        category: t.UnionEnum(
          ['UTILITY', 'MARKETING', 'SHIPPING_UPDATE', 'TICKET_UPDATE', 'ISSUE_RESOLUTION'],
          { example: 'UTILITY', description: 'Category of the template', default: undefined },
        ),
        language: t.String({
          example: 'en_US',
          description: 'Language code of the template (BCP 47 format)',
        }),
        content_mode: t.Optional(
          t.UnionEnum(['raw_template', 'rendered'], {
            description:
              'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
            default: 'rendered',
          }),
        ),
        processed_params: t.Object(
          {
            body: t.Optional(
              t.Record(t.String(), t.String(), {
                example: { '1': 'Visa', '2': 'Nike', '3': 'Bill' },
                description: 'Body component parameters with variable placeholders',
              }),
            ),
            header: t.Optional(
              t.Object(
                {
                  media_url: t.Optional(
                    t.String({
                      format: 'uri',
                      example:
                        'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                      description: 'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                    }),
                  ),
                  media_type: t.Optional(
                    t.UnionEnum(['image', 'video', 'document'], {
                      example: 'document',
                      description: 'Type of media for the header',
                      default: undefined,
                    }),
                  ),
                },
                { description: 'Header component parameters for media templates' },
              ),
            ),
            buttons: t.Optional(
              t.Array(
                t.Object({
                  type: t.Optional(
                    t.UnionEnum(['url', 'copy_code'], {
                      description: 'Type of button parameter',
                      default: undefined,
                    }),
                  ),
                  parameter: t.Optional(
                    t.String({
                      example: 'SSFSDFSD',
                      description: 'Dynamic parameter value for the button',
                    }),
                  ),
                }),
                { description: 'Button component parameters for interactive templates' },
              ),
            ),
          },
          { description: 'Processed template parameters organized by component type' },
        ),
      },
      { description: 'WhatsApp template parameters for sending structured messages' },
    ),
  ),
})

export const InboxCreateWebWidgetChannelPayloadSchema = t.Object(
  {
    type: t.Literal('web_widget', { example: 'web_widget' }),
    website_url: t.String({
      example: 'https://example.com',
      description: 'URL at which the widget will be loaded',
    }),
    welcome_title: t.Optional(
      t.String({
        example: 'Welcome to our support',
        description: 'Welcome title to be displayed on the widget',
      }),
    ),
    welcome_tagline: t.Optional(
      t.String({
        example: 'We are here to help you',
        description: 'Welcome tagline to be displayed on the widget',
      }),
    ),
    widget_color: t.Optional(
      t.String({
        example: '#FF5733',
        description: 'A Hex-color string used to customize the widget',
      }),
    ),
    reply_time: t.Optional(
      t.UnionEnum(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day'], {
        example: 'in_a_few_minutes',
        description: 'Expected reply time shown on the widget',
        default: undefined,
      }),
    ),
    pre_chat_form_enabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'Enable the pre-chat form before starting a conversation',
      }),
    ),
    pre_chat_form_options: t.Optional(
      t.Object(
        {},
        {
          example: {
            pre_chat_message: 'Share your queries or comments here.',
            pre_chat_fields: [
              {
                field_type: 'standard',
                label: 'Email Id',
                name: 'emailAddress',
                type: 'email',
                required: true,
                enabled: true,
              },
            ],
          },
          description: 'Pre-chat form configuration',
        },
      ),
    ),
    continuity_via_email: t.Optional(
      t.Boolean({
        example: true,
        description: 'Continue conversations over email when the contact leaves the website',
      }),
    ),
    hmac_mandatory: t.Optional(
      t.Boolean({
        example: false,
        description: 'Require HMAC verification for contacts using the widget',
      }),
    ),
    allowed_domains: t.Optional(
      t.String({
        example: 'example.com',
        description: 'Comma-separated list of domains where the widget is allowed to load',
      }),
    ),
    selected_feature_flags: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'attachments',
            'emoji_picker',
            'end_conversation',
            'use_inbox_avatar_for_bot',
            'allow_mobile_webview',
          ],
          { default: undefined },
        ),
        {
          example: ['attachments', 'emoji_picker', 'end_conversation'],
          description: 'Enabled widget feature flags',
        },
      ),
    ),
  },
  { title: 'Website channel' },
)

export const InboxCreateApiChannelPayloadSchema = t.Object(
  {
    type: t.Literal('api', { example: 'api' }),
    webhook_url: t.Optional(
      t.String({
        example: 'https://example.com/webhook',
        description: 'Webhook URL for API channel inbox callbacks',
      }),
    ),
    hmac_mandatory: t.Optional(
      t.Boolean({
        example: false,
        description: 'Require HMAC verification for incoming API channel messages',
      }),
    ),
    additional_attributes: t.Optional(
      t.Object(
        {},
        {
          example: { source: 'mobile_app' },
          description: 'Additional attributes stored on contacts created through the API channel',
        },
      ),
    ),
  },
  { title: 'API channel' },
)

export const InboxCreateEmailChannelPayloadSchema = t.Object(
  {
    type: t.Literal('email', { example: 'email' }),
    email: t.String({ example: 'support@example.com', description: 'Email address for the inbox' }),
    imap_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable IMAP for inbound emails' }),
    ),
    imap_login: t.Optional(
      t.String({ example: 'support@example.com', description: 'IMAP login username' }),
    ),
    imap_password: t.Optional(
      t.String({ example: 'your-imap-password', description: 'IMAP login password' }),
    ),
    imap_address: t.Optional(
      t.String({ example: 'imap.example.com', description: 'IMAP server address' }),
    ),
    imap_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 993, description: 'IMAP server port' }),
    ),
    imap_enable_ssl: t.Optional(t.Boolean({ example: true, description: 'Enable SSL for IMAP' })),
    imap_authentication: t.Optional(
      t.String({ example: 'plain', description: 'IMAP authentication method' }),
    ),
    smtp_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable SMTP for outbound emails' }),
    ),
    smtp_login: t.Optional(
      t.String({ example: 'support@example.com', description: 'SMTP login username' }),
    ),
    smtp_password: t.Optional(
      t.String({ example: 'your-smtp-password', description: 'SMTP login password' }),
    ),
    smtp_address: t.Optional(
      t.String({ example: 'smtp.example.com', description: 'SMTP server address' }),
    ),
    smtp_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 587, description: 'SMTP server port' }),
    ),
    smtp_domain: t.Optional(t.String({ example: 'example.com', description: 'SMTP HELO domain' })),
    smtp_enable_starttls_auto: t.Optional(
      t.Boolean({ example: true, description: 'Automatically enable STARTTLS for SMTP' }),
    ),
    smtp_enable_ssl_tls: t.Optional(
      t.Boolean({ example: false, description: 'Enable SSL/TLS for SMTP' }),
    ),
    smtp_openssl_verify_mode: t.Optional(
      t.String({ example: 'none', description: 'OpenSSL certificate verification mode for SMTP' }),
    ),
    smtp_authentication: t.Optional(
      t.String({ example: 'login', description: 'SMTP authentication method' }),
    ),
    provider: t.Optional(t.String({ example: 'google', description: 'Email provider' })),
    verified_for_sending: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the inbox is verified for sending emails',
      }),
    ),
  },
  { title: 'Email channel' },
)

export const InboxCreateLineChannelPayloadSchema = t.Object(
  {
    type: t.Literal('line', { example: 'line' }),
    line_channel_id: t.String({ example: '1234567890', description: 'LINE channel ID' }),
    line_channel_secret: t.String({
      example: 'line-channel-secret',
      description: 'LINE channel secret',
    }),
    line_channel_token: t.String({
      example: 'line-channel-token',
      description: 'LINE channel access token',
    }),
  },
  { title: 'LINE channel' },
)

export const InboxCreateTelegramChannelPayloadSchema = t.Object(
  {
    type: t.Literal('telegram', { example: 'telegram' }),
    bot_token: t.String({
      example: '123456789:telegram-bot-token',
      description: 'Telegram bot token',
    }),
  },
  { title: 'Telegram channel' },
)

export const InboxCreateWhatsappChannelPayloadSchema = t.Union([
  t.Object(
    {
      type: t.Literal('whatsapp', { example: 'whatsapp' }),
      phone_number: t.String({ example: '+15551234567', description: 'WhatsApp phone number' }),
      provider: t.Literal('whatsapp_cloud', {
        example: 'whatsapp_cloud',
        description: 'WhatsApp provider',
      }),
      provider_config: t.Object(
        {
          api_key: t.String({ example: 'your-api-key', description: 'WhatsApp Cloud API key' }),
          phone_number_id: t.String({
            example: 'your-phone-number-id',
            description: 'Phone number ID for WhatsApp Cloud',
          }),
          business_account_id: t.String({
            example: 'your-business-account-id',
            description: 'Business account ID for WhatsApp Cloud',
          }),
          app_secret: t.String({
            example: 'your-app-secret',
            description:
              'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
          }),
        },
        {
          example: {
            api_key: 'your-api-key',
            phone_number_id: 'your-phone-number-id',
            business_account_id: 'your-business-account-id',
            app_secret: 'your-app-secret',
          },
          description: 'WhatsApp Cloud provider configuration',
        },
      ),
    },
    { title: 'WhatsApp Cloud channel' },
  ),
  t.Object(
    {
      type: t.Literal('whatsapp', { example: 'whatsapp' }),
      phone_number: t.String({ example: '+15551234567', description: 'WhatsApp phone number' }),
      provider: t.Optional(
        t.Literal('default', {
          example: 'default',
          description:
            'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
          deprecated: true,
        }),
      ),
      provider_config: t.Object(
        { api_key: t.String({ example: 'your-api-key', description: '360dialog API key' }) },
        {
          example: { api_key: 'your-api-key' },
          description: 'Legacy 360dialog provider configuration',
        },
      ),
    },
    { title: 'Legacy 360dialog WhatsApp channel', deprecated: true },
  ),
])

export const InboxCreateSmsChannelPayloadSchema = t.Object(
  {
    type: t.Literal('sms', { example: 'sms' }),
    phone_number: t.String({ example: '+15551234567', description: 'SMS phone number' }),
    provider_config: t.Object(
      {
        account_id: t.String({ minLength: 1 }),
        application_id: t.String({ minLength: 1 }),
        client_id: t.String({ minLength: 1 }),
        client_secret: t.String({ minLength: 1, writeOnly: true }),
      },
      {
        additionalProperties: false,
        example: {
          account_id: 'your-account-id',
          application_id: 'your-application-id',
          client_id: 'your-client-id',
          client_secret: 'your-client-secret',
        },
        description: 'Bandwidth OAuth configuration. New SMS inboxes require client credentials.',
      },
    ),
  },
  { title: 'SMS channel' },
)

export const InboxCreatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Support', description: 'The name of the inbox.' })),
  avatar: t.Optional(t.File({ description: 'Image file for avatar.' })),
  greeting_enabled: t.Optional(
    t.Boolean({ example: true, description: 'Enable greeting message.' }),
  ),
  greeting_message: t.Optional(
    t.String({
      example: 'Hello, how can I help you?',
      description: 'Greeting message to send when greeting messages are enabled.',
    }),
  ),
  enable_email_collect: t.Optional(
    t.Boolean({
      example: true,
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
    }),
  ),
  csat_survey_enabled: t.Optional(t.Boolean({ example: true, description: 'Enable CSAT survey.' })),
  csat_config: t.Optional(
    t.Object(
      {
        response_window_days: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
            default: 14,
          }),
        ),
        display_type: t.Optional(
          t.UnionEnum(['emoji', 'star'], {
            example: 'emoji',
            description: 'Display style for the CSAT survey.',
            default: undefined,
          }),
        ),
        message: t.Optional(
          t.String({
            example: 'Please rate your conversation',
            description: 'Message shown with the CSAT survey.',
          }),
        ),
        button_text: t.Optional(
          t.String({
            example: 'Please rate us',
            description: 'Text shown on the CSAT survey button.',
          }),
        ),
        language: t.Optional(
          t.String({ example: 'en', description: 'Language code for the CSAT survey.' }),
        ),
        survey_rules: t.Optional(
          t.Object(
            {
              operator: t.Optional(t.String({ example: 'contains' })),
              values: t.Optional(t.Array(t.String(), { example: ['billing'] })),
            },
            { description: 'Rules that decide when to show the CSAT survey.' },
          ),
        ),
      },
      { description: 'CSAT survey configuration.' },
    ),
  ),
  enable_auto_assignment: t.Optional(
    t.Boolean({ example: true, description: 'Enable Auto Assignment.' }),
  ),
  working_hours_enabled: t.Optional(
    t.Boolean({ example: true, description: 'Enable working hours.' }),
  ),
  out_of_office_message: t.Optional(
    t.String({
      example:
        'We are currently out of office. Please leave a message and we will get back to you.',
      description: 'Out of office message to send outside working hours.',
    }),
  ),
  timezone: t.Optional(
    t.String({ example: 'America/New_York', description: 'Timezone of the inbox.' }),
  ),
  allow_messages_after_resolved: t.Optional(
    t.Boolean({
      example: true,
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
    }),
  ),
  lock_to_single_conversation: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
    }),
  ),
  portal_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Id of the help center portal to attach to the inbox.',
    }),
  ),
  sender_name_type: t.Optional(
    t.UnionEnum(['friendly', 'professional'], {
      example: 'friendly',
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      default: undefined,
    }),
  ),
  business_name: t.Optional(
    t.String({
      example: 'My Business',
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
    }),
  ),
  channel: t.Optional(
    t.Union([
      InboxCreateWebWidgetChannelPayloadSchema,
      InboxCreateApiChannelPayloadSchema,
      InboxCreateEmailChannelPayloadSchema,
      InboxCreateLineChannelPayloadSchema,
      InboxCreateTelegramChannelPayloadSchema,
      InboxCreateWhatsappChannelPayloadSchema,
      InboxCreateSmsChannelPayloadSchema,
    ]),
  ),
})

export const InboxUpdateWebWidgetChannelPayloadSchema = t.Object(
  {
    website_url: t.Optional(
      t.String({
        example: 'https://example.com',
        description: 'URL at which the widget will be loaded',
      }),
    ),
    welcome_title: t.Optional(
      t.String({
        example: 'Welcome to our support',
        description: 'Welcome title to be displayed on the widget',
      }),
    ),
    welcome_tagline: t.Optional(
      t.String({
        example: 'We are here to help you',
        description: 'Welcome tagline to be displayed on the widget',
      }),
    ),
    widget_color: t.Optional(
      t.String({
        example: '#FF5733',
        description: 'A Hex-color string used to customize the widget',
      }),
    ),
    reply_time: t.Optional(
      t.UnionEnum(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day'], {
        example: 'in_a_few_minutes',
        description: 'Expected reply time shown on the widget',
        default: undefined,
      }),
    ),
    pre_chat_form_enabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'Enable the pre-chat form before starting a conversation',
      }),
    ),
    pre_chat_form_options: t.Optional(
      t.Object(
        {},
        {
          example: {
            pre_chat_message: 'Share your queries or comments here.',
            pre_chat_fields: [
              {
                field_type: 'standard',
                label: 'Email Id',
                name: 'emailAddress',
                type: 'email',
                required: true,
                enabled: true,
              },
            ],
          },
          description: 'Pre-chat form configuration',
        },
      ),
    ),
    continuity_via_email: t.Optional(
      t.Boolean({
        example: true,
        description: 'Continue conversations over email when the contact leaves the website',
      }),
    ),
    hmac_mandatory: t.Optional(
      t.Boolean({
        example: false,
        description: 'Require HMAC verification for contacts using the widget',
      }),
    ),
    allowed_domains: t.Optional(
      t.String({
        example: 'example.com',
        description: 'Comma-separated list of domains where the widget is allowed to load',
      }),
    ),
    selected_feature_flags: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'attachments',
            'emoji_picker',
            'end_conversation',
            'use_inbox_avatar_for_bot',
            'allow_mobile_webview',
          ],
          { default: undefined },
        ),
        {
          example: ['attachments', 'emoji_picker', 'end_conversation'],
          description: 'Enabled widget feature flags',
        },
      ),
    ),
  },
  { title: 'Website channel settings' },
)

export const InboxUpdateApiChannelPayloadSchema = t.Object(
  {
    webhook_url: t.Optional(
      t.String({
        example: 'https://example.com/webhook',
        description: 'Webhook URL for API channel inbox callbacks',
      }),
    ),
    hmac_mandatory: t.Optional(
      t.Boolean({
        example: false,
        description: 'Require HMAC verification for incoming API channel messages',
      }),
    ),
    additional_attributes: t.Optional(
      t.Object(
        {},
        {
          example: { source: 'mobile_app' },
          description: 'Additional attributes stored on contacts created through the API channel',
        },
      ),
    ),
  },
  { title: 'API channel settings' },
)

export const InboxUpdateEmailChannelPayloadSchema = t.Object(
  {
    email: t.Optional(
      t.String({ example: 'support@example.com', description: 'Email address for the inbox' }),
    ),
    imap_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable IMAP for inbound emails' }),
    ),
    imap_login: t.Optional(
      t.String({ example: 'support@example.com', description: 'IMAP login username' }),
    ),
    imap_password: t.Optional(
      t.String({ example: 'your-imap-password', description: 'IMAP login password' }),
    ),
    imap_address: t.Optional(
      t.String({ example: 'imap.example.com', description: 'IMAP server address' }),
    ),
    imap_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 993, description: 'IMAP server port' }),
    ),
    imap_enable_ssl: t.Optional(t.Boolean({ example: true, description: 'Enable SSL for IMAP' })),
    imap_authentication: t.Optional(
      t.String({ example: 'plain', description: 'IMAP authentication method' }),
    ),
    smtp_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Enable SMTP for outbound emails' }),
    ),
    smtp_login: t.Optional(
      t.String({ example: 'support@example.com', description: 'SMTP login username' }),
    ),
    smtp_password: t.Optional(
      t.String({ example: 'your-smtp-password', description: 'SMTP login password' }),
    ),
    smtp_address: t.Optional(
      t.String({ example: 'smtp.example.com', description: 'SMTP server address' }),
    ),
    smtp_port: t.Optional(
      t.Integer({ maximum: 9007199254740991, example: 587, description: 'SMTP server port' }),
    ),
    smtp_domain: t.Optional(t.String({ example: 'example.com', description: 'SMTP HELO domain' })),
    smtp_enable_starttls_auto: t.Optional(
      t.Boolean({ example: true, description: 'Automatically enable STARTTLS for SMTP' }),
    ),
    smtp_enable_ssl_tls: t.Optional(
      t.Boolean({ example: false, description: 'Enable SSL/TLS for SMTP' }),
    ),
    smtp_openssl_verify_mode: t.Optional(
      t.String({ example: 'none', description: 'OpenSSL certificate verification mode for SMTP' }),
    ),
    smtp_authentication: t.Optional(
      t.String({ example: 'login', description: 'SMTP authentication method' }),
    ),
    provider: t.Optional(t.String({ example: 'google', description: 'Email provider' })),
    verified_for_sending: t.Optional(
      t.Boolean({
        example: false,
        description: 'Whether the inbox is verified for sending emails',
      }),
    ),
  },
  { title: 'Email channel settings' },
)

export const InboxUpdateLineChannelPayloadSchema = t.Object(
  {
    line_channel_id: t.Optional(
      t.String({ example: '1234567890', description: 'LINE channel ID' }),
    ),
    line_channel_secret: t.Optional(
      t.String({ example: 'line-channel-secret', description: 'LINE channel secret' }),
    ),
    line_channel_token: t.Optional(
      t.String({ example: 'line-channel-token', description: 'LINE channel access token' }),
    ),
  },
  { title: 'LINE channel settings' },
)

export const InboxUpdateTelegramChannelPayloadSchema = t.Object(
  {
    bot_token: t.Optional(
      t.String({ example: '123456789:telegram-bot-token', description: 'Telegram bot token' }),
    ),
  },
  { title: 'Telegram channel settings' },
)

export const InboxUpdateWhatsappChannelPayloadSchema = t.Object(
  {
    phone_number: t.Optional(
      t.String({ example: '+15551234567', description: 'WhatsApp phone number' }),
    ),
    provider: t.Optional(
      t.UnionEnum(['whatsapp_cloud', 'default'], {
        example: 'whatsapp_cloud',
        description:
          'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
        default: undefined,
      }),
    ),
    provider_config: t.Optional(
      t.Object(
        {
          api_key: t.Optional(
            t.String({ example: 'your-api-key', description: 'Provider API key' }),
          ),
          phone_number_id: t.Optional(
            t.String({
              example: 'your-phone-number-id',
              description: 'Phone number ID for WhatsApp Cloud',
            }),
          ),
          business_account_id: t.Optional(
            t.String({
              example: 'your-business-account-id',
              description: 'Business account ID for WhatsApp Cloud',
            }),
          ),
          app_secret: t.Optional(
            t.String({
              example: 'your-app-secret',
              description:
                'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
            }),
          ),
        },
        {
          example: {
            api_key: 'your-api-key',
            phone_number_id: 'your-phone-number-id',
            business_account_id: 'your-business-account-id',
            app_secret: 'your-app-secret',
          },
          description:
            'WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`.',
        },
      ),
    ),
  },
  { title: 'WhatsApp channel settings' },
)

export const InboxUpdateSmsChannelPayloadSchema = t.Object(
  {
    phone_number: t.Optional(
      t.String({ example: '+15551234567', description: 'SMS phone number' }),
    ),
    provider_config: t.Optional(
      t.Object(
        {},
        {
          example: {
            api_key: 'your-api-key',
            api_secret: 'your-api-secret',
            application_id: 'your-application-id',
            account_id: 'your-account-id',
          },
          description: 'Provider-specific SMS configuration',
        },
      ),
    ),
  },
  { title: 'SMS channel settings' },
)

export const InboxUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Support', description: 'The name of the inbox.' })),
  avatar: t.Optional(t.File({ description: 'Image file for avatar.' })),
  greeting_enabled: t.Optional(
    t.Boolean({ example: true, description: 'Enable greeting message.' }),
  ),
  greeting_message: t.Optional(
    t.String({
      example: 'Hello, how can I help you?',
      description: 'Greeting message to send when greeting messages are enabled.',
    }),
  ),
  enable_email_collect: t.Optional(
    t.Boolean({
      example: true,
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
    }),
  ),
  csat_survey_enabled: t.Optional(t.Boolean({ example: true, description: 'Enable CSAT survey.' })),
  csat_config: t.Optional(
    t.Object(
      {
        response_window_days: t.Optional(
          t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            example: 1,
            description:
              'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
            default: 14,
          }),
        ),
        display_type: t.Optional(
          t.UnionEnum(['emoji', 'star'], {
            example: 'emoji',
            description: 'Display style for the CSAT survey.',
            default: undefined,
          }),
        ),
        message: t.Optional(
          t.String({
            example: 'Please rate your conversation',
            description: 'Message shown with the CSAT survey.',
          }),
        ),
        button_text: t.Optional(
          t.String({
            example: 'Please rate us',
            description: 'Text shown on the CSAT survey button.',
          }),
        ),
        language: t.Optional(
          t.String({ example: 'en', description: 'Language code for the CSAT survey.' }),
        ),
        survey_rules: t.Optional(
          t.Object(
            {
              operator: t.Optional(t.String({ example: 'contains' })),
              values: t.Optional(t.Array(t.String(), { example: ['billing'] })),
            },
            { description: 'Rules that decide when to show the CSAT survey.' },
          ),
        ),
      },
      { description: 'CSAT survey configuration.' },
    ),
  ),
  enable_auto_assignment: t.Optional(
    t.Boolean({ example: true, description: 'Enable Auto Assignment.' }),
  ),
  working_hours_enabled: t.Optional(
    t.Boolean({ example: true, description: 'Enable working hours.' }),
  ),
  out_of_office_message: t.Optional(
    t.String({
      example:
        'We are currently out of office. Please leave a message and we will get back to you.',
      description: 'Out of office message to send outside working hours.',
    }),
  ),
  timezone: t.Optional(
    t.String({ example: 'America/New_York', description: 'Timezone of the inbox.' }),
  ),
  allow_messages_after_resolved: t.Optional(
    t.Boolean({
      example: true,
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
    }),
  ),
  lock_to_single_conversation: t.Optional(
    t.Boolean({
      example: true,
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
    }),
  ),
  portal_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Id of the help center portal to attach to the inbox.',
    }),
  ),
  sender_name_type: t.Optional(
    t.UnionEnum(['friendly', 'professional'], {
      example: 'friendly',
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      default: undefined,
    }),
  ),
  business_name: t.Optional(
    t.String({
      example: 'My Business',
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
    }),
  ),
  branded_email_layout: t.Optional(
    t.Union([
      t.String({
        maxLength: 262144,
        example: '<html><body>{{ content_for_layout }}</body></html>',
        description:
          'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
      }),
      t.Null(),
    ]),
  ),
  channel: t.Optional(
    t.Union([
      InboxUpdateWebWidgetChannelPayloadSchema,
      InboxUpdateApiChannelPayloadSchema,
      InboxUpdateEmailChannelPayloadSchema,
      InboxUpdateLineChannelPayloadSchema,
      InboxUpdateTelegramChannelPayloadSchema,
      InboxUpdateWhatsappChannelPayloadSchema,
      InboxUpdateSmsChannelPayloadSchema,
    ]),
  ),
})

export const AccountBrandedEmailLayoutPayloadSchema = t.Object({
  branded_email_layout: t.Optional(
    t.Union([
      t.String({
        maxLength: 262144,
        example: '<html><body>{{ content_for_layout }}</body></html>',
        description:
          'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
      }),
      t.Null(),
    ]),
  ),
})

export const TeamCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Support Team', description: 'The name of the team' })),
  description: t.Optional(
    t.String({
      example: 'This is a team of support agents',
      description: 'The description of the team',
    }),
  ),
  allow_auto_assign: t.Optional(
    t.Boolean({
      example: true,
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
    }),
  ),
  icon: t.Optional(
    t.String({ example: '🚀', description: 'An emoji or icon shown next to the team' }),
  ),
  icon_color: t.Optional(
    t.String({ example: '#6C5CE7', description: 'The color used for the team icon' }),
  ),
})

export const LabelCreateUpdatePayloadSchema = t.Object({
  title: t.Optional(t.String({ example: 'support', description: 'The label title' })),
  description: t.Optional(
    t.String({
      example: 'Conversations that need support follow-up',
      description: 'A short description for the label',
    }),
  ),
  color: t.Optional(t.String({ example: '#1f93ff', description: 'Hex color code for the label' })),
  show_on_sidebar: t.Optional(
    t.Boolean({ example: true, description: 'Whether the label should appear in the sidebar' }),
  ),
})

export const CustomFilterCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'My Custom Filter', description: 'The name of the custom filter' }),
  ),
  type: t.Optional(
    t.UnionEnum(['conversation', 'contact', 'report'], {
      example: 'conversation',
      description: 'The description about the custom filter',
      default: undefined,
    }),
  ),
  query: t.Optional(
    t.Object({}, { example: {}, description: 'A query that needs to be saved as a custom filter' }),
  ),
})

export const WebhookCreateUpdatePayloadSchema = t.Object({
  url: t.Optional(
    t.String({
      example: 'https://example.com/webhook',
      description: 'The url where the events should be sent',
    }),
  ),
  name: t.Optional(t.String({ description: 'The name of the webhook' })),
  subscriptions: t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'conversation_created',
          'conversation_status_changed',
          'conversation_updated',
          'message_created',
          'message_updated',
          'contact_created',
          'contact_updated',
          'webwidget_triggered',
          'conversation_typing_on',
          'conversation_typing_off',
          'article_created',
          'article_updated',
          'article_deleted',
        ],
        { default: undefined },
      ),
      {
        example: ['conversation_created', 'conversation_status_changed'],
        description: 'The events you want to subscribe to.',
      },
    ),
  ),
})

export const IntegrationsHookCreatePayloadSchema = t.Object({
  app_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The ID of app for which integration hook is being created',
    }),
  ),
  inbox_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The inbox ID, if the hook is an inbox hook',
    }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The status of the integration (0 for inactive, 1 for active)',
    }),
  ),
  settings: t.Optional(
    t.Object({}, { example: {}, description: 'The settings required by the integration' }),
  ),
})

export const IntegrationsHookUpdatePayloadSchema = t.Object({
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The status of the integration (0 for inactive, 1 for active)',
    }),
  ),
  settings: t.Optional(
    t.Object({}, { example: {}, description: 'The settings required by the integration' }),
  ),
})

export const AutomationRuleCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(
    t.String({ example: 'Add label on message create event', description: 'Rule name' }),
  ),
  description: t.Optional(
    t.String({
      example:
        'Add label support and sales on message create event if incoming message content contains text help',
      description: 'The description about the automation and actions',
    }),
  ),
  event_name: t.Optional(
    t.UnionEnum(
      ['conversation_created', 'conversation_updated', 'conversation_resolved', 'message_created'],
      {
        example: 'message_created',
        description: 'The event when you want to execute the automation actions',
        default: undefined,
      },
    ),
  ),
  active: t.Optional(t.Boolean({ description: 'Enable/disable automation rule' })),
  actions: t.Optional(
    t.Array(t.Object({}, { example: { action_name: 'add_label', action_params: ['support'] } }), {
      description:
        'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
    }),
  ),
  conditions: t.Optional(
    t.Array(
      t.Object(
        {},
        {
          example: {
            attribute_key: 'content',
            filter_operator: 'contains',
            query_operator: 'OR',
            values: ['help'],
          },
        },
      ),
      {
        description:
          'Array of conditions on which conversation filter would work, e.g message content contains text help.',
      },
    ),
  ),
})

export const PortalCreateUpdatePayloadSchema = t.Object({
  color: t.Optional(
    t.String({ example: '#FFFFFF', description: 'Header color for help-center in hex format' }),
  ),
  custom_domain: t.Optional(
    t.String({ example: 'chatwoot.help', description: 'Custom domain to display help center.' }),
  ),
  header_text: t.Optional(t.String({ example: 'Handbook', description: 'Help center header' })),
  homepage_link: t.Optional(
    t.String({ example: 'https://www.chatwoot.com/', description: 'link to main dashboard' }),
  ),
  name: t.Optional(t.String({ example: 'Handbook', description: 'Name for the portal' })),
  page_title: t.Optional(
    t.String({ example: 'Handbook', description: 'Page title for the portal' }),
  ),
  slug: t.Optional(
    t.String({ example: 'handbook', description: 'Slug for the portal to display in link' }),
  ),
  archived: t.Optional(
    t.Boolean({ example: false, description: 'Status to check if portal is live' }),
  ),
  config: t.Optional(
    t.Object(
      {},
      {
        example: { allowed_locales: ['en', 'es'], default_locale: 'en' },
        description: 'Configuration about supporting locales',
      },
    ),
  ),
})

export const CategoryCreateUpdatePayloadSchema = t.Object({
  name: t.Optional(t.String({ example: 'Category Name', description: 'The name of the category' })),
  description: t.Optional(
    t.String({ example: 'Category description', description: 'A description for the category' }),
  ),
  position: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'Category position in the portal list to sort',
    }),
  ),
  slug: t.Optional(
    t.String({ example: 'category-name', description: 'The category slug used in the URL' }),
  ),
  locale: t.Optional(t.String({ example: 'en', description: 'The locale of the category' })),
  icon: t.Optional(
    t.String({ example: '📚', description: 'The icon of the category as a string (emoji)' }),
  ),
  parent_category_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
    }),
  ),
  associated_category_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
    }),
  ),
})

export const ArticleCreateUpdatePayloadSchema = t.Object({
  title: t.Optional(
    t.String({ example: 'Article Title', description: 'The title of the article' }),
  ),
  slug: t.Optional(t.String({ example: 'article-title', description: 'The slug of the article' })),
  position: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'article position in category',
    }),
  ),
  content: t.Optional(
    t.String({ example: 'This is the content of the article', description: 'The text content.' }),
  ),
  description: t.Optional(
    t.String({
      example: 'This is the description of the article',
      description: 'The description of the article',
    }),
  ),
  category_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The category id of the article',
    }),
  ),
  author_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The author agent id of the article',
    }),
  ),
  associated_article_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
    }),
  ),
  status: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 1,
      description: 'The status of the article. 0 for draft, 1 for published, 2 for archived',
    }),
  ),
  locale: t.Optional(t.String({ example: 'en', description: 'The locale of the article' })),
  meta: t.Optional(
    t.Object(
      {},
      {
        example: {
          tags: ['article_name'],
          title: 'article title',
          description: 'article description',
        },
        description: 'Use for search',
      },
    ),
  ),
})

export const PublicContactCreateUpdatePayloadSchema = t.Object({
  identifier: t.Optional(
    t.String({ example: '1234567890', description: 'External identifier of the contact' }),
  ),
  identifier_hash: t.Optional(
    t.String({
      example: 'e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9',
      description: 'Identifier hash prepared for HMAC authentication',
    }),
  ),
  email: t.Optional(t.String({ example: 'alice@acme.inc', description: 'Email of the contact' })),
  name: t.Optional(t.String({ example: 'Alice', description: 'Name of the contact' })),
  phone_number: t.Optional(
    t.String({ example: '+123456789', description: 'Phone number of the contact' }),
  ),
  avatar: t.Optional(
    t.File({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  custom_attributes: t.Optional(
    t.Object({}, { example: {}, description: 'Custom attributes of the customer' }),
  ),
})

export const PublicMessageCreatePayloadSchema = t.Object({
  content: t.Optional(
    t.String({ example: 'Hello, how can I help you?', description: 'Content for the message' }),
  ),
  echo_id: t.Optional(
    t.String({
      example: '1234567890',
      description: 'Temporary identifier which will be passed back via websockets',
    }),
  ),
})

export const PublicMessageUpdatePayloadSchema = t.Object({
  submitted_values: t.Optional(
    t.Object(
      {
        name: t.Optional(
          t.String({ example: 'My Name', description: 'The name of the submiitted value' }),
        ),
        title: t.Optional(
          t.String({ example: 'My Title', description: 'The title of the submitted value' }),
        ),
        value: t.Optional(
          t.String({ example: 'value', description: 'The value of the submitted value' }),
        ),
        csat_survey_response: t.Optional(
          t.Object(
            {
              feedback_message: t.Optional(
                t.String({
                  example: 'Great service!',
                  description: 'The feedback message of the CSAT survey response',
                }),
              ),
              rating: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  example: 5,
                  description: 'The rating of the CSAT survey response',
                }),
              ),
            },
            { description: 'The CSAT survey response' },
          ),
        ),
      },
      { description: 'Replies to the Bot Message Types' },
    ),
  ),
})

export const PublicConversationCreatePayloadSchema = t.Object({
  custom_attributes: t.Optional(
    t.Object({}, { example: {}, description: 'Custom attributes of the conversation' }),
  ),
})

export const ExtendedContactSchema = t.Intersect([
  ContactSchema,
  t.Object({
    id: t.Optional(t.Number({ description: 'Id of the user' })),
    availability_status: t.Optional(
      t.UnionEnum(['online', 'offline'], {
        description: 'Availability status of the user',
        default: undefined,
      }),
    ),
  }),
])

export const ContactBaseSchema = t.Intersect([GenericIdSchema, ContactSchema])

export const ContactListSchema = t.Array(ContactSchema, { description: 'array of contacts' })

export const ContactConversationsSchema = t.Array(
  t.Intersect([
    ConversationSchema,
    t.Object({
      meta: t.Optional(
        t.Object({
          sender: t.Optional(
            t.Object({
              additional_attributes: t.Optional(
                t.Object({}, { description: 'The additional attributes of the sender' }),
              ),
              availability_status: t.Optional(
                t.String({ description: 'The availability status of the sender' }),
              ),
              email: t.Optional(
                t.Union([t.String({ description: 'The email of the sender' }), t.Null()]),
              ),
              id: t.Optional(t.Number({ description: 'ID fo the sender' })),
              name: t.Optional(t.String({ description: 'The name of the sender' })),
              phone_number: t.Optional(
                t.Union([t.String({ description: 'The phone number of the sender' }), t.Null()]),
              ),
              blocked: t.Optional(t.Boolean({ description: 'Whether the sender is blocked' })),
              identifier: t.Optional(
                t.Union([t.String({ description: 'The identifier of the sender' }), t.Null()]),
              ),
              thumbnail: t.Optional(
                t.Union([t.String({ description: 'Avatar URL of the contact' }), t.Null()]),
              ),
              custom_attributes: t.Optional(
                t.Object({}, { description: 'The custom attributes of the sender' }),
              ),
              last_activity_at: t.Optional(
                t.Number({ description: 'The last activity at of the sender' }),
              ),
              created_at: t.Optional(t.Number({ description: 'The created at of the sender' })),
            }),
          ),
          channel: t.Optional(t.String({ description: 'Channel Type' })),
          assignee: t.Optional(UserSchema),
          hmac_verified: t.Optional(t.Boolean({ description: 'Whether the hmac is verified' })),
        }),
      ),
    }),
    t.Object({ display_id: t.Optional(t.Number()) }),
  ]),
  { description: 'array of conversations' },
)

export const ContactLabelsSchema = t.Object({
  payload: t.Optional(t.Array(t.String(), { description: 'Array of labels' })),
})

export const ConversationListSchema = t.Object({
  data: t.Optional(
    t.Object({
      meta: t.Optional(
        t.Object({
          mine_count: t.Optional(t.Number()),
          unassigned_count: t.Optional(t.Number()),
          assigned_count: t.Optional(t.Number()),
          all_count: t.Optional(t.Number()),
        }),
      ),
      payload: t.Optional(
        t.Array(
          t.Intersect([
            GenericIdSchema,
            ConversationSchema,
            t.Object({
              meta: t.Optional(
                t.Object({
                  sender: t.Optional(
                    t.Object({
                      additional_attributes: t.Optional(
                        t.Object({}, { description: 'The additional attributes of the sender' }),
                      ),
                      availability_status: t.Optional(
                        t.String({ description: 'The availability status of the sender' }),
                      ),
                      email: t.Optional(
                        t.Union([t.String({ description: 'The email of the sender' }), t.Null()]),
                      ),
                      id: t.Optional(t.Number({ description: 'ID fo the sender' })),
                      name: t.Optional(t.String({ description: 'The name of the sender' })),
                      phone_number: t.Optional(
                        t.Union([
                          t.String({ description: 'The phone number of the sender' }),
                          t.Null(),
                        ]),
                      ),
                      blocked: t.Optional(
                        t.Boolean({ description: 'Whether the sender is blocked' }),
                      ),
                      identifier: t.Optional(
                        t.Union([
                          t.String({ description: 'The identifier of the sender' }),
                          t.Null(),
                        ]),
                      ),
                      thumbnail: t.Optional(
                        t.Union([t.String({ description: 'Avatar URL of the contact' }), t.Null()]),
                      ),
                      custom_attributes: t.Optional(
                        t.Object({}, { description: 'The custom attributes of the sender' }),
                      ),
                      last_activity_at: t.Optional(
                        t.Number({ description: 'The last activity at of the sender' }),
                      ),
                      created_at: t.Optional(
                        t.Number({ description: 'The created at of the sender' }),
                      ),
                    }),
                  ),
                  channel: t.Optional(t.String({ description: 'Channel Type' })),
                  assignee: t.Optional(UserSchema),
                  hmac_verified: t.Optional(
                    t.Boolean({ description: 'Whether the hmac is verified' }),
                  ),
                }),
              ),
            }),
          ]),
          { description: 'array of conversations' },
        ),
      ),
    }),
  ),
})

export const ConversationShowSchema = t.Intersect([
  ConversationSchema,
  t.Object({
    meta: t.Optional(
      t.Object({
        sender: t.Optional(
          t.Object({
            additional_attributes: t.Optional(
              t.Object({}, { description: 'The additional attributes of the sender' }),
            ),
            availability_status: t.Optional(
              t.String({ description: 'The availability status of the sender' }),
            ),
            email: t.Optional(
              t.Union([t.String({ description: 'The email of the sender' }), t.Null()]),
            ),
            id: t.Optional(t.Number({ description: 'ID fo the sender' })),
            name: t.Optional(t.String({ description: 'The name of the sender' })),
            phone_number: t.Optional(
              t.Union([t.String({ description: 'The phone number of the sender' }), t.Null()]),
            ),
            blocked: t.Optional(t.Boolean({ description: 'Whether the sender is blocked' })),
            identifier: t.Optional(
              t.Union([t.String({ description: 'The identifier of the sender' }), t.Null()]),
            ),
            thumbnail: t.Optional(
              t.Union([t.String({ description: 'Avatar URL of the contact' }), t.Null()]),
            ),
            custom_attributes: t.Optional(
              t.Object({}, { description: 'The custom attributes of the sender' }),
            ),
            last_activity_at: t.Optional(
              t.Number({ description: 'The last activity at of the sender' }),
            ),
            created_at: t.Optional(t.Number({ description: 'The created at of the sender' })),
          }),
        ),
        channel: t.Optional(t.String({ description: 'Channel Type' })),
        assignee: t.Optional(UserSchema),
        hmac_verified: t.Optional(t.Boolean({ description: 'Whether the hmac is verified' })),
      }),
    ),
  }),
])

export const ConversationStatusToggleSchema = t.Object({
  meta: t.Optional(t.Object({})),
  payload: t.Optional(
    t.Object({
      success: t.Optional(t.Boolean()),
      current_status: t.Optional(t.UnionEnum(['open', 'resolved'], { default: undefined })),
      conversation_id: t.Optional(t.Number()),
    }),
  ),
})

export const ConversationLabelsSchema = t.Object({
  payload: t.Optional(t.Array(t.String(), { description: 'Array of labels' })),
})

export const AccountSummarySchema = t.Object({
  avg_first_response_time: t.Optional(t.String()),
  avg_resolution_time: t.Optional(t.String()),
  conversations_count: t.Optional(t.Number()),
  incoming_messages_count: t.Optional(t.Number()),
  outgoing_messages_count: t.Optional(t.Number()),
  resolutions_count: t.Optional(t.Number()),
  previous: t.Optional(
    t.Object({
      avg_first_response_time: t.Optional(t.String()),
      avg_resolution_time: t.Optional(t.String()),
      conversations_count: t.Optional(t.Number()),
      incoming_messages_count: t.Optional(t.Number()),
      outgoing_messages_count: t.Optional(t.Number()),
      resolutions_count: t.Optional(t.Number()),
    }),
  ),
})

export const AgentConversationMetricsSchema = t.Object({
  id: t.Optional(t.Number()),
  name: t.Optional(t.String()),
  email: t.Optional(t.String()),
  thumbnail: t.Optional(t.String()),
  availability: t.Optional(t.String()),
  metric: t.Optional(
    t.Object({ open: t.Optional(t.Number()), unattended: t.Optional(t.Number()) }),
  ),
})

export const ChannelSummarySchema = t.Record(
  t.String(),
  t.Object(
    {
      open: t.Optional(t.Number({ description: 'Number of open conversations' })),
      resolved: t.Optional(t.Number({ description: 'Number of resolved conversations' })),
      pending: t.Optional(t.Number({ description: 'Number of pending conversations' })),
      snoozed: t.Optional(t.Number({ description: 'Number of snoozed conversations' })),
      total: t.Optional(t.Number({ description: 'Total number of conversations' })),
    },
    {
      description:
        'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
    },
  ),
  {
    example: {
      'Channel::WebWidget': { open: 10, resolved: 20, pending: 5, snoozed: 2, total: 37 },
      'Channel::Api': { open: 5, resolved: 15, pending: 3, snoozed: 1, total: 24 },
    },
    description:
      'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
  },
)

export const FirstResponseTimeDistributionSchema = t.Record(
  t.String(),
  t.Object(
    {
      '0-1h': t.Optional(
        t.Number({
          description: 'Number of conversations with first response time less than 1 hour',
        }),
      ),
      '1-4h': t.Optional(
        t.Number({
          description: 'Number of conversations with first response time between 1-4 hours',
        }),
      ),
      '4-8h': t.Optional(
        t.Number({
          description: 'Number of conversations with first response time between 4-8 hours',
        }),
      ),
      '8-24h': t.Optional(
        t.Number({
          description: 'Number of conversations with first response time between 8-24 hours',
        }),
      ),
      '24h+': t.Optional(
        t.Number({
          description: 'Number of conversations with first response time greater than 24 hours',
        }),
      ),
    },
    {
      description:
        'First response time distribution for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
    },
  ),
  {
    example: {
      'Channel::WebWidget': { '0-1h': 150, '1-4h': 80, '4-8h': 45, '8-24h': 30, '24h+': 15 },
      'Channel::Api': { '0-1h': 75, '1-4h': 40, '4-8h': 20, '8-24h': 10, '24h+': 5 },
    },
    description:
      'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
  },
)

export const InboxLabelMatrixSchema = t.Object(
  {
    inboxes: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Number({ description: 'The inbox ID' })),
          name: t.Optional(t.String({ description: 'The inbox name' })),
        }),
        { description: 'List of inboxes included in the report' },
      ),
    ),
    labels: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(t.Number({ description: 'The label ID' })),
          title: t.Optional(t.String({ description: 'The label title' })),
        }),
        { description: 'List of labels included in the report' },
      ),
    ),
    matrix: t.Optional(
      t.Array(t.Array(t.Number()), {
        description:
          '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
      }),
    ),
  },
  {
    example: {
      inboxes: [
        { id: 1, name: 'Website Chat' },
        { id: 2, name: 'Email Support' },
      ],
      labels: [
        { id: 1, title: 'bug' },
        { id: 2, title: 'feature-request' },
        { id: 3, title: 'urgent' },
      ],
      matrix: [
        [10, 5, 3],
        [8, 12, 2],
      ],
    },
    description:
      'Inbox-label matrix report showing the count of conversations for each inbox-label combination.',
  },
)

export const OutgoingMessagesCountSchema = t.Array(
  t.Object({
    id: t.Optional(
      t.Number({ description: 'The ID of the grouped entity (agent, team, inbox, or label).' }),
    ),
    name: t.Optional(t.String({ description: 'The name of the grouped entity.' })),
    outgoing_messages_count: t.Optional(
      t.Number({
        description:
          'The total number of outgoing messages for this entity in the given time range.',
      }),
    ),
  }),
  {
    example: [
      { id: 1, name: 'Agent One', outgoing_messages_count: 42 },
      { id: 2, name: 'Agent Two', outgoing_messages_count: 18 },
    ],
    description: 'Outgoing messages count report grouped by entity (agent, team, inbox, or label).',
  },
)

export const InboxSummarySchema = t.Array(
  t.Object({
    id: t.Optional(t.Number({ description: 'The inbox ID' })),
    conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations created in the inbox during the date range',
      }),
    ),
    resolved_conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations resolved in the inbox during the date range',
      }),
    ),
    avg_resolution_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_first_response_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_reply_time: t.Optional(
      t.Union([
        t.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
  }),
  {
    example: [
      {
        id: 1,
        conversations_count: 150,
        resolved_conversations_count: 120,
        avg_resolution_time: 3600,
        avg_first_response_time: 300,
        avg_reply_time: 600,
      },
      {
        id: 2,
        conversations_count: 75,
        resolved_conversations_count: 60,
        avg_resolution_time: 1800,
        avg_first_response_time: 180,
        avg_reply_time: 420,
      },
    ],
    description: 'Inbox summary report containing conversation statistics grouped by inbox.',
  },
)

export const AgentSummarySchema = t.Array(
  t.Object({
    id: t.Optional(t.Number({ description: 'The agent (user) ID' })),
    conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations assigned to the agent during the date range',
      }),
    ),
    resolved_conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations resolved by the agent during the date range',
      }),
    ),
    avg_resolution_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_first_response_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_reply_time: t.Optional(
      t.Union([
        t.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
  }),
  {
    example: [
      {
        id: 1,
        conversations_count: 150,
        resolved_conversations_count: 120,
        avg_resolution_time: 3600,
        avg_first_response_time: 300,
        avg_reply_time: 600,
      },
      {
        id: 2,
        conversations_count: 75,
        resolved_conversations_count: 60,
        avg_resolution_time: 1800,
        avg_first_response_time: 180,
        avg_reply_time: 420,
      },
    ],
    description: 'Agent summary report containing conversation statistics grouped by agent.',
  },
)

export const TeamSummarySchema = t.Array(
  t.Object({
    id: t.Optional(t.Number({ description: 'The team ID' })),
    conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations assigned to the team during the date range',
      }),
    ),
    resolved_conversations_count: t.Optional(
      t.Number({
        description: 'Number of conversations resolved by the team during the date range',
      }),
    ),
    avg_resolution_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_first_response_time: t.Optional(
      t.Union([
        t.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
    avg_reply_time: t.Optional(
      t.Union([
        t.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        t.Null(),
      ]),
    ),
  }),
  {
    example: [
      {
        id: 1,
        conversations_count: 250,
        resolved_conversations_count: 200,
        avg_resolution_time: 2800,
        avg_first_response_time: 240,
        avg_reply_time: 500,
      },
      {
        id: 2,
        conversations_count: 180,
        resolved_conversations_count: 150,
        avg_resolution_time: 2400,
        avg_first_response_time: 200,
        avg_reply_time: 450,
      },
    ],
    description: 'Team summary report containing conversation statistics grouped by team.',
  },
)

export const ContactDetailSchema = t.Object({
  additional_attributes: t.Optional(
    t.Object(
      {
        city: t.Optional(t.String({ description: 'City of the contact' })),
        country: t.Optional(t.String({ description: 'Country of the contact' })),
        country_code: t.Optional(
          t.Union([t.String({ description: 'Country code of the contact' }), t.Null()]),
        ),
        created_at_ip: t.Optional(
          t.String({ description: 'IP address when the contact was created' }),
        ),
      },
      { description: 'The object containing additional attributes related to the contact' },
    ),
  ),
  custom_attributes: t.Optional(
    t.Object({}, { description: 'The custom attributes of the contact' }),
  ),
  email: t.Optional(t.String({ description: 'The email address of the contact' })),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The ID of the contact' })),
  identifier: t.Optional(
    t.Union([t.String({ description: 'The identifier of the contact' }), t.Null()]),
  ),
  name: t.Optional(t.String({ description: 'The name of the contact' })),
  phone_number: t.Optional(
    t.Union([t.String({ description: 'The phone number of the contact' }), t.Null()]),
  ),
  thumbnail: t.Optional(t.String({ description: 'The thumbnail of the contact' })),
  blocked: t.Optional(t.Boolean({ description: 'Whether the contact is blocked' })),
  type: t.Optional(t.Literal('contact', { description: 'The type of entity' })),
})

export const MessageDetailedSchema = t.Object({
  id: t.Optional(t.Number({ description: 'The ID of the message' })),
  content: t.Optional(t.String({ description: 'The text content of the message' })),
  inbox_id: t.Optional(t.Number({ description: 'The ID of the inbox' })),
  conversation_id: t.Optional(t.Number({ description: 'The ID of the conversation' })),
  message_type: t.Optional(
    t.UnionEnum([0, 1, 2, 3], {
      description: 'The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)',
      default: undefined,
    }),
  ),
  content_type: t.Optional(
    t.UnionEnum(
      [
        'text',
        'input_text',
        'input_textarea',
        'input_email',
        'input_select',
        'cards',
        'form',
        'article',
        'incoming_email',
        'input_csat',
        'integrations',
        'sticker',
        'voice_call',
      ],
      { description: 'The type of the message content', default: undefined },
    ),
  ),
  status: t.Optional(
    t.UnionEnum(['sent', 'delivered', 'read', 'failed'], {
      description: 'The status of the message',
      default: undefined,
    }),
  ),
  content_attributes: t.Optional(
    t.Object(
      {
        in_reply_to: t.Optional(
          t.Union([t.String({ description: 'ID of the message this is replying to' }), t.Null()]),
        ),
      },
      { description: 'The content attributes for each content_type' },
    ),
  ),
  echo_id: t.Optional(
    t.Union([
      t.String({ description: 'The echo ID of the message, used for deduplication' }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The timestamp when message was created' }),
  ),
  private: t.Optional(
    t.Boolean({ description: 'The flag which shows whether the message is private or not' }),
  ),
  source_id: t.Optional(
    t.Union([t.String({ description: 'The source ID of the message' }), t.Null()]),
  ),
  sender: t.Optional(ContactDetailSchema),
  attachments: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Number({ description: 'The ID of the attachment' })),
        message_id: t.Optional(t.Number({ description: 'The ID of the message' })),
        file_type: t.Optional(
          t.UnionEnum(
            [
              'image',
              'video',
              'audio',
              'file',
              'location',
              'fallback',
              'share',
              'story_mention',
              'contact',
              'ig_reel',
            ],
            { description: 'The type of the attached file', default: undefined },
          ),
        ),
        account_id: t.Optional(t.Number({ description: 'The ID of the account' })),
        data_url: t.Optional(t.String({ description: 'The URL of the attached file' })),
        thumb_url: t.Optional(t.String({ description: 'The thumbnail URL of the attached file' })),
        file_size: t.Optional(t.Number({ description: 'The size of the attached file in bytes' })),
      }),
      { description: 'The list of attachments associated with the message' },
    ),
  ),
})

export const ConversationMetaSchema = t.Object({
  labels: t.Optional(
    t.Array(t.String(), { description: 'Labels associated with the conversation' }),
  ),
  additional_attributes: t.Optional(
    t.Object(
      {
        browser: t.Optional(
          t.Object({
            device_name: t.Optional(t.String({ description: 'Name of the device' })),
            browser_name: t.Optional(t.String({ description: 'Name of the browser' })),
            platform_name: t.Optional(t.String({ description: 'Name of the platform' })),
            browser_version: t.Optional(t.String({ description: 'Version of the browser' })),
            platform_version: t.Optional(t.String({ description: 'Version of the platform' })),
          }),
        ),
        referer: t.Optional(t.String({ description: 'Referrer URL' })),
        initiated_at: t.Optional(
          t.Object({
            timestamp: t.Optional(
              t.String({ description: 'Timestamp when the conversation was initiated' }),
            ),
          }),
        ),
        browser_language: t.Optional(t.String({ description: 'Browser language setting' })),
        conversation_language: t.Optional(t.String({ description: 'Conversation language' })),
      },
      { description: 'Additional attributes of the conversation' },
    ),
  ),
  contact: t.Optional(ContactDetailSchema),
  assignee: t.Optional(t.Union([AgentSchema, t.Null()])),
  agent_last_seen_at: t.Optional(
    t.Union([
      t.String({ description: 'Timestamp when the agent last saw the conversation' }),
      t.Null(),
    ]),
  ),
  assignee_last_seen_at: t.Optional(
    t.Union([
      t.String({ description: 'Timestamp when the assignee last saw the conversation' }),
      t.Null(),
    ]),
  ),
})

export const ConversationMessagesSchema = t.Object({
  meta: t.Optional(ConversationMetaSchema),
  payload: t.Optional(
    t.Array(MessageDetailedSchema, { description: 'List of messages in the conversation' }),
  ),
})

export const ContactMetaSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of contacts' }),
  ),
  current_page: t.Optional(
    t.Union([
      t.String({ description: 'Current page number' }),
      t.Integer({ maximum: 9007199254740991, description: 'Current page number' }),
    ]),
  ),
})

export const ContactInboxSchema = t.Object({
  source_id: t.Optional(t.String({ description: 'Source identifier for the contact inbox' })),
  inbox: t.Optional(
    t.Object({
      id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the inbox' })),
      avatar_url: t.Optional(t.String({ description: 'URL for the inbox avatar' })),
      channel_id: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'ID of the channel' }),
      ),
      name: t.Optional(t.String({ description: 'Name of the inbox' })),
      channel_type: t.Optional(t.String({ description: 'Type of channel' })),
      provider: t.Optional(t.Union([t.String({ description: 'Provider of the inbox' }), t.Null()])),
    }),
  ),
})

export const ContactListItemSchema = t.Object({
  additional_attributes: t.Optional(
    t.Object(
      {
        city: t.Optional(t.String({ description: 'City of the contact' })),
        country: t.Optional(t.String({ description: 'Country of the contact' })),
        country_code: t.Optional(
          t.Union([t.String({ description: 'Country code of the contact' }), t.Null()]),
        ),
        created_at_ip: t.Optional(
          t.String({ description: 'IP address when the contact was created' }),
        ),
      },
      { description: 'The object containing additional attributes related to the contact' },
    ),
  ),
  availability_status: t.Optional(
    t.UnionEnum(['online', 'offline'], {
      description: 'Availability status of the contact',
      default: undefined,
    }),
  ),
  email: t.Optional(
    t.Union([t.String({ description: 'The email address of the contact' }), t.Null()]),
  ),
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'The ID of the contact' })),
  name: t.Optional(t.String({ description: 'The name of the contact' })),
  phone_number: t.Optional(
    t.Union([t.String({ description: 'The phone number of the contact' }), t.Null()]),
  ),
  blocked: t.Optional(t.Boolean({ description: 'Whether the contact is blocked' })),
  identifier: t.Optional(
    t.Union([t.String({ description: 'The identifier of the contact' }), t.Null()]),
  ),
  thumbnail: t.Optional(t.String({ description: 'The thumbnail of the contact' })),
  custom_attributes: t.Optional(
    t.Object({}, { description: 'The custom attributes of the contact' }),
  ),
  last_activity_at: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Timestamp of last activity' }),
      t.Null(),
    ]),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Timestamp when contact was created' }),
  ),
  contact_inboxes: t.Optional(
    t.Array(ContactInboxSchema, { description: 'List of inboxes associated with this contact' }),
  ),
})

export const ContactsListResponseSchema = t.Object({
  meta: t.Optional(ContactMetaSchema),
  payload: t.Optional(t.Array(ContactListItemSchema, { description: 'List of contacts' })),
})

export const ContactShowResponseSchema = t.Object({ payload: t.Optional(ContactListItemSchema) })

export const ContactConversationMessageSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the message' })),
  content: t.Optional(t.String({ description: 'Content of the message' })),
  account_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'ID of the account' }),
  ),
  inbox_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the inbox' })),
  conversation_id: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'ID of the conversation' }),
  ),
  message_type: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Type of the message' }),
  ),
  created_at: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Timestamp when message was created' }),
  ),
  updated_at: t.Optional(t.String({ description: 'Formatted datetime when message was updated' })),
  private: t.Optional(t.Boolean({ description: 'Whether the message is private' })),
  status: t.Optional(t.String({ description: 'Status of the message' })),
  source_id: t.Optional(t.Union([t.String({ description: 'Source ID of the message' }), t.Null()])),
  content_type: t.Optional(t.String({ description: 'Type of the content' })),
  content_attributes: t.Optional(t.Object({}, { description: 'Attributes of the content' })),
  sender_type: t.Optional(t.Union([t.String({ description: 'Type of the sender' }), t.Null()])),
  sender_id: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, description: 'ID of the sender' }), t.Null()]),
  ),
  external_source_ids: t.Optional(t.Object({}, { description: 'External source IDs' })),
  additional_attributes: t.Optional(
    t.Object({}, { description: 'Additional attributes of the message' }),
  ),
  processed_message_content: t.Optional(
    t.Union([t.String({ description: 'Processed message content' }), t.Null()]),
  ),
  sentiment: t.Optional(t.Object({}, { description: 'Sentiment analysis of the message' })),
  conversation: t.Optional(
    t.Object(
      {
        assignee_id: t.Optional(
          t.Union([
            t.Integer({ maximum: 9007199254740991, description: 'ID of the assignee' }),
            t.Null(),
          ]),
        ),
        unread_count: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Count of unread messages' }),
        ),
        last_activity_at: t.Optional(
          t.Integer({ maximum: 9007199254740991, description: 'Timestamp of last activity' }),
        ),
        contact_inbox: t.Optional(
          t.Object(
            { source_id: t.Optional(t.String({ description: 'Source ID of the contact inbox' })) },
            { description: 'Contact inbox details' },
          ),
        ),
      },
      { description: 'Conversation details' },
    ),
  ),
  sender: t.Optional(
    t.Object(
      {
        id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'ID of the sender' })),
        name: t.Optional(t.String({ description: 'Name of the sender' })),
        available_name: t.Optional(t.String({ description: 'Available name of the sender' })),
        avatar_url: t.Optional(t.String({ description: "URL of the sender's avatar" })),
        type: t.Optional(t.String({ description: 'Type of the sender' })),
        availability_status: t.Optional(
          t.String({ description: 'Availability status of the sender' }),
        ),
        thumbnail: t.Optional(t.String({ description: 'Thumbnail URL of the sender' })),
      },
      { description: 'Details of the sender' },
    ),
  ),
})

export const ContactConversationsResponseSchema = t.Object({
  payload: t.Optional(
    t.Array(
      t.Intersect([
        ConversationSchema,
        t.Object({
          meta: t.Optional(
            t.Object({
              sender: t.Optional(
                t.Object({
                  additional_attributes: t.Optional(
                    t.Object({}, { description: 'The additional attributes of the sender' }),
                  ),
                  availability_status: t.Optional(
                    t.String({ description: 'The availability status of the sender' }),
                  ),
                  email: t.Optional(
                    t.Union([t.String({ description: 'The email of the sender' }), t.Null()]),
                  ),
                  id: t.Optional(t.Number({ description: 'ID fo the sender' })),
                  name: t.Optional(t.String({ description: 'The name of the sender' })),
                  phone_number: t.Optional(
                    t.Union([
                      t.String({ description: 'The phone number of the sender' }),
                      t.Null(),
                    ]),
                  ),
                  blocked: t.Optional(t.Boolean({ description: 'Whether the sender is blocked' })),
                  identifier: t.Optional(
                    t.Union([t.String({ description: 'The identifier of the sender' }), t.Null()]),
                  ),
                  thumbnail: t.Optional(
                    t.Union([t.String({ description: 'Avatar URL of the contact' }), t.Null()]),
                  ),
                  custom_attributes: t.Optional(
                    t.Object({}, { description: 'The custom attributes of the sender' }),
                  ),
                  last_activity_at: t.Optional(
                    t.Number({ description: 'The last activity at of the sender' }),
                  ),
                  created_at: t.Optional(t.Number({ description: 'The created at of the sender' })),
                }),
              ),
              channel: t.Optional(t.String({ description: 'Channel Type' })),
              assignee: t.Optional(UserSchema),
              hmac_verified: t.Optional(t.Boolean({ description: 'Whether the hmac is verified' })),
            }),
          ),
        }),
      ]),
      { description: 'List of conversations for the contact' },
    ),
  ),
})

export const ContactableInboxesResponseSchema = t.Object({
  payload: t.Optional(
    t.Array(ContactInboxSchema, { description: 'List of contactable inboxes for the contact' }),
  ),
})

export const ReportingEventSchema = t.Object({
  id: t.Optional(t.Number({ description: 'ID of the reporting event' })),
  name: t.Optional(
    t.String({ description: 'Name of the event (e.g., first_response, resolution, reply_time)' }),
  ),
  value: t.Optional(t.Number({ format: 'double', description: 'Value of the metric in seconds' })),
  value_in_business_hours: t.Optional(
    t.Number({
      format: 'double',
      description: 'Value of the metric in seconds, calculated only for business hours',
    }),
  ),
  event_start_time: t.Optional(t.Date({ description: 'The timestamp when the event started' })),
  event_end_time: t.Optional(t.Date({ description: 'The timestamp when the event ended' })),
  account_id: t.Optional(t.Number({ description: 'ID of the account' })),
  conversation_id: t.Optional(
    t.Union([t.Number({ description: 'ID of the conversation' }), t.Null()]),
  ),
  inbox_id: t.Optional(t.Union([t.Number({ description: 'ID of the inbox' }), t.Null()])),
  user_id: t.Optional(t.Union([t.Number({ description: 'ID of the user/agent' }), t.Null()])),
  created_at: t.Optional(
    t.Date({ description: 'The timestamp when the reporting event was created' }),
  ),
  updated_at: t.Optional(
    t.Date({ description: 'The timestamp when the reporting event was last updated' }),
  ),
})

export const ReportingEventMetaSchema = t.Object({
  count: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of reporting events' }),
  ),
  current_page: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Current page number' }),
  ),
  total_pages: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Total number of pages' }),
  ),
})

export const ReportingEventsListResponseSchema = t.Object({
  meta: t.Optional(ReportingEventMetaSchema),
  payload: t.Optional(t.Array(ReportingEventSchema, { description: 'List of reporting events' })),
})

export const CampaignSchema = t.Object({
  id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Account-scoped campaign ID. Use this value in campaign API paths.',
    }),
  ),
  title: t.Optional(t.String()),
  description: t.Optional(t.Union([t.String(), t.Null()])),
  account_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  inbox: t.Optional(InboxSchema),
  sender: t.Optional(
    t.Object({}, { description: 'Sender details, or an empty object when no sender is assigned.' }),
  ),
  message: t.Optional(t.String()),
  template_params: t.Optional(t.Union([t.Object({}), t.Null()])),
  campaign_status: t.Optional(
    t.UnionEnum(['active', 'processing', 'completed'], { default: undefined }),
  ),
  campaign_type: t.Optional(
    t.UnionEnum(['ongoing', 'one_off'], {
      description:
        'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
      default: undefined,
    }),
  ),
  enabled: t.Optional(t.Boolean()),
  scheduled_at: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Scheduled time in Unix seconds. Only present for one-off campaigns.',
    }),
  ),
  started_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Start time in Unix seconds. Only present for one-off campaigns.',
      }),
      t.Null(),
    ]),
  ),
  completed_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Completion time in Unix seconds. Only present for one-off campaigns.',
      }),
      t.Null(),
    ]),
  ),
  audience: t.Optional(
    t.Union([
      t.Array(
        t.Object({
          type: t.Optional(t.String()),
          id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
        { description: 'Audience for a one-off campaign. Only present for one-off campaigns.' },
      ),
      t.Null(),
    ]),
  ),
  trigger_rules: t.Optional(t.Object({})),
  trigger_only_during_business_hours: t.Optional(t.Boolean()),
  created_at: t.Optional(t.Date()),
  updated_at: t.Optional(t.Date()),
})

export const CampaignWhatsappTemplateParamsSchema = t.Object({
  name: t.String({
    minLength: 1,
    description: "Name of the approved template in the selected inbox's message_templates.",
  }),
  language: t.String({
    minLength: 1,
    example: 'en',
    description: 'Language code matching that template in the selected inbox.',
  }),
  namespace: t.Optional(
    t.String({ description: 'Template namespace, when present in the selected template.' }),
  ),
  category: t.Optional(t.String({ description: 'Category of the selected template.' })),
  processed_params: t.Optional(
    t.Object(
      {
        body: t.Optional(t.Record(t.String(), t.String())),
        header: t.Optional(
          t.Object(
            {},
            {
              description:
                'Text parameter values or media_url, media_type, and optional media_name for a media header.',
            },
          ),
        ),
        footer: t.Optional(t.Record(t.String(), t.String())),
        buttons: t.Optional(t.Array(t.Object({}))),
      },
      {
        example: { body: { '1': '{{ contact.name }}' } },
        description:
          "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
      },
    ),
  ),
})

export const CampaignFieldsSchema = t.Object({
  title: t.Optional(t.String({ description: 'Campaign title.' })),
  description: t.Optional(
    t.Union([t.String({ description: 'Internal description of the campaign.' }), t.Null()]),
  ),
  inbox_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
    }),
  ),
  sender_id: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'ID of a user in this account to use as the campaign sender.',
      }),
      t.Null(),
    ]),
  ),
  message: t.Optional(t.String({ description: 'Campaign message content.' })),
  enabled: t.Optional(
    t.Boolean({
      description:
        'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
    }),
  ),
  scheduled_at: t.Optional(
    t.Date({
      example: '2027-01-15T10:00:00Z',
      description:
        'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
    }),
  ),
  audience: t.Optional(
    t.Array(
      t.Object({
        type: t.Literal('Label'),
        id: t.Integer({ maximum: 9007199254740991, description: 'ID of a label in this account.' }),
      }),
      {
        minItems: 1,
        description:
          'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
      },
    ),
  ),
  trigger_rules: t.Optional(
    t.Object(
      {},
      {
        example: { url: 'https://example.com/pricing', time_on_page: 10 },
        description:
          'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
      },
    ),
  ),
  trigger_only_during_business_hours: t.Optional(
    t.Boolean({ description: 'Restrict an ongoing website campaign to inbox business hours.' }),
  ),
  template_params: t.Optional(CampaignWhatsappTemplateParamsSchema),
})

export const CampaignCreatePayloadSchema = t.Object({
  campaign: t.Intersect(
    [
      CampaignFieldsSchema,
      t.Object({}),
      t.Union([
        t.Object(
          { trigger_rules: t.Object({ url: t.String({ format: 'uri' }) }) },
          {
            title: 'Website campaign',
            description:
              'For a Website inbox, supply URL trigger rules. An audience is not required.',
          },
        ),
        t.Object(
          {},
          {
            title: 'SMS campaign',
            description: 'For an SMS or Twilio SMS inbox, supply at least one audience label.',
          },
        ),
        t.Object(
          {},
          {
            title: 'WhatsApp campaign',
            description:
              'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
          },
        ),
      ]),
    ],
    {
      description:
        'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
    },
  ),
})

export const CampaignUpdatePayloadSchema = t.Object({ campaign: CampaignFieldsSchema })
