import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RequestErrorSchema = type({
  'field?': 'string',
  'message?': 'string',
  'code?': 'string',
})

export type RequestError = typeof RequestErrorSchema.infer

export const BadRequestErrorSchema = type({
  'description?': 'string',
  'errors?': type(RequestErrorSchema).array(),
})

export type BadRequestError = typeof BadRequestErrorSchema.infer

export const GenericIdSchema = type({ 'id?': 'number' })

export type GenericId = typeof GenericIdSchema.infer

export const CannedResponseSchema = type({
  'id?': type('number.integer').describe('ID of the canned response'),
  'account_id?': type('number.integer').describe('Account Id'),
  'short_code?': type('string').describe('Short Code for quick access of the canned response'),
  'content?': type('string').describe('Message content for canned response'),
  'created_at?': type('string').describe('The date and time when the canned response was created'),
  'updated_at?': type('string').describe('The date and time when the canned response was updated'),
})

export type CannedResponse = typeof CannedResponseSchema.infer

export const CustomAttributeSchema = type({
  'id?': type('number.integer').describe('Identifier'),
  'attribute_display_name?': type('string').describe('Attribute display name'),
  'attribute_display_type?': type('string').describe(
    'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
  ),
  'attribute_description?': type('string').describe('Attribute description'),
  'attribute_key?': type('string').describe('Attribute unique key value'),
  'regex_pattern?': type('string').describe('Regex pattern'),
  'regex_cue?': type('string').describe('Regex cue'),
  'attribute_values?': type('string').describe('Attribute values'),
  'attribute_model?': type('string').describe(
    'Attribute type(conversation_attribute/contact_attribute)',
  ),
  'default_value?': type('string').describe('Attribute default value'),
  'created_at?': type('string').describe('The date and time when the custom attribute was created'),
  'updated_at?': type('string').describe('The date and time when the custom attribute was updated'),
})

export type CustomAttribute = typeof CustomAttributeSchema.infer

export const AutomationRuleItemSchema = type({
  'id?': type('number.integer').describe('The ID of the automation rule'),
  'account_id?': type('number.integer').describe('Account Id'),
  'name?': type('string').describe('The name of the rule'),
  'description?': type('string').describe('Description to give more context about the rule'),
  'event_name?': type(
    "'conversation_created' | 'conversation_updated' | 'message_created'",
  ).describe(
    'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
  ),
  'conditions?': type(
    type({
      'values?': 'string[]',
      'attribute_key?': 'string',
      'query_operator?': 'string',
      'filter_operator?': 'string',
    }),
  )
    .array()
    .describe('Array of conditions on which conversation/message filter would work'),
  'actions?': type(type({ 'action_name?': 'string', 'action_params?': 'string[]' }))
    .array()
    .describe('Array of actions which we perform when condition matches'),
  'created_on?': type('number.integer').describe('The timestamp when the rule was created'),
  'active?': type('boolean').describe('Enable/disable automation rule'),
})

export type AutomationRuleItem = typeof AutomationRuleItemSchema.infer

export const AutomationRuleSchema = type({
  'payload?': type(
    type(AutomationRuleItemSchema)
      .array()
      .describe('Array of automation rules (for listing endpoint)'),
  )
    .or(
      AutomationRuleItemSchema.describe(
        'Single automation rule (for show/create/update endpoints)',
      ),
    )
    .describe('Response payload that contains automation rule(s)'),
})

export type AutomationRule = typeof AutomationRuleSchema.infer

export const PortalConfigSchema = type({
  'allowed_locales?': type(
    type({
      'code?': type('string').describe('The language code'),
      'articles_count?': type('number.integer').describe('Number of articles in this locale'),
      'categories_count?': type('number.integer').describe('Number of categories in this locale'),
    }),
  )
    .array()
    .describe('List of allowed locales for the portal'),
}).describe('Configuration settings for the portal')

export type PortalConfig = typeof PortalConfigSchema.infer

export const InboxSchema = type({
  'id?': type('number').describe('ID of the inbox'),
  'name?': type('string').describe('The name of the inbox'),
  'website_url?': type('string | null').describe('Website URL'),
  'page_id?': type('string | null').describe('Facebook Page ID associated with the inbox'),
  'instagram_id?': type('string | null').describe('Instagram account ID associated with the inbox'),
  'business_id?': type('string | null').describe('TikTok business ID associated with the inbox'),
  'provider_name?': type('string | null').describe(
    'Provider username or page name associated with the social inbox',
  ),
  'profile_id?': type('string | null').describe('X profile ID associated with the inbox'),
  'line_channel_id?': type('string | null').describe('LINE channel ID associated with the inbox'),
  'email?': type('string | null').describe('Email address associated with the inbox'),
  'bot_name?': type('string | null').describe('Telegram bot name associated with the inbox'),
  'inbox_identifier?': type('string | null').describe(
    'Public identifier associated with an API inbox',
  ),
  'channel_type?': type('string').describe('The type of the inbox'),
  'avatar_url?': type('string').describe('The avatar image of the inbox'),
  'widget_color?': type('string | null').describe(
    'Widget Color used for customization of the widget',
  ),
  'website_token?': type('string | null').describe('Website Token'),
  'enable_auto_assignment?': type('boolean').describe(
    'The flag which shows whether Auto Assignment is enabled or not',
  ),
  'web_widget_script?': type('string | null').describe('Script used to load the website widget'),
  'welcome_title?': type('string | null').describe('Welcome title to be displayed on the widget'),
  'welcome_tagline?': type('string | null').describe(
    'Welcome tagline to be displayed on the widget',
  ),
  'greeting_enabled?': type('boolean').describe('The flag which shows whether greeting is enabled'),
  'greeting_message?': type('string | null').describe(
    'A greeting message when the user starts the conversation',
  ),
  'channel_id?': type('number').describe('ID of the channel this inbox belongs to'),
  'working_hours_enabled?': type('boolean').describe(
    'The flag which shows whether working hours feature is enabled',
  ),
  'enable_email_collect?': type('boolean').describe(
    'The flag to enable collecting email from contacts',
  ),
  'csat_survey_enabled?': type('boolean').describe('The flag to enable CSAT survey'),
  'auto_assignment_config?': type({}).describe('Configuration settings for auto assignment'),
  'out_of_office_message?': type('string | null').describe(
    'Message to show when agents are out of office',
  ),
  'working_hours?': type(
    type({
      'day_of_week?': type('number').describe('Day of the week (0-6, where 0 is Sunday)'),
      'closed_all_day?': type('boolean').describe('Whether the inbox is closed for the entire day'),
      'open_hour?': type('number | null').describe('Hour when inbox opens (0-23)'),
      'open_minutes?': type('number | null').describe(
        'Minutes of the hour when inbox opens (0-59)',
      ),
      'close_hour?': type('number | null').describe('Hour when inbox closes (0-23)'),
      'close_minutes?': type('number | null').describe(
        'Minutes of the hour when inbox closes (0-59)',
      ),
      'open_all_day?': type('boolean').describe('Whether the inbox is open for the entire day'),
    }),
  )
    .array()
    .describe('Configuration for working hours of the inbox'),
  'timezone?': type('string').describe('Timezone configuration for the inbox'),
  'callback_webhook_url?': type('string | null').describe('Webhook URL for callbacks'),
  'allow_messages_after_resolved?': type('boolean').describe(
    'Whether to allow messages after a conversation is resolved',
  ),
  'lock_to_single_conversation?': type('boolean').describe(
    'Whether to lock a contact to a single conversation',
  ),
  'sender_name_type?': type('string').describe('Type of sender name to display (e.g., friendly)'),
  'business_name?': type('string | null').describe('Business name associated with the inbox'),
  'branded_email_layout?': type('string | null').describe(
    'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
  ),
  'hmac_mandatory?': type('boolean | null').describe('Whether HMAC verification is mandatory'),
  'selected_feature_flags?': type('string[] | null').describe(
    'Selected feature flags for the inbox',
  ),
  'reply_time?': type('string | null').describe('Expected reply time'),
  'messaging_service_sid?': type('string | null').describe(
    'Messaging service SID for SMS providers',
  ),
  'phone_number?': type('string | null').describe('Phone number associated with the inbox'),
  'medium?': type('string').describe('Medium of communication (e.g., sms, email)'),
  'provider?': type('string | null').describe('Provider of the channel'),
})

export type Inbox = typeof InboxSchema.infer

export const PortalLogoSchema = type({
  'id?': type('number.integer').describe('ID of the logo file'),
  'portal_id?': type('number.integer').describe('ID of the portal this logo belongs to'),
  'file_type?': type('string').describe('MIME type of the file'),
  'account_id?': type('number.integer').describe('ID of the account'),
  'file_url?': type('string').describe('URL to access the logo file'),
  'blob_id?': type('number.integer').describe('ID of the blob'),
  'filename?': type('string').describe('Name of the file'),
})

export type PortalLogo = typeof PortalLogoSchema.infer

export const PortalMetaSchema = type({
  'all_articles_count?': type('number.integer').describe('Total number of articles'),
  'archived_articles_count?': type('number.integer | null').describe('Number of archived articles'),
  'published_count?': type('number.integer | null').describe('Number of published articles'),
  'draft_articles_count?': type('number.integer | null').describe('Number of draft articles'),
  'categories_count?': type('number.integer').describe('Number of categories'),
  'default_locale?': type('string').describe('Default locale for the portal'),
})

export type PortalMeta = typeof PortalMetaSchema.infer

export const PortalItemSchema = type({
  'id?': type('number.integer').describe('The ID of the portal'),
  'archived?': type('boolean').describe('Whether the portal is archived'),
  'color?': type('string').describe('The color code for the portal'),
  'config?': PortalConfigSchema,
  'custom_domain?': type('string').describe('Custom domain for the portal'),
  'header_text?': type('string').describe('The header text for the portal'),
  'homepage_link?': type('string').describe('Homepage link for the portal'),
  'name?': type('string').describe('Name of the portal'),
  'slug?': type('string').describe('URL slug for the portal'),
  'page_title?': type('string').describe('Page title for the portal'),
  'account_id?': type('number.integer').describe('ID of the account the portal belongs to'),
  'inbox?': InboxSchema,
  'logo?': PortalLogoSchema,
  'meta?': PortalMetaSchema,
})

export type PortalItem = typeof PortalItemSchema.infer

export const PortalSchema = type({ 'payload?': type(PortalItemSchema).array() })

export type Portal = typeof PortalSchema.infer

export const PortalSingleSchema = type({ 'payload?': PortalItemSchema })

export type PortalSingle = typeof PortalSingleSchema.infer

export const CategorySchema = type({
  'id?': 'number.integer',
  'description?': type('string').describe('The text content.'),
  'locale?': 'string',
  'name?': 'string',
  'slug?': 'string',
  'position?': 'number.integer',
  'portal_id?': 'number.integer',
  'account_id?': 'number.integer',
  'associated_category_id?': type('number.integer').describe(
    'To associate similar categories to each other, e.g same category of product documentation in different languages',
  ),
  'parent_category_id?': type('number.integer').describe(
    'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
  ),
})

export type Category = typeof CategorySchema.infer

export const ArticleSchema = type({
  'id?': 'number.integer',
  'content?': type('string').describe('The text content.'),
  'meta?': type({}),
  'position?': 'number.integer',
  'status?': "'draft' | 'published' | 'archived'",
  'title?': 'string',
  'slug?': 'string',
  'views?': 'number.integer',
  'portal_id?': 'number.integer',
  'account_id?': 'number.integer',
  'author_id?': 'number.integer',
  'category_id?': 'number.integer',
  'folder_id?': 'number.integer',
  'associated_article_id?': type('number.integer').describe(
    'To associate similar articles to each other, e.g to provide the link for the reference.',
  ),
})

export type Article = typeof ArticleSchema.infer

export const InboxContactSchema = type({
  'id?': type('number').describe('ID of the inbox'),
  'avatar_url?': type('string').describe('The avatar image of the inbox'),
  'channel_id?': type('number').describe('The ID of the channel'),
  'name?': type('string').describe('The name of the inbox'),
  'channel_type?': type('string').describe('The type of the inbox'),
  'provider?': type('string').describe('The provider of the inbox'),
})

export type InboxContact = typeof InboxContactSchema.infer

export const ContactInboxesSchema = type({
  'source_id?': type('string').describe('Contact Inbox Source Id'),
  'inbox?': InboxContactSchema,
})

export type ContactInboxes = typeof ContactInboxesSchema.infer

export const ContactSchema = type({
  'payload?': type(
    type({
      'additional_attributes?': type({}).describe(
        'The object containing additional attributes related to the contact',
      ),
      'availability_status?': type('string').describe('The availability status of the contact'),
      'email?': type('string').describe('The email address of the contact'),
      'id?': type('number.integer').describe('The ID of the contact'),
      'name?': type('string').describe('The name of the contact'),
      'phone_number?': type('string').describe('The phone number of the contact'),
      'blocked?': type('boolean').describe('Whether the contact is blocked'),
      'identifier?': type('string').describe('The identifier of the contact'),
      'thumbnail?': type('string').describe('The thumbnail of the contact'),
      'custom_attributes?': type({}).describe('The custom attributes of the contact'),
      'last_activity_at?': type('number.integer').describe('The last activity at of the contact'),
      'created_at?': type('number.integer').describe('The created at of the contact'),
      'contact_inboxes?': type(ContactInboxesSchema).array(),
    }),
  ).array(),
})

export type Contact = typeof ContactSchema.infer

export const MessageSchema = type({
  'id?': type('number').describe('The ID of the message'),
  'content?': type('string').describe('The text content of the message'),
  'account_id?': type('number').describe('The ID of the account'),
  'inbox_id?': type('number').describe('The ID of the inbox'),
  'conversation_id?': type('number').describe('The ID of the conversation'),
  'message_type?': type('0 | 1 | 2 | 3').describe('The type of the message'),
  'created_at?': type('number.integer').describe('The time at which message was created'),
  'updated_at?': type('number.integer | string').describe('The time at which message was updated'),
  'private?': type('boolean').describe(
    'The flags which shows whether the message is private or not',
  ),
  'status?': type("'sent' | 'delivered' | 'read' | 'failed' | null").describe(
    'The status of the message',
  ),
  'source_id?': type('string | null').describe('The source ID of the message'),
  'content_type?': type(
    "'text' | 'input_text' | 'input_textarea' | 'input_email' | 'input_select' | 'cards' | 'form' | 'article' | 'incoming_email' | 'input_csat' | 'integrations' | 'sticker' | 'voice_call'",
  )
    .or('null')
    .describe('The type of the template message'),
  'content_attributes?': type({}).describe('The content attributes for each content_type'),
  'sender_type?': type("'Contact' | 'User' | 'AgentBot' | 'Captain::Assistant' | null").describe(
    'The type of the sender',
  ),
  'sender_id?': type('number | null').describe('The ID of the sender'),
  'external_source_ids?': type({}).describe('The external source IDs of the message'),
  'additional_attributes?': type({}).describe('The additional attributes of the message'),
  'processed_message_content?': type('string | null').describe('The processed message content'),
  'sentiment?': type(type({})).or('null').describe('The sentiment of the message'),
  'conversation?': type(type({})).or('null').describe('The conversation object'),
  'attachment?': type(type({})).or('null').describe('The file object attached to the image'),
  'sender?': type({}).describe('User/Agent/AgentBot object'),
})

export type Message = typeof MessageSchema.infer

export const ConversationSchema = type({
  'id?': type('number').describe('ID of the conversation'),
  'messages?': type(MessageSchema).array(),
  'account_id?': type('number').describe('Account Id'),
  'uuid?': type('string').describe('UUID of the conversation'),
  'additional_attributes?': type({}).describe(
    'The object containing additional attributes related to the conversation',
  ),
  'agent_last_seen_at?': type('number').describe('The last activity at of the agent'),
  'assignee_last_seen_at?': type('number').describe('The last activity at of the assignee'),
  'can_reply?': type('boolean').describe('Whether the conversation can be replied to'),
  'contact_last_seen_at?': type('number').describe('The last activity at of the contact'),
  'custom_attributes?': type({}).describe(
    'The object to save custom attributes for conversation, accepts custom attributes key and value',
  ),
  'inbox_id?': type('number').describe('ID of the inbox'),
  'labels?': type('string[]').describe('The labels of the conversation'),
  'muted?': type('boolean').describe('Whether the conversation is muted'),
  'snoozed_until?': type('number | null').describe(
    'The time at which the conversation will be unmuted',
  ),
  'status?': type("'open' | 'resolved' | 'pending'").describe('The status of the conversation'),
  'created_at?': type('number').describe('The time at which conversation was created'),
  'updated_at?': type('number').describe('The time at which conversation was updated'),
  'timestamp?': type('number').describe('The time at which conversation was created'),
  'first_reply_created_at?': type('number | null').describe(
    'The time at which the first reply was created',
  ),
  'unread_count?': type('number').describe('The number of unread messages'),
  'last_non_activity_message?': type(MessageSchema)
    .or('null')
    .describe('The last non activity message'),
  'last_message_at?': type('number | null').describe(
    'Unix timestamp of the most recent public, non-activity message.',
  ),
  'last_activity_at?': type('number').describe('The last activity at of the conversation'),
  'priority?': type('string | null').describe('The priority of the conversation'),
  'waiting_since?': type('number | null').describe(
    'The time at which the conversation was waiting',
  ),
  'sla_policy_id?': type('number | null').describe('The ID of the SLA policy'),
  'applied_sla?': type({}).describe('The applied SLA'),
  'sla_events?': type(type({}).describe('SLA event objects')).array(),
})

export type Conversation = typeof ConversationSchema.infer

export const UserSchema = type({
  'id?': 'number',
  'access_token?': 'string',
  'account_id?': 'number',
  'available_name?': 'string',
  'avatar_url?': 'string',
  'confirmed?': 'boolean',
  'display_name?': 'string | null',
  'message_signature?': 'string | null',
  'email?': 'string',
  'hmac_identifier?': 'string',
  'inviter_id?': 'number | null',
  'name?': 'string',
  'provider?': 'string',
  'pubsub_token?': 'string',
  'role?': "'agent' | 'administrator'",
  'ui_settings?': type({}),
  'uid?': 'string',
  'type?': 'string | null',
  'custom_attributes?': type({}).describe(
    'Available for users who are created through platform APIs and has custom attributes associated.',
  ),
  'accounts?': type(
    type({
      'id?': 'number',
      'name?': 'string',
      'status?': 'string',
      'active_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'role?': "'administrator' | 'agent'",
      'permissions?': 'string[]',
      'availability?': 'string',
      'availability_status?': 'string',
      'auto_offline?': 'boolean',
      'custom_role_id?': 'number | null',
      'custom_role?': type(type({})).or('null'),
    }),
  ).array(),
})

export type User = typeof UserSchema.infer

export const AgentSchema = type({
  'id?': 'number.integer',
  'account_id?': 'number.integer',
  'availability_status?': type("'online' | 'busy' | 'offline'").describe(
    "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
  ),
  'auto_offline?': type('boolean').describe(
    'Whether the agent is automatically marked offline when they are away.',
  ),
  'confirmed?': type('boolean').describe('Whether the agent has confirmed their email address.'),
  'email?': type('string').describe('The email of the agent'),
  'available_name?': type('string').describe('The available name of the agent'),
  'name?': type('string').describe('The name of the agent'),
  'role?': type("'agent' | 'administrator'").describe('The role of the agent'),
  'thumbnail?': type('string').describe('The thumbnail of the agent'),
  'custom_role_id?': type('number.integer | null').describe('The custom role id of the agent'),
})

export type Agent = typeof AgentSchema.infer

export const BrandedEmailLayoutSchema = type({
  'branded_email_layout?': type('string | null').describe(
    'Account-scoped Liquid HTML layout for branded email replies.',
  ),
})

export type BrandedEmailLayout = typeof BrandedEmailLayoutSchema.infer

export const AgentBotSchema = type({
  'id?': type('number').describe('ID of the agent bot'),
  'name?': type('string').describe('The name of the agent bot'),
  'description?': type('string').describe('The description about the agent bot'),
  'thumbnail?': type('string').describe('The thumbnail of the agent bot'),
  'outgoing_url?': type('string').describe('The webhook URL for the bot'),
  'bot_type?': type('string').describe('The type of the bot'),
  'bot_config?': type({}).describe('The configuration of the bot'),
  'account_id?': type('number').describe("Account ID if it's an account specific bot"),
  'access_token?': type('string').describe('The access token for the bot'),
  'system_bot?': type('boolean').describe('Whether the bot is a system bot'),
})

export type AgentBot = typeof AgentBotSchema.infer

export const ContactableInboxesSchema = type({
  'source_id?': type('string').describe('Contact Inbox Source Id'),
  'inbox?': InboxSchema,
})

export type ContactableInboxes = typeof ContactableInboxesSchema.infer

export const CustomFilterSchema = type({
  'id?': type('number').describe('The ID of the custom filter'),
  'name?': type('string').describe('The name of the custom filter'),
  'type?': type("'conversation' | 'contact' | 'report'").describe(
    'The description about the custom filter',
  ),
  'query?': type({}).describe('A query that needs to be saved as a custom filter'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the custom filter was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time at which the custom filter was updated'),
})

export type CustomFilter = typeof CustomFilterSchema.infer

export const WebhookSchema = type({
  'id?': type('number').describe('The ID of the webhook'),
  'url?': type('string').describe('The url to which the events will be send'),
  'name?': type('string').describe('The name of the webhook'),
  'subscriptions?': type(
    "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'contact_created' | 'contact_updated' | 'message_created' | 'message_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
  )
    .array()
    .describe('The list of subscribed events'),
  'secret?': type('string | null').describe(
    'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
  ),
  'account_id?': type('number').describe(
    'The id of the account which the webhook object belongs to',
  ),
})

export type Webhook = typeof WebhookSchema.infer

export const AccountSchema = type({
  'id?': type('number').describe('Account ID'),
  'name?': type('string').describe('Name of the account'),
  'role?': type("'administrator' | 'agent'").describe('The user role in the account'),
})

export type Account = typeof AccountSchema.infer

export const AccountDetailSchema = type({
  'id?': type('number').describe('Account ID'),
  'name?': type('string').describe('Name of the account'),
  'locale?': type('string').describe('The locale of the account'),
  'domain?': type('string').describe('The domain of the account'),
  'support_email?': type('string').describe('The support email of the account'),
  'status?': type('string').describe('The status of the account'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The creation date of the account'),
  'cache_keys?': type({}).describe('Cache keys for the account'),
  'features?': type({}).describe('Enabled features for the account'),
  'settings?': type({
    'auto_resolve_after?': type('number').describe(
      'Auto resolve conversations after specified minutes',
    ),
    'auto_resolve_message?': type('string').describe('Message to send when auto resolving'),
    'auto_resolve_ignore_waiting?': type('boolean').describe(
      'Whether to ignore waiting conversations for auto resolve',
    ),
  }).describe('Account settings'),
  'custom_attributes?': type({
    'plan_name?': type('string | null').describe('Subscription plan name'),
    'subscribed_quantity?': type('number | null').describe('Subscribed quantity'),
    'subscription_status?': type('string | null').describe('Subscription status'),
    'subscription_ends_on?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    )
      .or('null')
      .describe('Subscription end date'),
    'industry?': type('string').describe('Industry type'),
    'company_size?': type('string').describe('Company size'),
    'timezone?': type('string').describe('Account timezone'),
    'logo?': type('string').describe('Account logo URL'),
    'onboarding_step?': type('string').describe('Current onboarding step'),
    'marked_for_deletion_at?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('When account was marked for deletion'),
    'marked_for_deletion_reason?': type('string').describe('Reason for account deletion'),
  }).describe('Custom attributes of the account'),
})

export type AccountDetail = typeof AccountDetailSchema.infer

export const AccountShowResponseSchema = type(AccountDetailSchema).and(
  type({
    'latest_chatwoot_version?': type('string | null').describe(
      'Latest version of Chatwoot available',
    ),
    'subscribed_features?': type('string[]').describe(
      'List of subscribed enterprise features (if enterprise edition is enabled)',
    ),
  }),
)

export type AccountShowResponse = typeof AccountShowResponseSchema.infer

export const AccountUserSchema = type(
  type({
    'account_id?': type('number.integer').describe('The ID of the account'),
    'user_id?': type('number.integer').describe('The ID of the user'),
    'role?': type('string').describe('whether user is an administrator or agent'),
  }),
)
  .array()
  .describe('Array of account users')

export type AccountUser = typeof AccountUserSchema.infer

export const PlatformAccountSchema = type({
  'id?': type('number').describe('Account ID'),
  'name?': type('string').describe('Name of the account'),
})

export type PlatformAccount = typeof PlatformAccountSchema.infer

export const TeamSchema = type({
  'id?': type('number').describe('The ID of the team'),
  'name?': type('string').describe('The name of the team'),
  'description?': type('string | null').describe('The description about the team'),
  'allow_auto_assign?': type('boolean').describe(
    'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
  ),
  'icon?': type('string').describe('An emoji or icon shown next to the team'),
  'icon_color?': type('string').describe('The color used for the team icon'),
  'account_id?': type('number').describe('The ID of the account with the team is a part of'),
  'is_member?': type('boolean').describe(
    'This field shows whether the current user is a part of the team',
  ),
})

export type Team = typeof TeamSchema.infer

export const LabelSchema = type({
  'id?': type('number').describe('The ID of the label'),
  'title?': type('string').describe('The title of the label'),
  'description?': type('string').describe('The description of the label'),
  'color?': type('string').describe('Hex color code for the label'),
  'show_on_sidebar?': type('boolean').describe('Whether the label should appear in the sidebar'),
})

export type Label = typeof LabelSchema.infer

export const IntegrationsAppSchema = type({
  'id?': type('string').describe('The ID of the integration'),
  'name?': type('string').describe('The name of the integration'),
  'description?': type('string').describe('The description about the team'),
  'hook_type?': type('string').describe(
    'Whether the integration is an account or inbox integration',
  ),
  'enabled?': type('boolean').describe('Whether the integration is enabled for the account'),
  'allow_multiple_hooks?': type('boolean').describe(
    'Whether multiple hooks can be created for the integration',
  ),
  'hooks?': type(type({})).array().describe('If there are any hooks created for this integration'),
})

export type IntegrationsApp = typeof IntegrationsAppSchema.infer

export const IntegrationsHookSchema = type({
  'id?': type('string').describe('The ID of the integration hook'),
  'app_id?': type('string').describe('The ID of the integration app'),
  'inbox_id?': type('string').describe('Inbox ID if its an Inbox integration'),
  'account_id?': type('string').describe('Account ID of the integration'),
  'status?': type('boolean').describe('Whether the integration hook is enabled for the account'),
  'hook_type?': type('boolean').describe('Whether its an account or inbox integration hook'),
  'settings?': type({}).describe('The associated settings for the integration'),
})

export type IntegrationsHook = typeof IntegrationsHookSchema.infer

export const AuditLogSchema = type({
  'id?': type('number.integer').describe('Unique identifier for the audit log entry'),
  'auditable_id?': type('number.integer').describe('The ID of the audited object'),
  'auditable_type?': type('string').describe(
    'The type of the audited object (e.g., Conversation, Contact, User)',
  ),
  'auditable?': type(type({}))
    .or('null')
    .describe(
      'The audited object data. Null for message deletion entries, which are served without the message payload.',
    ),
  'associated_id?': type('number.integer').describe(
    'The ID of the associated object (typically the account ID)',
  ),
  'associated_type?': type('string').describe('The type of the associated object'),
  'user_id?': type('number.integer').describe('The ID of the user who performed the action'),
  'user_type?': type('string').describe('The type of user who performed the action'),
  'username?': type('string').describe('The email/username of the user who performed the action'),
  'action?': type("'create' | 'update' | 'destroy'").describe('The action performed on the object'),
  'audited_changes?': type({}).describe(
    'JSON object containing the changes made to the audited object',
  ),
  'version?': type('number.integer').describe('Version number of the audit log entry'),
  'comment?': type('string | null').describe(
    'Optional comment associated with the audit log entry',
  ),
  'request_uuid?': type('string').describe(
    'UUID to identify the request that generated this audit log',
  ),
  'created_at?': type('number.integer').describe(
    'Unix timestamp when the audit log entry was created',
  ),
  'remote_address?': type('string | null').describe(
    'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
  ),
  'location?': type('string | null').describe(
    'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
  ),
})

export type AuditLog = typeof AuditLogSchema.infer

export const PublicContactSchema = type({
  'id?': type('number.integer').describe('Id of the contact'),
  'source_id?': type('string').describe('The session identifier of the contact'),
  'name?': type('string | null').describe('Name of the contact when available'),
  'email?': type('string | null').describe('Email of the contact'),
  'phone_number?': type('string | null').describe('Phone number of the contact'),
  'pubsub_token?': type('string').describe('The token to be used to connect to chatwoot websocket'),
})

export type PublicContact = typeof PublicContactSchema.infer

export const PublicContactRecordSchema = type({
  'id?': type('number.integer').describe('Id of the contact'),
  'name?': type('string | null').describe('Name of the contact when available'),
  'email?': type('string | null').describe('Email of the contact'),
  'phone_number?': type('string | null').describe('Phone number of the contact'),
  'identifier?': type('string | null').describe('Identifier of the contact'),
  'blocked?': type('boolean').describe('Whether the contact is blocked'),
  'additional_attributes?': type(type({}))
    .or('null')
    .describe('Additional attributes of the contact when present'),
  'custom_attributes?': type(type({}))
    .or('null')
    .describe('Custom attributes of the contact when present'),
  'contact_type?': type('string | null').describe('Contact type of the contact when available'),
  'country_code?': type('string | null').describe('Country code of the contact'),
  'last_activity_at?': type('string | null').describe(
    'Last activity timestamp of the contact in ISO 8601 format',
  ),
  'created_at?': type('string | null').describe(
    'Created timestamp of the contact in ISO 8601 format',
  ),
  'updated_at?': type('string | null').describe(
    'Updated timestamp of the contact in ISO 8601 format',
  ),
  'last_name?': type('string | null').describe('Last name of the contact'),
  'middle_name?': type('string | null').describe('Middle name of the contact'),
  'location?': type('string | null').describe('Location of the contact'),
  'account_id?': type('number.integer').describe('Account id of the contact'),
  'company_id?': type('number.integer | null').describe('Company id of the contact'),
  'label_list?': type('string[]').describe('Labels applied to the contact'),
  '+': 'delete',
}).describe(
  'Full serialized contact record returned when the public API renders a Contact model directly.',
)

export type PublicContactRecord = typeof PublicContactRecordSchema.infer

export const PublicMessageAttachmentSchema = type({
  'id?': type('number.integer').describe('Id of the attachment'),
  'message_id?': type('number.integer').describe('Id of the parent message'),
  'file_type?': type(
    "'image' | 'audio' | 'video' | 'file' | 'location' | 'fallback' | 'share' | 'story_mention' | 'contact' | 'ig_reel' | 'ig_post' | 'ig_story' | 'embed'",
  ).describe('Type of the attached file'),
  'account_id?': type('number.integer').describe('Id of the account'),
  'extension?': type('string | null').describe('File extension'),
  'data_url?': type('string | null').describe(
    'URL of the file. Can be null when an attachment variant has no external URL.',
  ),
  'thumb_url?': type('string').describe('URL of the file thumbnail'),
  'file_size?': type('number.integer').describe('File size in bytes'),
  'width?': type('number.integer | null').describe('Width of the attachment when available'),
  'height?': type('number.integer | null').describe('Height of the attachment when available'),
  'coordinates_lat?': type('number').describe('Latitude for location attachments'),
  'coordinates_long?': type('number').describe('Longitude for location attachments'),
  'fallback_title?': type('string | null').describe(
    'Fallback title for location, fallback, and contact attachments when available',
  ),
  'meta?': type({}).describe('Metadata for contact attachments'),
  'transcribed_text?': type('string').describe('Transcribed text for audio attachments'),
  '+': 'delete',
}).describe('Attachment payload. Available fields vary by attachment file_type.')

export type PublicMessageAttachment = typeof PublicMessageAttachmentSchema.infer

export const PublicMessageSenderSchema = type({
  'id?': type('number.integer').describe('Id of the sender'),
  'name?': type('string | null').describe('Name of the sender when available'),
  'avatar_url?': type('string').describe(
    'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
  ),
  'thumbnail?': type('string').describe(
    'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
  ),
  'type?': type("'contact' | 'user' | 'agent_bot' | 'captain_assistant'").describe(
    'Type of the sender',
  ),
  'available_name?': type('string | null').describe('Display name for user senders'),
  'availability_status?': type('string | null').describe('Availability status for user senders'),
  'email?': type('string | null').describe('Email of the sender when the sender is a contact'),
  'phone_number?': type('string | null').describe(
    'Phone number of the sender when the sender is a contact',
  ),
  'identifier?': type('string | null').describe(
    'Identifier of the sender when the sender is a contact',
  ),
  'blocked?': type('boolean').describe(
    'Whether the sender is blocked when the sender is a contact',
  ),
  'additional_attributes?': type(type({}))
    .or('null')
    .describe('Additional attributes when the sender is a contact and available'),
  'custom_attributes?': type(type({}))
    .or('null')
    .describe('Custom attributes when the sender is a contact and available'),
  'description?': type('string | null').describe(
    'Description when the sender is a captain assistant',
  ),
  'created_at?': type('string | null').describe(
    'Created timestamp in ISO 8601 format when the sender is a captain assistant',
  ),
  '+': 'delete',
}).describe(
  'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
)

export type PublicMessageSender = typeof PublicMessageSenderSchema.infer

export const PublicMessageSchema = type({
  'id?': type('number.integer').describe('Id of the message'),
  'content?': type('string | null').describe(
    'Text content of the message. Can be null for attachment-only messages.',
  ),
  'message_type?': type('number.integer').describe(
    'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
  ),
  'content_type?': type('string').describe('Content type of the message'),
  'content_attributes?': type({}).describe('Additional content attributes of the message'),
  'created_at?': type('number.integer').describe('Created at Unix timestamp of the message'),
  'conversation_id?': type('number.integer').describe(
    'Display Id of the conversation the message belongs to',
  ),
  'attachments?': type(PublicMessageAttachmentSchema).array().describe('Attachments if any'),
  'sender?': PublicMessageSenderSchema,
})

export type PublicMessage = typeof PublicMessageSchema.infer

export const PublicConversationSchema = type({
  'id?': type('number.integer').describe('Id of the conversation'),
  'uuid?': type('string').describe('UUID of the conversation'),
  'inbox_id?': type('number.integer').describe('The inbox id of the conversation'),
  'contact_last_seen_at?': type('number.integer').describe(
    'Timestamp of when the contact last seen the conversation (Unix timestamp)',
  ),
  'status?': type("'open' | 'resolved' | 'pending' | 'snoozed'").describe(
    'The status of the conversation',
  ),
  'agent_last_seen_at?': type('number.integer').describe(
    'Timestamp of when the agent last seen the conversation (Unix timestamp)',
  ),
  'messages?': type(PublicMessageSchema).array().describe('Messages in the conversation'),
  'contact?': PublicContactRecordSchema,
})

export type PublicConversation = typeof PublicConversationSchema.infer

export const PublicInboxSchema = type({
  'identifier?': type('string').describe('Inbox identifier'),
  'name?': type('string').describe('Name of the inbox'),
  'timezone?': type('string').describe('The timezone defined on the inbox'),
  'working_hours?': type(
    type({
      'day_of_week?': type('number.integer').describe(
        'Day of the week as a number. Sunday -> 0, Saturday -> 6',
      ),
      'open_all_day?': type('boolean').describe(
        'Whether or not the business is open the whole day',
      ),
      'closed_all_day?': type('boolean').describe(
        'Whether or not the business is closed the whole day',
      ),
      'open_hour?': type('number.integer').describe('Opening hour. Can be null if closed all day'),
      'open_minutes?': type('number.integer').describe(
        'Opening minute. Can be null if closed all day',
      ),
      'close_hour?': type('number.integer').describe('Closing hour. Can be null if closed all day'),
      'close_minutes?': type('number.integer').describe(
        'Closing minute. Can be null if closed all day',
      ),
    }),
  )
    .array()
    .describe('The working hours defined on the inbox'),
  'working_hours_enabled?': type('boolean').describe(
    'Whether of not the working hours are enabled on the inbox',
  ),
  'csat_survey_enabled?': type('boolean').describe(
    'Whether of not the Customer Satisfaction survey is enabled on the inbox',
  ),
  'greeting_enabled?': type('boolean').describe(
    'Whether of not the Greeting Message is enabled on the inbox',
  ),
  'identity_validation_enabled?': type('boolean').describe(
    'Whether of not the User Identity Validation is enforced on the inbox',
  ),
})

export type PublicInbox = typeof PublicInboxSchema.infer

export const AccountCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('Name of the account'),
  'locale?': type('string').describe('The locale of the account'),
  'domain?': type('string').describe('The domain of the account'),
  'support_email?': type('string').describe('The support email of the account'),
  'status?': type("'active' | 'suspended'").describe('The status of the account'),
  'limits?': type({}).describe('The limits of the account'),
  'custom_attributes?': type({}).describe('The custom attributes of the account'),
})

export type AccountCreateUpdatePayload = typeof AccountCreateUpdatePayloadSchema.infer

export const AccountUpdatePayloadSchema = type({
  'name?': type('string').describe('Name of the account'),
  'locale?': type('string').describe('The locale of the account'),
  'domain?': type('string').describe('The domain of the account'),
  'support_email?': type('string').describe('The support email of the account'),
  'auto_resolve_after?': type('number.integer >= 10 & number.integer <= 1439856 | null').describe(
    'Auto resolve conversations after specified minutes',
  ),
  'auto_resolve_message?': type('string | null').describe('Message to send when auto resolving'),
  'auto_resolve_ignore_waiting?': type('boolean | null').describe(
    'Whether to ignore waiting conversations for auto resolve',
  ),
  'industry?': type('string').describe('Industry type'),
  'company_size?': type('string').describe('Company size'),
  'timezone?': type('string').describe('Account timezone'),
})

export type AccountUpdatePayload = typeof AccountUpdatePayloadSchema.infer

export const AccountUserCreateUpdatePayloadSchema = type({
  user_id: type('number.integer').describe('The ID of the user'),
  role: type('string').describe('whether user is an administrator or agent'),
})

export type AccountUserCreateUpdatePayload = typeof AccountUserCreateUpdatePayloadSchema.infer

export const PlatformAgentBotCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the agent bot'),
  'description?': type('string').describe('The description of the agent bot'),
  'outgoing_url?': type('string').describe('The webhook URL for the bot'),
  'account_id?': type('number.integer').describe('The account ID to associate the agent bot with'),
  'avatar?': type('File').describe(
    'Send the form data with the avatar image binary or use the avatar_url',
  ),
  'avatar_url?': type('string').describe('The url to a jpeg, png file for the agent bot avatar'),
})

export type PlatformAgentBotCreateUpdatePayload =
  typeof PlatformAgentBotCreateUpdatePayloadSchema.infer

export const AgentBotCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the agent bot'),
  'description?': type('string').describe('The description of the agent bot'),
  'outgoing_url?': type('string').describe('The webhook URL for the bot'),
  'avatar?': type('File').describe(
    'Send the form data with the avatar image binary or use the avatar_url',
  ),
  'avatar_url?': type('string').describe('The url to a jpeg, png file for the agent bot avatar'),
  'bot_type?': type('number.integer').describe('The type of the bot (0 for webhook)'),
  'bot_config?': type({}).describe('The configuration for the bot'),
})

export type AgentBotCreateUpdatePayload = typeof AgentBotCreateUpdatePayloadSchema.infer

export const UserCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('Name of the user'),
  'display_name?': type('string').describe('Display name of the user'),
  'email?': type('string').describe('Email of the user'),
  'password?': type('string').describe(
    'Password must contain uppercase, lowercase letters, number and a special character',
  ),
  'custom_attributes?': type({}).describe('Custom attributes you want to associate with the user'),
})

export type UserCreateUpdatePayload = typeof UserCreateUpdatePayloadSchema.infer

export const CannedResponseCreateUpdatePayloadSchema = type({
  'content?': type('string').describe('Message content for canned response'),
  'short_code?': type('string').describe('Short Code for quick access of the canned response'),
})

export type CannedResponseCreateUpdatePayload = typeof CannedResponseCreateUpdatePayloadSchema.infer

export const CustomAttributeCreateUpdatePayloadSchema = type({
  'attribute_display_name?': type('string').describe('Attribute display name'),
  'attribute_display_type?': type('number.integer').describe(
    'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
  ),
  'attribute_description?': type('string').describe('Attribute description'),
  'attribute_key?': type('string').describe('Attribute unique key value'),
  'attribute_values?': type('string[]').describe('Attribute values'),
  'attribute_model?': type('number.integer').describe(
    'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
  ),
  'regex_pattern?': type('string').describe(
    'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
  ),
  'regex_cue?': type('string').describe(
    'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
  ),
})

export type CustomAttributeCreateUpdatePayload =
  typeof CustomAttributeCreateUpdatePayloadSchema.infer

export const AgentCreatePayloadSchema = type({
  name: type('string').describe('Full Name of the agent'),
  email: type('string').describe('Email of the Agent'),
  role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
  'availability?': type("'online' | 'busy' | 'offline'").describe(
    'The configured availability of the agent.',
  ),
  'auto_offline?': type('boolean').describe(
    'Whether the agent is automatically marked offline when they are away.',
  ),
})

export type AgentCreatePayload = typeof AgentCreatePayloadSchema.infer

export const AgentUpdatePayloadSchema = type({
  role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
  'availability?': type("'online' | 'busy' | 'offline'").describe(
    'The configured availability of the agent.',
  ),
  'auto_offline?': type('boolean').describe(
    'Whether the agent is automatically marked offline when they are away.',
  ),
})

export type AgentUpdatePayload = typeof AgentUpdatePayloadSchema.infer

export const ContactCreatePayloadSchema = type({
  inbox_id: type('number').describe('ID of the inbox to which the contact belongs'),
  'name?': type('string').describe('name of the contact'),
  'email?': type('string').describe('email of the contact'),
  'blocked?': type('boolean').describe('whether the contact is blocked or not'),
  'phone_number?': type('string').describe('phone number of the contact'),
  'avatar?': type('File').describe(
    'Send the form data with the avatar image binary or use the avatar_url',
  ),
  'avatar_url?': type('string').describe('The url to a jpeg, png file for the contact avatar'),
  'identifier?': type('string').describe('A unique identifier for the contact in external system'),
  'additional_attributes?': type({}).describe(
    'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
  ),
  'custom_attributes?': type({}).describe(
    'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
  ),
})

export type ContactCreatePayload = typeof ContactCreatePayloadSchema.infer

export const ContactUpdatePayloadSchema = type({
  'name?': type('string').describe('name of the contact'),
  'email?': type('string').describe('email of the contact'),
  'blocked?': type('boolean').describe('whether the contact is blocked or not'),
  'phone_number?': type('string').describe('phone number of the contact'),
  'avatar?': type('File').describe(
    'Send the form data with the avatar image binary or use the avatar_url',
  ),
  'avatar_url?': type('string').describe('The url to a jpeg, png file for the contact avatar'),
  'identifier?': type('string').describe('A unique identifier for the contact in external system'),
  'additional_attributes?': type({}).describe(
    'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
  ),
  'custom_attributes?': type({}).describe(
    'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
  ),
})

export type ContactUpdatePayload = typeof ContactUpdatePayloadSchema.infer

export const ConversationCreatePayloadSchema = type({
  source_id: type('string').describe('Conversation source id'),
  'inbox_id?': type('number.integer').describe(
    'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
  ),
  'contact_id?': type('number.integer').describe('Contact Id for which conversation is created'),
  'additional_attributes?': type({}).describe(
    'Lets you specify attributes like browser information',
  ),
  'custom_attributes?': type({}).describe(
    'The object to save custom attributes for conversation, accepts custom attributes key and value',
  ),
  'status?': type("'open' | 'resolved' | 'pending'").describe(
    "Specify the conversation whether it's pending, open, closed",
  ),
  'assignee_id?': type('number.integer').describe(
    'Agent Id for assigning a conversation to an agent',
  ),
  'team_id?': type('number.integer').describe('Team Id for assigning a conversation to a team\\'),
  'snoozed_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Snoozed until date time'),
  'message?': type({
    content: type('string').describe('The content of the message'),
    'template_params?': type({
      'name?': type('string').describe('Name of the template'),
      'category?': type('string').describe('Category of the template'),
      'language?': type('string').describe('Language of the template'),
      'processed_params?': type({}).describe(
        'The processed param values for template variables in template',
      ),
    }).describe('The template params for the message in case of whatsapp Channel'),
  }).describe('The initial message to be sent to the conversation'),
})

export type ConversationCreatePayload = typeof ConversationCreatePayloadSchema.infer

export const ConversationMessageCreatePayloadSchema = type({
  content: type('string').describe('The content of the message'),
  'message_type?': type("'outgoing' | 'incoming'").describe('The type of the message'),
  'private?': type('boolean').describe('Flag to identify if it is a private note'),
  'content_type?': type(
    "'text' | 'input_email' | 'cards' | 'input_select' | 'form' | 'article'",
  ).describe('Content type of the message'),
  'content_attributes?': type({}).describe(
    'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
  ),
  'source_id?': type('string').describe(
    'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
  ),
  'sender_type?': type("'AgentBot'").describe(
    'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
  ),
  'sender_id?': type('number.integer').describe('Agent bot ID when `sender_type` is `AgentBot`.'),
  'echo_id?': type('string').describe(
    'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
  ),
  'campaign_id?': type('number.integer').describe('The campaign id to which the message belongs'),
  'template_params?': type({
    name: type('string').describe(
      'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
    ),
    category: type(
      "'UTILITY' | 'MARKETING' | 'SHIPPING_UPDATE' | 'TICKET_UPDATE' | 'ISSUE_RESOLUTION'",
    ).describe('Category of the template'),
    language: type('string').describe('Language code of the template (BCP 47 format)'),
    'content_mode?': type("'raw_template' | 'rendered'").describe(
      'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
    ),
    processed_params: type({
      'body?': type({ '[string]': 'string' }).describe(
        'Body component parameters with variable placeholders',
      ),
      'header?': type({
        'media_url?': type('string.url').describe(
          'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
        ),
        'media_type?': type("'image' | 'video' | 'document'").describe(
          'Type of media for the header',
        ),
      }).describe('Header component parameters for media templates'),
      'buttons?': type(
        type({
          'type?': type("'url' | 'copy_code'").describe('Type of button parameter'),
          'parameter?': type('string').describe('Dynamic parameter value for the button'),
        }),
      )
        .array()
        .describe('Button component parameters for interactive templates'),
    }).describe('Processed template parameters organized by component type'),
  }).describe('WhatsApp template parameters for sending structured messages'),
})

export type ConversationMessageCreatePayload = typeof ConversationMessageCreatePayloadSchema.infer

export const InboxCreateWebWidgetChannelPayloadSchema = type({
  type: "'web_widget'",
  website_url: type('string').describe('URL at which the widget will be loaded'),
  'welcome_title?': type('string').describe('Welcome title to be displayed on the widget'),
  'welcome_tagline?': type('string').describe('Welcome tagline to be displayed on the widget'),
  'widget_color?': type('string').describe('A Hex-color string used to customize the widget'),
  'reply_time?': type("'in_a_few_minutes' | 'in_a_few_hours' | 'in_a_day'").describe(
    'Expected reply time shown on the widget',
  ),
  'pre_chat_form_enabled?': type('boolean').describe(
    'Enable the pre-chat form before starting a conversation',
  ),
  'pre_chat_form_options?': type({}).describe('Pre-chat form configuration'),
  'continuity_via_email?': type('boolean').describe(
    'Continue conversations over email when the contact leaves the website',
  ),
  'hmac_mandatory?': type('boolean').describe(
    'Require HMAC verification for contacts using the widget',
  ),
  'allowed_domains?': type('string').describe(
    'Comma-separated list of domains where the widget is allowed to load',
  ),
  'selected_feature_flags?': type(
    "'attachments' | 'emoji_picker' | 'end_conversation' | 'use_inbox_avatar_for_bot' | 'allow_mobile_webview'",
  )
    .array()
    .describe('Enabled widget feature flags'),
})

export type InboxCreateWebWidgetChannelPayload =
  typeof InboxCreateWebWidgetChannelPayloadSchema.infer

export const InboxCreateApiChannelPayloadSchema = type({
  type: "'api'",
  'webhook_url?': type('string').describe('Webhook URL for API channel inbox callbacks'),
  'hmac_mandatory?': type('boolean').describe(
    'Require HMAC verification for incoming API channel messages',
  ),
  'additional_attributes?': type({}).describe(
    'Additional attributes stored on contacts created through the API channel',
  ),
})

export type InboxCreateApiChannelPayload = typeof InboxCreateApiChannelPayloadSchema.infer

export const InboxCreateEmailChannelPayloadSchema = type({
  type: "'email'",
  email: type('string').describe('Email address for the inbox'),
  'imap_enabled?': type('boolean').describe('Enable IMAP for inbound emails'),
  'imap_login?': type('string').describe('IMAP login username'),
  'imap_password?': type('string').describe('IMAP login password'),
  'imap_address?': type('string').describe('IMAP server address'),
  'imap_port?': type('number.integer').describe('IMAP server port'),
  'imap_enable_ssl?': type('boolean').describe('Enable SSL for IMAP'),
  'imap_authentication?': type('string').describe('IMAP authentication method'),
  'smtp_enabled?': type('boolean').describe('Enable SMTP for outbound emails'),
  'smtp_login?': type('string').describe('SMTP login username'),
  'smtp_password?': type('string').describe('SMTP login password'),
  'smtp_address?': type('string').describe('SMTP server address'),
  'smtp_port?': type('number.integer').describe('SMTP server port'),
  'smtp_domain?': type('string').describe('SMTP HELO domain'),
  'smtp_enable_starttls_auto?': type('boolean').describe('Automatically enable STARTTLS for SMTP'),
  'smtp_enable_ssl_tls?': type('boolean').describe('Enable SSL/TLS for SMTP'),
  'smtp_openssl_verify_mode?': type('string').describe(
    'OpenSSL certificate verification mode for SMTP',
  ),
  'smtp_authentication?': type('string').describe('SMTP authentication method'),
  'provider?': type('string').describe('Email provider'),
  'verified_for_sending?': type('boolean').describe(
    'Whether the inbox is verified for sending emails',
  ),
})

export type InboxCreateEmailChannelPayload = typeof InboxCreateEmailChannelPayloadSchema.infer

export const InboxCreateLineChannelPayloadSchema = type({
  type: "'line'",
  line_channel_id: type('string').describe('LINE channel ID'),
  line_channel_secret: type('string').describe('LINE channel secret'),
  line_channel_token: type('string').describe('LINE channel access token'),
})

export type InboxCreateLineChannelPayload = typeof InboxCreateLineChannelPayloadSchema.infer

export const InboxCreateTelegramChannelPayloadSchema = type({
  type: "'telegram'",
  bot_token: type('string').describe('Telegram bot token'),
})

export type InboxCreateTelegramChannelPayload = typeof InboxCreateTelegramChannelPayloadSchema.infer

export const InboxCreateWhatsappChannelPayloadSchema = type(
  type({
    type: "'whatsapp'",
    phone_number: type('string').describe('WhatsApp phone number'),
    provider: type("'whatsapp_cloud'").describe('WhatsApp provider'),
    provider_config: type({
      api_key: type('string').describe('WhatsApp Cloud API key'),
      phone_number_id: type('string').describe('Phone number ID for WhatsApp Cloud'),
      business_account_id: type('string').describe('Business account ID for WhatsApp Cloud'),
      app_secret: type('string').describe(
        'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
      ),
    }).describe('WhatsApp Cloud provider configuration'),
  }),
).or(
  type({
    type: "'whatsapp'",
    phone_number: type('string').describe('WhatsApp phone number'),
    'provider?': type("'default'").describe(
      'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
    ),
    provider_config: type({ api_key: type('string').describe('360dialog API key') }).describe(
      'Legacy 360dialog provider configuration',
    ),
  }),
)

export type InboxCreateWhatsappChannelPayload = typeof InboxCreateWhatsappChannelPayloadSchema.infer

export const InboxCreateSmsChannelPayloadSchema = type({
  type: "'sms'",
  phone_number: type('string').describe('SMS phone number'),
  provider_config: type({
    account_id: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    application_id: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    client_id: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    client_secret: type('string').narrow(
      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
    ),
    '+': 'reject',
  }).describe('Bandwidth OAuth configuration. New SMS inboxes require client credentials.'),
})

export type InboxCreateSmsChannelPayload = typeof InboxCreateSmsChannelPayloadSchema.infer

export const InboxCreatePayloadSchema = type({
  'name?': type('string').describe('The name of the inbox.'),
  'avatar?': type('File').describe('Image file for avatar.'),
  'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
  'greeting_message?': type('string').describe(
    'Greeting message to send when greeting messages are enabled.',
  ),
  'enable_email_collect?': type('boolean').describe(
    'Enable email collection.\n\nAvailable for: `Website`\n',
  ),
  'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
  'csat_config?': type({
    'response_window_days?': type('number.integer >= 1').describe(
      'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
    ),
    'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
    'message?': type('string').describe('Message shown with the CSAT survey.'),
    'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
    'language?': type('string').describe('Language code for the CSAT survey.'),
    'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
      'Rules that decide when to show the CSAT survey.',
    ),
  }).describe('CSAT survey configuration.'),
  'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
  'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
  'out_of_office_message?': type('string').describe(
    'Out of office message to send outside working hours.',
  ),
  'timezone?': type('string').describe('Timezone of the inbox.'),
  'allow_messages_after_resolved?': type('boolean').describe(
    'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
  ),
  'lock_to_single_conversation?': type('boolean').describe(
    'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
  ),
  'portal_id?': type('number.integer').describe(
    'Id of the help center portal to attach to the inbox.',
  ),
  'sender_name_type?': type("'friendly' | 'professional'").describe(
    'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
  ),
  'business_name?': type('string').describe(
    'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
  ),
  'channel?': type(
    type(
      type(
        type(
          type(
            type(type(InboxCreateWebWidgetChannelPayloadSchema).and({ type: "'web_widget'" })).or(
              type(InboxCreateApiChannelPayloadSchema).and({ type: "'api'" }),
            ),
          ).or(type(InboxCreateEmailChannelPayloadSchema).and({ type: "'email'" })),
        ).or(type(InboxCreateLineChannelPayloadSchema).and({ type: "'line'" })),
      ).or(type(InboxCreateTelegramChannelPayloadSchema).and({ type: "'telegram'" })),
    ).or(type(InboxCreateWhatsappChannelPayloadSchema).and({ type: "'whatsapp'" })),
  ).or(type(InboxCreateSmsChannelPayloadSchema).and({ type: "'sms'" })),
})

export type InboxCreatePayload = typeof InboxCreatePayloadSchema.infer

export const InboxUpdateWebWidgetChannelPayloadSchema = type({
  'website_url?': type('string').describe('URL at which the widget will be loaded'),
  'welcome_title?': type('string').describe('Welcome title to be displayed on the widget'),
  'welcome_tagline?': type('string').describe('Welcome tagline to be displayed on the widget'),
  'widget_color?': type('string').describe('A Hex-color string used to customize the widget'),
  'reply_time?': type("'in_a_few_minutes' | 'in_a_few_hours' | 'in_a_day'").describe(
    'Expected reply time shown on the widget',
  ),
  'pre_chat_form_enabled?': type('boolean').describe(
    'Enable the pre-chat form before starting a conversation',
  ),
  'pre_chat_form_options?': type({}).describe('Pre-chat form configuration'),
  'continuity_via_email?': type('boolean').describe(
    'Continue conversations over email when the contact leaves the website',
  ),
  'hmac_mandatory?': type('boolean').describe(
    'Require HMAC verification for contacts using the widget',
  ),
  'allowed_domains?': type('string').describe(
    'Comma-separated list of domains where the widget is allowed to load',
  ),
  'selected_feature_flags?': type(
    "'attachments' | 'emoji_picker' | 'end_conversation' | 'use_inbox_avatar_for_bot' | 'allow_mobile_webview'",
  )
    .array()
    .describe('Enabled widget feature flags'),
})

export type InboxUpdateWebWidgetChannelPayload =
  typeof InboxUpdateWebWidgetChannelPayloadSchema.infer

export const InboxUpdateApiChannelPayloadSchema = type({
  'webhook_url?': type('string').describe('Webhook URL for API channel inbox callbacks'),
  'hmac_mandatory?': type('boolean').describe(
    'Require HMAC verification for incoming API channel messages',
  ),
  'additional_attributes?': type({}).describe(
    'Additional attributes stored on contacts created through the API channel',
  ),
})

export type InboxUpdateApiChannelPayload = typeof InboxUpdateApiChannelPayloadSchema.infer

export const InboxUpdateEmailChannelPayloadSchema = type({
  'email?': type('string').describe('Email address for the inbox'),
  'imap_enabled?': type('boolean').describe('Enable IMAP for inbound emails'),
  'imap_login?': type('string').describe('IMAP login username'),
  'imap_password?': type('string').describe('IMAP login password'),
  'imap_address?': type('string').describe('IMAP server address'),
  'imap_port?': type('number.integer').describe('IMAP server port'),
  'imap_enable_ssl?': type('boolean').describe('Enable SSL for IMAP'),
  'imap_authentication?': type('string').describe('IMAP authentication method'),
  'smtp_enabled?': type('boolean').describe('Enable SMTP for outbound emails'),
  'smtp_login?': type('string').describe('SMTP login username'),
  'smtp_password?': type('string').describe('SMTP login password'),
  'smtp_address?': type('string').describe('SMTP server address'),
  'smtp_port?': type('number.integer').describe('SMTP server port'),
  'smtp_domain?': type('string').describe('SMTP HELO domain'),
  'smtp_enable_starttls_auto?': type('boolean').describe('Automatically enable STARTTLS for SMTP'),
  'smtp_enable_ssl_tls?': type('boolean').describe('Enable SSL/TLS for SMTP'),
  'smtp_openssl_verify_mode?': type('string').describe(
    'OpenSSL certificate verification mode for SMTP',
  ),
  'smtp_authentication?': type('string').describe('SMTP authentication method'),
  'provider?': type('string').describe('Email provider'),
  'verified_for_sending?': type('boolean').describe(
    'Whether the inbox is verified for sending emails',
  ),
})

export type InboxUpdateEmailChannelPayload = typeof InboxUpdateEmailChannelPayloadSchema.infer

export const InboxUpdateLineChannelPayloadSchema = type({
  'line_channel_id?': type('string').describe('LINE channel ID'),
  'line_channel_secret?': type('string').describe('LINE channel secret'),
  'line_channel_token?': type('string').describe('LINE channel access token'),
})

export type InboxUpdateLineChannelPayload = typeof InboxUpdateLineChannelPayloadSchema.infer

export const InboxUpdateTelegramChannelPayloadSchema = type({
  'bot_token?': type('string').describe('Telegram bot token'),
})

export type InboxUpdateTelegramChannelPayload = typeof InboxUpdateTelegramChannelPayloadSchema.infer

export const InboxUpdateWhatsappChannelPayloadSchema = type({
  'phone_number?': type('string').describe('WhatsApp phone number'),
  'provider?': type("'whatsapp_cloud' | 'default'").describe(
    'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
  ),
  'provider_config?': type({
    'api_key?': type('string').describe('Provider API key'),
    'phone_number_id?': type('string').describe('Phone number ID for WhatsApp Cloud'),
    'business_account_id?': type('string').describe('Business account ID for WhatsApp Cloud'),
    'app_secret?': type('string').describe(
      'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
    ),
  }).describe(
    'WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`.',
  ),
})

export type InboxUpdateWhatsappChannelPayload = typeof InboxUpdateWhatsappChannelPayloadSchema.infer

export const InboxUpdateSmsChannelPayloadSchema = type({
  'phone_number?': type('string').describe('SMS phone number'),
  'provider_config?': type({}).describe('Provider-specific SMS configuration'),
})

export type InboxUpdateSmsChannelPayload = typeof InboxUpdateSmsChannelPayloadSchema.infer

export const InboxUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the inbox.'),
  'avatar?': type('File').describe('Image file for avatar.'),
  'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
  'greeting_message?': type('string').describe(
    'Greeting message to send when greeting messages are enabled.',
  ),
  'enable_email_collect?': type('boolean').describe(
    'Enable email collection.\n\nAvailable for: `Website`\n',
  ),
  'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
  'csat_config?': type({
    'response_window_days?': type('number.integer >= 1').describe(
      'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
    ),
    'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
    'message?': type('string').describe('Message shown with the CSAT survey.'),
    'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
    'language?': type('string').describe('Language code for the CSAT survey.'),
    'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
      'Rules that decide when to show the CSAT survey.',
    ),
  }).describe('CSAT survey configuration.'),
  'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
  'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
  'out_of_office_message?': type('string').describe(
    'Out of office message to send outside working hours.',
  ),
  'timezone?': type('string').describe('Timezone of the inbox.'),
  'allow_messages_after_resolved?': type('boolean').describe(
    'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
  ),
  'lock_to_single_conversation?': type('boolean').describe(
    'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
  ),
  'portal_id?': type('number.integer').describe(
    'Id of the help center portal to attach to the inbox.',
  ),
  'sender_name_type?': type("'friendly' | 'professional'").describe(
    'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
  ),
  'business_name?': type('string').describe(
    'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
  ),
  'branded_email_layout?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
    ),
  )
    .or('null')
    .describe(
      'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
    ),
  'channel?': type(
    type(
      type(
        type(
          type(
            type(InboxUpdateWebWidgetChannelPayloadSchema).or(InboxUpdateApiChannelPayloadSchema),
          ).or(InboxUpdateEmailChannelPayloadSchema),
        ).or(InboxUpdateLineChannelPayloadSchema),
      ).or(InboxUpdateTelegramChannelPayloadSchema),
    ).or(InboxUpdateWhatsappChannelPayloadSchema),
  ).or(InboxUpdateSmsChannelPayloadSchema),
})

export type InboxUpdatePayload = typeof InboxUpdatePayloadSchema.infer

export const AccountBrandedEmailLayoutPayloadSchema = type({
  'branded_email_layout?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
    ),
  )
    .or('null')
    .describe(
      'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
    ),
})

export type AccountBrandedEmailLayoutPayload = typeof AccountBrandedEmailLayoutPayloadSchema.infer

export const TeamCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the team'),
  'description?': type('string').describe('The description of the team'),
  'allow_auto_assign?': type('boolean').describe(
    'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
  ),
  'icon?': type('string').describe('An emoji or icon shown next to the team'),
  'icon_color?': type('string').describe('The color used for the team icon'),
})

export type TeamCreateUpdatePayload = typeof TeamCreateUpdatePayloadSchema.infer

export const LabelCreateUpdatePayloadSchema = type({
  'title?': type('string').describe('The label title'),
  'description?': type('string').describe('A short description for the label'),
  'color?': type('string').describe('Hex color code for the label'),
  'show_on_sidebar?': type('boolean').describe('Whether the label should appear in the sidebar'),
})

export type LabelCreateUpdatePayload = typeof LabelCreateUpdatePayloadSchema.infer

export const CustomFilterCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the custom filter'),
  'type?': type("'conversation' | 'contact' | 'report'").describe(
    'The description about the custom filter',
  ),
  'query?': type({}).describe('A query that needs to be saved as a custom filter'),
})

export type CustomFilterCreateUpdatePayload = typeof CustomFilterCreateUpdatePayloadSchema.infer

export const WebhookCreateUpdatePayloadSchema = type({
  'url?': type('string').describe('The url where the events should be sent'),
  'name?': type('string').describe('The name of the webhook'),
  'subscriptions?': type(
    "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'message_created' | 'message_updated' | 'contact_created' | 'contact_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
  )
    .array()
    .describe('The events you want to subscribe to.'),
})

export type WebhookCreateUpdatePayload = typeof WebhookCreateUpdatePayloadSchema.infer

export const IntegrationsHookCreatePayloadSchema = type({
  'app_id?': type('number.integer').describe(
    'The ID of app for which integration hook is being created',
  ),
  'inbox_id?': type('number.integer').describe('The inbox ID, if the hook is an inbox hook'),
  'status?': type('number.integer').describe(
    'The status of the integration (0 for inactive, 1 for active)',
  ),
  'settings?': type({}).describe('The settings required by the integration'),
})

export type IntegrationsHookCreatePayload = typeof IntegrationsHookCreatePayloadSchema.infer

export const IntegrationsHookUpdatePayloadSchema = type({
  'status?': type('number.integer').describe(
    'The status of the integration (0 for inactive, 1 for active)',
  ),
  'settings?': type({}).describe('The settings required by the integration'),
})

export type IntegrationsHookUpdatePayload = typeof IntegrationsHookUpdatePayloadSchema.infer

export const AutomationRuleCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('Rule name'),
  'description?': type('string').describe('The description about the automation and actions'),
  'event_name?': type(
    "'conversation_created' | 'conversation_updated' | 'conversation_resolved' | 'message_created'",
  ).describe('The event when you want to execute the automation actions'),
  'active?': type('boolean').describe('Enable/disable automation rule'),
  'actions?': type(type({}))
    .array()
    .describe(
      'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
    ),
  'conditions?': type(type({}))
    .array()
    .describe(
      'Array of conditions on which conversation filter would work, e.g message content contains text help.',
    ),
})

export type AutomationRuleCreateUpdatePayload = typeof AutomationRuleCreateUpdatePayloadSchema.infer

export const PortalCreateUpdatePayloadSchema = type({
  'color?': type('string').describe('Header color for help-center in hex format'),
  'custom_domain?': type('string').describe('Custom domain to display help center.'),
  'header_text?': type('string').describe('Help center header'),
  'homepage_link?': type('string').describe('link to main dashboard'),
  'name?': type('string').describe('Name for the portal'),
  'page_title?': type('string').describe('Page title for the portal'),
  'slug?': type('string').describe('Slug for the portal to display in link'),
  'archived?': type('boolean').describe('Status to check if portal is live'),
  'config?': type({}).describe('Configuration about supporting locales'),
})

export type PortalCreateUpdatePayload = typeof PortalCreateUpdatePayloadSchema.infer

export const CategoryCreateUpdatePayloadSchema = type({
  'name?': type('string').describe('The name of the category'),
  'description?': type('string').describe('A description for the category'),
  'position?': type('number.integer').describe('Category position in the portal list to sort'),
  'slug?': type('string').describe('The category slug used in the URL'),
  'locale?': type('string').describe('The locale of the category'),
  'icon?': type('string').describe('The icon of the category as a string (emoji)'),
  'parent_category_id?': type('number.integer').describe(
    'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
  ),
  'associated_category_id?': type('number.integer').describe(
    'To associate similar categories to each other, e.g same category of product documentation in different languages',
  ),
})

export type CategoryCreateUpdatePayload = typeof CategoryCreateUpdatePayloadSchema.infer

export const ArticleCreateUpdatePayloadSchema = type({
  'title?': type('string').describe('The title of the article'),
  'slug?': type('string').describe('The slug of the article'),
  'position?': type('number.integer').describe('article position in category'),
  'content?': type('string').describe('The text content.'),
  'description?': type('string').describe('The description of the article'),
  'category_id?': type('number.integer').describe('The category id of the article'),
  'author_id?': type('number.integer').describe('The author agent id of the article'),
  'associated_article_id?': type('number.integer').describe(
    'To associate similar articles to each other, e.g to provide the link for the reference.',
  ),
  'status?': type('number.integer').describe(
    'The status of the article. 0 for draft, 1 for published, 2 for archived',
  ),
  'locale?': type('string').describe('The locale of the article'),
  'meta?': type({}).describe('Use for search'),
})

export type ArticleCreateUpdatePayload = typeof ArticleCreateUpdatePayloadSchema.infer

export const PublicContactCreateUpdatePayloadSchema = type({
  'identifier?': type('string').describe('External identifier of the contact'),
  'identifier_hash?': type('string').describe('Identifier hash prepared for HMAC authentication'),
  'email?': type('string').describe('Email of the contact'),
  'name?': type('string').describe('Name of the contact'),
  'phone_number?': type('string').describe('Phone number of the contact'),
  'avatar?': type('File').describe(
    'Send the form data with the avatar image binary or use the avatar_url',
  ),
  'custom_attributes?': type({}).describe('Custom attributes of the customer'),
})

export type PublicContactCreateUpdatePayload = typeof PublicContactCreateUpdatePayloadSchema.infer

export const PublicMessageCreatePayloadSchema = type({
  'content?': type('string').describe('Content for the message'),
  'echo_id?': type('string').describe(
    'Temporary identifier which will be passed back via websockets',
  ),
})

export type PublicMessageCreatePayload = typeof PublicMessageCreatePayloadSchema.infer

export const PublicMessageUpdatePayloadSchema = type({
  'submitted_values?': type({
    'name?': type('string').describe('The name of the submiitted value'),
    'title?': type('string').describe('The title of the submitted value'),
    'value?': type('string').describe('The value of the submitted value'),
    'csat_survey_response?': type({
      'feedback_message?': type('string').describe(
        'The feedback message of the CSAT survey response',
      ),
      'rating?': type('number.integer').describe('The rating of the CSAT survey response'),
    }).describe('The CSAT survey response'),
  }).describe('Replies to the Bot Message Types'),
})

export type PublicMessageUpdatePayload = typeof PublicMessageUpdatePayloadSchema.infer

export const PublicConversationCreatePayloadSchema = type({
  'custom_attributes?': type({}).describe('Custom attributes of the conversation'),
})

export type PublicConversationCreatePayload = typeof PublicConversationCreatePayloadSchema.infer

export const ExtendedContactSchema = type(ContactSchema).and(
  type({
    'id?': type('number').describe('Id of the user'),
    'availability_status?': type("'online' | 'offline'").describe(
      'Availability status of the user',
    ),
  }),
)

export type ExtendedContact = typeof ExtendedContactSchema.infer

export const ContactBaseSchema = type(GenericIdSchema).and(ContactSchema)

export type ContactBase = typeof ContactBaseSchema.infer

export const ContactListSchema = type(ContactSchema).array().describe('array of contacts')

export type ContactList = typeof ContactListSchema.infer

export const ContactConversationsSchema = type(
  type(
    type(ConversationSchema).and(
      type({
        'meta?': type({
          'sender?': type({
            'additional_attributes?': type({}).describe('The additional attributes of the sender'),
            'availability_status?': type('string').describe(
              'The availability status of the sender',
            ),
            'email?': type('string | null').describe('The email of the sender'),
            'id?': type('number').describe('ID fo the sender'),
            'name?': type('string').describe('The name of the sender'),
            'phone_number?': type('string | null').describe('The phone number of the sender'),
            'blocked?': type('boolean').describe('Whether the sender is blocked'),
            'identifier?': type('string | null').describe('The identifier of the sender'),
            'thumbnail?': type('string | null').describe('Avatar URL of the contact'),
            'custom_attributes?': type({}).describe('The custom attributes of the sender'),
            'last_activity_at?': type('number').describe('The last activity at of the sender'),
            'created_at?': type('number').describe('The created at of the sender'),
          }),
          'channel?': type('string').describe('Channel Type'),
          'assignee?': UserSchema,
          'hmac_verified?': type('boolean').describe('Whether the hmac is verified'),
        }),
      }),
    ),
  ).and(type({ 'display_id?': 'number' })),
)
  .array()
  .describe('array of conversations')

export type ContactConversations = typeof ContactConversationsSchema.infer

export const ContactLabelsSchema = type({
  'payload?': type('string[]').describe('Array of labels'),
})

export type ContactLabels = typeof ContactLabelsSchema.infer

export const ConversationListSchema = type({
  'data?': type({
    'meta?': type({
      'mine_count?': 'number',
      'unassigned_count?': 'number',
      'assigned_count?': 'number',
      'all_count?': 'number',
    }),
    'payload?': type(
      type(type(GenericIdSchema).and(ConversationSchema)).and(
        type({
          'meta?': type({
            'sender?': type({
              'additional_attributes?': type({}).describe(
                'The additional attributes of the sender',
              ),
              'availability_status?': type('string').describe(
                'The availability status of the sender',
              ),
              'email?': type('string | null').describe('The email of the sender'),
              'id?': type('number').describe('ID fo the sender'),
              'name?': type('string').describe('The name of the sender'),
              'phone_number?': type('string | null').describe('The phone number of the sender'),
              'blocked?': type('boolean').describe('Whether the sender is blocked'),
              'identifier?': type('string | null').describe('The identifier of the sender'),
              'thumbnail?': type('string | null').describe('Avatar URL of the contact'),
              'custom_attributes?': type({}).describe('The custom attributes of the sender'),
              'last_activity_at?': type('number').describe('The last activity at of the sender'),
              'created_at?': type('number').describe('The created at of the sender'),
            }),
            'channel?': type('string').describe('Channel Type'),
            'assignee?': UserSchema,
            'hmac_verified?': type('boolean').describe('Whether the hmac is verified'),
          }),
        }),
      ),
    )
      .array()
      .describe('array of conversations'),
  }),
})

export type ConversationList = typeof ConversationListSchema.infer

export const ConversationShowSchema = type(ConversationSchema).and(
  type({
    'meta?': type({
      'sender?': type({
        'additional_attributes?': type({}).describe('The additional attributes of the sender'),
        'availability_status?': type('string').describe('The availability status of the sender'),
        'email?': type('string | null').describe('The email of the sender'),
        'id?': type('number').describe('ID fo the sender'),
        'name?': type('string').describe('The name of the sender'),
        'phone_number?': type('string | null').describe('The phone number of the sender'),
        'blocked?': type('boolean').describe('Whether the sender is blocked'),
        'identifier?': type('string | null').describe('The identifier of the sender'),
        'thumbnail?': type('string | null').describe('Avatar URL of the contact'),
        'custom_attributes?': type({}).describe('The custom attributes of the sender'),
        'last_activity_at?': type('number').describe('The last activity at of the sender'),
        'created_at?': type('number').describe('The created at of the sender'),
      }),
      'channel?': type('string').describe('Channel Type'),
      'assignee?': UserSchema,
      'hmac_verified?': type('boolean').describe('Whether the hmac is verified'),
    }),
  }),
)

export type ConversationShow = typeof ConversationShowSchema.infer

export const ConversationStatusToggleSchema = type({
  'meta?': type({}),
  'payload?': type({
    'success?': 'boolean',
    'current_status?': "'open' | 'resolved'",
    'conversation_id?': 'number',
  }),
})

export type ConversationStatusToggle = typeof ConversationStatusToggleSchema.infer

export const ConversationLabelsSchema = type({
  'payload?': type('string[]').describe('Array of labels'),
})

export type ConversationLabels = typeof ConversationLabelsSchema.infer

export const AccountSummarySchema = type({
  'avg_first_response_time?': 'string',
  'avg_resolution_time?': 'string',
  'conversations_count?': 'number',
  'incoming_messages_count?': 'number',
  'outgoing_messages_count?': 'number',
  'resolutions_count?': 'number',
  'previous?': type({
    'avg_first_response_time?': 'string',
    'avg_resolution_time?': 'string',
    'conversations_count?': 'number',
    'incoming_messages_count?': 'number',
    'outgoing_messages_count?': 'number',
    'resolutions_count?': 'number',
  }),
})

export type AccountSummary = typeof AccountSummarySchema.infer

export const AgentConversationMetricsSchema = type({
  'id?': 'number',
  'name?': 'string',
  'email?': 'string',
  'thumbnail?': 'string',
  'availability?': 'string',
  'metric?': type({ 'open?': 'number', 'unattended?': 'number' }),
})

export type AgentConversationMetrics = typeof AgentConversationMetricsSchema.infer

export const ChannelSummarySchema = type({
  '[string]': type({
    'open?': type('number').describe('Number of open conversations'),
    'resolved?': type('number').describe('Number of resolved conversations'),
    'pending?': type('number').describe('Number of pending conversations'),
    'snoozed?': type('number').describe('Number of snoozed conversations'),
    'total?': type('number').describe('Total number of conversations'),
  }).describe(
    'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
  ),
}).describe(
  'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
)

export type ChannelSummary = typeof ChannelSummarySchema.infer

export const FirstResponseTimeDistributionSchema = type({
  '[string]': type({
    '0-1h?': type('number').describe(
      'Number of conversations with first response time less than 1 hour',
    ),
    '1-4h?': type('number').describe(
      'Number of conversations with first response time between 1-4 hours',
    ),
    '4-8h?': type('number').describe(
      'Number of conversations with first response time between 4-8 hours',
    ),
    '8-24h?': type('number').describe(
      'Number of conversations with first response time between 8-24 hours',
    ),
    '24h+?': type('number').describe(
      'Number of conversations with first response time greater than 24 hours',
    ),
  }).describe(
    'First response time distribution for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
  ),
}).describe(
  'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
)

export type FirstResponseTimeDistribution = typeof FirstResponseTimeDistributionSchema.infer

export const InboxLabelMatrixSchema = type({
  'inboxes?': type(
    type({
      'id?': type('number').describe('The inbox ID'),
      'name?': type('string').describe('The inbox name'),
    }),
  )
    .array()
    .describe('List of inboxes included in the report'),
  'labels?': type(
    type({
      'id?': type('number').describe('The label ID'),
      'title?': type('string').describe('The label title'),
    }),
  )
    .array()
    .describe('List of labels included in the report'),
  'matrix?': type('number[][]').describe(
    '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
  ),
}).describe(
  'Inbox-label matrix report showing the count of conversations for each inbox-label combination.',
)

export type InboxLabelMatrix = typeof InboxLabelMatrixSchema.infer

export const OutgoingMessagesCountSchema = type(
  type({
    'id?': type('number').describe('The ID of the grouped entity (agent, team, inbox, or label).'),
    'name?': type('string').describe('The name of the grouped entity.'),
    'outgoing_messages_count?': type('number').describe(
      'The total number of outgoing messages for this entity in the given time range.',
    ),
  }),
)
  .array()
  .describe('Outgoing messages count report grouped by entity (agent, team, inbox, or label).')

export type OutgoingMessagesCount = typeof OutgoingMessagesCountSchema.infer

export const InboxSummarySchema = type(
  type({
    'id?': type('number').describe('The inbox ID'),
    'conversations_count?': type('number').describe(
      'Number of conversations created in the inbox during the date range',
    ),
    'resolved_conversations_count?': type('number').describe(
      'Number of conversations resolved in the inbox during the date range',
    ),
    'avg_resolution_time?': type('number | null').describe(
      'Average time (in seconds) to resolve conversations. Null if no data available.',
    ),
    'avg_first_response_time?': type('number | null').describe(
      'Average time (in seconds) for the first response. Null if no data available.',
    ),
    'avg_reply_time?': type('number | null').describe(
      'Average time (in seconds) between replies. Null if no data available.',
    ),
  }),
)
  .array()
  .describe('Inbox summary report containing conversation statistics grouped by inbox.')

export type InboxSummary = typeof InboxSummarySchema.infer

export const AgentSummarySchema = type(
  type({
    'id?': type('number').describe('The agent (user) ID'),
    'conversations_count?': type('number').describe(
      'Number of conversations assigned to the agent during the date range',
    ),
    'resolved_conversations_count?': type('number').describe(
      'Number of conversations resolved by the agent during the date range',
    ),
    'avg_resolution_time?': type('number | null').describe(
      'Average time (in seconds) to resolve conversations. Null if no data available.',
    ),
    'avg_first_response_time?': type('number | null').describe(
      'Average time (in seconds) for the first response. Null if no data available.',
    ),
    'avg_reply_time?': type('number | null').describe(
      'Average time (in seconds) between replies. Null if no data available.',
    ),
  }),
)
  .array()
  .describe('Agent summary report containing conversation statistics grouped by agent.')

export type AgentSummary = typeof AgentSummarySchema.infer

export const TeamSummarySchema = type(
  type({
    'id?': type('number').describe('The team ID'),
    'conversations_count?': type('number').describe(
      'Number of conversations assigned to the team during the date range',
    ),
    'resolved_conversations_count?': type('number').describe(
      'Number of conversations resolved by the team during the date range',
    ),
    'avg_resolution_time?': type('number | null').describe(
      'Average time (in seconds) to resolve conversations. Null if no data available.',
    ),
    'avg_first_response_time?': type('number | null').describe(
      'Average time (in seconds) for the first response. Null if no data available.',
    ),
    'avg_reply_time?': type('number | null').describe(
      'Average time (in seconds) between replies. Null if no data available.',
    ),
  }),
)
  .array()
  .describe('Team summary report containing conversation statistics grouped by team.')

export type TeamSummary = typeof TeamSummarySchema.infer

export const ContactDetailSchema = type({
  'additional_attributes?': type({
    'city?': type('string').describe('City of the contact'),
    'country?': type('string').describe('Country of the contact'),
    'country_code?': type('string | null').describe('Country code of the contact'),
    'created_at_ip?': type('string').describe('IP address when the contact was created'),
  }).describe('The object containing additional attributes related to the contact'),
  'custom_attributes?': type({}).describe('The custom attributes of the contact'),
  'email?': type('string').describe('The email address of the contact'),
  'id?': type('number.integer').describe('The ID of the contact'),
  'identifier?': type('string | null').describe('The identifier of the contact'),
  'name?': type('string').describe('The name of the contact'),
  'phone_number?': type('string | null').describe('The phone number of the contact'),
  'thumbnail?': type('string').describe('The thumbnail of the contact'),
  'blocked?': type('boolean').describe('Whether the contact is blocked'),
  'type?': type("'contact'").describe('The type of entity'),
})

export type ContactDetail = typeof ContactDetailSchema.infer

export const MessageDetailedSchema = type({
  'id?': type('number').describe('The ID of the message'),
  'content?': type('string').describe('The text content of the message'),
  'inbox_id?': type('number').describe('The ID of the inbox'),
  'conversation_id?': type('number').describe('The ID of the conversation'),
  'message_type?': type('0 | 1 | 2 | 3').describe(
    'The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)',
  ),
  'content_type?': type(
    "'text' | 'input_text' | 'input_textarea' | 'input_email' | 'input_select' | 'cards' | 'form' | 'article' | 'incoming_email' | 'input_csat' | 'integrations' | 'sticker' | 'voice_call'",
  ).describe('The type of the message content'),
  'status?': type("'sent' | 'delivered' | 'read' | 'failed'").describe('The status of the message'),
  'content_attributes?': type({
    'in_reply_to?': type('string | null').describe('ID of the message this is replying to'),
  }).describe('The content attributes for each content_type'),
  'echo_id?': type('string | null').describe('The echo ID of the message, used for deduplication'),
  'created_at?': type('number.integer').describe('The timestamp when message was created'),
  'private?': type('boolean').describe(
    'The flag which shows whether the message is private or not',
  ),
  'source_id?': type('string | null').describe('The source ID of the message'),
  'sender?': ContactDetailSchema,
  'attachments?': type(
    type({
      'id?': type('number').describe('The ID of the attachment'),
      'message_id?': type('number').describe('The ID of the message'),
      'file_type?': type(
        "'image' | 'video' | 'audio' | 'file' | 'location' | 'fallback' | 'share' | 'story_mention' | 'contact' | 'ig_reel'",
      ).describe('The type of the attached file'),
      'account_id?': type('number').describe('The ID of the account'),
      'data_url?': type('string').describe('The URL of the attached file'),
      'thumb_url?': type('string').describe('The thumbnail URL of the attached file'),
      'file_size?': type('number').describe('The size of the attached file in bytes'),
    }),
  )
    .array()
    .describe('The list of attachments associated with the message'),
})

export type MessageDetailed = typeof MessageDetailedSchema.infer

export const ConversationMetaSchema = type({
  'labels?': type('string[]').describe('Labels associated with the conversation'),
  'additional_attributes?': type({
    'browser?': type({
      'device_name?': type('string').describe('Name of the device'),
      'browser_name?': type('string').describe('Name of the browser'),
      'platform_name?': type('string').describe('Name of the platform'),
      'browser_version?': type('string').describe('Version of the browser'),
      'platform_version?': type('string').describe('Version of the platform'),
    }),
    'referer?': type('string').describe('Referrer URL'),
    'initiated_at?': type({
      'timestamp?': type('string').describe('Timestamp when the conversation was initiated'),
    }),
    'browser_language?': type('string').describe('Browser language setting'),
    'conversation_language?': type('string').describe('Conversation language'),
  }).describe('Additional attributes of the conversation'),
  'contact?': ContactDetailSchema,
  'assignee?': type(AgentSchema).or('null').describe('The agent assigned to the conversation'),
  'agent_last_seen_at?': type('string | null').describe(
    'Timestamp when the agent last saw the conversation',
  ),
  'assignee_last_seen_at?': type('string | null').describe(
    'Timestamp when the assignee last saw the conversation',
  ),
})

export type ConversationMeta = typeof ConversationMetaSchema.infer

export const ConversationMessagesSchema = type({
  'meta?': ConversationMetaSchema,
  'payload?': type(MessageDetailedSchema).array().describe('List of messages in the conversation'),
})

export type ConversationMessages = typeof ConversationMessagesSchema.infer

export const ContactMetaSchema = type({
  'count?': type('number.integer').describe('Total number of contacts'),
  'current_page?': type('string | number.integer').describe('Current page number'),
})

export type ContactMeta = typeof ContactMetaSchema.infer

export const ContactInboxSchema = type({
  'source_id?': type('string').describe('Source identifier for the contact inbox'),
  'inbox?': type({
    'id?': type('number.integer').describe('ID of the inbox'),
    'avatar_url?': type('string').describe('URL for the inbox avatar'),
    'channel_id?': type('number.integer').describe('ID of the channel'),
    'name?': type('string').describe('Name of the inbox'),
    'channel_type?': type('string').describe('Type of channel'),
    'provider?': type('string | null').describe('Provider of the inbox'),
  }),
})

export type ContactInbox = typeof ContactInboxSchema.infer

export const ContactListItemSchema = type({
  'additional_attributes?': type({
    'city?': type('string').describe('City of the contact'),
    'country?': type('string').describe('Country of the contact'),
    'country_code?': type('string | null').describe('Country code of the contact'),
    'created_at_ip?': type('string').describe('IP address when the contact was created'),
  }).describe('The object containing additional attributes related to the contact'),
  'availability_status?': type("'online' | 'offline'").describe(
    'Availability status of the contact',
  ),
  'email?': type('string | null').describe('The email address of the contact'),
  'id?': type('number.integer').describe('The ID of the contact'),
  'name?': type('string').describe('The name of the contact'),
  'phone_number?': type('string | null').describe('The phone number of the contact'),
  'blocked?': type('boolean').describe('Whether the contact is blocked'),
  'identifier?': type('string | null').describe('The identifier of the contact'),
  'thumbnail?': type('string').describe('The thumbnail of the contact'),
  'custom_attributes?': type({}).describe('The custom attributes of the contact'),
  'last_activity_at?': type('number.integer | null').describe('Timestamp of last activity'),
  'created_at?': type('number.integer').describe('Timestamp when contact was created'),
  'contact_inboxes?': type(ContactInboxSchema)
    .array()
    .describe('List of inboxes associated with this contact'),
})

export type ContactListItem = typeof ContactListItemSchema.infer

export const ContactsListResponseSchema = type({
  'meta?': ContactMetaSchema,
  'payload?': type(ContactListItemSchema).array().describe('List of contacts'),
})

export type ContactsListResponse = typeof ContactsListResponseSchema.infer

export const ContactShowResponseSchema = type({ 'payload?': ContactListItemSchema })

export type ContactShowResponse = typeof ContactShowResponseSchema.infer

export const ContactConversationMessageSchema = type({
  'id?': type('number.integer').describe('ID of the message'),
  'content?': type('string').describe('Content of the message'),
  'account_id?': type('number.integer').describe('ID of the account'),
  'inbox_id?': type('number.integer').describe('ID of the inbox'),
  'conversation_id?': type('number.integer').describe('ID of the conversation'),
  'message_type?': type('number.integer').describe('Type of the message'),
  'created_at?': type('number.integer').describe('Timestamp when message was created'),
  'updated_at?': type('string').describe('Formatted datetime when message was updated'),
  'private?': type('boolean').describe('Whether the message is private'),
  'status?': type('string').describe('Status of the message'),
  'source_id?': type('string | null').describe('Source ID of the message'),
  'content_type?': type('string').describe('Type of the content'),
  'content_attributes?': type({}).describe('Attributes of the content'),
  'sender_type?': type('string | null').describe('Type of the sender'),
  'sender_id?': type('number.integer | null').describe('ID of the sender'),
  'external_source_ids?': type({}).describe('External source IDs'),
  'additional_attributes?': type({}).describe('Additional attributes of the message'),
  'processed_message_content?': type('string | null').describe('Processed message content'),
  'sentiment?': type({}).describe('Sentiment analysis of the message'),
  'conversation?': type({
    'assignee_id?': type('number.integer | null').describe('ID of the assignee'),
    'unread_count?': type('number.integer').describe('Count of unread messages'),
    'last_activity_at?': type('number.integer').describe('Timestamp of last activity'),
    'contact_inbox?': type({
      'source_id?': type('string').describe('Source ID of the contact inbox'),
    }).describe('Contact inbox details'),
  }).describe('Conversation details'),
  'sender?': type({
    'id?': type('number.integer').describe('ID of the sender'),
    'name?': type('string').describe('Name of the sender'),
    'available_name?': type('string').describe('Available name of the sender'),
    'avatar_url?': type('string').describe("URL of the sender's avatar"),
    'type?': type('string').describe('Type of the sender'),
    'availability_status?': type('string').describe('Availability status of the sender'),
    'thumbnail?': type('string').describe('Thumbnail URL of the sender'),
  }).describe('Details of the sender'),
})

export type ContactConversationMessage = typeof ContactConversationMessageSchema.infer

export const ContactConversationsResponseSchema = type({
  'payload?': type(
    type(ConversationSchema).and(
      type({
        'meta?': type({
          'sender?': type({
            'additional_attributes?': type({}).describe('The additional attributes of the sender'),
            'availability_status?': type('string').describe(
              'The availability status of the sender',
            ),
            'email?': type('string | null').describe('The email of the sender'),
            'id?': type('number').describe('ID fo the sender'),
            'name?': type('string').describe('The name of the sender'),
            'phone_number?': type('string | null').describe('The phone number of the sender'),
            'blocked?': type('boolean').describe('Whether the sender is blocked'),
            'identifier?': type('string | null').describe('The identifier of the sender'),
            'thumbnail?': type('string | null').describe('Avatar URL of the contact'),
            'custom_attributes?': type({}).describe('The custom attributes of the sender'),
            'last_activity_at?': type('number').describe('The last activity at of the sender'),
            'created_at?': type('number').describe('The created at of the sender'),
          }),
          'channel?': type('string').describe('Channel Type'),
          'assignee?': UserSchema,
          'hmac_verified?': type('boolean').describe('Whether the hmac is verified'),
        }),
      }),
    ),
  )
    .array()
    .describe('List of conversations for the contact'),
})

export type ContactConversationsResponse = typeof ContactConversationsResponseSchema.infer

export const ContactableInboxesResponseSchema = type({
  'payload?': type(ContactInboxSchema)
    .array()
    .describe('List of contactable inboxes for the contact'),
})

export type ContactableInboxesResponse = typeof ContactableInboxesResponseSchema.infer

export const ReportingEventSchema = type({
  'id?': type('number').describe('ID of the reporting event'),
  'name?': type('string').describe(
    'Name of the event (e.g., first_response, resolution, reply_time)',
  ),
  'value?': type('number').describe('Value of the metric in seconds'),
  'value_in_business_hours?': type('number').describe(
    'Value of the metric in seconds, calculated only for business hours',
  ),
  'event_start_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the event started'),
  'event_end_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the event ended'),
  'account_id?': type('number').describe('ID of the account'),
  'conversation_id?': type('number | null').describe('ID of the conversation'),
  'inbox_id?': type('number | null').describe('ID of the inbox'),
  'user_id?': type('number | null').describe('ID of the user/agent'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the reporting event was created'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp when the reporting event was last updated'),
})

export type ReportingEvent = typeof ReportingEventSchema.infer

export const ReportingEventMetaSchema = type({
  'count?': type('number.integer').describe('Total number of reporting events'),
  'current_page?': type('number.integer').describe('Current page number'),
  'total_pages?': type('number.integer').describe('Total number of pages'),
})

export type ReportingEventMeta = typeof ReportingEventMetaSchema.infer

export const ReportingEventsListResponseSchema = type({
  'meta?': ReportingEventMetaSchema,
  'payload?': type(ReportingEventSchema).array().describe('List of reporting events'),
})

export type ReportingEventsListResponse = typeof ReportingEventsListResponseSchema.infer

export const CampaignSchema = type({
  'id?': type('number.integer').describe(
    'Account-scoped campaign ID. Use this value in campaign API paths.',
  ),
  'title?': 'string',
  'description?': 'string | null',
  'account_id?': 'number.integer',
  'inbox?': InboxSchema,
  'sender?': type('unknown').describe(
    'Sender details, or an empty object when no sender is assigned.',
  ),
  'message?': 'string',
  'template_params?': 'unknown | null',
  'campaign_status?': "'active' | 'processing' | 'completed'",
  'campaign_type?': type("'ongoing' | 'one_off'").describe(
    'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
  ),
  'enabled?': 'boolean',
  'scheduled_at?': type('number.integer').describe(
    'Scheduled time in Unix seconds. Only present for one-off campaigns.',
  ),
  'started_at?': type('number.integer | null').describe(
    'Start time in Unix seconds. Only present for one-off campaigns.',
  ),
  'completed_at?': type('number.integer | null').describe(
    'Completion time in Unix seconds. Only present for one-off campaigns.',
  ),
  'audience?': type(type(type({ 'type?': 'string', 'id?': 'number.integer' })).array())
    .or('null')
    .describe('Audience for a one-off campaign. Only present for one-off campaigns.'),
  'trigger_rules?': 'unknown',
  'trigger_only_during_business_hours?': 'boolean',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Campaign = typeof CampaignSchema.infer

export const CampaignWhatsappTemplateParamsSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("Name of the approved template in the selected inbox's message_templates."),
  language: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Language code matching that template in the selected inbox.'),
  'namespace?': type('string').describe(
    'Template namespace, when present in the selected template.',
  ),
  'category?': type('string').describe('Category of the selected template.'),
  'processed_params?': type({
    'body?': type({ '[string]': 'string' }),
    'header?': type('unknown').describe(
      'Text parameter values or media_url, media_type, and optional media_name for a media header.',
    ),
    'footer?': type({ '[string]': 'string' }),
    'buttons?': 'unknown[]',
  }).describe(
    "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
  ),
})

export type CampaignWhatsappTemplateParams = typeof CampaignWhatsappTemplateParamsSchema.infer

export const CampaignFieldsSchema = type({
  'title?': type('string').describe('Campaign title.'),
  'description?': type('string | null').describe('Internal description of the campaign.'),
  'inbox_id?': type('number.integer').describe(
    'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
  ),
  'sender_id?': type('number.integer | null').describe(
    'ID of a user in this account to use as the campaign sender.',
  ),
  'message?': type('string').describe('Campaign message content.'),
  'enabled?': type('boolean').describe(
    'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
  ),
  'scheduled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
  ),
  'audience?': type(
    type(
      type({
        type: "'Label'",
        id: type('number.integer').describe('ID of a label in this account.'),
      }),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
    ),
  'trigger_rules?': type('unknown').describe(
    'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
  ),
  'trigger_only_during_business_hours?': type('boolean').describe(
    'Restrict an ongoing website campaign to inbox business hours.',
  ),
  'template_params?': CampaignWhatsappTemplateParamsSchema,
})

export type CampaignFields = typeof CampaignFieldsSchema.infer

export const CampaignCreatePayloadSchema = type({
  campaign: type(
    type(CampaignFieldsSchema).and(
      type({ title: 'unknown', inbox_id: 'unknown', message: 'unknown' }),
    ),
  )
    .and(
      type(
        type(
          type({ trigger_rules: type({ url: 'string.url' }) }).describe(
            'For a Website inbox, supply URL trigger rules. An audience is not required.',
          ),
        ).or(
          type({ audience: 'unknown' }).describe(
            'For an SMS or Twilio SMS inbox, supply at least one audience label.',
          ),
        ),
      ).or(
        type({ audience: 'unknown', template_params: 'unknown' }).describe(
          'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
        ),
      ),
    )
    .describe(
      'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
    ),
})

export type CampaignCreatePayload = typeof CampaignCreatePayloadSchema.infer

export const CampaignUpdatePayloadSchema = type({ campaign: CampaignFieldsSchema })

export type CampaignUpdatePayload = typeof CampaignUpdatePayloadSchema.infer

export const AccountIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AgentBotIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const TeamIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const InboxIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const HookIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SourceIdParamsSchema = type('string')
export const ContactSortParamParamsSchema = type(
  "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
)
export const ConversationSortParamsSchema = type(
  "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
)
export const ConversationIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ConversationUuidParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CustomFilterIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const WebhookIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MessageIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PageParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PlatformUserIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ReportTypeParamsSchema = type("'account' | 'agent' | 'inbox' | 'label' | 'team'")
export const ReportMetricParamsSchema = type(
  "'conversations_count' | 'incoming_messages_count' | 'outgoing_messages_count' | 'avg_first_response_time' | 'avg_resolution_time' | 'resolutions_count'",
)
export const PublicInboxIdentifierParamsSchema = type('string')
export const PublicContactIdentifierParamsSchema = type('string')
export const PublicIdentifierHashParamsSchema = type('string')
export const PortalSlugParamsSchema = type('string')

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

export const postPlatformApiV1AccountsHandler = defineHandler({
  json: { '~standard': AccountCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PlatformAccountSchema['~standard'] },
})

export const getPlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PlatformAccountSchema['~standard'] },
})

export const deletePlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AccountCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PlatformAccountSchema['~standard'] },
})

export const getPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccountUserSchema['~standard'] },
})

export const postPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AccountUserCreateUpdatePayloadSchema['~standard'] },
  response: {
    '~standard': type({
      'account_id?': type('number.integer').describe('The ID of the account'),
      'user_id?': type('number.integer').describe('The ID of the user'),
      'role?': type('string').describe('whether user is an administrator or agent'),
    })['~standard'],
  },
})

export const deletePlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlatformApiV1AgentBotsHandler = defineHandler({
  response: {
    '~standard': type(AgentBotSchema).array().describe('Array of agent bots')['~standard'],
  },
})

export const postPlatformApiV1AgentBotsHandler = defineHandler({
  json: { '~standard': PlatformAgentBotCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const getPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const deletePlatformApiV1AgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PlatformAgentBotCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const postPlatformApiV1UsersHandler = defineHandler({
  json: { '~standard': UserCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getPlatformApiV1UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const deletePlatformApiV1UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPlatformApiV1UsersIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UserCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getPlatformApiV1UsersIdLoginHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'url?': type('string').describe('SSO url to autenticate the user') })[
      '~standard'
    ],
  },
})

export const postPlatformApiV1UsersIdTokenHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'access_token?': type('string').describe('Access token of the user'),
      'expiry?': type('number.integer | null').describe('Expiry timestamp'),
      'user?': type({
        'id?': type('number.integer').describe('User ID'),
        'name?': type('string').describe("User's full name"),
        'display_name?': type('string').describe("User's display name"),
        'email?': type('string').describe("User's email address"),
        'pubsub_token?': type('string').describe("User's pubsub token"),
      }),
    })['~standard'],
  },
})

export const getPublicApiV1InboxesInboxIdentifierHandler = defineHandler({
  param: { '~standard': type({ inbox_identifier: 'string' })['~standard'] },
  response: { '~standard': PublicInboxSchema['~standard'] },
})

export const postPublicApiV1InboxesInboxIdentifierContactsHandler = defineHandler({
  param: { '~standard': type({ inbox_identifier: 'string' })['~standard'] },
  json: { '~standard': PublicContactCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PublicContactSchema['~standard'] },
})

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ inbox_identifier: 'string', contact_identifier: 'string' })['~standard'],
  },
  response: { '~standard': PublicContactSchema['~standard'] },
})

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler(
  {
    param: {
      '~standard': type({ inbox_identifier: 'string', contact_identifier: 'string' })['~standard'],
    },
    json: { '~standard': PublicContactCreateUpdatePayloadSchema['~standard'] },
    response: { '~standard': PublicContactRecordSchema['~standard'] },
  },
)

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: {
      '~standard': type({ inbox_identifier: 'string', contact_identifier: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    response: {
      '~standard': type(PublicConversationSchema).array().describe('Array of conversations')[
        '~standard'
      ],
    },
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: {
      '~standard': type({ inbox_identifier: 'string', contact_identifier: 'string' })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    json: { '~standard': PublicConversationCreatePayloadSchema['~standard'] },
    response: { '~standard': PublicConversationSchema['~standard'] },
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    response: { '~standard': PublicConversationSchema['~standard'] },
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    response: { '~standard': PublicConversationSchema['~standard'] },
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: {
      '~standard': type({ 'identifier_hash?': 'string', typing_status: 'string' })['~standard'],
    },
    json: {
      '~standard': type({
        'typing_status?': type("'on' | 'off'").describe('The typing status to set'),
      })['~standard'],
    },
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    response: {
      '~standard': type(PublicMessageSchema).array().describe('Array of messages')['~standard'],
    },
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    json: { '~standard': PublicMessageCreatePayloadSchema['~standard'] },
    response: { '~standard': PublicMessageSchema['~standard'] },
  })

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        inbox_identifier: 'string',
        contact_identifier: 'string',
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    query: { '~standard': type({ 'identifier_hash?': 'string' })['~standard'] },
    json: { '~standard': PublicMessageUpdatePayloadSchema['~standard'] },
    response: { '~standard': PublicMessageSchema['~standard'] },
  })

export const getSurveyResponsesConversationUuidHandler = defineHandler({
  param: {
    '~standard': type({
      conversation_uuid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AccountShowResponseSchema['~standard'] },
})

export const patchApiV1AccountsAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'name?': type('string').describe('Name of the account'),
      'locale?': type('string').describe('The locale of the account'),
      'domain?': type('string').describe('The domain of the account'),
      'support_email?': type('string').describe('The support email of the account'),
      'auto_resolve_after?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= 10 & number.integer <= 1439856'),
        )
          .or('null')
          .describe('Auto resolve conversations after specified minutes'),
      ),
      'auto_resolve_message?': type('string | null').describe(
        'Message to send when auto resolving',
      ),
      'auto_resolve_ignore_waiting?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Whether to ignore waiting conversations for auto resolve'),
      ),
      'industry?': type('string').describe('Industry type'),
      'company_size?': type('string').describe('Company size'),
      'timezone?': type('string').describe('Account timezone'),
    })['~standard'],
  },
  json: { '~standard': AccountUpdatePayloadSchema['~standard'] },
  response: { '~standard': AccountDetailSchema['~standard'] },
})

export const getApiV1AccountsAccountIdAuditLogsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
      'types?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'since?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'until?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'desc' | 'asc'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      'per_page?': type('number.integer').describe('Number of items per page'),
      'total_entries?': type('number.integer').describe('Total number of audit log entries'),
      'current_page?': type('number.integer').describe('Current page number'),
      'audit_logs?': type(AuditLogSchema).array().describe('Array of audit log entries'),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(AgentBotSchema).array().describe('Array of agent bots')['~standard'],
  },
})

export const postApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AgentBotCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const getApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AgentBotCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const getApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(AgentSchema).array().describe('Array of all active agents')['~standard'],
  },
})

export const postApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AgentCreatePayloadSchema['~standard'] },
  response: { '~standard': AgentSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AgentUpdatePayloadSchema['~standard'] },
  response: { '~standard': AgentSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(CannedResponseSchema).array().describe('Array of all canned responses')[
      '~standard'
    ],
  },
})

export const postApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CannedResponseCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CannedResponseSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CannedResponseCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CannedResponseSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ attribute_model: "'0' | '1'" })['~standard'] },
  response: {
    '~standard': type(CustomAttributeSchema).array().describe('Array of all custom attributes')[
      '~standard'
    ],
  },
})

export const postApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomAttributeCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CustomAttributeSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomAttributeSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomAttributeCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CustomAttributeSchema['~standard'] },
})

export const getApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'sort?':
        "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactsListResponseSchema['~standard'] },
})

export const postApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ContactCreatePayloadSchema['~standard'] },
  response: { '~standard': ExtendedContactSchema['~standard'] },
})

export const getApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactShowResponseSchema['~standard'] },
})

export const putApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': ContactUpdatePayloadSchema['~standard'] },
  response: { '~standard': ContactBaseSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdContactsIdConversationsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactConversationsResponseSchema['~standard'] },
})

export const getApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactLabelsSchema['~standard'] },
})

export const postApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      labels: type('string[]').describe('Array of labels (comma-separated strings)'),
    })['~standard'],
  },
  response: { '~standard': ContactLabelsSchema['~standard'] },
})

export const getApiV1AccountsAccountIdContactsSearchHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'q?': 'string',
      'sort?':
        "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactsListResponseSchema['~standard'] },
})

export const postApiV1AccountsAccountIdContactsFilterHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'payload?': type(
        type({
          'attribute_key?': type('string').describe('filter attribute name'),
          'filter_operator?': type(
            "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
          ).describe('filter operator name'),
          'values?': type('string[]').describe('array of the attribute values to filter'),
          'timezone?': type('string').describe(
            'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
          ),
          'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': ContactsListResponseSchema['~standard'] },
})

export const postApiV1AccountsAccountIdContactsIdContactInboxesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      inbox_id: type('number').describe('The ID of the inbox'),
      'source_id?': type('string').describe('Contact Inbox Source Id'),
    })['~standard'],
  },
  response: { '~standard': ContactInboxesSchema['~standard'] },
})

export const getApiV1AccountsAccountIdContactsIdContactableInboxesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ContactableInboxesResponseSchema['~standard'] },
})

export const postApiV1AccountsAccountIdDataExportsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'column_names?': type('string[]').describe(
        'Contact column names to export. Omitted or empty uses the default columns.',
      ),
      'payload?': type(
        type({
          attribute_key: 'string',
          'attribute_model?': 'string | null',
          filter_operator: 'string',
          'query_operator?': 'string | null',
          'custom_attribute_type?': 'string | null',
          values: type('string | number | boolean')
            .array()
            .describe(
              'Values must match the selected attribute and operator; text attributes require strings.',
            ),
          'timezone?': type('string').describe('IANA timezone for date filters. Omit to use UTC.'),
          '+': 'reject',
        }),
      )
        .array()
        .describe(
          'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
        ),
      'label?': type('string').describe(
        'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
      ),
      'scope_name?': type('string').describe(
        'Display name for the selection. Does not filter contacts.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'number.integer',
      name: 'string',
      data_type: "'contacts'",
      status: "'pending' | 'processing' | 'completed' | 'failed'",
      export_options: type({}).describe(
        'Validated body options with default columns filled in and duplicate columns removed.',
      ),
      processed_records: 'number.integer',
      'total_records?': 'number.integer | null',
      'error_message?': 'string | null',
      'initiated_by?': type(
        type({ 'id?': 'number.integer', 'name?': 'string', 'email?': 'string' }),
      ).or('null'),
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'updated_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'started_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'completed_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'artifacts_expired_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).or('null'),
      'stalled?': 'boolean',
      downloadable: 'boolean',
      'can_rerun?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1AccountsAccountIdActionsContactMergeHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      base_contact_id: type('number.integer').describe(
        'ID of the contact that will remain after the merge and receive all data',
      ),
      mergee_contact_id: type('number.integer').describe(
        'ID of the contact that will be merged into the base contact and deleted',
      ),
    })['~standard'],
  },
  response: { '~standard': ContactBaseSchema['~standard'] },
})

export const getApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AutomationRuleSchema['~standard'] },
})

export const postApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AutomationRuleCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AutomationRuleSchema['~standard'] },
})

export const getApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': AutomationRuleSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AutomationRuleCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': AutomationRuleSchema['~standard'] },
})

export const getApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PortalSchema['~standard'] },
})

export const postApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': PortalCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortalSchema['~standard'] },
})

export const getApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      portal_slug: 'string',
    })['~standard'],
  },
  response: { '~standard': PortalItemSchema['~standard'] },
})

export const patchApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      portal_slug: 'string',
    })['~standard'],
  },
  json: { '~standard': PortalCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': PortalSingleSchema['~standard'] },
})

export const postApiV1AccountsAccountIdPortalsPortalSlugCategoriesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      portal_slug: 'string',
    })['~standard'],
  },
  json: { '~standard': CategoryCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CategorySchema['~standard'] },
})

export const postApiV1AccountsAccountIdPortalsPortalSlugArticlesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      portal_slug: 'string',
    })['~standard'],
  },
  json: { '~standard': ArticleCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': ArticleSchema['~standard'] },
})

export const getApiV1AccountsAccountIdConversationsMetaHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'status?': "'all' | 'open' | 'resolved' | 'pending' | 'snoozed'",
      'q?': 'string',
      'inbox_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'team_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'meta?': type({
        'mine_count?': 'number',
        'unassigned_count?': 'number',
        'assigned_count?': 'number',
        'all_count?': 'number',
      }),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'assignee_type?': "'me' | 'unassigned' | 'all' | 'assigned'",
      'status?': "'all' | 'open' | 'resolved' | 'pending' | 'snoozed'",
      'sort_by?':
        "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
      'q?': 'string',
      'inbox_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'team_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConversationListSchema['~standard'] },
})

export const postApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': ConversationCreatePayloadSchema['~standard'] },
  response: {
    '~standard': type({
      'id?': type('number').describe('ID of the conversation'),
      'account_id?': type('number').describe('Account Id'),
      'inbox_id?': type('number').describe('ID of the inbox'),
    })['~standard'],
  },
})

export const postApiV1AccountsAccountIdConversationsFilterHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'sort_by?':
        "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      'payload?': type(
        type({
          'attribute_key?': type('string').describe('filter attribute name'),
          'filter_operator?': type(
            "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
          ).describe('filter operator name'),
          'values?': type('string[]').describe('array of the attribute values to filter'),
          'timezone?': type('string').describe(
            'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
          ),
          'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': ConversationListSchema['~standard'] },
})

export const getApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConversationShowSchema['~standard'] },
})

export const patchApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
        'The priority of the conversation. Set to null to clear the priority.',
      ),
      'sla_policy_id?': type('number').describe(
        'The ID of the SLA policy (Available only in Enterprise edition)',
      ),
    })['~standard'],
  },
  response: { '~standard': ConversationSchema['~standard'] },
})

export const postApiV1AccountsAccountIdConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        status: type("'open' | 'resolved' | 'pending' | 'snoozed'").describe(
          'The status of the conversation',
        ),
        'snoozed_until?': type('number').describe(
          'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'meta?': type({}),
        'payload?': type({
          'success?': 'boolean',
          'current_status?': "'open' | 'resolved' | 'pending' | 'snoozed'",
          'conversation_id?': 'number',
        }),
      })['~standard'],
    },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdTogglePriorityHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
          'The priority of the conversation. Omit or set to null to clear the priority.',
        ),
      })['~standard'],
    },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        typing_status: type("'on' | 'off'").describe('Typing status to set.'),
        'is_private?': type('boolean').describe('Whether the typing event is for private notes.'),
      })['~standard'],
    },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: { '~standard': ConversationShowSchema['~standard'] },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdCustomAttributesHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        custom_attributes: type({}).describe(
          'The custom attributes to be set for the conversation',
        ),
        'merge?': type('boolean').describe(
          'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'custom_attributes?': type({}).describe('The custom attributes of the conversation'),
      })['~standard'],
    },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        custom_attributes: type('string[]').describe(
          'The list of custom attribute keys to remove from the conversation',
        ),
      })['~standard'],
    },
    response: {
      '~standard': type({
        'custom_attributes?': type({}).describe(
          'The remaining custom attributes of the conversation',
        ),
      })['~standard'],
    },
  })

export const postApiV1AccountsAccountIdConversationsConversationIdAssignmentsHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        'assignee_id?': type('number').describe('Id of the assignee user'),
        'team_id?': type('number').describe(
          'Id of the team. If the assignee_id is present, this param would be ignored',
        ),
      })['~standard'],
    },
    response: { '~standard': UserSchema['~standard'] },
  })

export const getApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ConversationLabelsSchema['~standard'] },
})

export const postApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      labels: type('string[]').describe('Array of labels (comma-separated strings)'),
    })['~standard'],
  },
  response: { '~standard': ConversationLabelsSchema['~standard'] },
})

export const getApiV1AccountsAccountIdConversationsConversationIdReportingEventsHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    response: {
      '~standard': type(ReportingEventSchema)
        .array()
        .describe('Array of reporting events for the conversation')['~standard'],
    },
  })

export const getApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BrandedEmailLayoutSchema['~standard'] },
})

export const patchApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': AccountBrandedEmailLayoutPayloadSchema['~standard'] },
  response: { '~standard': BrandedEmailLayoutSchema['~standard'] },
})

export const getApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'payload?': type(InboxSchema).array().describe('Array of inboxes') })[
      '~standard'
    ],
  },
})

export const postApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': InboxCreatePayloadSchema['~standard'] },
  response: { '~standard': InboxSchema['~standard'] },
})

export const getApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': InboxSchema['~standard'] },
})

export const patchApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': InboxUpdatePayloadSchema['~standard'] },
  response: { '~standard': InboxSchema['~standard'] },
})

export const getApiV1AccountsAccountIdInboxesIdMessageTemplatesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'name?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'payload?': type('unknown[]').describe(
        'Native or Twilio WhatsApp message templates available for the inbox',
      ),
      'meta?': type({
        'last_sync_attempt_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('Time when template synchronization was last attempted'),
      }),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdInboxesIdAgentBotHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': AgentBotSchema['~standard'] },
})

export const postApiV1AccountsAccountIdInboxesIdSetAgentBotHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': type({ agent_bot: type('number').describe('Agent bot ID') })['~standard'] },
})

export const getApiV1AccountsAccountIdInboxMembersInboxIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      inbox_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'payload?': type(AgentSchema).array().describe('Array of all active agents'),
    })['~standard'],
  },
})

export const postApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      inbox_id: type('number.integer').describe('The ID of the inbox'),
      user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'payload?': type(AgentSchema).array().describe('Array of all active agents'),
    })['~standard'],
  },
})

export const deleteApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      inbox_id: type('string').describe('The ID of the inbox'),
      user_ids: type('number.integer[]').describe('IDs of users to be deleted from the inbox'),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      inbox_id: type('string').describe('The ID of the inbox'),
      user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'payload?': type(AgentSchema).array().describe('Array of all active agents'),
    })['~standard'],
  },
})

export const getApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'payload?': type(LabelSchema).array().describe('Array of labels') })[
      '~standard'
    ],
  },
})

export const postApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': LabelCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const getApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': LabelSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  json: { '~standard': LabelCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': LabelSchema['~standard'] },
})

export const getApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'after?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'before?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'meta?': type({
        'labels?': 'string[]',
        'additional_attributes?': type({}),
        'contact?': ContactSchema,
        'assignee?': AgentSchema,
        'agent_last_seen_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'assignee_last_seen_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
      }),
      'payload?': type(MessageSchema).array().describe('Array of messages'),
    })['~standard'],
  },
})

export const postApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'content?': type('string').describe('The content of the message'),
      'message_type?': type("'outgoing' | 'incoming'").describe('The type of the message'),
      'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Flag to identify if it is a private note'),
      'content_type?': type(
        "'text' | 'input_email' | 'cards' | 'input_select' | 'form' | 'article'",
      ).describe('Content type of the message'),
      'content_attributes?': type({}).describe('Attributes based on the content type'),
      'attachments[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('File[]')
        .describe('Files to attach to the message'),
    }).describe('Form data payload for creating a message with file attachments.')['~standard'],
  },
  json: { '~standard': ConversationMessageCreatePayloadSchema['~standard'] },
  response: { '~standard': type(GenericIdSchema).and(MessageSchema)['~standard'] },
})

export const deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
  })

export const patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: {
      '~standard': type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      })['~standard'],
    },
    json: {
      '~standard': type({
        status: type("'sent' | 'delivered' | 'read' | 'failed'").describe(
          'The new status of the message',
        ),
        'external_error?': type('string').describe(
          'Error description, stored only when status is failed',
        ),
      })['~standard'],
    },
    response: { '~standard': type(GenericIdSchema).and(MessageSchema)['~standard'] },
  })

export const getApiV1AccountsAccountIdIntegrationsAppsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'payload?': type(IntegrationsAppSchema).array().describe('Array of Integration apps'),
    })['~standard'],
  },
})

export const postApiV1AccountsAccountIdIntegrationsHooksHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': IntegrationsHookCreatePayloadSchema['~standard'] },
  response: { '~standard': IntegrationsHookSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      hook_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      hook_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': IntegrationsHookUpdatePayloadSchema['~standard'] },
  response: { '~standard': IntegrationsHookSchema['~standard'] },
})

export const getApiV1ProfileHandler = defineHandler({
  response: { '~standard': UserSchema['~standard'] },
})

export const putApiV1ProfileHandler = defineHandler({
  form: {
    '~standard': type({
      profile: type({
        'name?': 'string',
        'email?': 'string',
        'display_name?': 'string',
        'message_signature?': 'string',
        'phone_number?': 'string',
        'current_password?': 'string',
        'password?': 'string',
        'password_confirmation?': 'string',
        'avatar?': 'File',
        'ui_settings?': type({}),
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      profile: type({
        'name?': 'string',
        'email?': 'string',
        'display_name?': 'string',
        'message_signature?': 'string',
        'phone_number?': 'string',
        'current_password?': 'string',
        'password?': 'string',
        'password_confirmation?': 'string',
        'ui_settings?': type({}),
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const getApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(TeamSchema).array().describe('Array of teams')['~standard'] },
})

export const postApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TeamCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': TeamSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': TeamCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(AgentSchema).array().describe('Array of all agents in the team')['~standard'],
  },
})

export const postApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
    })['~standard'],
  },
  response: {
    '~standard': type(AgentSchema).array().describe('Array of all active agents')['~standard'],
  },
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user_ids: type('number.integer[]').describe('IDs of users to be deleted from the team'),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: {
    '~standard': type({
      user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
    })['~standard'],
  },
  response: {
    '~standard': type(AgentSchema).array().describe('Array of all agents in the team')['~standard'],
  },
})

export const getApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'filter_type?': "'conversation' | 'contact' | 'report'" })['~standard'],
  },
  response: {
    '~standard': type(CustomFilterSchema).array().describe('Array of custom filters')['~standard'],
  },
})

export const postApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({ 'filter_type?': "'conversation' | 'contact' | 'report'" })['~standard'],
  },
  json: { '~standard': CustomFilterCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CustomFilterSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      custom_filter_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CustomFilterSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      custom_filter_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      custom_filter_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CustomFilterCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': CustomFilterSchema['~standard'] },
})

export const getApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type(WebhookSchema).array().describe('Array of webhook objects')['~standard'],
  },
})

export const postApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhookCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      webhook_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      webhook_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': WebhookCreateUpdatePayloadSchema['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getApiV1AccountsAccountIdReportingEventsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'since?': 'string',
      'until?': 'string',
      'inbox_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'user_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': 'string',
    })['~standard'],
  },
  response: { '~standard': ReportingEventsListResponseSchema['~standard'] },
})

export const getApiV2AccountsAccountIdReportsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      metric:
        "'conversations_count' | 'incoming_messages_count' | 'outgoing_messages_count' | 'avg_first_response_time' | 'avg_resolution_time' | 'resolutions_count'",
      type: "'account' | 'agent' | 'inbox' | 'label' | 'team'",
      'id?': 'string',
      'since?': 'string',
      'until?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(type({ 'value?': 'string', 'timestamp?': 'number' }))
      .array()
      .describe('Array of date based conversation statistics')['~standard'],
  },
})

export const getApiV2AccountsAccountIdReportsSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      type: "'account' | 'agent' | 'inbox' | 'label' | 'team'",
      'id?': 'string',
      'since?': 'string',
      'until?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountSummarySchema['~standard'] },
})

export const getApiV2AccountsAccountIdReportsConversationsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ type: "'account'" })['~standard'] },
  response: {
    '~standard': type({
      'open?': 'number',
      'unattended?': 'number',
      'unassigned?': 'number',
    }).describe('Object of account conversation metrics')['~standard'],
  },
})

export const getApiV2AccountsAccountIdReportsConversationsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ type: "'agent'", 'user_id?': 'string' })['~standard'] },
  response: {
    '~standard': type(AgentConversationMetricsSchema)
      .array()
      .describe('Array of agent based conversation metrics')['~standard'],
  },
})

export const getApiV2AccountsAccountIdSummaryReportsChannelHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'since?': 'string', 'until?': 'string' })['~standard'] },
  response: { '~standard': ChannelSummarySchema['~standard'] },
})

export const getApiV2AccountsAccountIdSummaryReportsInboxHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': 'string',
      'until?': 'string',
      'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': InboxSummarySchema['~standard'] },
})

export const getApiV2AccountsAccountIdSummaryReportsAgentHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': 'string',
      'until?': 'string',
      'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AgentSummarySchema['~standard'] },
})

export const getApiV2AccountsAccountIdSummaryReportsTeamHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': 'string',
      'until?': 'string',
      'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TeamSummarySchema['~standard'] },
})

export const getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: { '~standard': type({ 'since?': 'string', 'until?': 'string' })['~standard'] },
  response: { '~standard': FirstResponseTimeDistributionSchema['~standard'] },
})

export const getApiV2AccountsAccountIdReportsInboxLabelMatrixHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': 'string',
      'until?': 'string',
      'inbox_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'label_ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': InboxLabelMatrixSchema['~standard'] },
})

export const getApiV2AccountsAccountIdReportsOutgoingMessagesCountHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'since?': 'string',
      'until?': 'string',
      group_by: "'agent' | 'team' | 'inbox' | 'label'",
    })['~standard'],
  },
  response: { '~standard': OutgoingMessagesCountSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(CampaignSchema).array()['~standard'] },
})

export const postApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CampaignCreatePayloadSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const deleteApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': CampaignUpdatePayloadSchema['~standard'] },
  response: { '~standard': CampaignSchema['~standard'] },
})

export const getAccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      conversation_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ConversationMessagesSchema['~standard'] },
})
