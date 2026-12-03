import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RequestErrorSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  code: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'request_error' })

export type RequestError = Schema.Schema.Type<typeof RequestErrorSchema>

export const BadRequestErrorSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  errors: Schema.optionalKey(Schema.Array(RequestErrorSchema)),
}).annotate({ identifier: 'bad_request_error' })

export type BadRequestError = Schema.Schema.Type<typeof BadRequestErrorSchema>

export const GenericIdSchema = Schema.Struct({ id: Schema.optionalKey(Schema.Number) }).annotate({
  identifier: 'generic_id',
})

export type GenericId = Schema.Schema.Type<typeof GenericIdSchema>

export const CannedResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the canned response' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Account Id' }),
  ),
  short_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Short Code for quick access of the canned response' }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Message content for canned response' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the canned response was created',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the canned response was updated',
    }),
  ),
}).annotate({ identifier: 'canned_response' })

export type CannedResponse = Schema.Schema.Type<typeof CannedResponseSchema>

export const CustomAttributeSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Identifier' }),
  ),
  attribute_display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribute display name' }),
  ),
  attribute_display_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
    }),
  ),
  attribute_description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribute description' }),
  ),
  attribute_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribute unique key value' }),
  ),
  regex_pattern: Schema.optionalKey(Schema.String.annotate({ description: 'Regex pattern' })),
  regex_cue: Schema.optionalKey(Schema.String.annotate({ description: 'Regex cue' })),
  attribute_values: Schema.optionalKey(Schema.String.annotate({ description: 'Attribute values' })),
  attribute_model: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attribute type(conversation_attribute/contact_attribute)',
    }),
  ),
  default_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Attribute default value' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the custom attribute was created',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date and time when the custom attribute was updated',
    }),
  ),
}).annotate({ identifier: 'custom_attribute' })

export type CustomAttribute = Schema.Schema.Type<typeof CustomAttributeSchema>

export const AutomationRuleItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the automation rule' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Account Id' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the rule',
      jsonSchemaExamples: ['Add label on message create event'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description to give more context about the rule',
      jsonSchemaExamples: [
        'Add label support and sales on message create event if incoming message content contains text help',
      ],
    }),
  ),
  event_name: Schema.optionalKey(
    Schema.Literals(['conversation_created', 'conversation_updated', 'message_created']).annotate({
      description:
        'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
      jsonSchemaExamples: ['message_created'],
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        values: Schema.optionalKey(Schema.Array(Schema.String)),
        attribute_key: Schema.optionalKey(Schema.String),
        query_operator: Schema.optionalKey(Schema.String),
        filter_operator: Schema.optionalKey(Schema.String),
      }).annotate({
        jsonSchemaExamples: [
          {
            attribute_key: 'content',
            filter_operator: 'contains',
            values: ['help'],
            query_operator: 'and',
          },
        ],
      }),
    ).annotate({
      description: 'Array of conditions on which conversation/message filter would work',
    }),
  ),
  actions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        action_name: Schema.optionalKey(Schema.String),
        action_params: Schema.optionalKey(Schema.Array(Schema.String)),
      }).annotate({
        jsonSchemaExamples: [{ action_name: 'add_label', action_params: ['support', 'sales'] }],
      }),
    ).annotate({ description: 'Array of actions which we perform when condition matches' }),
  ),
  created_on: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when the rule was created',
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable/disable automation rule' }),
  ),
}).annotate({ identifier: 'automation_rule_item' })

export type AutomationRuleItem = Schema.Schema.Type<typeof AutomationRuleItemSchema>

export const AutomationRuleSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Union([
      Schema.Array(AutomationRuleItemSchema).annotate({
        description: 'Array of automation rules (for listing endpoint)',
      }),
      AutomationRuleItemSchema.annotate({
        description: 'Single automation rule (for show/create/update endpoints)',
      }),
    ]).annotate({ description: 'Response payload that contains automation rule(s)' }),
  ),
}).annotate({ identifier: 'automation_rule' })

export type AutomationRule = Schema.Schema.Type<typeof AutomationRuleSchema>

export const PortalConfigSchema = Schema.Struct({
  allowed_locales: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        code: Schema.optionalKey(Schema.String.annotate({ description: 'The language code' })),
        articles_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of articles in this locale',
          }),
        ),
        categories_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of categories in this locale',
          }),
        ),
      }),
    ).annotate({ description: 'List of allowed locales for the portal' }),
  ),
})
  .annotate({ description: 'Configuration settings for the portal' })
  .annotate({ identifier: 'portal_config' })

export type PortalConfig = Schema.Schema.Type<typeof PortalConfigSchema>

export const InboxSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the inbox' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the inbox' })),
  website_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Website URL' }),
  ),
  page_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Facebook Page ID associated with the inbox',
    }),
  ),
  instagram_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Instagram account ID associated with the inbox',
    }),
  ),
  business_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'TikTok business ID associated with the inbox',
    }),
  ),
  provider_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Provider username or page name associated with the social inbox',
    }),
  ),
  profile_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'X profile ID associated with the inbox',
    }),
  ),
  line_channel_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'LINE channel ID associated with the inbox',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Email address associated with the inbox',
    }),
  ),
  bot_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Telegram bot name associated with the inbox',
    }),
  ),
  inbox_identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Public identifier associated with an API inbox',
    }),
  ),
  channel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the inbox' }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The avatar image of the inbox' }),
  ),
  widget_color: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Widget Color used for customization of the widget',
    }),
  ),
  website_token: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Website Token' }),
  ),
  enable_auto_assignment: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The flag which shows whether Auto Assignment is enabled or not',
    }),
  ),
  web_widget_script: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Script used to load the website widget',
    }),
  ),
  welcome_title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Welcome title to be displayed on the widget',
    }),
  ),
  welcome_tagline: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Welcome tagline to be displayed on the widget',
    }),
  ),
  greeting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The flag which shows whether greeting is enabled' }),
  ),
  greeting_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'A greeting message when the user starts the conversation',
    }),
  ),
  channel_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'ID of the channel this inbox belongs to' }),
  ),
  working_hours_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The flag which shows whether working hours feature is enabled',
    }),
  ),
  enable_email_collect: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The flag to enable collecting email from contacts' }),
  ),
  csat_survey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'The flag to enable CSAT survey' }),
  ),
  auto_assignment_config: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Configuration settings for auto assignment' }),
  ),
  out_of_office_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Message to show when agents are out of office',
    }),
  ),
  working_hours: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day_of_week: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Day of the week (0-6, where 0 is Sunday)' }),
        ),
        closed_all_day: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether the inbox is closed for the entire day',
          }),
        ),
        open_hour: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({ description: 'Hour when inbox opens (0-23)' }),
        ),
        open_minutes: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'Minutes of the hour when inbox opens (0-59)',
          }),
        ),
        close_hour: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({ description: 'Hour when inbox closes (0-23)' }),
        ),
        close_minutes: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'Minutes of the hour when inbox closes (0-59)',
          }),
        ),
        open_all_day: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the inbox is open for the entire day' }),
        ),
      }),
    ).annotate({ description: 'Configuration for working hours of the inbox' }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timezone configuration for the inbox' }),
  ),
  callback_webhook_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Webhook URL for callbacks' }),
  ),
  allow_messages_after_resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to allow messages after a conversation is resolved',
    }),
  ),
  lock_to_single_conversation: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to lock a contact to a single conversation' }),
  ),
  sender_name_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of sender name to display (e.g., friendly)' }),
  ),
  business_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Business name associated with the inbox',
    }),
  ),
  branded_email_layout: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
    }),
  ),
  hmac_mandatory: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether HMAC verification is mandatory',
    }),
  ),
  selected_feature_flags: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'Selected feature flags for the inbox',
    }),
  ),
  reply_time: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Expected reply time' }),
  ),
  messaging_service_sid: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Messaging service SID for SMS providers',
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Phone number associated with the inbox',
    }),
  ),
  medium: Schema.optionalKey(
    Schema.String.annotate({ description: 'Medium of communication (e.g., sms, email)' }),
  ),
  provider: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Provider of the channel' }),
  ),
}).annotate({ identifier: 'inbox' })

export type Inbox = Schema.Schema.Type<typeof InboxSchema>

export const PortalLogoSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the logo file' }),
  ),
  portal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the portal this logo belongs to',
    }),
  ),
  file_type: Schema.optionalKey(Schema.String.annotate({ description: 'MIME type of the file' })),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the account' }),
  ),
  file_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to access the logo file' }),
  ),
  blob_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the blob' }),
  ),
  filename: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the file' })),
}).annotate({ identifier: 'portal_logo' })

export type PortalLogo = Schema.Schema.Type<typeof PortalLogoSchema>

export const PortalMetaSchema = Schema.Struct({
  all_articles_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of articles' }),
  ),
  archived_articles_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of archived articles',
    }),
  ),
  published_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of published articles',
    }),
  ),
  draft_articles_count: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of draft articles',
    }),
  ),
  categories_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of categories' }),
  ),
  default_locale: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default locale for the portal' }),
  ),
}).annotate({ identifier: 'portal_meta' })

export type PortalMeta = Schema.Schema.Type<typeof PortalMetaSchema>

export const PortalItemSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the portal' }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the portal is archived' }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'The color code for the portal' }),
  ),
  config: Schema.optionalKey(PortalConfigSchema),
  custom_domain: Schema.optionalKey(
    Schema.String.annotate({ description: 'Custom domain for the portal' }),
  ),
  header_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'The header text for the portal' }),
  ),
  homepage_link: Schema.optionalKey(
    Schema.String.annotate({ description: 'Homepage link for the portal' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the portal' })),
  slug: Schema.optionalKey(Schema.String.annotate({ description: 'URL slug for the portal' })),
  page_title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Page title for the portal' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'ID of the account the portal belongs to',
    }),
  ),
  inbox: Schema.optionalKey(InboxSchema),
  logo: Schema.optionalKey(PortalLogoSchema),
  meta: Schema.optionalKey(PortalMetaSchema),
}).annotate({ identifier: 'portal_item' })

export type PortalItem = Schema.Schema.Type<typeof PortalItemSchema>

export const PortalSchema = Schema.Struct({
  payload: Schema.optionalKey(Schema.Array(PortalItemSchema)),
}).annotate({ identifier: 'portal' })

export type Portal = Schema.Schema.Type<typeof PortalSchema>

export const PortalSingleSchema = Schema.Struct({
  payload: Schema.optionalKey(PortalItemSchema),
}).annotate({ identifier: 'portal_single' })

export type PortalSingle = Schema.Schema.Type<typeof PortalSingleSchema>

export const CategorySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'The text content.' })),
  locale: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  portal_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  associated_category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
    }),
  ),
  parent_category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
    }),
  ),
}).annotate({ identifier: 'category' })

export type Category = Schema.Schema.Type<typeof CategorySchema>

export const ArticleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'The text content.' })),
  meta: Schema.optionalKey(Schema.Struct({})),
  position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.Literals(['draft', 'published', 'archived'])),
  title: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  views: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  portal_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  author_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  associated_article_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
    }),
  ),
}).annotate({ identifier: 'article' })

export type Article = Schema.Schema.Type<typeof ArticleSchema>

export const InboxContactSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the inbox' })),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The avatar image of the inbox' }),
  ),
  channel_id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the channel' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the inbox' })),
  channel_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the inbox' }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({ description: 'The provider of the inbox' }),
  ),
}).annotate({ identifier: 'inbox_contact' })

export type InboxContact = Schema.Schema.Type<typeof InboxContactSchema>

export const ContactInboxesSchema = Schema.Struct({
  source_id: Schema.optionalKey(Schema.String.annotate({ description: 'Contact Inbox Source Id' })),
  inbox: Schema.optionalKey(InboxContactSchema),
}).annotate({ identifier: 'contact_inboxes' })

export type ContactInboxes = Schema.Schema.Type<typeof ContactInboxesSchema>

export const ContactSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        additional_attributes: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The object containing additional attributes related to the contact',
          }),
        ),
        availability_status: Schema.optionalKey(
          Schema.String.annotate({ description: 'The availability status of the contact' }),
        ),
        email: Schema.optionalKey(
          Schema.String.annotate({ description: 'The email address of the contact' }),
        ),
        id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the contact' }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the contact' }),
        ),
        phone_number: Schema.optionalKey(
          Schema.String.annotate({ description: 'The phone number of the contact' }),
        ),
        blocked: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the contact is blocked' }),
        ),
        identifier: Schema.optionalKey(
          Schema.String.annotate({ description: 'The identifier of the contact' }),
        ),
        thumbnail: Schema.optionalKey(
          Schema.String.annotate({ description: 'The thumbnail of the contact' }),
        ),
        custom_attributes: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'The custom attributes of the contact',
            jsonSchemaExamples: [{ attribute_key: 'attribute_value', signed_up_at: 'dd/mm/yyyy' }],
          }),
        ),
        last_activity_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The last activity at of the contact',
          }),
        ),
        created_at: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The created at of the contact',
          }),
        ),
        contact_inboxes: Schema.optionalKey(Schema.Array(ContactInboxesSchema)),
      }),
    ),
  ),
}).annotate({ identifier: 'contact' })

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const MessageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the message' })),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text content of the message' }),
  ),
  account_id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the account' })),
  inbox_id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the inbox' })),
  conversation_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The ID of the conversation' }),
  ),
  message_type: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({ description: 'The type of the message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The time at which message was created',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]).annotate({
      description: 'The time at which message was updated',
    }),
  ),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The flags which shows whether the message is private or not',
    }),
  ),
  status: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['sent', 'delivered', 'read', 'failed'])).annotate({
      description: 'The status of the message',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The source ID of the message' }),
  ),
  content_type: Schema.optionalKey(
    Schema.NullOr(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'The type of the template message' }),
  ),
  content_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The content attributes for each content_type' }),
  ),
  sender_type: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['Contact', 'User', 'AgentBot', 'Captain::Assistant'])).annotate({
      description: 'The type of the sender',
    }),
  ),
  sender_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'The ID of the sender' }),
  ),
  external_source_ids: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The external source IDs of the message' }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The additional attributes of the message' }),
  ),
  processed_message_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The processed message content' }),
  ),
  sentiment: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'The sentiment of the message' }),
  ),
  conversation: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({ description: 'The conversation object' }),
  ),
  attachment: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'The file object attached to the image',
    }),
  ),
  sender: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'User/Agent/AgentBot object' }),
  ),
}).annotate({ identifier: 'message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const ConversationSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the conversation' })),
  messages: Schema.optionalKey(Schema.Array(MessageSchema)),
  account_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Account Id' })),
  uuid: Schema.optionalKey(Schema.String.annotate({ description: 'UUID of the conversation' })),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The object containing additional attributes related to the conversation',
    }),
  ),
  agent_last_seen_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last activity at of the agent' }),
  ),
  assignee_last_seen_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last activity at of the assignee' }),
  ),
  can_reply: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the conversation can be replied to' }),
  ),
  contact_last_seen_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last activity at of the contact' }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
    }),
  ),
  inbox_id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the inbox' })),
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'The labels of the conversation' }),
  ),
  muted: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the conversation is muted' }),
  ),
  snoozed_until: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The time at which the conversation will be unmuted',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['open', 'resolved', 'pending']).annotate({
      description: 'The status of the conversation',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time at which conversation was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time at which conversation was updated' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The time at which conversation was created' }),
  ),
  first_reply_created_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The time at which the first reply was created',
    }),
  ),
  unread_count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of unread messages' }),
  ),
  last_non_activity_message: Schema.optionalKey(
    Schema.Union([MessageSchema, Schema.Null]).annotate({
      description: 'The last non activity message',
    }),
  ),
  last_message_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Unix timestamp of the most recent public, non-activity message.',
    }),
  ),
  last_activity_at: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The last activity at of the conversation' }),
  ),
  priority: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The priority of the conversation' }),
  ),
  waiting_since: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'The time at which the conversation was waiting',
    }),
  ),
  sla_policy_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'The ID of the SLA policy' }),
  ),
  applied_sla: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'The applied SLA' })),
  sla_events: Schema.optionalKey(
    Schema.Array(Schema.Struct({}).annotate({ description: 'SLA event objects' })),
  ),
}).annotate({ identifier: 'conversation' })

export type Conversation = Schema.Schema.Type<typeof ConversationSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  access_token: Schema.optionalKey(Schema.String),
  account_id: Schema.optionalKey(Schema.Number),
  available_name: Schema.optionalKey(Schema.String),
  avatar_url: Schema.optionalKey(Schema.String),
  confirmed: Schema.optionalKey(Schema.Boolean),
  display_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  message_signature: Schema.optionalKey(Schema.NullOr(Schema.String)),
  email: Schema.optionalKey(Schema.String),
  hmac_identifier: Schema.optionalKey(Schema.String),
  inviter_id: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  name: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  pubsub_token: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.Literals(['agent', 'administrator'])),
  ui_settings: Schema.optionalKey(Schema.Struct({})),
  uid: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.NullOr(Schema.String)),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Available for users who are created through platform APIs and has custom attributes associated.',
    }),
  ),
  accounts: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number),
        name: Schema.optionalKey(Schema.String),
        status: Schema.optionalKey(Schema.String),
        active_at: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        role: Schema.optionalKey(Schema.Literals(['administrator', 'agent'])),
        permissions: Schema.optionalKey(Schema.Array(Schema.String)),
        availability: Schema.optionalKey(Schema.String),
        availability_status: Schema.optionalKey(Schema.String),
        auto_offline: Schema.optionalKey(Schema.Boolean),
        custom_role_id: Schema.optionalKey(Schema.NullOr(Schema.Number)),
        custom_role: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
      }),
    ),
  ),
}).annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const AgentSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  availability_status: Schema.optionalKey(
    Schema.Literals(['online', 'busy', 'offline']).annotate({
      description:
        "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
      readOnly: true,
    }),
  ),
  auto_offline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the agent is automatically marked offline when they are away.',
    }),
  ),
  confirmed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the agent has confirmed their email address.',
    }),
  ),
  email: Schema.optionalKey(Schema.String.annotate({ description: 'The email of the agent' })),
  available_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The available name of the agent' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the agent' })),
  role: Schema.optionalKey(
    Schema.Literals(['agent', 'administrator']).annotate({ description: 'The role of the agent' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The thumbnail of the agent' }),
  ),
  custom_role_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'The custom role id of the agent',
    }),
  ),
}).annotate({ identifier: 'agent' })

export type Agent = Schema.Schema.Type<typeof AgentSchema>

export const BrandedEmailLayoutSchema = Schema.Struct({
  branded_email_layout: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Account-scoped Liquid HTML layout for branded email replies.',
      jsonSchemaExamples: ['<html><body>{{ content_for_layout }}</body></html>'],
    }),
  ),
}).annotate({ identifier: 'branded_email_layout' })

export type BrandedEmailLayout = Schema.Schema.Type<typeof BrandedEmailLayoutSchema>

export const AgentBotSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the agent bot' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the agent bot' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description about the agent bot' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The thumbnail of the agent bot' }),
  ),
  outgoing_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The webhook URL for the bot' }),
  ),
  bot_type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of the bot' })),
  bot_config: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The configuration of the bot' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "Account ID if it's an account specific bot" }),
  ),
  access_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'The access token for the bot' }),
  ),
  system_bot: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the bot is a system bot' }),
  ),
}).annotate({ identifier: 'agent_bot' })

export type AgentBot = Schema.Schema.Type<typeof AgentBotSchema>

export const ContactableInboxesSchema = Schema.Struct({
  source_id: Schema.optionalKey(Schema.String.annotate({ description: 'Contact Inbox Source Id' })),
  inbox: Schema.optionalKey(InboxSchema),
}).annotate({ identifier: 'contactable_inboxes' })

export type ContactableInboxes = Schema.Schema.Type<typeof ContactableInboxesSchema>

export const CustomFilterSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the custom filter' })),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the custom filter' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['conversation', 'contact', 'report']).annotate({
      description: 'The description about the custom filter',
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A query that needs to be saved as a custom filter',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the custom filter was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The time at which the custom filter was updated' }),
  ),
}).annotate({ identifier: 'custom_filter' })

export type CustomFilter = Schema.Schema.Type<typeof CustomFilterSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the webhook' })),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'The url to which the events will be send' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the webhook' })),
  subscriptions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({ description: 'The list of subscribed events' }),
  ),
  secret: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The id of the account which the webhook object belongs to',
    }),
  ),
}).annotate({ identifier: 'webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const AccountSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'Account ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
  role: Schema.optionalKey(
    Schema.Literals(['administrator', 'agent']).annotate({
      description: 'The user role in the account',
    }),
  ),
}).annotate({ identifier: 'account' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountDetailSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'Account ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
  locale: Schema.optionalKey(Schema.String.annotate({ description: 'The locale of the account' })),
  domain: Schema.optionalKey(Schema.String.annotate({ description: 'The domain of the account' })),
  support_email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The support email of the account' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'The status of the account' })),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The creation date of the account' }),
  ),
  cache_keys: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Cache keys for the account' }),
  ),
  features: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Enabled features for the account' }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({
      auto_resolve_after: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Auto resolve conversations after specified minutes',
        }),
      ),
      auto_resolve_message: Schema.optionalKey(
        Schema.String.annotate({ description: 'Message to send when auto resolving' }),
      ),
      auto_resolve_ignore_waiting: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to ignore waiting conversations for auto resolve',
        }),
      ),
    }).annotate({ description: 'Account settings' }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({
      plan_name: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Subscription plan name' }),
      ),
      subscribed_quantity: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ description: 'Subscribed quantity' }),
      ),
      subscription_status: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Subscription status' }),
      ),
      subscription_ends_on: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ description: 'Subscription end date' }),
      ),
      industry: Schema.optionalKey(Schema.String.annotate({ description: 'Industry type' })),
      company_size: Schema.optionalKey(Schema.String.annotate({ description: 'Company size' })),
      timezone: Schema.optionalKey(Schema.String.annotate({ description: 'Account timezone' })),
      logo: Schema.optionalKey(Schema.String.annotate({ description: 'Account logo URL' })),
      onboarding_step: Schema.optionalKey(
        Schema.String.annotate({ description: 'Current onboarding step' }),
      ),
      marked_for_deletion_at: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'When account was marked for deletion' }),
      ),
      marked_for_deletion_reason: Schema.optionalKey(
        Schema.String.annotate({ description: 'Reason for account deletion' }),
      ),
    }).annotate({ description: 'Custom attributes of the account' }),
  ),
}).annotate({ identifier: 'account_detail' })

export type AccountDetail = Schema.Schema.Type<typeof AccountDetailSchema>

export const AccountShowResponseSchema = (() => {
  const M0 = AccountDetailSchema
  const M1 = Schema.Struct({
    latest_chatwoot_version: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'Latest version of Chatwoot available',
        jsonSchemaExamples: ['3.0.0'],
      }),
    ),
    subscribed_features: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of subscribed enterprise features (if enterprise edition is enabled)',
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
})().annotate({ identifier: 'account_show_response' })

export type AccountShowResponse = Schema.Schema.Type<typeof AccountShowResponseSchema>

export const AccountUserSchema = Schema.Array(
  Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the account' }),
    ),
    user_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the user' }),
    ),
    role: Schema.optionalKey(
      Schema.String.annotate({ description: 'whether user is an administrator or agent' }),
    ),
  }),
)
  .annotate({ description: 'Array of account users' })
  .annotate({ identifier: 'account_user' })

export type AccountUser = Schema.Schema.Type<typeof AccountUserSchema>

export const PlatformAccountSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'Account ID' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the account' })),
}).annotate({ identifier: 'platform_account' })

export type PlatformAccount = Schema.Schema.Type<typeof PlatformAccountSchema>

export const TeamSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the team' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the team' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The description about the team' }),
  ),
  allow_auto_assign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({ description: 'An emoji or icon shown next to the team' }),
  ),
  icon_color: Schema.optionalKey(
    Schema.String.annotate({ description: 'The color used for the team icon' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The ID of the account with the team is a part of' }),
  ),
  is_member: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'This field shows whether the current user is a part of the team',
    }),
  ),
}).annotate({ identifier: 'team' })

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the label' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'The title of the label' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the label' }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hex color code for the label' }),
  ),
  show_on_sidebar: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the label should appear in the sidebar' }),
  ),
}).annotate({ identifier: 'label' })

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const IntegrationsAppSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the integration' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the integration' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description about the team' }),
  ),
  hook_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Whether the integration is an account or inbox integration',
    }),
  ),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the integration is enabled for the account' }),
  ),
  allow_multiple_hooks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether multiple hooks can be created for the integration',
    }),
  ),
  hooks: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'If there are any hooks created for this integration',
    }),
  ),
}).annotate({ identifier: 'integrations_app' })

export type IntegrationsApp = Schema.Schema.Type<typeof IntegrationsAppSchema>

export const IntegrationsHookSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the integration hook' })),
  app_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the integration app' }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Inbox ID if its an Inbox integration' }),
  ),
  account_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID of the integration' }),
  ),
  status: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the integration hook is enabled for the account',
    }),
  ),
  hook_type: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether its an account or inbox integration hook' }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The associated settings for the integration' }),
  ),
}).annotate({ identifier: 'integrations_hook' })

export type IntegrationsHook = Schema.Schema.Type<typeof IntegrationsHookSchema>

export const AuditLogSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unique identifier for the audit log entry',
    }),
  ),
  auditable_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the audited object' }),
  ),
  auditable_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the audited object (e.g., Conversation, Contact, User)',
    }),
  ),
  auditable: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'The audited object data. Null for message deletion entries, which are served without the message payload.',
    }),
  ),
  associated_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the associated object (typically the account ID)',
    }),
  ),
  associated_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of the associated object' }),
  ),
  user_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of the user who performed the action',
    }),
  ),
  user_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of user who performed the action' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email/username of the user who performed the action',
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['create', 'update', 'destroy']).annotate({
      description: 'The action performed on the object',
    }),
  ),
  audited_changes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'JSON object containing the changes made to the audited object',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Version number of the audit log entry',
    }),
  ),
  comment: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Optional comment associated with the audit log entry',
    }),
  ),
  request_uuid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'UUID to identify the request that generated this audit log',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Unix timestamp when the audit log entry was created',
    }),
  ),
  remote_address: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
    }),
  ),
  location: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
    }),
  ),
}).annotate({ identifier: 'audit_log' })

export type AuditLog = Schema.Schema.Type<typeof AuditLogSchema>

export const PublicContactSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the contact' }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The session identifier of the contact' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the contact when available' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Email of the contact' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Phone number of the contact' }),
  ),
  pubsub_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The token to be used to connect to chatwoot websocket',
    }),
  ),
}).annotate({ identifier: 'public_contact' })

export type PublicContact = Schema.Schema.Type<typeof PublicContactSchema>

export const PublicContactRecordSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the contact' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the contact when available' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Email of the contact' }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Phone number of the contact' }),
  ),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Identifier of the contact' }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the contact is blocked' }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Additional attributes of the contact when present',
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Custom attributes of the contact when present',
    }),
  ),
  contact_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Contact type of the contact when available',
    }),
  ),
  country_code: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Country code of the contact' }),
  ),
  last_activity_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Last activity timestamp of the contact in ISO 8601 format',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Created timestamp of the contact in ISO 8601 format',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Updated timestamp of the contact in ISO 8601 format',
    }),
  ),
  last_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Last name of the contact' }),
  ),
  middle_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Middle name of the contact' }),
  ),
  location: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Location of the contact' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Account id of the contact' }),
  ),
  company_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Company id of the contact',
    }),
  ),
  label_list: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Labels applied to the contact' }),
  ),
})
  .annotate({
    description:
      'Full serialized contact record returned when the public API renders a Contact model directly.',
  })
  .annotate({ identifier: 'public_contact_record' })

export type PublicContactRecord = Schema.Schema.Type<typeof PublicContactRecordSchema>

export const PublicMessageAttachmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the attachment' }),
  ),
  message_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the parent message' }),
  ),
  file_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'Type of the attached file' }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the account' }),
  ),
  extension: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'File extension' }),
  ),
  data_url: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'URL of the file. Can be null when an attachment variant has no external URL.',
    }),
  ),
  thumb_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the file thumbnail' }),
  ),
  file_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'File size in bytes' }),
  ),
  width: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Width of the attachment when available',
    }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Height of the attachment when available',
    }),
  ),
  coordinates_lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude for location attachments' }),
  ),
  coordinates_long: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude for location attachments' }),
  ),
  fallback_title: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Fallback title for location, fallback, and contact attachments when available',
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Metadata for contact attachments' }),
  ),
  transcribed_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Transcribed text for audio attachments' }),
  ),
})
  .annotate({ description: 'Attachment payload. Available fields vary by attachment file_type.' })
  .annotate({ identifier: 'public_message_attachment' })

export type PublicMessageAttachment = Schema.Schema.Type<typeof PublicMessageAttachmentSchema>

export const PublicMessageSenderSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the sender' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Name of the sender when available' }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
    }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['contact', 'user', 'agent_bot', 'captain_assistant']).annotate({
      description: 'Type of the sender',
    }),
  ),
  available_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Display name for user senders' }),
  ),
  availability_status: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Availability status for user senders' }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Email of the sender when the sender is a contact',
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Phone number of the sender when the sender is a contact',
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Identifier of the sender when the sender is a contact',
    }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the sender is blocked when the sender is a contact',
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Additional attributes when the sender is a contact and available',
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description: 'Custom attributes when the sender is a contact and available',
    }),
  ),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Description when the sender is a captain assistant',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Created timestamp in ISO 8601 format when the sender is a captain assistant',
    }),
  ),
})
  .annotate({
    description:
      'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
  })
  .annotate({ identifier: 'public_message_sender' })

export type PublicMessageSender = Schema.Schema.Type<typeof PublicMessageSenderSchema>

export const PublicMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the message' }),
  ),
  content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Text content of the message. Can be null for attachment-only messages.',
    }),
  ),
  message_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Content type of the message' }),
  ),
  content_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional content attributes of the message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Created at Unix timestamp of the message',
    }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Display Id of the conversation the message belongs to',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(PublicMessageAttachmentSchema).annotate({ description: 'Attachments if any' }),
  ),
  sender: Schema.optionalKey(PublicMessageSenderSchema),
}).annotate({ identifier: 'public_message' })

export type PublicMessage = Schema.Schema.Type<typeof PublicMessageSchema>

export const PublicConversationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Id of the conversation' }),
  ),
  uuid: Schema.optionalKey(Schema.String.annotate({ description: 'UUID of the conversation' })),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The inbox id of the conversation',
    }),
  ),
  contact_last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp of when the contact last seen the conversation (Unix timestamp)',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['open', 'resolved', 'pending', 'snoozed']).annotate({
      description: 'The status of the conversation',
    }),
  ),
  agent_last_seen_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp of when the agent last seen the conversation (Unix timestamp)',
    }),
  ),
  messages: Schema.optionalKey(
    Schema.Array(PublicMessageSchema).annotate({ description: 'Messages in the conversation' }),
  ),
  contact: Schema.optionalKey(PublicContactRecordSchema),
}).annotate({ identifier: 'public_conversation' })

export type PublicConversation = Schema.Schema.Type<typeof PublicConversationSchema>

export const PublicInboxSchema = Schema.Struct({
  identifier: Schema.optionalKey(Schema.String.annotate({ description: 'Inbox identifier' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the inbox' })),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'The timezone defined on the inbox' }),
  ),
  working_hours: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        day_of_week: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Day of the week as a number. Sunday -> 0, Saturday -> 6',
          }),
        ),
        open_all_day: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether or not the business is open the whole day',
          }),
        ),
        closed_all_day: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether or not the business is closed the whole day',
          }),
        ),
        open_hour: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Opening hour. Can be null if closed all day',
          }),
        ),
        open_minutes: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Opening minute. Can be null if closed all day',
          }),
        ),
        close_hour: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Closing hour. Can be null if closed all day',
          }),
        ),
        close_minutes: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Closing minute. Can be null if closed all day',
          }),
        ),
      }),
    ).annotate({ description: 'The working hours defined on the inbox' }),
  ),
  working_hours_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether of not the working hours are enabled on the inbox',
    }),
  ),
  csat_survey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether of not the Customer Satisfaction survey is enabled on the inbox',
    }),
  ),
  greeting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether of not the Greeting Message is enabled on the inbox',
    }),
  ),
  identity_validation_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether of not the User Identity Validation is enforced on the inbox',
    }),
  ),
}).annotate({ identifier: 'public_inbox' })

export type PublicInbox = Schema.Schema.Type<typeof PublicInboxSchema>

export const AccountCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the account',
      jsonSchemaExamples: ['My Account'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the account',
      jsonSchemaExamples: ['en'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the account',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  support_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The support email of the account',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'suspended']).annotate({
      description: 'The status of the account',
      jsonSchemaExamples: ['active'],
    }),
  ),
  limits: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The limits of the account',
      jsonSchemaExamples: [{}],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The custom attributes of the account',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'account_create_update_payload' })

export type AccountCreateUpdatePayload = Schema.Schema.Type<typeof AccountCreateUpdatePayloadSchema>

export const AccountUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the account',
      jsonSchemaExamples: ['My Account'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the account',
      jsonSchemaExamples: ['en'],
    }),
  ),
  domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the account',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  support_email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The support email of the account',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  auto_resolve_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(1439856),
      ),
    ).annotate({
      description: 'Auto resolve conversations after specified minutes',
      jsonSchemaExamples: [1440],
    }),
  ),
  auto_resolve_message: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Message to send when auto resolving',
      jsonSchemaExamples: ['This conversation has been automatically resolved due to inactivity'],
    }),
  ),
  auto_resolve_ignore_waiting: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Whether to ignore waiting conversations for auto resolve',
      jsonSchemaExamples: [false],
    }),
  ),
  industry: Schema.optionalKey(
    Schema.String.annotate({ description: 'Industry type', jsonSchemaExamples: ['Technology'] }),
  ),
  company_size: Schema.optionalKey(
    Schema.String.annotate({ description: 'Company size', jsonSchemaExamples: ['50-100'] }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account timezone', jsonSchemaExamples: ['UTC'] }),
  ),
}).annotate({ identifier: 'account_update_payload' })

export type AccountUpdatePayload = Schema.Schema.Type<typeof AccountUpdatePayloadSchema>

export const AccountUserCreateUpdatePayloadSchema = Schema.Struct({
  user_id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID of the user',
    jsonSchemaExamples: [1],
  }),
  role: Schema.String.annotate({
    description: 'whether user is an administrator or agent',
    jsonSchemaExamples: ['administrator'],
  }),
}).annotate({ identifier: 'account_user_create_update_payload' })

export type AccountUserCreateUpdatePayload = Schema.Schema.Type<
  typeof AccountUserCreateUpdatePayloadSchema
>

export const PlatformAgentBotCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the agent bot',
      jsonSchemaExamples: ['My Agent Bot'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the agent bot',
      jsonSchemaExamples: ['This is a sample agent bot'],
    }),
  ),
  outgoing_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The webhook URL for the bot',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The account ID to associate the agent bot with',
      jsonSchemaExamples: [1],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to a jpeg, png file for the agent bot avatar',
      jsonSchemaExamples: ['https://example.com/avatar.png'],
    }),
  ),
}).annotate({ identifier: 'platform_agent_bot_create_update_payload' })

export type PlatformAgentBotCreateUpdatePayload = Schema.Schema.Type<
  typeof PlatformAgentBotCreateUpdatePayloadSchema
>

export const AgentBotCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the agent bot',
      jsonSchemaExamples: ['My Agent Bot'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the agent bot',
      jsonSchemaExamples: ['This is a sample agent bot'],
    }),
  ),
  outgoing_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The webhook URL for the bot',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to a jpeg, png file for the agent bot avatar',
      jsonSchemaExamples: ['https://example.com/avatar.png'],
    }),
  ),
  bot_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The type of the bot (0 for webhook)',
      jsonSchemaExamples: [0],
    }),
  ),
  bot_config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The configuration for the bot',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'agent_bot_create_update_payload' })

export type AgentBotCreateUpdatePayload = Schema.Schema.Type<
  typeof AgentBotCreateUpdatePayloadSchema
>

export const UserCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the user', jsonSchemaExamples: ['Daniel'] }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Display name of the user',
      jsonSchemaExamples: ['Dan'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of the user',
      jsonSchemaExamples: ['daniel@acme.inc'],
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Password must contain uppercase, lowercase letters, number and a special character',
      jsonSchemaExamples: ['Password2!'],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Custom attributes you want to associate with the user',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'user_create_update_payload' })

export type UserCreateUpdatePayload = Schema.Schema.Type<typeof UserCreateUpdatePayloadSchema>

export const CannedResponseCreateUpdatePayloadSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Message content for canned response',
      jsonSchemaExamples: ['Hello, {{contact.name}}! Welcome to our service.'],
    }),
  ),
  short_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Short Code for quick access of the canned response',
      jsonSchemaExamples: ['welcome'],
    }),
  ),
}).annotate({ identifier: 'canned_response_create_update_payload' })

export type CannedResponseCreateUpdatePayload = Schema.Schema.Type<
  typeof CannedResponseCreateUpdatePayloadSchema
>

export const CustomAttributeCreateUpdatePayloadSchema = Schema.Struct({
  attribute_display_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attribute display name',
      jsonSchemaExamples: ['Custom Attribute'],
    }),
  ),
  attribute_display_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
      jsonSchemaExamples: [0],
    }),
  ),
  attribute_description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attribute description',
      jsonSchemaExamples: ['This is a custom attribute'],
    }),
  ),
  attribute_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Attribute unique key value',
      jsonSchemaExamples: ['custom_attribute'],
    }),
  ),
  attribute_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Attribute values',
      jsonSchemaExamples: [['value1', 'value2']],
    }),
  ),
  attribute_model: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
      jsonSchemaExamples: [0],
    }),
  ),
  regex_pattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
      jsonSchemaExamples: ['^[a-zA-Z0-9]+$'],
    }),
  ),
  regex_cue: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
      jsonSchemaExamples: ['Please enter a valid value'],
    }),
  ),
}).annotate({ identifier: 'custom_attribute_create_update_payload' })

export type CustomAttributeCreateUpdatePayload = Schema.Schema.Type<
  typeof CustomAttributeCreateUpdatePayloadSchema
>

export const AgentCreatePayloadSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'Full Name of the agent',
    jsonSchemaExamples: ['John Doe'],
  }),
  email: Schema.String.annotate({
    description: 'Email of the Agent',
    jsonSchemaExamples: ['john.doe@acme.inc'],
  }),
  role: Schema.Literals(['agent', 'administrator']).annotate({
    description: 'Whether its administrator or agent',
    jsonSchemaExamples: ['agent'],
  }),
  availability: Schema.optionalKey(
    Schema.Literals(['online', 'busy', 'offline']).annotate({
      description: 'The configured availability of the agent.',
      jsonSchemaExamples: ['online'],
    }),
  ),
  auto_offline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the agent is automatically marked offline when they are away.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'agent_create_payload' })

export type AgentCreatePayload = Schema.Schema.Type<typeof AgentCreatePayloadSchema>

export const AgentUpdatePayloadSchema = Schema.Struct({
  role: Schema.Literals(['agent', 'administrator']).annotate({
    description: 'Whether its administrator or agent',
    jsonSchemaExamples: ['agent'],
  }),
  availability: Schema.optionalKey(
    Schema.Literals(['online', 'busy', 'offline']).annotate({
      description: 'The configured availability of the agent.',
      jsonSchemaExamples: ['online'],
    }),
  ),
  auto_offline: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the agent is automatically marked offline when they are away.',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'agent_update_payload' })

export type AgentUpdatePayload = Schema.Schema.Type<typeof AgentUpdatePayloadSchema>

export const ContactCreatePayloadSchema = Schema.Struct({
  inbox_id: Schema.Number.annotate({
    description: 'ID of the inbox to which the contact belongs',
    jsonSchemaExamples: [1],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the contact', jsonSchemaExamples: ['Alice'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'email of the contact',
      jsonSchemaExamples: ['alice@acme.inc'],
    }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether the contact is blocked or not',
      jsonSchemaExamples: [false],
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'phone number of the contact',
      jsonSchemaExamples: ['+123456789'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to a jpeg, png file for the contact avatar',
      jsonSchemaExamples: ['https://example.com/avatar.png'],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the contact in external system',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      jsonSchemaExamples: [{ type: 'customer', age: 30 }],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'contact_create_payload' })

export type ContactCreatePayload = Schema.Schema.Type<typeof ContactCreatePayloadSchema>

export const ContactUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'name of the contact', jsonSchemaExamples: ['Alice'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'email of the contact',
      jsonSchemaExamples: ['alice@acme.inc'],
    }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'whether the contact is blocked or not',
      jsonSchemaExamples: [false],
    }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'phone number of the contact',
      jsonSchemaExamples: ['+123456789'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url to a jpeg, png file for the contact avatar',
      jsonSchemaExamples: ['https://example.com/avatar.png'],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the contact in external system',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      jsonSchemaExamples: [{ type: 'customer', age: 30 }],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'contact_update_payload' })

export type ContactUpdatePayload = Schema.Schema.Type<typeof ContactUpdatePayloadSchema>

export const ConversationCreatePayloadSchema = Schema.Struct({
  source_id: Schema.String.annotate({
    description: 'Conversation source id',
    jsonSchemaExamples: ['1234567890'],
  }),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
      jsonSchemaExamples: [1],
    }),
  ),
  contact_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Contact Id for which conversation is created',
      jsonSchemaExamples: [1],
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Lets you specify attributes like browser information',
      jsonSchemaExamples: [
        { browser: 'Chrome', browser_version: '89.0.4389.82', os: 'Windows', os_version: '10' },
      ],
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
      jsonSchemaExamples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['open', 'resolved', 'pending']).annotate({
      description: "Specify the conversation whether it's pending, open, closed",
      jsonSchemaExamples: ['open'],
    }),
  ),
  assignee_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Agent Id for assigning a conversation to an agent',
      jsonSchemaExamples: [1],
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Team Id for assigning a conversation to a team\\',
      jsonSchemaExamples: [1],
    }),
  ),
  snoozed_until: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Snoozed until date time',
      jsonSchemaExamples: ['2030-07-21T17:32:28Z'],
    }),
  ),
  message: Schema.optionalKey(
    Schema.Struct({
      content: Schema.String.annotate({
        description: 'The content of the message',
        jsonSchemaExamples: ['Hello, how can I help you?'],
      }),
      template_params: Schema.optionalKey(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the template',
              jsonSchemaExamples: ['sample_issue_resolution'],
            }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Category of the template',
              jsonSchemaExamples: ['UTILITY'],
            }),
          ),
          language: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Language of the template',
              jsonSchemaExamples: ['en_US'],
            }),
          ),
          processed_params: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The processed param values for template variables in template',
              jsonSchemaExamples: [{ '1': 'Chatwoot' }],
            }),
          ),
        }).annotate({
          description: 'The template params for the message in case of whatsapp Channel',
        }),
      ),
    }).annotate({ description: 'The initial message to be sent to the conversation' }),
  ),
}).annotate({ identifier: 'conversation_create_payload' })

export type ConversationCreatePayload = Schema.Schema.Type<typeof ConversationCreatePayloadSchema>

export const ConversationMessageCreatePayloadSchema = Schema.Struct({
  content: Schema.String.annotate({
    description: 'The content of the message',
    jsonSchemaExamples: ['Hello, how can I help you?'],
  }),
  message_type: Schema.optionalKey(
    Schema.Literals(['outgoing', 'incoming']).annotate({
      description: 'The type of the message',
      jsonSchemaExamples: ['outgoing'],
    }),
  ),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag to identify if it is a private note',
      jsonSchemaExamples: [false],
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.Literals(['text', 'input_email', 'cards', 'input_select', 'form', 'article']).annotate({
      description: 'Content type of the message',
      jsonSchemaExamples: ['text'],
    }),
  ),
  content_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
      jsonSchemaExamples: [
        {
          items: [
            {
              title: 'Option 1',
              value: 'option_1',
              description: 'Optional WhatsApp list row subtitle',
            },
          ],
        },
      ],
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
      jsonSchemaExamples: ['external-message-123'],
    }),
  ),
  sender_type: Schema.optionalKey(
    Schema.Literal('AgentBot').annotate({
      description: 'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
      jsonSchemaExamples: ['AgentBot'],
    }),
  ),
  sender_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Agent bot ID when `sender_type` is `AgentBot`.',
      jsonSchemaExamples: [1],
    }),
  ),
  echo_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
      jsonSchemaExamples: ['client-message-123'],
    }),
  ),
  campaign_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The campaign id to which the message belongs',
      jsonSchemaExamples: [1],
    }),
  ),
  template_params: Schema.Struct({
    name: Schema.String.annotate({
      description: 'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
      jsonSchemaExamples: ['purchase_receipt'],
    }),
    category: Schema.Literals([
      'UTILITY',
      'MARKETING',
      'SHIPPING_UPDATE',
      'TICKET_UPDATE',
      'ISSUE_RESOLUTION',
    ]).annotate({ description: 'Category of the template', jsonSchemaExamples: ['UTILITY'] }),
    language: Schema.String.annotate({
      description: 'Language code of the template (BCP 47 format)',
      jsonSchemaExamples: ['en_US'],
    }),
    content_mode: Schema.Literals(['raw_template', 'rendered'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('rendered')))
      .annotate({
        description:
          'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
      }),
    processed_params: Schema.Struct({
      body: Schema.optionalKey(
        Schema.Record(Schema.String, Schema.String).annotate({
          description: 'Body component parameters with variable placeholders',
          jsonSchemaExamples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }],
        }),
      ),
      header: Schema.optionalKey(
        Schema.Struct({
          media_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
              jsonSchemaExamples: [
                'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
              ],
            }),
          ),
          media_type: Schema.optionalKey(
            Schema.Literals(['image', 'video', 'document']).annotate({
              description: 'Type of media for the header',
              jsonSchemaExamples: ['document'],
            }),
          ),
        }).annotate({ description: 'Header component parameters for media templates' }),
      ),
      buttons: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals(['url', 'copy_code']).annotate({
                description: 'Type of button parameter',
              }),
            ),
            parameter: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Dynamic parameter value for the button',
                jsonSchemaExamples: ['SSFSDFSD'],
              }),
            ),
          }),
        ).annotate({ description: 'Button component parameters for interactive templates' }),
      ),
    }).annotate({ description: 'Processed template parameters organized by component type' }),
  }).annotate({ description: 'WhatsApp template parameters for sending structured messages' }),
}).annotate({ identifier: 'conversation_message_create_payload' })

export type ConversationMessageCreatePayload = Schema.Schema.Type<
  typeof ConversationMessageCreatePayloadSchema
>

export const InboxCreateWebWidgetChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('web_widget').annotate({ jsonSchemaExamples: ['web_widget'] }),
  website_url: Schema.String.annotate({
    description: 'URL at which the widget will be loaded',
    jsonSchemaExamples: ['https://example.com'],
  }),
  welcome_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Welcome title to be displayed on the widget',
      jsonSchemaExamples: ['Welcome to our support'],
    }),
  ),
  welcome_tagline: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Welcome tagline to be displayed on the widget',
      jsonSchemaExamples: ['We are here to help you'],
    }),
  ),
  widget_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Hex-color string used to customize the widget',
      jsonSchemaExamples: ['#FF5733'],
    }),
  ),
  reply_time: Schema.optionalKey(
    Schema.Literals(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day']).annotate({
      description: 'Expected reply time shown on the widget',
      jsonSchemaExamples: ['in_a_few_minutes'],
    }),
  ),
  pre_chat_form_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable the pre-chat form before starting a conversation',
      jsonSchemaExamples: [false],
    }),
  ),
  pre_chat_form_options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Pre-chat form configuration',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
  continuity_via_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Continue conversations over email when the contact leaves the website',
      jsonSchemaExamples: [true],
    }),
  ),
  hmac_mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require HMAC verification for contacts using the widget',
      jsonSchemaExamples: [false],
    }),
  ),
  allowed_domains: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of domains where the widget is allowed to load',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  selected_feature_flags: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'attachments',
        'emoji_picker',
        'end_conversation',
        'use_inbox_avatar_for_bot',
        'allow_mobile_webview',
      ]),
    ).annotate({
      description: 'Enabled widget feature flags',
      jsonSchemaExamples: [['attachments', 'emoji_picker', 'end_conversation']],
    }),
  ),
}).annotate({ identifier: 'inbox_create_web_widget_channel_payload' })

export type InboxCreateWebWidgetChannelPayload = Schema.Schema.Type<
  typeof InboxCreateWebWidgetChannelPayloadSchema
>

export const InboxCreateApiChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('api').annotate({ jsonSchemaExamples: ['api'] }),
  webhook_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook URL for API channel inbox callbacks',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  hmac_mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require HMAC verification for incoming API channel messages',
      jsonSchemaExamples: [false],
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional attributes stored on contacts created through the API channel',
      jsonSchemaExamples: [{ source: 'mobile_app' }],
    }),
  ),
}).annotate({ identifier: 'inbox_create_api_channel_payload' })

export type InboxCreateApiChannelPayload = Schema.Schema.Type<
  typeof InboxCreateApiChannelPayloadSchema
>

export const InboxCreateEmailChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('email').annotate({ jsonSchemaExamples: ['email'] }),
  email: Schema.String.annotate({
    description: 'Email address for the inbox',
    jsonSchemaExamples: ['support@example.com'],
  }),
  imap_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable IMAP for inbound emails',
      jsonSchemaExamples: [true],
    }),
  ),
  imap_login: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP login username',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  imap_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP login password',
      jsonSchemaExamples: ['your-imap-password'],
    }),
  ),
  imap_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP server address',
      jsonSchemaExamples: ['imap.example.com'],
    }),
  ),
  imap_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'IMAP server port',
      jsonSchemaExamples: [993],
    }),
  ),
  imap_enable_ssl: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable SSL for IMAP', jsonSchemaExamples: [true] }),
  ),
  imap_authentication: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP authentication method',
      jsonSchemaExamples: ['plain'],
    }),
  ),
  smtp_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable SMTP for outbound emails',
      jsonSchemaExamples: [true],
    }),
  ),
  smtp_login: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP login username',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  smtp_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP login password',
      jsonSchemaExamples: ['your-smtp-password'],
    }),
  ),
  smtp_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP server address',
      jsonSchemaExamples: ['smtp.example.com'],
    }),
  ),
  smtp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SMTP server port',
      jsonSchemaExamples: [587],
    }),
  ),
  smtp_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP HELO domain',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  smtp_enable_starttls_auto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically enable STARTTLS for SMTP',
      jsonSchemaExamples: [true],
    }),
  ),
  smtp_enable_ssl_tls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable SSL/TLS for SMTP',
      jsonSchemaExamples: [false],
    }),
  ),
  smtp_openssl_verify_mode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OpenSSL certificate verification mode for SMTP',
      jsonSchemaExamples: ['none'],
    }),
  ),
  smtp_authentication: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP authentication method',
      jsonSchemaExamples: ['login'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email provider', jsonSchemaExamples: ['google'] }),
  ),
  verified_for_sending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the inbox is verified for sending emails',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ identifier: 'inbox_create_email_channel_payload' })

export type InboxCreateEmailChannelPayload = Schema.Schema.Type<
  typeof InboxCreateEmailChannelPayloadSchema
>

export const InboxCreateLineChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('line').annotate({ jsonSchemaExamples: ['line'] }),
  line_channel_id: Schema.String.annotate({
    description: 'LINE channel ID',
    jsonSchemaExamples: ['1234567890'],
  }),
  line_channel_secret: Schema.String.annotate({
    description: 'LINE channel secret',
    jsonSchemaExamples: ['line-channel-secret'],
  }),
  line_channel_token: Schema.String.annotate({
    description: 'LINE channel access token',
    jsonSchemaExamples: ['line-channel-token'],
  }),
}).annotate({ identifier: 'inbox_create_line_channel_payload' })

export type InboxCreateLineChannelPayload = Schema.Schema.Type<
  typeof InboxCreateLineChannelPayloadSchema
>

export const InboxCreateTelegramChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('telegram').annotate({ jsonSchemaExamples: ['telegram'] }),
  bot_token: Schema.String.annotate({
    description: 'Telegram bot token',
    jsonSchemaExamples: ['123456789:telegram-bot-token'],
  }),
}).annotate({ identifier: 'inbox_create_telegram_channel_payload' })

export type InboxCreateTelegramChannelPayload = Schema.Schema.Type<
  typeof InboxCreateTelegramChannelPayloadSchema
>

export const InboxCreateWhatsappChannelPayloadSchema = Schema.Union([
  Schema.Struct({
    type: Schema.Literal('whatsapp').annotate({ jsonSchemaExamples: ['whatsapp'] }),
    phone_number: Schema.String.annotate({
      description: 'WhatsApp phone number',
      jsonSchemaExamples: ['+15551234567'],
    }),
    provider: Schema.Literal('whatsapp_cloud').annotate({
      description: 'WhatsApp provider',
      jsonSchemaExamples: ['whatsapp_cloud'],
    }),
    provider_config: Schema.Struct({
      api_key: Schema.String.annotate({
        description: 'WhatsApp Cloud API key',
        jsonSchemaExamples: ['your-api-key'],
      }),
      phone_number_id: Schema.String.annotate({
        description: 'Phone number ID for WhatsApp Cloud',
        jsonSchemaExamples: ['your-phone-number-id'],
      }),
      business_account_id: Schema.String.annotate({
        description: 'Business account ID for WhatsApp Cloud',
        jsonSchemaExamples: ['your-business-account-id'],
      }),
      app_secret: Schema.String.annotate({
        description:
          'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
        jsonSchemaExamples: ['your-app-secret'],
      }),
    }).annotate({
      description: 'WhatsApp Cloud provider configuration',
      jsonSchemaExamples: [
        {
          api_key: 'your-api-key',
          phone_number_id: 'your-phone-number-id',
          business_account_id: 'your-business-account-id',
          app_secret: 'your-app-secret',
        },
      ],
    }),
  }),
  Schema.Struct({
    type: Schema.Literal('whatsapp').annotate({ jsonSchemaExamples: ['whatsapp'] }),
    phone_number: Schema.String.annotate({
      description: 'WhatsApp phone number',
      jsonSchemaExamples: ['+15551234567'],
    }),
    provider: Schema.optionalKey(
      Schema.Literal('default').annotate({
        description:
          'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
        jsonSchemaExamples: ['default'],
        jsonSchemaDeprecated: true,
      }),
    ),
    provider_config: Schema.Struct({
      api_key: Schema.String.annotate({
        description: '360dialog API key',
        jsonSchemaExamples: ['your-api-key'],
      }),
    }).annotate({
      description: 'Legacy 360dialog provider configuration',
      jsonSchemaExamples: [{ api_key: 'your-api-key' }],
    }),
  }).annotate({ jsonSchemaDeprecated: true }),
]).annotate({ identifier: 'inbox_create_whatsapp_channel_payload' })

export type InboxCreateWhatsappChannelPayload = Schema.Schema.Type<
  typeof InboxCreateWhatsappChannelPayloadSchema
>

export const InboxCreateSmsChannelPayloadSchema = Schema.Struct({
  type: Schema.Literal('sms').annotate({ jsonSchemaExamples: ['sms'] }),
  phone_number: Schema.String.annotate({
    description: 'SMS phone number',
    jsonSchemaExamples: ['+15551234567'],
  }),
  provider_config: Schema.StructWithRest(
    Schema.Struct({
      account_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      application_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      client_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      client_secret: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ writeOnly: true }),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  )
    .check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['account_id', 'application_id', 'client_id', 'client_secret'].includes(key),
        ),
      ),
    )
    .annotate({
      description: 'Bandwidth OAuth configuration. New SMS inboxes require client credentials.',
      jsonSchemaExamples: [
        {
          account_id: 'your-account-id',
          application_id: 'your-application-id',
          client_id: 'your-client-id',
          client_secret: 'your-client-secret',
        },
      ],
    }),
}).annotate({ identifier: 'inbox_create_sms_channel_payload' })

export type InboxCreateSmsChannelPayload = Schema.Schema.Type<
  typeof InboxCreateSmsChannelPayloadSchema
>

export const InboxCreatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the inbox.',
      jsonSchemaExamples: ['Support'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Image file for avatar.' }),
  ),
  greeting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable greeting message.',
      jsonSchemaExamples: [true],
    }),
  ),
  greeting_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Greeting message to send when greeting messages are enabled.',
      jsonSchemaExamples: ['Hello, how can I help you?'],
    }),
  ),
  enable_email_collect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  csat_survey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable CSAT survey.', jsonSchemaExamples: [true] }),
  ),
  csat_config: Schema.Struct({
    response_window_days: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
      .pipe(Schema.withDecodingDefault(Effect.succeed(14)))
      .annotate({
        description:
          'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
        jsonSchemaExamples: [1],
      }),
    display_type: Schema.optionalKey(
      Schema.Literals(['emoji', 'star']).annotate({
        description: 'Display style for the CSAT survey.',
        jsonSchemaExamples: ['emoji'],
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Message shown with the CSAT survey.',
        jsonSchemaExamples: ['Please rate your conversation'],
      }),
    ),
    button_text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text shown on the CSAT survey button.',
        jsonSchemaExamples: ['Please rate us'],
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Language code for the CSAT survey.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    survey_rules: Schema.optionalKey(
      Schema.Struct({
        operator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['contains'] })),
        values: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['billing']] }),
        ),
      }).annotate({ description: 'Rules that decide when to show the CSAT survey.' }),
    ),
  }).annotate({ description: 'CSAT survey configuration.' }),
  enable_auto_assignment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable Auto Assignment.', jsonSchemaExamples: [true] }),
  ),
  working_hours_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable working hours.', jsonSchemaExamples: [true] }),
  ),
  out_of_office_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Out of office message to send outside working hours.',
      jsonSchemaExamples: [
        'We are currently out of office. Please leave a message and we will get back to you.',
      ],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone of the inbox.',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  allow_messages_after_resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  lock_to_single_conversation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  portal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the help center portal to attach to the inbox.',
      jsonSchemaExamples: [1],
    }),
  ),
  sender_name_type: Schema.optionalKey(
    Schema.Literals(['friendly', 'professional']).annotate({
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      jsonSchemaExamples: ['friendly'],
    }),
  ),
  business_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      jsonSchemaExamples: ['My Business'],
    }),
  ),
  channel: Schema.optionalKey(
    Schema.Union([
      (() => {
        const M0 = InboxCreateWebWidgetChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('web_widget') })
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
      })(),
      (() => {
        const M0 = InboxCreateApiChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('api') })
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
      })(),
      (() => {
        const M0 = InboxCreateEmailChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('email') })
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
      })(),
      (() => {
        const M0 = InboxCreateLineChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('line') })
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
      })(),
      (() => {
        const M0 = InboxCreateTelegramChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('telegram') })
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
      })(),
      (() => {
        const M0 = InboxCreateWhatsappChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('whatsapp') })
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
      })(),
      (() => {
        const M0 = InboxCreateSmsChannelPayloadSchema
        const M1 = Schema.Struct({ type: Schema.Literal('sms') })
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
      })(),
    ]),
  ),
}).annotate({ identifier: 'inbox_create_payload' })

export type InboxCreatePayload = Schema.Schema.Type<typeof InboxCreatePayloadSchema>

export const InboxUpdateWebWidgetChannelPayloadSchema = Schema.Struct({
  website_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL at which the widget will be loaded',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  welcome_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Welcome title to be displayed on the widget',
      jsonSchemaExamples: ['Welcome to our support'],
    }),
  ),
  welcome_tagline: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Welcome tagline to be displayed on the widget',
      jsonSchemaExamples: ['We are here to help you'],
    }),
  ),
  widget_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A Hex-color string used to customize the widget',
      jsonSchemaExamples: ['#FF5733'],
    }),
  ),
  reply_time: Schema.optionalKey(
    Schema.Literals(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day']).annotate({
      description: 'Expected reply time shown on the widget',
      jsonSchemaExamples: ['in_a_few_minutes'],
    }),
  ),
  pre_chat_form_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable the pre-chat form before starting a conversation',
      jsonSchemaExamples: [false],
    }),
  ),
  pre_chat_form_options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Pre-chat form configuration',
      jsonSchemaExamples: [
        {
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
      ],
    }),
  ),
  continuity_via_email: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Continue conversations over email when the contact leaves the website',
      jsonSchemaExamples: [true],
    }),
  ),
  hmac_mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require HMAC verification for contacts using the widget',
      jsonSchemaExamples: [false],
    }),
  ),
  allowed_domains: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Comma-separated list of domains where the widget is allowed to load',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  selected_feature_flags: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'attachments',
        'emoji_picker',
        'end_conversation',
        'use_inbox_avatar_for_bot',
        'allow_mobile_webview',
      ]),
    ).annotate({
      description: 'Enabled widget feature flags',
      jsonSchemaExamples: [['attachments', 'emoji_picker', 'end_conversation']],
    }),
  ),
}).annotate({ identifier: 'inbox_update_web_widget_channel_payload' })

export type InboxUpdateWebWidgetChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateWebWidgetChannelPayloadSchema
>

export const InboxUpdateApiChannelPayloadSchema = Schema.Struct({
  webhook_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Webhook URL for API channel inbox callbacks',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  hmac_mandatory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Require HMAC verification for incoming API channel messages',
      jsonSchemaExamples: [false],
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Additional attributes stored on contacts created through the API channel',
      jsonSchemaExamples: [{ source: 'mobile_app' }],
    }),
  ),
}).annotate({ identifier: 'inbox_update_api_channel_payload' })

export type InboxUpdateApiChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateApiChannelPayloadSchema
>

export const InboxUpdateEmailChannelPayloadSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email address for the inbox',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  imap_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable IMAP for inbound emails',
      jsonSchemaExamples: [true],
    }),
  ),
  imap_login: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP login username',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  imap_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP login password',
      jsonSchemaExamples: ['your-imap-password'],
    }),
  ),
  imap_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP server address',
      jsonSchemaExamples: ['imap.example.com'],
    }),
  ),
  imap_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'IMAP server port',
      jsonSchemaExamples: [993],
    }),
  ),
  imap_enable_ssl: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable SSL for IMAP', jsonSchemaExamples: [true] }),
  ),
  imap_authentication: Schema.optionalKey(
    Schema.String.annotate({
      description: 'IMAP authentication method',
      jsonSchemaExamples: ['plain'],
    }),
  ),
  smtp_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable SMTP for outbound emails',
      jsonSchemaExamples: [true],
    }),
  ),
  smtp_login: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP login username',
      jsonSchemaExamples: ['support@example.com'],
    }),
  ),
  smtp_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP login password',
      jsonSchemaExamples: ['your-smtp-password'],
    }),
  ),
  smtp_address: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP server address',
      jsonSchemaExamples: ['smtp.example.com'],
    }),
  ),
  smtp_port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'SMTP server port',
      jsonSchemaExamples: [587],
    }),
  ),
  smtp_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP HELO domain',
      jsonSchemaExamples: ['example.com'],
    }),
  ),
  smtp_enable_starttls_auto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Automatically enable STARTTLS for SMTP',
      jsonSchemaExamples: [true],
    }),
  ),
  smtp_enable_ssl_tls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable SSL/TLS for SMTP',
      jsonSchemaExamples: [false],
    }),
  ),
  smtp_openssl_verify_mode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'OpenSSL certificate verification mode for SMTP',
      jsonSchemaExamples: ['none'],
    }),
  ),
  smtp_authentication: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMTP authentication method',
      jsonSchemaExamples: ['login'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email provider', jsonSchemaExamples: ['google'] }),
  ),
  verified_for_sending: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the inbox is verified for sending emails',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ identifier: 'inbox_update_email_channel_payload' })

export type InboxUpdateEmailChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateEmailChannelPayloadSchema
>

export const InboxUpdateLineChannelPayloadSchema = Schema.Struct({
  line_channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'LINE channel ID', jsonSchemaExamples: ['1234567890'] }),
  ),
  line_channel_secret: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LINE channel secret',
      jsonSchemaExamples: ['line-channel-secret'],
    }),
  ),
  line_channel_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'LINE channel access token',
      jsonSchemaExamples: ['line-channel-token'],
    }),
  ),
}).annotate({ identifier: 'inbox_update_line_channel_payload' })

export type InboxUpdateLineChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateLineChannelPayloadSchema
>

export const InboxUpdateTelegramChannelPayloadSchema = Schema.Struct({
  bot_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Telegram bot token',
      jsonSchemaExamples: ['123456789:telegram-bot-token'],
    }),
  ),
}).annotate({ identifier: 'inbox_update_telegram_channel_payload' })

export type InboxUpdateTelegramChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateTelegramChannelPayloadSchema
>

export const InboxUpdateWhatsappChannelPayloadSchema = Schema.Struct({
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'WhatsApp phone number',
      jsonSchemaExamples: ['+15551234567'],
    }),
  ),
  provider: Schema.optionalKey(
    Schema.Literals(['whatsapp_cloud', 'default']).annotate({
      description:
        'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
      jsonSchemaExamples: ['whatsapp_cloud'],
    }),
  ),
  provider_config: Schema.optionalKey(
    Schema.Struct({
      api_key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Provider API key',
          jsonSchemaExamples: ['your-api-key'],
        }),
      ),
      phone_number_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Phone number ID for WhatsApp Cloud',
          jsonSchemaExamples: ['your-phone-number-id'],
        }),
      ),
      business_account_id: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Business account ID for WhatsApp Cloud',
          jsonSchemaExamples: ['your-business-account-id'],
        }),
      ),
      app_secret: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
          jsonSchemaExamples: ['your-app-secret'],
        }),
      ),
    }).annotate({
      description:
        'WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`.',
      jsonSchemaExamples: [
        {
          api_key: 'your-api-key',
          phone_number_id: 'your-phone-number-id',
          business_account_id: 'your-business-account-id',
          app_secret: 'your-app-secret',
        },
      ],
    }),
  ),
}).annotate({ identifier: 'inbox_update_whatsapp_channel_payload' })

export type InboxUpdateWhatsappChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateWhatsappChannelPayloadSchema
>

export const InboxUpdateSmsChannelPayloadSchema = Schema.Struct({
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'SMS phone number',
      jsonSchemaExamples: ['+15551234567'],
    }),
  ),
  provider_config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Provider-specific SMS configuration',
      jsonSchemaExamples: [
        {
          api_key: 'your-api-key',
          api_secret: 'your-api-secret',
          application_id: 'your-application-id',
          account_id: 'your-account-id',
        },
      ],
    }),
  ),
}).annotate({ identifier: 'inbox_update_sms_channel_payload' })

export type InboxUpdateSmsChannelPayload = Schema.Schema.Type<
  typeof InboxUpdateSmsChannelPayloadSchema
>

export const InboxUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the inbox.',
      jsonSchemaExamples: ['Support'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({ description: 'Image file for avatar.' }),
  ),
  greeting_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable greeting message.',
      jsonSchemaExamples: [true],
    }),
  ),
  greeting_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Greeting message to send when greeting messages are enabled.',
      jsonSchemaExamples: ['Hello, how can I help you?'],
    }),
  ),
  enable_email_collect: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  csat_survey_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable CSAT survey.', jsonSchemaExamples: [true] }),
  ),
  csat_config: Schema.Struct({
    response_window_days: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
      .pipe(Schema.withDecodingDefault(Effect.succeed(14)))
      .annotate({
        description:
          'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
        jsonSchemaExamples: [1],
      }),
    display_type: Schema.optionalKey(
      Schema.Literals(['emoji', 'star']).annotate({
        description: 'Display style for the CSAT survey.',
        jsonSchemaExamples: ['emoji'],
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Message shown with the CSAT survey.',
        jsonSchemaExamples: ['Please rate your conversation'],
      }),
    ),
    button_text: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Text shown on the CSAT survey button.',
        jsonSchemaExamples: ['Please rate us'],
      }),
    ),
    language: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Language code for the CSAT survey.',
        jsonSchemaExamples: ['en'],
      }),
    ),
    survey_rules: Schema.optionalKey(
      Schema.Struct({
        operator: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['contains'] })),
        values: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['billing']] }),
        ),
      }).annotate({ description: 'Rules that decide when to show the CSAT survey.' }),
    ),
  }).annotate({ description: 'CSAT survey configuration.' }),
  enable_auto_assignment: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable Auto Assignment.', jsonSchemaExamples: [true] }),
  ),
  working_hours_enabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable working hours.', jsonSchemaExamples: [true] }),
  ),
  out_of_office_message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Out of office message to send outside working hours.',
      jsonSchemaExamples: [
        'We are currently out of office. Please leave a message and we will get back to you.',
      ],
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timezone of the inbox.',
      jsonSchemaExamples: ['America/New_York'],
    }),
  ),
  allow_messages_after_resolved: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  lock_to_single_conversation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      jsonSchemaExamples: [true],
    }),
  ),
  portal_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Id of the help center portal to attach to the inbox.',
      jsonSchemaExamples: [1],
    }),
  ),
  sender_name_type: Schema.optionalKey(
    Schema.Literals(['friendly', 'professional']).annotate({
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      jsonSchemaExamples: ['friendly'],
    }),
  ),
  business_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      jsonSchemaExamples: ['My Business'],
    }),
  ),
  branded_email_layout: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 262144, {
          expected: 'a string of at most 262144 characters',
        }),
      ),
    ).annotate({
      description:
        'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
      jsonSchemaExamples: ['<html><body>{{ content_for_layout }}</body></html>'],
    }),
  ),
  channel: Schema.optionalKey(
    Schema.Union([
      InboxUpdateWebWidgetChannelPayloadSchema,
      InboxUpdateApiChannelPayloadSchema,
      InboxUpdateEmailChannelPayloadSchema,
      InboxUpdateLineChannelPayloadSchema,
      InboxUpdateTelegramChannelPayloadSchema,
      InboxUpdateWhatsappChannelPayloadSchema,
      InboxUpdateSmsChannelPayloadSchema,
    ]),
  ),
}).annotate({ identifier: 'inbox_update_payload' })

export type InboxUpdatePayload = Schema.Schema.Type<typeof InboxUpdatePayloadSchema>

export const AccountBrandedEmailLayoutPayloadSchema = Schema.Struct({
  branded_email_layout: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 262144, {
          expected: 'a string of at most 262144 characters',
        }),
      ),
    ).annotate({
      description:
        'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
      jsonSchemaExamples: ['<html><body>{{ content_for_layout }}</body></html>'],
    }),
  ),
}).annotate({ identifier: 'account_branded_email_layout_payload' })

export type AccountBrandedEmailLayoutPayload = Schema.Schema.Type<
  typeof AccountBrandedEmailLayoutPayloadSchema
>

export const TeamCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the team',
      jsonSchemaExamples: ['Support Team'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the team',
      jsonSchemaExamples: ['This is a team of support agents'],
    }),
  ),
  allow_auto_assign: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
      jsonSchemaExamples: [true],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An emoji or icon shown next to the team',
      jsonSchemaExamples: ['🚀'],
    }),
  ),
  icon_color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The color used for the team icon',
      jsonSchemaExamples: ['#6C5CE7'],
    }),
  ),
}).annotate({ identifier: 'team_create_update_payload' })

export type TeamCreateUpdatePayload = Schema.Schema.Type<typeof TeamCreateUpdatePayloadSchema>

export const LabelCreateUpdatePayloadSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'The label title', jsonSchemaExamples: ['support'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short description for the label',
      jsonSchemaExamples: ['Conversations that need support follow-up'],
    }),
  ),
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Hex color code for the label',
      jsonSchemaExamples: ['#1f93ff'],
    }),
  ),
  show_on_sidebar: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the label should appear in the sidebar',
      jsonSchemaExamples: [true],
    }),
  ),
}).annotate({ identifier: 'label_create_update_payload' })

export type LabelCreateUpdatePayload = Schema.Schema.Type<typeof LabelCreateUpdatePayloadSchema>

export const CustomFilterCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the custom filter',
      jsonSchemaExamples: ['My Custom Filter'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['conversation', 'contact', 'report']).annotate({
      description: 'The description about the custom filter',
      jsonSchemaExamples: ['conversation'],
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'A query that needs to be saved as a custom filter',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'custom_filter_create_update_payload' })

export type CustomFilterCreateUpdatePayload = Schema.Schema.Type<
  typeof CustomFilterCreateUpdatePayloadSchema
>

export const WebhookCreateUpdatePayloadSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The url where the events should be sent',
      jsonSchemaExamples: ['https://example.com/webhook'],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the webhook' })),
  subscriptions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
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
      ]),
    ).annotate({
      description: 'The events you want to subscribe to.',
      jsonSchemaExamples: [['conversation_created', 'conversation_status_changed']],
    }),
  ),
}).annotate({ identifier: 'webhook_create_update_payload' })

export type WebhookCreateUpdatePayload = Schema.Schema.Type<typeof WebhookCreateUpdatePayloadSchema>

export const IntegrationsHookCreatePayloadSchema = Schema.Struct({
  app_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID of app for which integration hook is being created',
      jsonSchemaExamples: [1],
    }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The inbox ID, if the hook is an inbox hook',
      jsonSchemaExamples: [1],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status of the integration (0 for inactive, 1 for active)',
      jsonSchemaExamples: [1],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The settings required by the integration',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'integrations_hook_create_payload' })

export type IntegrationsHookCreatePayload = Schema.Schema.Type<
  typeof IntegrationsHookCreatePayloadSchema
>

export const IntegrationsHookUpdatePayloadSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status of the integration (0 for inactive, 1 for active)',
      jsonSchemaExamples: [1],
    }),
  ),
  settings: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The settings required by the integration',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'integrations_hook_update_payload' })

export type IntegrationsHookUpdatePayload = Schema.Schema.Type<
  typeof IntegrationsHookUpdatePayloadSchema
>

export const AutomationRuleCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Rule name',
      jsonSchemaExamples: ['Add label on message create event'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description about the automation and actions',
      jsonSchemaExamples: [
        'Add label support and sales on message create event if incoming message content contains text help',
      ],
    }),
  ),
  event_name: Schema.optionalKey(
    Schema.Literals([
      'conversation_created',
      'conversation_updated',
      'conversation_resolved',
      'message_created',
    ]).annotate({
      description: 'The event when you want to execute the automation actions',
      jsonSchemaExamples: ['message_created'],
    }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Enable/disable automation rule' }),
  ),
  actions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [{ action_name: 'add_label', action_params: ['support'] }],
      }),
    ).annotate({
      description:
        'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
    }),
  ),
  conditions: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({}).annotate({
        jsonSchemaExamples: [
          {
            attribute_key: 'content',
            filter_operator: 'contains',
            query_operator: 'OR',
            values: ['help'],
          },
        ],
      }),
    ).annotate({
      description:
        'Array of conditions on which conversation filter would work, e.g message content contains text help.',
    }),
  ),
}).annotate({ identifier: 'automation_rule_create_update_payload' })

export type AutomationRuleCreateUpdatePayload = Schema.Schema.Type<
  typeof AutomationRuleCreateUpdatePayloadSchema
>

export const PortalCreateUpdatePayloadSchema = Schema.Struct({
  color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Header color for help-center in hex format',
      jsonSchemaExamples: ['#FFFFFF'],
    }),
  ),
  custom_domain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom domain to display help center.',
      jsonSchemaExamples: ['chatwoot.help'],
    }),
  ),
  header_text: Schema.optionalKey(
    Schema.String.annotate({ description: 'Help center header', jsonSchemaExamples: ['Handbook'] }),
  ),
  homepage_link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'link to main dashboard',
      jsonSchemaExamples: ['https://www.chatwoot.com/'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name for the portal',
      jsonSchemaExamples: ['Handbook'],
    }),
  ),
  page_title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Page title for the portal',
      jsonSchemaExamples: ['Handbook'],
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Slug for the portal to display in link',
      jsonSchemaExamples: ['handbook'],
    }),
  ),
  archived: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Status to check if portal is live',
      jsonSchemaExamples: [false],
    }),
  ),
  config: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Configuration about supporting locales',
      jsonSchemaExamples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
    }),
  ),
}).annotate({ identifier: 'portal_create_update_payload' })

export type PortalCreateUpdatePayload = Schema.Schema.Type<typeof PortalCreateUpdatePayloadSchema>

export const CategoryCreateUpdatePayloadSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the category',
      jsonSchemaExamples: ['Category Name'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A description for the category',
      jsonSchemaExamples: ['Category description'],
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Category position in the portal list to sort',
      jsonSchemaExamples: [1],
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The category slug used in the URL',
      jsonSchemaExamples: ['category-name'],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the category',
      jsonSchemaExamples: ['en'],
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The icon of the category as a string (emoji)',
      jsonSchemaExamples: ['📚'],
    }),
  ),
  parent_category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
      jsonSchemaExamples: [1],
    }),
  ),
  associated_category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
      jsonSchemaExamples: [2],
    }),
  ),
}).annotate({ identifier: 'category_create_update_payload' })

export type CategoryCreateUpdatePayload = Schema.Schema.Type<
  typeof CategoryCreateUpdatePayloadSchema
>

export const ArticleCreateUpdatePayloadSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the article',
      jsonSchemaExamples: ['Article Title'],
    }),
  ),
  slug: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The slug of the article',
      jsonSchemaExamples: ['article-title'],
    }),
  ),
  position: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'article position in category',
      jsonSchemaExamples: [1],
    }),
  ),
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The text content.',
      jsonSchemaExamples: ['This is the content of the article'],
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the article',
      jsonSchemaExamples: ['This is the description of the article'],
    }),
  ),
  category_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The category id of the article',
      jsonSchemaExamples: [1],
    }),
  ),
  author_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The author agent id of the article',
      jsonSchemaExamples: [1],
    }),
  ),
  associated_article_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
      jsonSchemaExamples: [2],
    }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The status of the article. 0 for draft, 1 for published, 2 for archived',
      jsonSchemaExamples: [1],
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale of the article',
      jsonSchemaExamples: ['en'],
    }),
  ),
  meta: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Use for search',
      jsonSchemaExamples: [
        { tags: ['article_name'], title: 'article title', description: 'article description' },
      ],
    }),
  ),
}).annotate({ identifier: 'article_create_update_payload' })

export type ArticleCreateUpdatePayload = Schema.Schema.Type<typeof ArticleCreateUpdatePayloadSchema>

export const PublicContactCreateUpdatePayloadSchema = Schema.Struct({
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'External identifier of the contact',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
  identifier_hash: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identifier hash prepared for HMAC authentication',
      jsonSchemaExamples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Email of the contact',
      jsonSchemaExamples: ['alice@acme.inc'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the contact', jsonSchemaExamples: ['Alice'] }),
  ),
  phone_number: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Phone number of the contact',
      jsonSchemaExamples: ['+123456789'],
    }),
  ),
  avatar: Schema.optionalKey(
    Schema.instanceOf(File).annotate({
      description: 'Send the form data with the avatar image binary or use the avatar_url',
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Custom attributes of the customer',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'public_contact_create_update_payload' })

export type PublicContactCreateUpdatePayload = Schema.Schema.Type<
  typeof PublicContactCreateUpdatePayloadSchema
>

export const PublicMessageCreatePayloadSchema = Schema.Struct({
  content: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Content for the message',
      jsonSchemaExamples: ['Hello, how can I help you?'],
    }),
  ),
  echo_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Temporary identifier which will be passed back via websockets',
      jsonSchemaExamples: ['1234567890'],
    }),
  ),
}).annotate({ identifier: 'public_message_create_payload' })

export type PublicMessageCreatePayload = Schema.Schema.Type<typeof PublicMessageCreatePayloadSchema>

export const PublicMessageUpdatePayloadSchema = Schema.Struct({
  submitted_values: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name of the submiitted value',
          jsonSchemaExamples: ['My Name'],
        }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The title of the submitted value',
          jsonSchemaExamples: ['My Title'],
        }),
      ),
      value: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The value of the submitted value',
          jsonSchemaExamples: ['value'],
        }),
      ),
      csat_survey_response: Schema.optionalKey(
        Schema.Struct({
          feedback_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The feedback message of the CSAT survey response',
              jsonSchemaExamples: ['Great service!'],
            }),
          ),
          rating: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The rating of the CSAT survey response',
              jsonSchemaExamples: [5],
            }),
          ),
        }).annotate({ description: 'The CSAT survey response' }),
      ),
    }).annotate({ description: 'Replies to the Bot Message Types' }),
  ),
}).annotate({ identifier: 'public_message_update_payload' })

export type PublicMessageUpdatePayload = Schema.Schema.Type<typeof PublicMessageUpdatePayloadSchema>

export const PublicConversationCreatePayloadSchema = Schema.Struct({
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Custom attributes of the conversation',
      jsonSchemaExamples: [{}],
    }),
  ),
}).annotate({ identifier: 'public_conversation_create_payload' })

export type PublicConversationCreatePayload = Schema.Schema.Type<
  typeof PublicConversationCreatePayloadSchema
>

export const ExtendedContactSchema = (() => {
  const M0 = ContactSchema
  const M1 = Schema.Struct({
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'Id of the user' })),
    availability_status: Schema.optionalKey(
      Schema.Literals(['online', 'offline']).annotate({
        description: 'Availability status of the user',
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
})().annotate({ identifier: 'extended_contact' })

export type ExtendedContact = Schema.Schema.Type<typeof ExtendedContactSchema>

export const ContactBaseSchema = (() => {
  const M0 = GenericIdSchema
  const M1 = ContactSchema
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
})().annotate({ identifier: 'contact_base' })

export type ContactBase = Schema.Schema.Type<typeof ContactBaseSchema>

export const ContactListSchema = Schema.Array(ContactSchema)
  .annotate({ description: 'array of contacts' })
  .annotate({ identifier: 'contact_list' })

export type ContactList = Schema.Schema.Type<typeof ContactListSchema>

export const ContactConversationsSchema = Schema.Array(
  (() => {
    const M0 = ConversationSchema
    const M1 = Schema.Struct({
      meta: Schema.optionalKey(
        Schema.Struct({
          sender: Schema.optionalKey(
            Schema.Struct({
              additional_attributes: Schema.optionalKey(
                Schema.Struct({}).annotate({
                  description: 'The additional attributes of the sender',
                }),
              ),
              availability_status: Schema.optionalKey(
                Schema.String.annotate({ description: 'The availability status of the sender' }),
              ),
              email: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'The email of the sender' }),
              ),
              id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID fo the sender' })),
              name: Schema.optionalKey(
                Schema.String.annotate({ description: 'The name of the sender' }),
              ),
              phone_number: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The phone number of the sender',
                }),
              ),
              blocked: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether the sender is blocked' }),
              ),
              identifier: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description: 'The identifier of the sender',
                }),
              ),
              thumbnail: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'Avatar URL of the contact' }),
              ),
              custom_attributes: Schema.optionalKey(
                Schema.Struct({}).annotate({ description: 'The custom attributes of the sender' }),
              ),
              last_activity_at: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The last activity at of the sender' }),
              ),
              created_at: Schema.optionalKey(
                Schema.Number.annotate({ description: 'The created at of the sender' }),
              ),
            }),
          ),
          channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Type' })),
          assignee: Schema.optionalKey(UserSchema),
          hmac_verified: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether the hmac is verified' }),
          ),
        }),
      ),
    })
    const M2 = Schema.Struct({ display_id: Schema.optionalKey(Schema.Number) })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
  })(),
)
  .annotate({ description: 'array of conversations' })
  .annotate({ identifier: 'contact_conversations' })

export type ContactConversations = Schema.Schema.Type<typeof ContactConversationsSchema>

export const ContactLabelsSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of labels' }),
  ),
}).annotate({ identifier: 'contact_labels' })

export type ContactLabels = Schema.Schema.Type<typeof ContactLabelsSchema>

export const ConversationListSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      meta: Schema.optionalKey(
        Schema.Struct({
          mine_count: Schema.optionalKey(Schema.Number),
          unassigned_count: Schema.optionalKey(Schema.Number),
          assigned_count: Schema.optionalKey(Schema.Number),
          all_count: Schema.optionalKey(Schema.Number),
        }),
      ),
      payload: Schema.optionalKey(
        Schema.Array(
          (() => {
            const M0 = GenericIdSchema
            const M1 = ConversationSchema
            const M2 = Schema.Struct({
              meta: Schema.optionalKey(
                Schema.Struct({
                  sender: Schema.optionalKey(
                    Schema.Struct({
                      additional_attributes: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description: 'The additional attributes of the sender',
                        }),
                      ),
                      availability_status: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The availability status of the sender',
                        }),
                      ),
                      email: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'The email of the sender',
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'ID fo the sender' }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ description: 'The name of the sender' }),
                      ),
                      phone_number: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'The phone number of the sender',
                        }),
                      ),
                      blocked: Schema.optionalKey(
                        Schema.Boolean.annotate({ description: 'Whether the sender is blocked' }),
                      ),
                      identifier: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'The identifier of the sender',
                        }),
                      ),
                      thumbnail: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description: 'Avatar URL of the contact',
                        }),
                      ),
                      custom_attributes: Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description: 'The custom attributes of the sender',
                        }),
                      ),
                      last_activity_at: Schema.optionalKey(
                        Schema.Number.annotate({
                          description: 'The last activity at of the sender',
                        }),
                      ),
                      created_at: Schema.optionalKey(
                        Schema.Number.annotate({ description: 'The created at of the sender' }),
                      ),
                    }),
                  ),
                  channel: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Channel Type' }),
                  ),
                  assignee: Schema.optionalKey(UserSchema),
                  hmac_verified: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Whether the hmac is verified' }),
                  ),
                }),
              ),
            })
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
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
          })(),
        ).annotate({ description: 'array of conversations' }),
      ),
    }),
  ),
}).annotate({ identifier: 'conversation_list' })

export type ConversationList = Schema.Schema.Type<typeof ConversationListSchema>

export const ConversationShowSchema = (() => {
  const M0 = ConversationSchema
  const M1 = Schema.Struct({
    meta: Schema.optionalKey(
      Schema.Struct({
        sender: Schema.optionalKey(
          Schema.Struct({
            additional_attributes: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description: 'The additional attributes of the sender',
              }),
            ),
            availability_status: Schema.optionalKey(
              Schema.String.annotate({ description: 'The availability status of the sender' }),
            ),
            email: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'The email of the sender' }),
            ),
            id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID fo the sender' })),
            name: Schema.optionalKey(
              Schema.String.annotate({ description: 'The name of the sender' }),
            ),
            phone_number: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The phone number of the sender',
              }),
            ),
            blocked: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the sender is blocked' }),
            ),
            identifier: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The identifier of the sender',
              }),
            ),
            thumbnail: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'Avatar URL of the contact' }),
            ),
            custom_attributes: Schema.optionalKey(
              Schema.Struct({}).annotate({ description: 'The custom attributes of the sender' }),
            ),
            last_activity_at: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The last activity at of the sender' }),
            ),
            created_at: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The created at of the sender' }),
            ),
          }),
        ),
        channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Type' })),
        assignee: Schema.optionalKey(UserSchema),
        hmac_verified: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the hmac is verified' }),
        ),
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
})().annotate({ identifier: 'conversation_show' })

export type ConversationShow = Schema.Schema.Type<typeof ConversationShowSchema>

export const ConversationStatusToggleSchema = Schema.Struct({
  meta: Schema.optionalKey(Schema.Struct({})),
  payload: Schema.optionalKey(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      current_status: Schema.optionalKey(Schema.Literals(['open', 'resolved'])),
      conversation_id: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'conversation_status_toggle' })

export type ConversationStatusToggle = Schema.Schema.Type<typeof ConversationStatusToggleSchema>

export const ConversationLabelsSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Array of labels' }),
  ),
}).annotate({ identifier: 'conversation_labels' })

export type ConversationLabels = Schema.Schema.Type<typeof ConversationLabelsSchema>

export const AccountSummarySchema = Schema.Struct({
  avg_first_response_time: Schema.optionalKey(Schema.String),
  avg_resolution_time: Schema.optionalKey(Schema.String),
  conversations_count: Schema.optionalKey(Schema.Number),
  incoming_messages_count: Schema.optionalKey(Schema.Number),
  outgoing_messages_count: Schema.optionalKey(Schema.Number),
  resolutions_count: Schema.optionalKey(Schema.Number),
  previous: Schema.optionalKey(
    Schema.Struct({
      avg_first_response_time: Schema.optionalKey(Schema.String),
      avg_resolution_time: Schema.optionalKey(Schema.String),
      conversations_count: Schema.optionalKey(Schema.Number),
      incoming_messages_count: Schema.optionalKey(Schema.Number),
      outgoing_messages_count: Schema.optionalKey(Schema.Number),
      resolutions_count: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'account_summary' })

export type AccountSummary = Schema.Schema.Type<typeof AccountSummarySchema>

export const AgentConversationMetricsSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  name: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  thumbnail: Schema.optionalKey(Schema.String),
  availability: Schema.optionalKey(Schema.String),
  metric: Schema.optionalKey(
    Schema.Struct({
      open: Schema.optionalKey(Schema.Number),
      unattended: Schema.optionalKey(Schema.Number),
    }),
  ),
}).annotate({ identifier: 'agent_conversation_metrics' })

export type AgentConversationMetrics = Schema.Schema.Type<typeof AgentConversationMetricsSchema>

export const ChannelSummarySchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    open: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of open conversations' }),
    ),
    resolved: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of resolved conversations' }),
    ),
    pending: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of pending conversations' }),
    ),
    snoozed: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Number of snoozed conversations' }),
    ),
    total: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Total number of conversations' }),
    ),
  }).annotate({
    description:
      'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
  }),
)
  .annotate({
    description:
      'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
    jsonSchemaExamples: [
      {
        'Channel::WebWidget': { open: 10, resolved: 20, pending: 5, snoozed: 2, total: 37 },
        'Channel::Api': { open: 5, resolved: 15, pending: 3, snoozed: 1, total: 24 },
      },
    ],
  })
  .annotate({ identifier: 'channel_summary' })

export type ChannelSummary = Schema.Schema.Type<typeof ChannelSummarySchema>

export const FirstResponseTimeDistributionSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    '0-1h': Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations with first response time less than 1 hour',
      }),
    ),
    '1-4h': Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations with first response time between 1-4 hours',
      }),
    ),
    '4-8h': Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations with first response time between 4-8 hours',
      }),
    ),
    '8-24h': Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations with first response time between 8-24 hours',
      }),
    ),
    '24h+': Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations with first response time greater than 24 hours',
      }),
    ),
  }).annotate({
    description:
      'First response time distribution for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
  }),
)
  .annotate({
    description:
      'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
    jsonSchemaExamples: [
      {
        'Channel::WebWidget': { '0-1h': 150, '1-4h': 80, '4-8h': 45, '8-24h': 30, '24h+': 15 },
        'Channel::Api': { '0-1h': 75, '1-4h': 40, '4-8h': 20, '8-24h': 10, '24h+': 5 },
      },
    ],
  })
  .annotate({ identifier: 'first_response_time_distribution' })

export type FirstResponseTimeDistribution = Schema.Schema.Type<
  typeof FirstResponseTimeDistributionSchema
>

export const InboxLabelMatrixSchema = Schema.Struct({
  inboxes: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ description: 'The inbox ID' })),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The inbox name' })),
      }),
    ).annotate({ description: 'List of inboxes included in the report' }),
  ),
  labels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ description: 'The label ID' })),
        title: Schema.optionalKey(Schema.String.annotate({ description: 'The label title' })),
      }),
    ).annotate({ description: 'List of labels included in the report' }),
  ),
  matrix: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number)).annotate({
      description:
        '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
    }),
  ),
})
  .annotate({
    description:
      'Inbox-label matrix report showing the count of conversations for each inbox-label combination.',
    jsonSchemaExamples: [
      {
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
    ],
  })
  .annotate({ identifier: 'inbox_label_matrix' })

export type InboxLabelMatrix = Schema.Schema.Type<typeof InboxLabelMatrixSchema>

export const OutgoingMessagesCountSchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The ID of the grouped entity (agent, team, inbox, or label).',
      }),
    ),
    name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the grouped entity.' }),
    ),
    outgoing_messages_count: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The total number of outgoing messages for this entity in the given time range.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Outgoing messages count report grouped by entity (agent, team, inbox, or label).',
    jsonSchemaExamples: [
      [
        { id: 1, name: 'Agent One', outgoing_messages_count: 42 },
        { id: 2, name: 'Agent Two', outgoing_messages_count: 18 },
      ],
    ],
  })
  .annotate({ identifier: 'outgoing_messages_count' })

export type OutgoingMessagesCount = Schema.Schema.Type<typeof OutgoingMessagesCountSchema>

export const InboxSummarySchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'The inbox ID' })),
    conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations created in the inbox during the date range',
      }),
    ),
    resolved_conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations resolved in the inbox during the date range',
      }),
    ),
    avg_resolution_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Average time (in seconds) to resolve conversations. Null if no data available.',
      }),
    ),
    avg_first_response_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) for the first response. Null if no data available.',
      }),
    ),
    avg_reply_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) between replies. Null if no data available.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Inbox summary report containing conversation statistics grouped by inbox.',
    jsonSchemaExamples: [
      [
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
    ],
  })
  .annotate({ identifier: 'inbox_summary' })

export type InboxSummary = Schema.Schema.Type<typeof InboxSummarySchema>

export const AgentSummarySchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'The agent (user) ID' })),
    conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations assigned to the agent during the date range',
      }),
    ),
    resolved_conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations resolved by the agent during the date range',
      }),
    ),
    avg_resolution_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Average time (in seconds) to resolve conversations. Null if no data available.',
      }),
    ),
    avg_first_response_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) for the first response. Null if no data available.',
      }),
    ),
    avg_reply_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) between replies. Null if no data available.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Agent summary report containing conversation statistics grouped by agent.',
    jsonSchemaExamples: [
      [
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
    ],
  })
  .annotate({ identifier: 'agent_summary' })

export type AgentSummary = Schema.Schema.Type<typeof AgentSummarySchema>

export const TeamSummarySchema = Schema.Array(
  Schema.Struct({
    id: Schema.optionalKey(Schema.Number.annotate({ description: 'The team ID' })),
    conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations assigned to the team during the date range',
      }),
    ),
    resolved_conversations_count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'Number of conversations resolved by the team during the date range',
      }),
    ),
    avg_resolution_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description:
          'Average time (in seconds) to resolve conversations. Null if no data available.',
      }),
    ),
    avg_first_response_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) for the first response. Null if no data available.',
      }),
    ),
    avg_reply_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number).annotate({
        description: 'Average time (in seconds) between replies. Null if no data available.',
      }),
    ),
  }),
)
  .annotate({
    description: 'Team summary report containing conversation statistics grouped by team.',
    jsonSchemaExamples: [
      [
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
    ],
  })
  .annotate({ identifier: 'team_summary' })

export type TeamSummary = Schema.Schema.Type<typeof TeamSummarySchema>

export const ContactDetailSchema = Schema.Struct({
  additional_attributes: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the contact' })),
      country: Schema.optionalKey(
        Schema.String.annotate({ description: 'Country of the contact' }),
      ),
      country_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Country code of the contact' }),
      ),
      created_at_ip: Schema.optionalKey(
        Schema.String.annotate({ description: 'IP address when the contact was created' }),
      ),
    }).annotate({
      description: 'The object containing additional attributes related to the contact',
    }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The custom attributes of the contact' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'The email address of the contact' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the contact' }),
  ),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The identifier of the contact' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the contact' })),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The phone number of the contact' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The thumbnail of the contact' }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the contact is blocked' }),
  ),
  type: Schema.optionalKey(
    Schema.Literal('contact').annotate({ description: 'The type of entity' }),
  ),
}).annotate({ identifier: 'contact_detail' })

export type ContactDetail = Schema.Schema.Type<typeof ContactDetailSchema>

export const MessageDetailedSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the message' })),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'The text content of the message' }),
  ),
  inbox_id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the inbox' })),
  conversation_id: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The ID of the conversation' }),
  ),
  message_type: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3]).annotate({
      description: 'The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)',
    }),
  ),
  content_type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({ description: 'The type of the message content' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['sent', 'delivered', 'read', 'failed']).annotate({
      description: 'The status of the message',
    }),
  ),
  content_attributes: Schema.optionalKey(
    Schema.Struct({
      in_reply_to: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'ID of the message this is replying to',
        }),
      ),
    }).annotate({ description: 'The content attributes for each content_type' }),
  ),
  echo_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The echo ID of the message, used for deduplication',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The timestamp when message was created',
    }),
  ),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'The flag which shows whether the message is private or not',
    }),
  ),
  source_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The source ID of the message' }),
  ),
  sender: Schema.optionalKey(ContactDetailSchema),
  attachments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.annotate({ description: 'The ID of the attachment' })),
        message_id: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The ID of the message' }),
        ),
        file_type: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({ description: 'The type of the attached file' }),
        ),
        account_id: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The ID of the account' }),
        ),
        data_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The URL of the attached file' }),
        ),
        thumb_url: Schema.optionalKey(
          Schema.String.annotate({ description: 'The thumbnail URL of the attached file' }),
        ),
        file_size: Schema.optionalKey(
          Schema.Number.annotate({ description: 'The size of the attached file in bytes' }),
        ),
      }),
    ).annotate({ description: 'The list of attachments associated with the message' }),
  ),
}).annotate({ identifier: 'message_detailed' })

export type MessageDetailed = Schema.Schema.Type<typeof MessageDetailedSchema>

export const ConversationMetaSchema = Schema.Struct({
  labels: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Labels associated with the conversation',
    }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({
      browser: Schema.optionalKey(
        Schema.Struct({
          device_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the device' }),
          ),
          browser_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the browser' }),
          ),
          platform_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'Name of the platform' }),
          ),
          browser_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Version of the browser' }),
          ),
          platform_version: Schema.optionalKey(
            Schema.String.annotate({ description: 'Version of the platform' }),
          ),
        }),
      ),
      referer: Schema.optionalKey(Schema.String.annotate({ description: 'Referrer URL' })),
      initiated_at: Schema.optionalKey(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timestamp when the conversation was initiated',
            }),
          ),
        }),
      ),
      browser_language: Schema.optionalKey(
        Schema.String.annotate({ description: 'Browser language setting' }),
      ),
      conversation_language: Schema.optionalKey(
        Schema.String.annotate({ description: 'Conversation language' }),
      ),
    }).annotate({ description: 'Additional attributes of the conversation' }),
  ),
  contact: Schema.optionalKey(ContactDetailSchema),
  assignee: Schema.optionalKey(
    Schema.NullOr(AgentSchema).annotate({ description: 'The agent assigned to the conversation' }),
  ),
  agent_last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the agent last saw the conversation',
    }),
  ),
  assignee_last_seen_at: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Timestamp when the assignee last saw the conversation',
    }),
  ),
}).annotate({ identifier: 'conversation_meta' })

export type ConversationMeta = Schema.Schema.Type<typeof ConversationMetaSchema>

export const ConversationMessagesSchema = Schema.Struct({
  meta: Schema.optionalKey(ConversationMetaSchema),
  payload: Schema.optionalKey(
    Schema.Array(MessageDetailedSchema).annotate({
      description: 'List of messages in the conversation',
    }),
  ),
}).annotate({ identifier: 'conversation_messages' })

export type ConversationMessages = Schema.Schema.Type<typeof ConversationMessagesSchema>

export const ContactMetaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of contacts' }),
  ),
  current_page: Schema.optionalKey(
    Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]).annotate({
      description: 'Current page number',
    }),
  ),
}).annotate({ identifier: 'contact_meta' })

export type ContactMeta = Schema.Schema.Type<typeof ContactMetaSchema>

export const ContactInboxSchema = Schema.Struct({
  source_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Source identifier for the contact inbox' }),
  ),
  inbox: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the inbox' }),
      ),
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL for the inbox avatar' }),
      ),
      channel_id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the channel' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the inbox' })),
      channel_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of channel' })),
      provider: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Provider of the inbox' }),
      ),
    }),
  ),
}).annotate({ identifier: 'contact_inbox' })

export type ContactInbox = Schema.Schema.Type<typeof ContactInboxSchema>

export const ContactListItemSchema = Schema.Struct({
  additional_attributes: Schema.optionalKey(
    Schema.Struct({
      city: Schema.optionalKey(Schema.String.annotate({ description: 'City of the contact' })),
      country: Schema.optionalKey(
        Schema.String.annotate({ description: 'Country of the contact' }),
      ),
      country_code: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ description: 'Country code of the contact' }),
      ),
      created_at_ip: Schema.optionalKey(
        Schema.String.annotate({ description: 'IP address when the contact was created' }),
      ),
    }).annotate({
      description: 'The object containing additional attributes related to the contact',
    }),
  ),
  availability_status: Schema.optionalKey(
    Schema.Literals(['online', 'offline']).annotate({
      description: 'Availability status of the contact',
    }),
  ),
  email: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The email address of the contact' }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The ID of the contact' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'The name of the contact' })),
  phone_number: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The phone number of the contact' }),
  ),
  blocked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the contact is blocked' }),
  ),
  identifier: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'The identifier of the contact' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The thumbnail of the contact' }),
  ),
  custom_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'The custom attributes of the contact' }),
  ),
  last_activity_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Timestamp of last activity',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when contact was created',
    }),
  ),
  contact_inboxes: Schema.optionalKey(
    Schema.Array(ContactInboxSchema).annotate({
      description: 'List of inboxes associated with this contact',
    }),
  ),
}).annotate({ identifier: 'contact_list_item' })

export type ContactListItem = Schema.Schema.Type<typeof ContactListItemSchema>

export const ContactsListResponseSchema = Schema.Struct({
  meta: Schema.optionalKey(ContactMetaSchema),
  payload: Schema.optionalKey(
    Schema.Array(ContactListItemSchema).annotate({ description: 'List of contacts' }),
  ),
}).annotate({ identifier: 'contacts_list_response' })

export type ContactsListResponse = Schema.Schema.Type<typeof ContactsListResponseSchema>

export const ContactShowResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(ContactListItemSchema),
}).annotate({ identifier: 'contact_show_response' })

export type ContactShowResponse = Schema.Schema.Type<typeof ContactShowResponseSchema>

export const ContactConversationMessageSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the message' }),
  ),
  content: Schema.optionalKey(Schema.String.annotate({ description: 'Content of the message' })),
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the account' }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the inbox' }),
  ),
  conversation_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the conversation' }),
  ),
  message_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Type of the message' }),
  ),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Timestamp when message was created',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'Formatted datetime when message was updated' }),
  ),
  private: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the message is private' }),
  ),
  status: Schema.optionalKey(Schema.String.annotate({ description: 'Status of the message' })),
  source_id: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Source ID of the message' }),
  ),
  content_type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the content' })),
  content_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Attributes of the content' }),
  ),
  sender_type: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Type of the sender' }),
  ),
  sender_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'ID of the sender',
    }),
  ),
  external_source_ids: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'External source IDs' }),
  ),
  additional_attributes: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Additional attributes of the message' }),
  ),
  processed_message_content: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Processed message content' }),
  ),
  sentiment: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Sentiment analysis of the message' }),
  ),
  conversation: Schema.optionalKey(
    Schema.Struct({
      assignee_id: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'ID of the assignee',
        }),
      ),
      unread_count: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Count of unread messages' }),
      ),
      last_activity_at: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Timestamp of last activity' }),
      ),
      contact_inbox: Schema.optionalKey(
        Schema.Struct({
          source_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Source ID of the contact inbox' }),
          ),
        }).annotate({ description: 'Contact inbox details' }),
      ),
    }).annotate({ description: 'Conversation details' }),
  ),
  sender: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'ID of the sender' }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the sender' })),
      available_name: Schema.optionalKey(
        Schema.String.annotate({ description: 'Available name of the sender' }),
      ),
      avatar_url: Schema.optionalKey(
        Schema.String.annotate({ description: "URL of the sender's avatar" }),
      ),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of the sender' })),
      availability_status: Schema.optionalKey(
        Schema.String.annotate({ description: 'Availability status of the sender' }),
      ),
      thumbnail: Schema.optionalKey(
        Schema.String.annotate({ description: 'Thumbnail URL of the sender' }),
      ),
    }).annotate({ description: 'Details of the sender' }),
  ),
}).annotate({ identifier: 'contact_conversation_message' })

export type ContactConversationMessage = Schema.Schema.Type<typeof ContactConversationMessageSchema>

export const ContactConversationsResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = ConversationSchema
        const M1 = Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              sender: Schema.optionalKey(
                Schema.Struct({
                  additional_attributes: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'The additional attributes of the sender',
                    }),
                  ),
                  availability_status: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The availability status of the sender',
                    }),
                  ),
                  email: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The email of the sender',
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'ID fo the sender' }),
                  ),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ description: 'The name of the sender' }),
                  ),
                  phone_number: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The phone number of the sender',
                    }),
                  ),
                  blocked: Schema.optionalKey(
                    Schema.Boolean.annotate({ description: 'Whether the sender is blocked' }),
                  ),
                  identifier: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'The identifier of the sender',
                    }),
                  ),
                  thumbnail: Schema.optionalKey(
                    Schema.NullOr(Schema.String).annotate({
                      description: 'Avatar URL of the contact',
                    }),
                  ),
                  custom_attributes: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'The custom attributes of the sender',
                    }),
                  ),
                  last_activity_at: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The last activity at of the sender' }),
                  ),
                  created_at: Schema.optionalKey(
                    Schema.Number.annotate({ description: 'The created at of the sender' }),
                  ),
                }),
              ),
              channel: Schema.optionalKey(Schema.String.annotate({ description: 'Channel Type' })),
              assignee: Schema.optionalKey(UserSchema),
              hmac_verified: Schema.optionalKey(
                Schema.Boolean.annotate({ description: 'Whether the hmac is verified' }),
              ),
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
      })(),
    ).annotate({ description: 'List of conversations for the contact' }),
  ),
}).annotate({ identifier: 'contact_conversations_response' })

export type ContactConversationsResponse = Schema.Schema.Type<
  typeof ContactConversationsResponseSchema
>

export const ContactableInboxesResponseSchema = Schema.Struct({
  payload: Schema.optionalKey(
    Schema.Array(ContactInboxSchema).annotate({
      description: 'List of contactable inboxes for the contact',
    }),
  ),
}).annotate({ identifier: 'contactable_inboxes_response' })

export type ContactableInboxesResponse = Schema.Schema.Type<typeof ContactableInboxesResponseSchema>

export const ReportingEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the reporting event' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the event (e.g., first_response, resolution, reply_time)',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Value of the metric in seconds' }),
  ),
  value_in_business_hours: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Value of the metric in seconds, calculated only for business hours',
    }),
  ),
  event_start_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the event started' }),
  ),
  event_end_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the event ended' }),
  ),
  account_id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the account' })),
  conversation_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'ID of the conversation' }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'ID of the inbox' }),
  ),
  user_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: 'ID of the user/agent' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the reporting event was created' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The timestamp when the reporting event was last updated' }),
  ),
}).annotate({ identifier: 'reporting_event' })

export type ReportingEvent = Schema.Schema.Type<typeof ReportingEventSchema>

export const ReportingEventMetaSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total number of reporting events',
    }),
  ),
  current_page: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Current page number' }),
  ),
  total_pages: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of pages' }),
  ),
}).annotate({ identifier: 'reporting_event_meta' })

export type ReportingEventMeta = Schema.Schema.Type<typeof ReportingEventMetaSchema>

export const ReportingEventsListResponseSchema = Schema.Struct({
  meta: Schema.optionalKey(ReportingEventMetaSchema),
  payload: Schema.optionalKey(
    Schema.Array(ReportingEventSchema).annotate({ description: 'List of reporting events' }),
  ),
}).annotate({ identifier: 'reporting_events_list_response' })

export type ReportingEventsListResponse = Schema.Schema.Type<
  typeof ReportingEventsListResponseSchema
>

export const CampaignSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Account-scoped campaign ID. Use this value in campaign API paths.',
    }),
  ),
  title: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.NullOr(Schema.String)),
  account_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  inbox: Schema.optionalKey(InboxSchema),
  sender: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'Sender details, or an empty object when no sender is assigned.',
    }),
  ),
  message: Schema.optionalKey(Schema.String),
  template_params: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
  campaign_status: Schema.optionalKey(Schema.Literals(['active', 'processing', 'completed'])),
  campaign_type: Schema.optionalKey(
    Schema.Literals(['ongoing', 'one_off']).annotate({
      description:
        'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
    }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  scheduled_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Scheduled time in Unix seconds. Only present for one-off campaigns.',
    }),
  ),
  started_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Start time in Unix seconds. Only present for one-off campaigns.',
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Completion time in Unix seconds. Only present for one-off campaigns.',
    }),
  ),
  audience: Schema.optionalKey(
    Schema.NullOr(
      Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    ).annotate({
      description: 'Audience for a one-off campaign. Only present for one-off campaigns.',
    }),
  ),
  trigger_rules: Schema.optionalKey(Schema.Unknown),
  trigger_only_during_business_hours: Schema.optionalKey(Schema.Boolean),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
}).annotate({ identifier: 'campaign' })

export type Campaign = Schema.Schema.Type<typeof CampaignSchema>

export const CampaignWhatsappTemplateParamsSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: "Name of the approved template in the selected inbox's message_templates.",
  }),
  language: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description: 'Language code matching that template in the selected inbox.',
    jsonSchemaExamples: ['en'],
  }),
  namespace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Template namespace, when present in the selected template.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({ description: 'Category of the selected template.' }),
  ),
  processed_params: Schema.optionalKey(
    Schema.Struct({
      body: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      header: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Text parameter values or media_url, media_type, and optional media_name for a media header.',
        }),
      ),
      footer: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      buttons: Schema.optionalKey(Schema.Array(Schema.Unknown)),
    }).annotate({
      description:
        "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
      jsonSchemaExamples: [{ body: { '1': '{{ contact.name }}' } }],
    }),
  ),
}).annotate({ identifier: 'campaign_whatsapp_template_params' })

export type CampaignWhatsappTemplateParams = Schema.Schema.Type<
  typeof CampaignWhatsappTemplateParamsSchema
>

export const CampaignFieldsSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign title.' })),
  description: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Internal description of the campaign.' }),
  ),
  inbox_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
    }),
  ),
  sender_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'ID of a user in this account to use as the campaign sender.',
    }),
  ),
  message: Schema.optionalKey(Schema.String.annotate({ description: 'Campaign message content.' })),
  enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
    }),
  ),
  scheduled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
      jsonSchemaExamples: ['2027-01-15T10:00:00Z'],
    }),
  ),
  audience: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        type: Schema.Literal('Label'),
        id: Schema.Number.check(Schema.isInt()).annotate({
          description: 'ID of a label in this account.',
        }),
      }),
    )
      .check(Schema.isMinLength(1))
      .annotate({
        description:
          'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
      }),
  ),
  trigger_rules: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
      jsonSchemaExamples: [{ url: 'https://example.com/pricing', time_on_page: 10 }],
    }),
  ),
  trigger_only_during_business_hours: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Restrict an ongoing website campaign to inbox business hours.',
    }),
  ),
  template_params: Schema.optionalKey(CampaignWhatsappTemplateParamsSchema),
}).annotate({ identifier: 'campaign_fields' })

export type CampaignFields = Schema.Schema.Type<typeof CampaignFieldsSchema>

export const CampaignCreatePayloadSchema = Schema.Struct({
  campaign: (() => {
    const M0 = CampaignFieldsSchema
    const M1 = Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => ['title', 'inbox_id', 'message'].every((key) => key in input)),
    )
    const M2 = Schema.Union([
      Schema.Struct({
        trigger_rules: Schema.Struct({
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      }).annotate({
        description: 'For a Website inbox, supply URL trigger rules. An audience is not required.',
      }),
      Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
        .check(Schema.makeFilter((input) => ['audience'].every((key) => key in input)))
        .annotate({
          description: 'For an SMS or Twilio SMS inbox, supply at least one audience label.',
        }),
      Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
        .check(
          Schema.makeFilter((input) =>
            ['audience', 'template_params'].every((key) => key in input),
          ),
        )
        .annotate({
          description:
            'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
        }),
    ])
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
            Schema.decodeUnknownEffect(M2)(input),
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
      'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
  }),
}).annotate({ identifier: 'campaign_create_payload' })

export type CampaignCreatePayload = Schema.Schema.Type<typeof CampaignCreatePayloadSchema>

export const CampaignUpdatePayloadSchema = Schema.Struct({
  campaign: CampaignFieldsSchema,
}).annotate({ identifier: 'campaign_update_payload' })

export type CampaignUpdatePayload = Schema.Schema.Type<typeof CampaignUpdatePayloadSchema>

export const AccountIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const AgentBotIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const TeamIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const InboxIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const HookIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const SourceIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ContactSortParamParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'name',
      'email',
      'phone_number',
      'last_activity_at',
      '-name',
      '-email',
      '-phone_number',
      '-last_activity_at',
    ]),
  ),
)
export const ConversationSortParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'last_activity_at_asc',
      'last_activity_at_desc',
      'last_message_at_desc',
      'last_message_at_asc',
      'created_at_asc',
      'created_at_desc',
      'priority_asc',
      'priority_desc',
      'waiting_since_asc',
      'waiting_since_desc',
      'priority_desc_created_at_asc',
      'unread',
    ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('last_activity_at_desc'))),
  ),
)
export const ConversationIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ConversationUuidParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const CustomFilterIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const WebhookIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const MessageIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const PageParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt())
      .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
  ),
)
export const PlatformUserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
)
export const ReportTypeParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literals(['account', 'agent', 'inbox', 'label', 'team'])),
)
export const ReportMetricParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.Literals([
      'conversations_count',
      'incoming_messages_count',
      'outgoing_messages_count',
      'avg_first_response_time',
      'avg_resolution_time',
      'resolutions_count',
    ]),
  ),
)
export const PublicInboxIdentifierParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PublicContactIdentifierParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String),
)
export const PublicIdentifierHashParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PortalSlugParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const UserBearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Authenticate with `Authorization: Bearer <token>` using a user API token from **Profile Settings**. Available in Chatwoot `v4.19.0` and later.',
}
export const AgentBotBearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Authenticate with `Authorization: Bearer <token>` using an agent bot token from **Settings → Agent Bots**. Available in Chatwoot `v4.19.0` and later.',
}
export const PlatformAppBearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description:
    'Authenticate with `Authorization: Bearer <token>` using a platform app token from **Super Admin**. Available in Chatwoot `v4.19.0` and later.',
}
export const UserApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api_access_token',
  description:
    'Find your API token in **Profile Settings**. The `api_access_token` header remains supported, but will be deprecated in a future release. For new integrations, use Bearer authentication.',
}
export const AgentBotApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api_access_token',
  description:
    'Find your agent bot token in **Settings → Agent Bots**. For new integrations, use Bearer authentication in Chatwoot `v4.19.0` and later. Agent bot tokens can access only bot-permitted APIs.',
}
export const PlatformAppApiKeySecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'api_access_token',
  description:
    'Create a platform app in **Super Admin** to get its token. For new integrations, use Bearer authentication in Chatwoot `v4.19.0` and later. Platform app tokens can provision agent bots, accounts, users, and roles.',
}
