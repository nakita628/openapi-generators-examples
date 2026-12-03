import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RequestErrorSchema = v.partial(
  v.object({ field: v.string(), message: v.string(), code: v.string() }),
)

export type RequestError = v.InferOutput<typeof RequestErrorSchema>

export const BadRequestErrorSchema = v.partial(
  v.object({ description: v.string(), errors: v.array(RequestErrorSchema) }),
)

export type BadRequestError = v.InferOutput<typeof BadRequestErrorSchema>

export const GenericIdSchema = v.partial(v.object({ id: v.number() }))

export type GenericId = v.InferOutput<typeof GenericIdSchema>

export const CannedResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the canned response')),
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account Id')),
    short_code: v.pipe(
      v.string(),
      v.description('Short Code for quick access of the canned response'),
    ),
    content: v.pipe(v.string(), v.description('Message content for canned response')),
    created_at: v.pipe(
      v.string(),
      v.description('The date and time when the canned response was created'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('The date and time when the canned response was updated'),
    ),
  }),
)

export type CannedResponse = v.InferOutput<typeof CannedResponseSchema>

export const CustomAttributeSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Identifier')),
    attribute_display_name: v.pipe(v.string(), v.description('Attribute display name')),
    attribute_display_type: v.pipe(
      v.string(),
      v.description(
        'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
      ),
    ),
    attribute_description: v.pipe(v.string(), v.description('Attribute description')),
    attribute_key: v.pipe(v.string(), v.description('Attribute unique key value')),
    regex_pattern: v.pipe(v.string(), v.description('Regex pattern')),
    regex_cue: v.pipe(v.string(), v.description('Regex cue')),
    attribute_values: v.pipe(v.string(), v.description('Attribute values')),
    attribute_model: v.pipe(
      v.string(),
      v.description('Attribute type(conversation_attribute/contact_attribute)'),
    ),
    default_value: v.pipe(v.string(), v.description('Attribute default value')),
    created_at: v.pipe(
      v.string(),
      v.description('The date and time when the custom attribute was created'),
    ),
    updated_at: v.pipe(
      v.string(),
      v.description('The date and time when the custom attribute was updated'),
    ),
  }),
)

export type CustomAttribute = v.InferOutput<typeof CustomAttributeSchema>

export const AutomationRuleItemSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the automation rule')),
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Account Id')),
    name: v.pipe(
      v.string(),
      v.description('The name of the rule'),
      v.metadata({ examples: ['Add label on message create event'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('Description to give more context about the rule'),
      v.metadata({
        examples: [
          'Add label support and sales on message create event if incoming message content contains text help',
        ],
      }),
    ),
    event_name: v.pipe(
      v.picklist(['conversation_created', 'conversation_updated', 'message_created']),
      v.description(
        'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
      ),
      v.metadata({ examples: ['message_created'] }),
    ),
    conditions: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              values: v.array(v.string()),
              attribute_key: v.string(),
              query_operator: v.string(),
              filter_operator: v.string(),
            }),
          ),
          v.metadata({
            examples: [
              {
                attribute_key: 'content',
                filter_operator: 'contains',
                values: ['help'],
                query_operator: 'and',
              },
            ],
          }),
        ),
      ),
      v.description('Array of conditions on which conversation/message filter would work'),
    ),
    actions: v.pipe(
      v.array(
        v.pipe(
          v.partial(v.object({ action_name: v.string(), action_params: v.array(v.string()) })),
          v.metadata({
            examples: [{ action_name: 'add_label', action_params: ['support', 'sales'] }],
          }),
        ),
      ),
      v.description('Array of actions which we perform when condition matches'),
    ),
    created_on: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when the rule was created'),
    ),
    active: v.pipe(v.boolean(), v.description('Enable/disable automation rule')),
  }),
)

export type AutomationRuleItem = v.InferOutput<typeof AutomationRuleItemSchema>

export const AutomationRuleSchema = v.partial(
  v.object({
    payload: v.pipe(
      v.union([
        v.pipe(
          v.array(AutomationRuleItemSchema),
          v.description('Array of automation rules (for listing endpoint)'),
        ),
        v.pipe(
          AutomationRuleItemSchema,
          v.description('Single automation rule (for show/create/update endpoints)'),
        ),
      ]),
      v.description('Response payload that contains automation rule(s)'),
    ),
  }),
)

export type AutomationRule = v.InferOutput<typeof AutomationRuleSchema>

export const PortalConfigSchema = v.pipe(
  v.partial(
    v.object({
      allowed_locales: v.pipe(
        v.array(
          v.partial(
            v.object({
              code: v.pipe(v.string(), v.description('The language code')),
              articles_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of articles in this locale'),
              ),
              categories_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of categories in this locale'),
              ),
            }),
          ),
        ),
        v.description('List of allowed locales for the portal'),
      ),
    }),
  ),
  v.description('Configuration settings for the portal'),
)

export type PortalConfig = v.InferOutput<typeof PortalConfigSchema>

export const InboxSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('ID of the inbox')),
    name: v.pipe(v.string(), v.description('The name of the inbox')),
    website_url: v.pipe(v.nullable(v.string()), v.description('Website URL')),
    page_id: v.pipe(
      v.nullable(v.string()),
      v.description('Facebook Page ID associated with the inbox'),
    ),
    instagram_id: v.pipe(
      v.nullable(v.string()),
      v.description('Instagram account ID associated with the inbox'),
    ),
    business_id: v.pipe(
      v.nullable(v.string()),
      v.description('TikTok business ID associated with the inbox'),
    ),
    provider_name: v.pipe(
      v.nullable(v.string()),
      v.description('Provider username or page name associated with the social inbox'),
    ),
    profile_id: v.pipe(
      v.nullable(v.string()),
      v.description('X profile ID associated with the inbox'),
    ),
    line_channel_id: v.pipe(
      v.nullable(v.string()),
      v.description('LINE channel ID associated with the inbox'),
    ),
    email: v.pipe(v.nullable(v.string()), v.description('Email address associated with the inbox')),
    bot_name: v.pipe(
      v.nullable(v.string()),
      v.description('Telegram bot name associated with the inbox'),
    ),
    inbox_identifier: v.pipe(
      v.nullable(v.string()),
      v.description('Public identifier associated with an API inbox'),
    ),
    channel_type: v.pipe(v.string(), v.description('The type of the inbox')),
    avatar_url: v.pipe(v.string(), v.description('The avatar image of the inbox')),
    widget_color: v.pipe(
      v.nullable(v.string()),
      v.description('Widget Color used for customization of the widget'),
    ),
    website_token: v.pipe(v.nullable(v.string()), v.description('Website Token')),
    enable_auto_assignment: v.pipe(
      v.boolean(),
      v.description('The flag which shows whether Auto Assignment is enabled or not'),
    ),
    web_widget_script: v.pipe(
      v.nullable(v.string()),
      v.description('Script used to load the website widget'),
    ),
    welcome_title: v.pipe(
      v.nullable(v.string()),
      v.description('Welcome title to be displayed on the widget'),
    ),
    welcome_tagline: v.pipe(
      v.nullable(v.string()),
      v.description('Welcome tagline to be displayed on the widget'),
    ),
    greeting_enabled: v.pipe(
      v.boolean(),
      v.description('The flag which shows whether greeting is enabled'),
    ),
    greeting_message: v.pipe(
      v.nullable(v.string()),
      v.description('A greeting message when the user starts the conversation'),
    ),
    channel_id: v.pipe(v.number(), v.description('ID of the channel this inbox belongs to')),
    working_hours_enabled: v.pipe(
      v.boolean(),
      v.description('The flag which shows whether working hours feature is enabled'),
    ),
    enable_email_collect: v.pipe(
      v.boolean(),
      v.description('The flag to enable collecting email from contacts'),
    ),
    csat_survey_enabled: v.pipe(v.boolean(), v.description('The flag to enable CSAT survey')),
    auto_assignment_config: v.pipe(
      v.object({}),
      v.description('Configuration settings for auto assignment'),
    ),
    out_of_office_message: v.pipe(
      v.nullable(v.string()),
      v.description('Message to show when agents are out of office'),
    ),
    working_hours: v.pipe(
      v.array(
        v.partial(
          v.object({
            day_of_week: v.pipe(
              v.number(),
              v.description('Day of the week (0-6, where 0 is Sunday)'),
            ),
            closed_all_day: v.pipe(
              v.boolean(),
              v.description('Whether the inbox is closed for the entire day'),
            ),
            open_hour: v.pipe(
              v.nullable(v.number()),
              v.description('Hour when inbox opens (0-23)'),
            ),
            open_minutes: v.pipe(
              v.nullable(v.number()),
              v.description('Minutes of the hour when inbox opens (0-59)'),
            ),
            close_hour: v.pipe(
              v.nullable(v.number()),
              v.description('Hour when inbox closes (0-23)'),
            ),
            close_minutes: v.pipe(
              v.nullable(v.number()),
              v.description('Minutes of the hour when inbox closes (0-59)'),
            ),
            open_all_day: v.pipe(
              v.boolean(),
              v.description('Whether the inbox is open for the entire day'),
            ),
          }),
        ),
      ),
      v.description('Configuration for working hours of the inbox'),
    ),
    timezone: v.pipe(v.string(), v.description('Timezone configuration for the inbox')),
    callback_webhook_url: v.pipe(
      v.nullable(v.string()),
      v.description('Webhook URL for callbacks'),
    ),
    allow_messages_after_resolved: v.pipe(
      v.boolean(),
      v.description('Whether to allow messages after a conversation is resolved'),
    ),
    lock_to_single_conversation: v.pipe(
      v.boolean(),
      v.description('Whether to lock a contact to a single conversation'),
    ),
    sender_name_type: v.pipe(
      v.string(),
      v.description('Type of sender name to display (e.g., friendly)'),
    ),
    business_name: v.pipe(
      v.nullable(v.string()),
      v.description('Business name associated with the inbox'),
    ),
    branded_email_layout: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
      ),
    ),
    hmac_mandatory: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether HMAC verification is mandatory'),
    ),
    selected_feature_flags: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('Selected feature flags for the inbox'),
    ),
    reply_time: v.pipe(v.nullable(v.string()), v.description('Expected reply time')),
    messaging_service_sid: v.pipe(
      v.nullable(v.string()),
      v.description('Messaging service SID for SMS providers'),
    ),
    phone_number: v.pipe(
      v.nullable(v.string()),
      v.description('Phone number associated with the inbox'),
    ),
    medium: v.pipe(v.string(), v.description('Medium of communication (e.g., sms, email)')),
    provider: v.pipe(v.nullable(v.string()), v.description('Provider of the channel')),
  }),
)

export type Inbox = v.InferOutput<typeof InboxSchema>

export const PortalLogoSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the logo file')),
    portal_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the portal this logo belongs to'),
    ),
    file_type: v.pipe(v.string(), v.description('MIME type of the file')),
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the account')),
    file_url: v.pipe(v.string(), v.description('URL to access the logo file')),
    blob_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the blob')),
    filename: v.pipe(v.string(), v.description('Name of the file')),
  }),
)

export type PortalLogo = v.InferOutput<typeof PortalLogoSchema>

export const PortalMetaSchema = v.partial(
  v.object({
    all_articles_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of articles'),
    ),
    archived_articles_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of archived articles'),
    ),
    published_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of published articles'),
    ),
    draft_articles_count: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Number of draft articles'),
    ),
    categories_count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of categories'),
    ),
    default_locale: v.pipe(v.string(), v.description('Default locale for the portal')),
  }),
)

export type PortalMeta = v.InferOutput<typeof PortalMetaSchema>

export const PortalItemSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the portal')),
    archived: v.pipe(v.boolean(), v.description('Whether the portal is archived')),
    color: v.pipe(v.string(), v.description('The color code for the portal')),
    config: PortalConfigSchema,
    custom_domain: v.pipe(v.string(), v.description('Custom domain for the portal')),
    header_text: v.pipe(v.string(), v.description('The header text for the portal')),
    homepage_link: v.pipe(v.string(), v.description('Homepage link for the portal')),
    name: v.pipe(v.string(), v.description('Name of the portal')),
    slug: v.pipe(v.string(), v.description('URL slug for the portal')),
    page_title: v.pipe(v.string(), v.description('Page title for the portal')),
    account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the account the portal belongs to'),
    ),
    inbox: InboxSchema,
    logo: PortalLogoSchema,
    meta: PortalMetaSchema,
  }),
)

export type PortalItem = v.InferOutput<typeof PortalItemSchema>

export const PortalSchema = v.partial(v.object({ payload: v.array(PortalItemSchema) }))

export type Portal = v.InferOutput<typeof PortalSchema>

export const PortalSingleSchema = v.partial(v.object({ payload: PortalItemSchema }))

export type PortalSingle = v.InferOutput<typeof PortalSingleSchema>

export const CategorySchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    description: v.pipe(v.string(), v.description('The text content.')),
    locale: v.string(),
    name: v.string(),
    slug: v.string(),
    position: v.pipe(v.number(), v.integer()),
    portal_id: v.pipe(v.number(), v.integer()),
    account_id: v.pipe(v.number(), v.integer()),
    associated_category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
      ),
    ),
    parent_category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
      ),
    ),
  }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ArticleSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    content: v.pipe(v.string(), v.description('The text content.')),
    meta: v.object({}),
    position: v.pipe(v.number(), v.integer()),
    status: v.union([v.literal('draft'), v.literal('published'), v.literal('archived')]),
    title: v.string(),
    slug: v.string(),
    views: v.pipe(v.number(), v.integer()),
    portal_id: v.pipe(v.number(), v.integer()),
    account_id: v.pipe(v.number(), v.integer()),
    author_id: v.pipe(v.number(), v.integer()),
    category_id: v.pipe(v.number(), v.integer()),
    folder_id: v.pipe(v.number(), v.integer()),
    associated_article_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To associate similar articles to each other, e.g to provide the link for the reference.',
      ),
    ),
  }),
)

export type Article = v.InferOutput<typeof ArticleSchema>

export const InboxContactSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('ID of the inbox')),
    avatar_url: v.pipe(v.string(), v.description('The avatar image of the inbox')),
    channel_id: v.pipe(v.number(), v.description('The ID of the channel')),
    name: v.pipe(v.string(), v.description('The name of the inbox')),
    channel_type: v.pipe(v.string(), v.description('The type of the inbox')),
    provider: v.pipe(v.string(), v.description('The provider of the inbox')),
  }),
)

export type InboxContact = v.InferOutput<typeof InboxContactSchema>

export const ContactInboxesSchema = v.partial(
  v.object({
    source_id: v.pipe(v.string(), v.description('Contact Inbox Source Id')),
    inbox: InboxContactSchema,
  }),
)

export type ContactInboxes = v.InferOutput<typeof ContactInboxesSchema>

export const ContactSchema = v.partial(
  v.object({
    payload: v.array(
      v.partial(
        v.object({
          additional_attributes: v.pipe(
            v.object({}),
            v.description('The object containing additional attributes related to the contact'),
          ),
          availability_status: v.pipe(
            v.string(),
            v.description('The availability status of the contact'),
          ),
          email: v.pipe(v.string(), v.description('The email address of the contact')),
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the contact')),
          name: v.pipe(v.string(), v.description('The name of the contact')),
          phone_number: v.pipe(v.string(), v.description('The phone number of the contact')),
          blocked: v.pipe(v.boolean(), v.description('Whether the contact is blocked')),
          identifier: v.pipe(v.string(), v.description('The identifier of the contact')),
          thumbnail: v.pipe(v.string(), v.description('The thumbnail of the contact')),
          custom_attributes: v.pipe(
            v.object({}),
            v.description('The custom attributes of the contact'),
            v.metadata({
              examples: [{ attribute_key: 'attribute_value', signed_up_at: 'dd/mm/yyyy' }],
            }),
          ),
          last_activity_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The last activity at of the contact'),
          ),
          created_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The created at of the contact'),
          ),
          contact_inboxes: v.array(ContactInboxesSchema),
        }),
      ),
    ),
  }),
)

export type Contact = v.InferOutput<typeof ContactSchema>

export const MessageSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the message')),
    content: v.pipe(v.string(), v.description('The text content of the message')),
    account_id: v.pipe(v.number(), v.description('The ID of the account')),
    inbox_id: v.pipe(v.number(), v.description('The ID of the inbox')),
    conversation_id: v.pipe(v.number(), v.description('The ID of the conversation')),
    message_type: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
      v.description('The type of the message'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The time at which message was created'),
    ),
    updated_at: v.pipe(
      v.union([v.pipe(v.number(), v.integer()), v.string()]),
      v.description('The time at which message was updated'),
    ),
    private: v.pipe(
      v.boolean(),
      v.description('The flags which shows whether the message is private or not'),
    ),
    status: v.pipe(
      v.nullable(v.picklist(['sent', 'delivered', 'read', 'failed'])),
      v.description('The status of the message'),
    ),
    source_id: v.pipe(v.nullable(v.string()), v.description('The source ID of the message')),
    content_type: v.pipe(
      v.nullable(
        v.picklist([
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
      ),
      v.description('The type of the template message'),
    ),
    content_attributes: v.pipe(
      v.object({}),
      v.description('The content attributes for each content_type'),
    ),
    sender_type: v.pipe(
      v.nullable(v.picklist(['Contact', 'User', 'AgentBot', 'Captain::Assistant'])),
      v.description('The type of the sender'),
    ),
    sender_id: v.pipe(v.nullable(v.number()), v.description('The ID of the sender')),
    external_source_ids: v.pipe(
      v.object({}),
      v.description('The external source IDs of the message'),
    ),
    additional_attributes: v.pipe(
      v.object({}),
      v.description('The additional attributes of the message'),
    ),
    processed_message_content: v.pipe(
      v.nullable(v.string()),
      v.description('The processed message content'),
    ),
    sentiment: v.pipe(v.nullable(v.object({})), v.description('The sentiment of the message')),
    conversation: v.pipe(v.nullable(v.object({})), v.description('The conversation object')),
    attachment: v.pipe(
      v.nullable(v.object({})),
      v.description('The file object attached to the image'),
    ),
    sender: v.pipe(v.object({}), v.description('User/Agent/AgentBot object')),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const ConversationSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('ID of the conversation')),
    messages: v.array(MessageSchema),
    account_id: v.pipe(v.number(), v.description('Account Id')),
    uuid: v.pipe(v.string(), v.description('UUID of the conversation')),
    additional_attributes: v.pipe(
      v.object({}),
      v.description('The object containing additional attributes related to the conversation'),
    ),
    agent_last_seen_at: v.pipe(v.number(), v.description('The last activity at of the agent')),
    assignee_last_seen_at: v.pipe(
      v.number(),
      v.description('The last activity at of the assignee'),
    ),
    can_reply: v.pipe(v.boolean(), v.description('Whether the conversation can be replied to')),
    contact_last_seen_at: v.pipe(v.number(), v.description('The last activity at of the contact')),
    custom_attributes: v.pipe(
      v.object({}),
      v.description(
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
      ),
    ),
    inbox_id: v.pipe(v.number(), v.description('ID of the inbox')),
    labels: v.pipe(v.array(v.string()), v.description('The labels of the conversation')),
    muted: v.pipe(v.boolean(), v.description('Whether the conversation is muted')),
    snoozed_until: v.pipe(
      v.nullable(v.number()),
      v.description('The time at which the conversation will be unmuted'),
    ),
    status: v.pipe(
      v.picklist(['open', 'resolved', 'pending']),
      v.description('The status of the conversation'),
    ),
    created_at: v.pipe(v.number(), v.description('The time at which conversation was created')),
    updated_at: v.pipe(v.number(), v.description('The time at which conversation was updated')),
    timestamp: v.pipe(v.number(), v.description('The time at which conversation was created')),
    first_reply_created_at: v.pipe(
      v.nullable(v.number()),
      v.description('The time at which the first reply was created'),
    ),
    unread_count: v.pipe(v.number(), v.description('The number of unread messages')),
    last_non_activity_message: v.pipe(
      v.union([MessageSchema, v.null()]),
      v.description('The last non activity message'),
    ),
    last_message_at: v.pipe(
      v.nullable(v.number()),
      v.description('Unix timestamp of the most recent public, non-activity message.'),
    ),
    last_activity_at: v.pipe(v.number(), v.description('The last activity at of the conversation')),
    priority: v.pipe(v.nullable(v.string()), v.description('The priority of the conversation')),
    waiting_since: v.pipe(
      v.nullable(v.number()),
      v.description('The time at which the conversation was waiting'),
    ),
    sla_policy_id: v.pipe(v.nullable(v.number()), v.description('The ID of the SLA policy')),
    applied_sla: v.pipe(v.object({}), v.description('The applied SLA')),
    sla_events: v.array(v.pipe(v.object({}), v.description('SLA event objects'))),
  }),
)

export type Conversation = v.InferOutput<typeof ConversationSchema>

export const UserSchema = v.partial(
  v.object({
    id: v.number(),
    access_token: v.string(),
    account_id: v.number(),
    available_name: v.string(),
    avatar_url: v.string(),
    confirmed: v.boolean(),
    display_name: v.nullable(v.string()),
    message_signature: v.nullable(v.string()),
    email: v.string(),
    hmac_identifier: v.string(),
    inviter_id: v.nullable(v.number()),
    name: v.string(),
    provider: v.string(),
    pubsub_token: v.string(),
    role: v.picklist(['agent', 'administrator']),
    ui_settings: v.object({}),
    uid: v.string(),
    type: v.nullable(v.string()),
    custom_attributes: v.pipe(
      v.object({}),
      v.description(
        'Available for users who are created through platform APIs and has custom attributes associated.',
      ),
    ),
    accounts: v.array(
      v.partial(
        v.object({
          id: v.number(),
          name: v.string(),
          status: v.string(),
          active_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          role: v.picklist(['administrator', 'agent']),
          permissions: v.array(v.string()),
          availability: v.string(),
          availability_status: v.string(),
          auto_offline: v.boolean(),
          custom_role_id: v.nullable(v.number()),
          custom_role: v.nullable(v.object({})),
        }),
      ),
    ),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AgentSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    account_id: v.pipe(v.number(), v.integer()),
    availability_status: v.pipe(
      v.picklist(['online', 'busy', 'offline']),
      v.description(
        "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
      ),
      v.metadata({ readOnly: true }),
    ),
    auto_offline: v.pipe(
      v.boolean(),
      v.description('Whether the agent is automatically marked offline when they are away.'),
    ),
    confirmed: v.pipe(
      v.boolean(),
      v.description('Whether the agent has confirmed their email address.'),
    ),
    email: v.pipe(v.string(), v.description('The email of the agent')),
    available_name: v.pipe(v.string(), v.description('The available name of the agent')),
    name: v.pipe(v.string(), v.description('The name of the agent')),
    role: v.pipe(v.picklist(['agent', 'administrator']), v.description('The role of the agent')),
    thumbnail: v.pipe(v.string(), v.description('The thumbnail of the agent')),
    custom_role_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('The custom role id of the agent'),
    ),
  }),
)

export type Agent = v.InferOutput<typeof AgentSchema>

export const BrandedEmailLayoutSchema = v.partial(
  v.object({
    branded_email_layout: v.pipe(
      v.nullable(v.string()),
      v.description('Account-scoped Liquid HTML layout for branded email replies.'),
      v.metadata({ examples: ['<html><body>{{ content_for_layout }}</body></html>'] }),
    ),
  }),
)

export type BrandedEmailLayout = v.InferOutput<typeof BrandedEmailLayoutSchema>

export const AgentBotSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('ID of the agent bot')),
    name: v.pipe(v.string(), v.description('The name of the agent bot')),
    description: v.pipe(v.string(), v.description('The description about the agent bot')),
    thumbnail: v.pipe(v.string(), v.description('The thumbnail of the agent bot')),
    outgoing_url: v.pipe(v.string(), v.description('The webhook URL for the bot')),
    bot_type: v.pipe(v.string(), v.description('The type of the bot')),
    bot_config: v.pipe(v.object({}), v.description('The configuration of the bot')),
    account_id: v.pipe(v.number(), v.description("Account ID if it's an account specific bot")),
    access_token: v.pipe(v.string(), v.description('The access token for the bot')),
    system_bot: v.pipe(v.boolean(), v.description('Whether the bot is a system bot')),
  }),
)

export type AgentBot = v.InferOutput<typeof AgentBotSchema>

export const ContactableInboxesSchema = v.partial(
  v.object({
    source_id: v.pipe(v.string(), v.description('Contact Inbox Source Id')),
    inbox: InboxSchema,
  }),
)

export type ContactableInboxes = v.InferOutput<typeof ContactableInboxesSchema>

export const CustomFilterSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the custom filter')),
    name: v.pipe(v.string(), v.description('The name of the custom filter')),
    type: v.pipe(
      v.picklist(['conversation', 'contact', 'report']),
      v.description('The description about the custom filter'),
    ),
    query: v.pipe(v.object({}), v.description('A query that needs to be saved as a custom filter')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time at which the custom filter was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The time at which the custom filter was updated'),
    ),
  }),
)

export type CustomFilter = v.InferOutput<typeof CustomFilterSchema>

export const WebhookSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the webhook')),
    url: v.pipe(v.string(), v.description('The url to which the events will be send')),
    name: v.pipe(v.string(), v.description('The name of the webhook')),
    subscriptions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The list of subscribed events'),
    ),
    secret: v.pipe(
      v.nullable(v.string()),
      v.description(
        'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
      ),
    ),
    account_id: v.pipe(
      v.number(),
      v.description('The id of the account which the webhook object belongs to'),
    ),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const AccountSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('Account ID')),
    name: v.pipe(v.string(), v.description('Name of the account')),
    role: v.pipe(
      v.picklist(['administrator', 'agent']),
      v.description('The user role in the account'),
    ),
  }),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountDetailSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('Account ID')),
    name: v.pipe(v.string(), v.description('Name of the account')),
    locale: v.pipe(v.string(), v.description('The locale of the account')),
    domain: v.pipe(v.string(), v.description('The domain of the account')),
    support_email: v.pipe(v.string(), v.description('The support email of the account')),
    status: v.pipe(v.string(), v.description('The status of the account')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The creation date of the account'),
    ),
    cache_keys: v.pipe(v.object({}), v.description('Cache keys for the account')),
    features: v.pipe(v.object({}), v.description('Enabled features for the account')),
    settings: v.pipe(
      v.partial(
        v.object({
          auto_resolve_after: v.pipe(
            v.number(),
            v.description('Auto resolve conversations after specified minutes'),
          ),
          auto_resolve_message: v.pipe(
            v.string(),
            v.description('Message to send when auto resolving'),
          ),
          auto_resolve_ignore_waiting: v.pipe(
            v.boolean(),
            v.description('Whether to ignore waiting conversations for auto resolve'),
          ),
        }),
      ),
      v.description('Account settings'),
    ),
    custom_attributes: v.pipe(
      v.partial(
        v.object({
          plan_name: v.pipe(v.nullable(v.string()), v.description('Subscription plan name')),
          subscribed_quantity: v.pipe(v.nullable(v.number()), v.description('Subscribed quantity')),
          subscription_status: v.pipe(v.nullable(v.string()), v.description('Subscription status')),
          subscription_ends_on: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Subscription end date'),
          ),
          industry: v.pipe(v.string(), v.description('Industry type')),
          company_size: v.pipe(v.string(), v.description('Company size')),
          timezone: v.pipe(v.string(), v.description('Account timezone')),
          logo: v.pipe(v.string(), v.description('Account logo URL')),
          onboarding_step: v.pipe(v.string(), v.description('Current onboarding step')),
          marked_for_deletion_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('When account was marked for deletion'),
          ),
          marked_for_deletion_reason: v.pipe(
            v.string(),
            v.description('Reason for account deletion'),
          ),
        }),
      ),
      v.description('Custom attributes of the account'),
    ),
  }),
)

export type AccountDetail = v.InferOutput<typeof AccountDetailSchema>

export const AccountShowResponseSchema = v.intersect([
  AccountDetailSchema,
  v.partial(
    v.object({
      latest_chatwoot_version: v.pipe(
        v.nullable(v.string()),
        v.description('Latest version of Chatwoot available'),
        v.metadata({ examples: ['3.0.0'] }),
      ),
      subscribed_features: v.pipe(
        v.array(v.string()),
        v.description('List of subscribed enterprise features (if enterprise edition is enabled)'),
      ),
    }),
  ),
])

export type AccountShowResponse = v.InferOutput<typeof AccountShowResponseSchema>

export const AccountUserSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the account')),
        user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the user')),
        role: v.pipe(v.string(), v.description('whether user is an administrator or agent')),
      }),
    ),
  ),
  v.description('Array of account users'),
)

export type AccountUser = v.InferOutput<typeof AccountUserSchema>

export const PlatformAccountSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('Account ID')),
    name: v.pipe(v.string(), v.description('Name of the account')),
  }),
)

export type PlatformAccount = v.InferOutput<typeof PlatformAccountSchema>

export const TeamSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the team')),
    name: v.pipe(v.string(), v.description('The name of the team')),
    description: v.pipe(v.nullable(v.string()), v.description('The description about the team')),
    allow_auto_assign: v.pipe(
      v.boolean(),
      v.description(
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
      ),
    ),
    icon: v.pipe(v.string(), v.description('An emoji or icon shown next to the team')),
    icon_color: v.pipe(v.string(), v.description('The color used for the team icon')),
    account_id: v.pipe(
      v.number(),
      v.description('The ID of the account with the team is a part of'),
    ),
    is_member: v.pipe(
      v.boolean(),
      v.description('This field shows whether the current user is a part of the team'),
    ),
  }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const LabelSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the label')),
    title: v.pipe(v.string(), v.description('The title of the label')),
    description: v.pipe(v.string(), v.description('The description of the label')),
    color: v.pipe(v.string(), v.description('Hex color code for the label')),
    show_on_sidebar: v.pipe(
      v.boolean(),
      v.description('Whether the label should appear in the sidebar'),
    ),
  }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const IntegrationsAppSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the integration')),
    name: v.pipe(v.string(), v.description('The name of the integration')),
    description: v.pipe(v.string(), v.description('The description about the team')),
    hook_type: v.pipe(
      v.string(),
      v.description('Whether the integration is an account or inbox integration'),
    ),
    enabled: v.pipe(
      v.boolean(),
      v.description('Whether the integration is enabled for the account'),
    ),
    allow_multiple_hooks: v.pipe(
      v.boolean(),
      v.description('Whether multiple hooks can be created for the integration'),
    ),
    hooks: v.pipe(
      v.array(v.object({})),
      v.description('If there are any hooks created for this integration'),
    ),
  }),
)

export type IntegrationsApp = v.InferOutput<typeof IntegrationsAppSchema>

export const IntegrationsHookSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the integration hook')),
    app_id: v.pipe(v.string(), v.description('The ID of the integration app')),
    inbox_id: v.pipe(v.string(), v.description('Inbox ID if its an Inbox integration')),
    account_id: v.pipe(v.string(), v.description('Account ID of the integration')),
    status: v.pipe(
      v.boolean(),
      v.description('Whether the integration hook is enabled for the account'),
    ),
    hook_type: v.pipe(
      v.boolean(),
      v.description('Whether its an account or inbox integration hook'),
    ),
    settings: v.pipe(v.object({}), v.description('The associated settings for the integration')),
  }),
)

export type IntegrationsHook = v.InferOutput<typeof IntegrationsHookSchema>

export const AuditLogSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unique identifier for the audit log entry'),
    ),
    auditable_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the audited object'),
    ),
    auditable_type: v.pipe(
      v.string(),
      v.description('The type of the audited object (e.g., Conversation, Contact, User)'),
    ),
    auditable: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'The audited object data. Null for message deletion entries, which are served without the message payload.',
      ),
    ),
    associated_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the associated object (typically the account ID)'),
    ),
    associated_type: v.pipe(v.string(), v.description('The type of the associated object')),
    user_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the user who performed the action'),
    ),
    user_type: v.pipe(v.string(), v.description('The type of user who performed the action')),
    username: v.pipe(
      v.string(),
      v.description('The email/username of the user who performed the action'),
    ),
    action: v.pipe(
      v.picklist(['create', 'update', 'destroy']),
      v.description('The action performed on the object'),
    ),
    audited_changes: v.pipe(
      v.object({}),
      v.description('JSON object containing the changes made to the audited object'),
    ),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Version number of the audit log entry'),
    ),
    comment: v.pipe(
      v.nullable(v.string()),
      v.description('Optional comment associated with the audit log entry'),
    ),
    request_uuid: v.pipe(
      v.string(),
      v.description('UUID to identify the request that generated this audit log'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Unix timestamp when the audit log entry was created'),
    ),
    remote_address: v.pipe(
      v.nullable(v.string()),
      v.description(
        'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
      ),
    ),
    location: v.pipe(
      v.nullable(v.string()),
      v.description(
        'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
      ),
    ),
  }),
)

export type AuditLog = v.InferOutput<typeof AuditLogSchema>

export const PublicContactSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the contact')),
    source_id: v.pipe(v.string(), v.description('The session identifier of the contact')),
    name: v.pipe(v.nullable(v.string()), v.description('Name of the contact when available')),
    email: v.pipe(v.nullable(v.string()), v.description('Email of the contact')),
    phone_number: v.pipe(v.nullable(v.string()), v.description('Phone number of the contact')),
    pubsub_token: v.pipe(
      v.string(),
      v.description('The token to be used to connect to chatwoot websocket'),
    ),
  }),
)

export type PublicContact = v.InferOutput<typeof PublicContactSchema>

export const PublicContactRecordSchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the contact')),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the contact when available')),
      email: v.pipe(v.nullable(v.string()), v.description('Email of the contact')),
      phone_number: v.pipe(v.nullable(v.string()), v.description('Phone number of the contact')),
      identifier: v.pipe(v.nullable(v.string()), v.description('Identifier of the contact')),
      blocked: v.pipe(v.boolean(), v.description('Whether the contact is blocked')),
      additional_attributes: v.pipe(
        v.nullable(v.object({})),
        v.description('Additional attributes of the contact when present'),
      ),
      custom_attributes: v.pipe(
        v.nullable(v.object({})),
        v.description('Custom attributes of the contact when present'),
      ),
      contact_type: v.pipe(
        v.nullable(v.string()),
        v.description('Contact type of the contact when available'),
      ),
      country_code: v.pipe(v.nullable(v.string()), v.description('Country code of the contact')),
      last_activity_at: v.pipe(
        v.nullable(v.string()),
        v.description('Last activity timestamp of the contact in ISO 8601 format'),
      ),
      created_at: v.pipe(
        v.nullable(v.string()),
        v.description('Created timestamp of the contact in ISO 8601 format'),
      ),
      updated_at: v.pipe(
        v.nullable(v.string()),
        v.description('Updated timestamp of the contact in ISO 8601 format'),
      ),
      last_name: v.pipe(v.nullable(v.string()), v.description('Last name of the contact')),
      middle_name: v.pipe(v.nullable(v.string()), v.description('Middle name of the contact')),
      location: v.pipe(v.nullable(v.string()), v.description('Location of the contact')),
      account_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Account id of the contact'),
      ),
      company_id: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Company id of the contact'),
      ),
      label_list: v.pipe(v.array(v.string()), v.description('Labels applied to the contact')),
    }),
  ),
  v.description(
    'Full serialized contact record returned when the public API renders a Contact model directly.',
  ),
)

export type PublicContactRecord = v.InferOutput<typeof PublicContactRecordSchema>

export const PublicMessageAttachmentSchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the attachment')),
      message_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Id of the parent message'),
      ),
      file_type: v.pipe(
        v.picklist([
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
        ]),
        v.description('Type of the attached file'),
      ),
      account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the account')),
      extension: v.pipe(v.nullable(v.string()), v.description('File extension')),
      data_url: v.pipe(
        v.nullable(v.string()),
        v.description(
          'URL of the file. Can be null when an attachment variant has no external URL.',
        ),
      ),
      thumb_url: v.pipe(v.string(), v.description('URL of the file thumbnail')),
      file_size: v.pipe(v.pipe(v.number(), v.integer()), v.description('File size in bytes')),
      width: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Width of the attachment when available'),
      ),
      height: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Height of the attachment when available'),
      ),
      coordinates_lat: v.pipe(v.number(), v.description('Latitude for location attachments')),
      coordinates_long: v.pipe(v.number(), v.description('Longitude for location attachments')),
      fallback_title: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Fallback title for location, fallback, and contact attachments when available',
        ),
      ),
      meta: v.pipe(v.object({}), v.description('Metadata for contact attachments')),
      transcribed_text: v.pipe(v.string(), v.description('Transcribed text for audio attachments')),
    }),
  ),
  v.description('Attachment payload. Available fields vary by attachment file_type.'),
)

export type PublicMessageAttachment = v.InferOutput<typeof PublicMessageAttachmentSchema>

export const PublicMessageSenderSchema = v.pipe(
  v.partial(
    v.looseObject({
      id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the sender')),
      name: v.pipe(v.nullable(v.string()), v.description('Name of the sender when available')),
      avatar_url: v.pipe(
        v.string(),
        v.description(
          'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
        ),
      ),
      thumbnail: v.pipe(
        v.string(),
        v.description(
          'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
        ),
      ),
      type: v.pipe(
        v.picklist(['contact', 'user', 'agent_bot', 'captain_assistant']),
        v.description('Type of the sender'),
      ),
      available_name: v.pipe(
        v.nullable(v.string()),
        v.description('Display name for user senders'),
      ),
      availability_status: v.pipe(
        v.nullable(v.string()),
        v.description('Availability status for user senders'),
      ),
      email: v.pipe(
        v.nullable(v.string()),
        v.description('Email of the sender when the sender is a contact'),
      ),
      phone_number: v.pipe(
        v.nullable(v.string()),
        v.description('Phone number of the sender when the sender is a contact'),
      ),
      identifier: v.pipe(
        v.nullable(v.string()),
        v.description('Identifier of the sender when the sender is a contact'),
      ),
      blocked: v.pipe(
        v.boolean(),
        v.description('Whether the sender is blocked when the sender is a contact'),
      ),
      additional_attributes: v.pipe(
        v.nullable(v.object({})),
        v.description('Additional attributes when the sender is a contact and available'),
      ),
      custom_attributes: v.pipe(
        v.nullable(v.object({})),
        v.description('Custom attributes when the sender is a contact and available'),
      ),
      description: v.pipe(
        v.nullable(v.string()),
        v.description('Description when the sender is a captain assistant'),
      ),
      created_at: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Created timestamp in ISO 8601 format when the sender is a captain assistant',
        ),
      ),
    }),
  ),
  v.description(
    'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
  ),
)

export type PublicMessageSender = v.InferOutput<typeof PublicMessageSenderSchema>

export const PublicMessageSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the message')),
    content: v.pipe(
      v.nullable(v.string()),
      v.description('Text content of the message. Can be null for attachment-only messages.'),
    ),
    message_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
      ),
    ),
    content_type: v.pipe(v.string(), v.description('Content type of the message')),
    content_attributes: v.pipe(
      v.object({}),
      v.description('Additional content attributes of the message'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Created at Unix timestamp of the message'),
    ),
    conversation_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Display Id of the conversation the message belongs to'),
    ),
    attachments: v.pipe(
      v.array(PublicMessageAttachmentSchema),
      v.description('Attachments if any'),
    ),
    sender: PublicMessageSenderSchema,
  }),
)

export type PublicMessage = v.InferOutput<typeof PublicMessageSchema>

export const PublicConversationSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('Id of the conversation')),
    uuid: v.pipe(v.string(), v.description('UUID of the conversation')),
    inbox_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The inbox id of the conversation'),
    ),
    contact_last_seen_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp of when the contact last seen the conversation (Unix timestamp)'),
    ),
    status: v.pipe(
      v.picklist(['open', 'resolved', 'pending', 'snoozed']),
      v.description('The status of the conversation'),
    ),
    agent_last_seen_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp of when the agent last seen the conversation (Unix timestamp)'),
    ),
    messages: v.pipe(v.array(PublicMessageSchema), v.description('Messages in the conversation')),
    contact: PublicContactRecordSchema,
  }),
)

export type PublicConversation = v.InferOutput<typeof PublicConversationSchema>

export const PublicInboxSchema = v.partial(
  v.object({
    identifier: v.pipe(v.string(), v.description('Inbox identifier')),
    name: v.pipe(v.string(), v.description('Name of the inbox')),
    timezone: v.pipe(v.string(), v.description('The timezone defined on the inbox')),
    working_hours: v.pipe(
      v.array(
        v.partial(
          v.object({
            day_of_week: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Day of the week as a number. Sunday -> 0, Saturday -> 6'),
            ),
            open_all_day: v.pipe(
              v.boolean(),
              v.description('Whether or not the business is open the whole day'),
            ),
            closed_all_day: v.pipe(
              v.boolean(),
              v.description('Whether or not the business is closed the whole day'),
            ),
            open_hour: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Opening hour. Can be null if closed all day'),
            ),
            open_minutes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Opening minute. Can be null if closed all day'),
            ),
            close_hour: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Closing hour. Can be null if closed all day'),
            ),
            close_minutes: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Closing minute. Can be null if closed all day'),
            ),
          }),
        ),
      ),
      v.description('The working hours defined on the inbox'),
    ),
    working_hours_enabled: v.pipe(
      v.boolean(),
      v.description('Whether of not the working hours are enabled on the inbox'),
    ),
    csat_survey_enabled: v.pipe(
      v.boolean(),
      v.description('Whether of not the Customer Satisfaction survey is enabled on the inbox'),
    ),
    greeting_enabled: v.pipe(
      v.boolean(),
      v.description('Whether of not the Greeting Message is enabled on the inbox'),
    ),
    identity_validation_enabled: v.pipe(
      v.boolean(),
      v.description('Whether of not the User Identity Validation is enforced on the inbox'),
    ),
  }),
)

export type PublicInbox = v.InferOutput<typeof PublicInboxSchema>

export const AccountCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the account'),
      v.metadata({ examples: ['My Account'] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description('The locale of the account'),
      v.metadata({ examples: ['en'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The domain of the account'),
      v.metadata({ examples: ['example.com'] }),
    ),
    support_email: v.pipe(
      v.string(),
      v.description('The support email of the account'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    status: v.pipe(
      v.picklist(['active', 'suspended']),
      v.description('The status of the account'),
      v.metadata({ examples: ['active'] }),
    ),
    limits: v.pipe(
      v.object({}),
      v.description('The limits of the account'),
      v.metadata({ examples: [{}] }),
    ),
    custom_attributes: v.pipe(
      v.object({}),
      v.description('The custom attributes of the account'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type AccountCreateUpdatePayload = v.InferOutput<typeof AccountCreateUpdatePayloadSchema>

export const AccountUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the account'),
      v.metadata({ examples: ['My Account'] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description('The locale of the account'),
      v.metadata({ examples: ['en'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The domain of the account'),
      v.metadata({ examples: ['example.com'] }),
    ),
    support_email: v.pipe(
      v.string(),
      v.description('The support email of the account'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    auto_resolve_after: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(1439856))),
      v.description('Auto resolve conversations after specified minutes'),
      v.metadata({ examples: [1440] }),
    ),
    auto_resolve_message: v.pipe(
      v.nullable(v.string()),
      v.description('Message to send when auto resolving'),
      v.metadata({
        examples: ['This conversation has been automatically resolved due to inactivity'],
      }),
    ),
    auto_resolve_ignore_waiting: v.pipe(
      v.nullable(v.boolean()),
      v.description('Whether to ignore waiting conversations for auto resolve'),
      v.metadata({ examples: [false] }),
    ),
    industry: v.pipe(
      v.string(),
      v.description('Industry type'),
      v.metadata({ examples: ['Technology'] }),
    ),
    company_size: v.pipe(
      v.string(),
      v.description('Company size'),
      v.metadata({ examples: ['50-100'] }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description('Account timezone'),
      v.metadata({ examples: ['UTC'] }),
    ),
  }),
)

export type AccountUpdatePayload = v.InferOutput<typeof AccountUpdatePayloadSchema>

export const AccountUserCreateUpdatePayloadSchema = v.object({
  user_id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The ID of the user'),
    v.metadata({ examples: [1] }),
  ),
  role: v.pipe(
    v.string(),
    v.description('whether user is an administrator or agent'),
    v.metadata({ examples: ['administrator'] }),
  ),
})

export type AccountUserCreateUpdatePayload = v.InferOutput<
  typeof AccountUserCreateUpdatePayloadSchema
>

export const PlatformAgentBotCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the agent bot'),
      v.metadata({ examples: ['My Agent Bot'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the agent bot'),
      v.metadata({ examples: ['This is a sample agent bot'] }),
    ),
    outgoing_url: v.pipe(
      v.string(),
      v.description('The webhook URL for the bot'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    account_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The account ID to associate the agent bot with'),
      v.metadata({ examples: [1] }),
    ),
    avatar: v.pipe(
      v.file(),
      v.description('Send the form data with the avatar image binary or use the avatar_url'),
    ),
    avatar_url: v.pipe(
      v.string(),
      v.description('The url to a jpeg, png file for the agent bot avatar'),
      v.metadata({ examples: ['https://example.com/avatar.png'] }),
    ),
  }),
)

export type PlatformAgentBotCreateUpdatePayload = v.InferOutput<
  typeof PlatformAgentBotCreateUpdatePayloadSchema
>

export const AgentBotCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the agent bot'),
      v.metadata({ examples: ['My Agent Bot'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the agent bot'),
      v.metadata({ examples: ['This is a sample agent bot'] }),
    ),
    outgoing_url: v.pipe(
      v.string(),
      v.description('The webhook URL for the bot'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    avatar: v.pipe(
      v.file(),
      v.description('Send the form data with the avatar image binary or use the avatar_url'),
    ),
    avatar_url: v.pipe(
      v.string(),
      v.description('The url to a jpeg, png file for the agent bot avatar'),
      v.metadata({ examples: ['https://example.com/avatar.png'] }),
    ),
    bot_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The type of the bot (0 for webhook)'),
      v.metadata({ examples: [0] }),
    ),
    bot_config: v.pipe(
      v.object({}),
      v.description('The configuration for the bot'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type AgentBotCreateUpdatePayload = v.InferOutput<typeof AgentBotCreateUpdatePayloadSchema>

export const UserCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Name of the user'),
      v.metadata({ examples: ['Daniel'] }),
    ),
    display_name: v.pipe(
      v.string(),
      v.description('Display name of the user'),
      v.metadata({ examples: ['Dan'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('Email of the user'),
      v.metadata({ examples: ['daniel@acme.inc'] }),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'Password must contain uppercase, lowercase letters, number and a special character',
      ),
      v.metadata({ examples: ['Password2!'] }),
    ),
    custom_attributes: v.pipe(
      v.object({}),
      v.description('Custom attributes you want to associate with the user'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type UserCreateUpdatePayload = v.InferOutput<typeof UserCreateUpdatePayloadSchema>

export const CannedResponseCreateUpdatePayloadSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('Message content for canned response'),
      v.metadata({ examples: ['Hello, {{contact.name}}! Welcome to our service.'] }),
    ),
    short_code: v.pipe(
      v.string(),
      v.description('Short Code for quick access of the canned response'),
      v.metadata({ examples: ['welcome'] }),
    ),
  }),
)

export type CannedResponseCreateUpdatePayload = v.InferOutput<
  typeof CannedResponseCreateUpdatePayloadSchema
>

export const CustomAttributeCreateUpdatePayloadSchema = v.partial(
  v.object({
    attribute_display_name: v.pipe(
      v.string(),
      v.description('Attribute display name'),
      v.metadata({ examples: ['Custom Attribute'] }),
    ),
    attribute_display_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
      ),
      v.metadata({ examples: [0] }),
    ),
    attribute_description: v.pipe(
      v.string(),
      v.description('Attribute description'),
      v.metadata({ examples: ['This is a custom attribute'] }),
    ),
    attribute_key: v.pipe(
      v.string(),
      v.description('Attribute unique key value'),
      v.metadata({ examples: ['custom_attribute'] }),
    ),
    attribute_values: v.pipe(
      v.array(v.string()),
      v.description('Attribute values'),
      v.metadata({ examples: [['value1', 'value2']] }),
    ),
    attribute_model: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Attribute type(conversation_attribute- 0, contact_attribute- 1)'),
      v.metadata({ examples: [0] }),
    ),
    regex_pattern: v.pipe(
      v.string(),
      v.description(
        'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
      ),
      v.metadata({ examples: ['^[a-zA-Z0-9]+$'] }),
    ),
    regex_cue: v.pipe(
      v.string(),
      v.description(
        'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
      ),
      v.metadata({ examples: ['Please enter a valid value'] }),
    ),
  }),
)

export type CustomAttributeCreateUpdatePayload = v.InferOutput<
  typeof CustomAttributeCreateUpdatePayloadSchema
>

export const AgentCreatePayloadSchema = v.object({
  name: v.pipe(
    v.string(),
    v.description('Full Name of the agent'),
    v.metadata({ examples: ['John Doe'] }),
  ),
  email: v.pipe(
    v.string(),
    v.description('Email of the Agent'),
    v.metadata({ examples: ['john.doe@acme.inc'] }),
  ),
  role: v.pipe(
    v.picklist(['agent', 'administrator']),
    v.description('Whether its administrator or agent'),
    v.metadata({ examples: ['agent'] }),
  ),
  availability: v.optional(
    v.pipe(
      v.picklist(['online', 'busy', 'offline']),
      v.description('The configured availability of the agent.'),
      v.metadata({ examples: ['online'] }),
    ),
  ),
  auto_offline: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the agent is automatically marked offline when they are away.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type AgentCreatePayload = v.InferOutput<typeof AgentCreatePayloadSchema>

export const AgentUpdatePayloadSchema = v.object({
  role: v.pipe(
    v.picklist(['agent', 'administrator']),
    v.description('Whether its administrator or agent'),
    v.metadata({ examples: ['agent'] }),
  ),
  availability: v.optional(
    v.pipe(
      v.picklist(['online', 'busy', 'offline']),
      v.description('The configured availability of the agent.'),
      v.metadata({ examples: ['online'] }),
    ),
  ),
  auto_offline: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the agent is automatically marked offline when they are away.'),
      v.metadata({ examples: [true] }),
    ),
  ),
})

export type AgentUpdatePayload = v.InferOutput<typeof AgentUpdatePayloadSchema>

export const ContactCreatePayloadSchema = v.object({
  inbox_id: v.pipe(
    v.number(),
    v.description('ID of the inbox to which the contact belongs'),
    v.metadata({ examples: [1] }),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('name of the contact'), v.metadata({ examples: ['Alice'] })),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description('email of the contact'),
      v.metadata({ examples: ['alice@acme.inc'] }),
    ),
  ),
  blocked: v.optional(
    v.pipe(
      v.boolean(),
      v.description('whether the contact is blocked or not'),
      v.metadata({ examples: [false] }),
    ),
  ),
  phone_number: v.optional(
    v.pipe(
      v.string(),
      v.description('phone number of the contact'),
      v.metadata({ examples: ['+123456789'] }),
    ),
  ),
  avatar: v.optional(
    v.pipe(
      v.file(),
      v.description('Send the form data with the avatar image binary or use the avatar_url'),
    ),
  ),
  avatar_url: v.optional(
    v.pipe(
      v.string(),
      v.description('The url to a jpeg, png file for the contact avatar'),
      v.metadata({ examples: ['https://example.com/avatar.png'] }),
    ),
  ),
  identifier: v.optional(
    v.pipe(
      v.string(),
      v.description('A unique identifier for the contact in external system'),
      v.metadata({ examples: ['1234567890'] }),
    ),
  ),
  additional_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      ),
      v.metadata({ examples: [{ type: 'customer', age: 30 }] }),
    ),
  ),
  custom_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      ),
      v.metadata({ examples: [{}] }),
    ),
  ),
})

export type ContactCreatePayload = v.InferOutput<typeof ContactCreatePayloadSchema>

export const ContactUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('name of the contact'),
      v.metadata({ examples: ['Alice'] }),
    ),
    email: v.pipe(
      v.string(),
      v.description('email of the contact'),
      v.metadata({ examples: ['alice@acme.inc'] }),
    ),
    blocked: v.pipe(
      v.boolean(),
      v.description('whether the contact is blocked or not'),
      v.metadata({ examples: [false] }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('phone number of the contact'),
      v.metadata({ examples: ['+123456789'] }),
    ),
    avatar: v.pipe(
      v.file(),
      v.description('Send the form data with the avatar image binary or use the avatar_url'),
    ),
    avatar_url: v.pipe(
      v.string(),
      v.description('The url to a jpeg, png file for the contact avatar'),
      v.metadata({ examples: ['https://example.com/avatar.png'] }),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('A unique identifier for the contact in external system'),
      v.metadata({ examples: ['1234567890'] }),
    ),
    additional_attributes: v.pipe(
      v.object({}),
      v.description(
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      ),
      v.metadata({ examples: [{ type: 'customer', age: 30 }] }),
    ),
    custom_attributes: v.pipe(
      v.object({}),
      v.description(
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      ),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type ContactUpdatePayload = v.InferOutput<typeof ContactUpdatePayloadSchema>

export const ConversationCreatePayloadSchema = v.object({
  source_id: v.pipe(
    v.string(),
    v.description('Conversation source id'),
    v.metadata({ examples: ['1234567890'] }),
  ),
  inbox_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
      ),
      v.metadata({ examples: [1] }),
    ),
  ),
  contact_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Contact Id for which conversation is created'),
      v.metadata({ examples: [1] }),
    ),
  ),
  additional_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description('Lets you specify attributes like browser information'),
      v.metadata({
        examples: [
          { browser: 'Chrome', browser_version: '89.0.4389.82', os: 'Windows', os_version: '10' },
        ],
      }),
    ),
  ),
  custom_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
      ),
      v.metadata({
        examples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
      }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.picklist(['open', 'resolved', 'pending']),
      v.description("Specify the conversation whether it's pending, open, closed"),
      v.metadata({ examples: ['open'] }),
    ),
  ),
  assignee_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Agent Id for assigning a conversation to an agent'),
      v.metadata({ examples: [1] }),
    ),
  ),
  team_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Team Id for assigning a conversation to a team\\'),
      v.metadata({ examples: [1] }),
    ),
  ),
  snoozed_until: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Snoozed until date time'),
      v.metadata({ examples: ['2030-07-21T17:32:28Z'] }),
    ),
  ),
  message: v.optional(
    v.pipe(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The content of the message'),
          v.metadata({ examples: ['Hello, how can I help you?'] }),
        ),
        template_params: v.optional(
          v.pipe(
            v.partial(
              v.object({
                name: v.pipe(
                  v.string(),
                  v.description('Name of the template'),
                  v.metadata({ examples: ['sample_issue_resolution'] }),
                ),
                category: v.pipe(
                  v.string(),
                  v.description('Category of the template'),
                  v.metadata({ examples: ['UTILITY'] }),
                ),
                language: v.pipe(
                  v.string(),
                  v.description('Language of the template'),
                  v.metadata({ examples: ['en_US'] }),
                ),
                processed_params: v.pipe(
                  v.object({}),
                  v.description('The processed param values for template variables in template'),
                  v.metadata({ examples: [{ '1': 'Chatwoot' }] }),
                ),
              }),
            ),
            v.description('The template params for the message in case of whatsapp Channel'),
          ),
        ),
      }),
      v.description('The initial message to be sent to the conversation'),
    ),
  ),
})

export type ConversationCreatePayload = v.InferOutput<typeof ConversationCreatePayloadSchema>

export const ConversationMessageCreatePayloadSchema = v.object({
  content: v.pipe(
    v.string(),
    v.description('The content of the message'),
    v.metadata({ examples: ['Hello, how can I help you?'] }),
  ),
  message_type: v.optional(
    v.pipe(
      v.picklist(['outgoing', 'incoming']),
      v.description('The type of the message'),
      v.metadata({ examples: ['outgoing'] }),
    ),
  ),
  private: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flag to identify if it is a private note'),
      v.metadata({ examples: [false] }),
    ),
  ),
  content_type: v.optional(
    v.pipe(
      v.picklist(['text', 'input_email', 'cards', 'input_select', 'form', 'article']),
      v.description('Content type of the message'),
      v.metadata({ examples: ['text'] }),
    ),
  ),
  content_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
      ),
      v.metadata({
        examples: [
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
  ),
  source_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
      ),
      v.metadata({ examples: ['external-message-123'] }),
    ),
  ),
  sender_type: v.optional(
    v.pipe(
      v.literal('AgentBot'),
      v.description('Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n'),
      v.metadata({ examples: ['AgentBot'] }),
    ),
  ),
  sender_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Agent bot ID when `sender_type` is `AgentBot`.'),
      v.metadata({ examples: [1] }),
    ),
  ),
  echo_id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
      ),
      v.metadata({ examples: ['client-message-123'] }),
    ),
  ),
  campaign_id: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The campaign id to which the message belongs'),
      v.metadata({ examples: [1] }),
    ),
  ),
  template_params: v.optional(
    v.pipe(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
          ),
          v.metadata({ examples: ['purchase_receipt'] }),
        ),
        category: v.pipe(
          v.picklist([
            'UTILITY',
            'MARKETING',
            'SHIPPING_UPDATE',
            'TICKET_UPDATE',
            'ISSUE_RESOLUTION',
          ]),
          v.description('Category of the template'),
          v.metadata({ examples: ['UTILITY'] }),
        ),
        language: v.pipe(
          v.string(),
          v.description('Language code of the template (BCP 47 format)'),
          v.metadata({ examples: ['en_US'] }),
        ),
        content_mode: v.pipe(
          v.optional(v.picklist(['raw_template', 'rendered']), 'rendered'),
          v.description(
            'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
          ),
        ),
        processed_params: v.pipe(
          v.partial(
            v.object({
              body: v.pipe(
                v.record(v.string(), v.string()),
                v.description('Body component parameters with variable placeholders'),
                v.metadata({ examples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }] }),
              ),
              header: v.pipe(
                v.partial(
                  v.object({
                    media_url: v.pipe(
                      v.pipe(v.string(), v.url()),
                      v.description(
                        'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                      ),
                      v.metadata({
                        examples: [
                          'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                        ],
                      }),
                    ),
                    media_type: v.pipe(
                      v.picklist(['image', 'video', 'document']),
                      v.description('Type of media for the header'),
                      v.metadata({ examples: ['document'] }),
                    ),
                  }),
                ),
                v.description('Header component parameters for media templates'),
              ),
              buttons: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      type: v.pipe(
                        v.picklist(['url', 'copy_code']),
                        v.description('Type of button parameter'),
                      ),
                      parameter: v.pipe(
                        v.string(),
                        v.description('Dynamic parameter value for the button'),
                        v.metadata({ examples: ['SSFSDFSD'] }),
                      ),
                    }),
                  ),
                ),
                v.description('Button component parameters for interactive templates'),
              ),
            }),
          ),
          v.description('Processed template parameters organized by component type'),
        ),
      }),
      v.description('WhatsApp template parameters for sending structured messages'),
    ),
  ),
})

export type ConversationMessageCreatePayload = v.InferOutput<
  typeof ConversationMessageCreatePayloadSchema
>

export const InboxCreateWebWidgetChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('web_widget'), v.metadata({ examples: ['web_widget'] })),
  website_url: v.pipe(
    v.string(),
    v.description('URL at which the widget will be loaded'),
    v.metadata({ examples: ['https://example.com'] }),
  ),
  welcome_title: v.optional(
    v.pipe(
      v.string(),
      v.description('Welcome title to be displayed on the widget'),
      v.metadata({ examples: ['Welcome to our support'] }),
    ),
  ),
  welcome_tagline: v.optional(
    v.pipe(
      v.string(),
      v.description('Welcome tagline to be displayed on the widget'),
      v.metadata({ examples: ['We are here to help you'] }),
    ),
  ),
  widget_color: v.optional(
    v.pipe(
      v.string(),
      v.description('A Hex-color string used to customize the widget'),
      v.metadata({ examples: ['#FF5733'] }),
    ),
  ),
  reply_time: v.optional(
    v.pipe(
      v.picklist(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day']),
      v.description('Expected reply time shown on the widget'),
      v.metadata({ examples: ['in_a_few_minutes'] }),
    ),
  ),
  pre_chat_form_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable the pre-chat form before starting a conversation'),
      v.metadata({ examples: [false] }),
    ),
  ),
  pre_chat_form_options: v.optional(
    v.pipe(
      v.object({}),
      v.description('Pre-chat form configuration'),
      v.metadata({
        examples: [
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
  ),
  continuity_via_email: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Continue conversations over email when the contact leaves the website'),
      v.metadata({ examples: [true] }),
    ),
  ),
  hmac_mandatory: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Require HMAC verification for contacts using the widget'),
      v.metadata({ examples: [false] }),
    ),
  ),
  allowed_domains: v.optional(
    v.pipe(
      v.string(),
      v.description('Comma-separated list of domains where the widget is allowed to load'),
      v.metadata({ examples: ['example.com'] }),
    ),
  ),
  selected_feature_flags: v.optional(
    v.pipe(
      v.array(
        v.picklist([
          'attachments',
          'emoji_picker',
          'end_conversation',
          'use_inbox_avatar_for_bot',
          'allow_mobile_webview',
        ]),
      ),
      v.description('Enabled widget feature flags'),
      v.metadata({ examples: [['attachments', 'emoji_picker', 'end_conversation']] }),
    ),
  ),
})

export type InboxCreateWebWidgetChannelPayload = v.InferOutput<
  typeof InboxCreateWebWidgetChannelPayloadSchema
>

export const InboxCreateApiChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('api'), v.metadata({ examples: ['api'] })),
  webhook_url: v.optional(
    v.pipe(
      v.string(),
      v.description('Webhook URL for API channel inbox callbacks'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
  ),
  hmac_mandatory: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Require HMAC verification for incoming API channel messages'),
      v.metadata({ examples: [false] }),
    ),
  ),
  additional_attributes: v.optional(
    v.pipe(
      v.object({}),
      v.description('Additional attributes stored on contacts created through the API channel'),
      v.metadata({ examples: [{ source: 'mobile_app' }] }),
    ),
  ),
})

export type InboxCreateApiChannelPayload = v.InferOutput<typeof InboxCreateApiChannelPayloadSchema>

export const InboxCreateEmailChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('email'), v.metadata({ examples: ['email'] })),
  email: v.pipe(
    v.string(),
    v.description('Email address for the inbox'),
    v.metadata({ examples: ['support@example.com'] }),
  ),
  imap_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable IMAP for inbound emails'),
      v.metadata({ examples: [true] }),
    ),
  ),
  imap_login: v.optional(
    v.pipe(
      v.string(),
      v.description('IMAP login username'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
  ),
  imap_password: v.optional(
    v.pipe(
      v.string(),
      v.description('IMAP login password'),
      v.metadata({ examples: ['your-imap-password'] }),
    ),
  ),
  imap_address: v.optional(
    v.pipe(
      v.string(),
      v.description('IMAP server address'),
      v.metadata({ examples: ['imap.example.com'] }),
    ),
  ),
  imap_port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('IMAP server port'),
      v.metadata({ examples: [993] }),
    ),
  ),
  imap_enable_ssl: v.optional(
    v.pipe(v.boolean(), v.description('Enable SSL for IMAP'), v.metadata({ examples: [true] })),
  ),
  imap_authentication: v.optional(
    v.pipe(
      v.string(),
      v.description('IMAP authentication method'),
      v.metadata({ examples: ['plain'] }),
    ),
  ),
  smtp_enabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable SMTP for outbound emails'),
      v.metadata({ examples: [true] }),
    ),
  ),
  smtp_login: v.optional(
    v.pipe(
      v.string(),
      v.description('SMTP login username'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
  ),
  smtp_password: v.optional(
    v.pipe(
      v.string(),
      v.description('SMTP login password'),
      v.metadata({ examples: ['your-smtp-password'] }),
    ),
  ),
  smtp_address: v.optional(
    v.pipe(
      v.string(),
      v.description('SMTP server address'),
      v.metadata({ examples: ['smtp.example.com'] }),
    ),
  ),
  smtp_port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SMTP server port'),
      v.metadata({ examples: [587] }),
    ),
  ),
  smtp_domain: v.optional(
    v.pipe(
      v.string(),
      v.description('SMTP HELO domain'),
      v.metadata({ examples: ['example.com'] }),
    ),
  ),
  smtp_enable_starttls_auto: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Automatically enable STARTTLS for SMTP'),
      v.metadata({ examples: [true] }),
    ),
  ),
  smtp_enable_ssl_tls: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Enable SSL/TLS for SMTP'),
      v.metadata({ examples: [false] }),
    ),
  ),
  smtp_openssl_verify_mode: v.optional(
    v.pipe(
      v.string(),
      v.description('OpenSSL certificate verification mode for SMTP'),
      v.metadata({ examples: ['none'] }),
    ),
  ),
  smtp_authentication: v.optional(
    v.pipe(
      v.string(),
      v.description('SMTP authentication method'),
      v.metadata({ examples: ['login'] }),
    ),
  ),
  provider: v.optional(
    v.pipe(v.string(), v.description('Email provider'), v.metadata({ examples: ['google'] })),
  ),
  verified_for_sending: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether the inbox is verified for sending emails'),
      v.metadata({ examples: [false] }),
    ),
  ),
})

export type InboxCreateEmailChannelPayload = v.InferOutput<
  typeof InboxCreateEmailChannelPayloadSchema
>

export const InboxCreateLineChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('line'), v.metadata({ examples: ['line'] })),
  line_channel_id: v.pipe(
    v.string(),
    v.description('LINE channel ID'),
    v.metadata({ examples: ['1234567890'] }),
  ),
  line_channel_secret: v.pipe(
    v.string(),
    v.description('LINE channel secret'),
    v.metadata({ examples: ['line-channel-secret'] }),
  ),
  line_channel_token: v.pipe(
    v.string(),
    v.description('LINE channel access token'),
    v.metadata({ examples: ['line-channel-token'] }),
  ),
})

export type InboxCreateLineChannelPayload = v.InferOutput<
  typeof InboxCreateLineChannelPayloadSchema
>

export const InboxCreateTelegramChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('telegram'), v.metadata({ examples: ['telegram'] })),
  bot_token: v.pipe(
    v.string(),
    v.description('Telegram bot token'),
    v.metadata({ examples: ['123456789:telegram-bot-token'] }),
  ),
})

export type InboxCreateTelegramChannelPayload = v.InferOutput<
  typeof InboxCreateTelegramChannelPayloadSchema
>

export const InboxCreateWhatsappChannelPayloadSchema = v.union([
  v.object({
    type: v.pipe(v.literal('whatsapp'), v.metadata({ examples: ['whatsapp'] })),
    phone_number: v.pipe(
      v.string(),
      v.description('WhatsApp phone number'),
      v.metadata({ examples: ['+15551234567'] }),
    ),
    provider: v.pipe(
      v.literal('whatsapp_cloud'),
      v.description('WhatsApp provider'),
      v.metadata({ examples: ['whatsapp_cloud'] }),
    ),
    provider_config: v.pipe(
      v.object({
        api_key: v.pipe(
          v.string(),
          v.description('WhatsApp Cloud API key'),
          v.metadata({ examples: ['your-api-key'] }),
        ),
        phone_number_id: v.pipe(
          v.string(),
          v.description('Phone number ID for WhatsApp Cloud'),
          v.metadata({ examples: ['your-phone-number-id'] }),
        ),
        business_account_id: v.pipe(
          v.string(),
          v.description('Business account ID for WhatsApp Cloud'),
          v.metadata({ examples: ['your-business-account-id'] }),
        ),
        app_secret: v.pipe(
          v.string(),
          v.description(
            'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
          ),
          v.metadata({ examples: ['your-app-secret'] }),
        ),
      }),
      v.description('WhatsApp Cloud provider configuration'),
      v.metadata({
        examples: [
          {
            api_key: 'your-api-key',
            phone_number_id: 'your-phone-number-id',
            business_account_id: 'your-business-account-id',
            app_secret: 'your-app-secret',
          },
        ],
      }),
    ),
  }),
  v.pipe(
    v.object({
      type: v.pipe(v.literal('whatsapp'), v.metadata({ examples: ['whatsapp'] })),
      phone_number: v.pipe(
        v.string(),
        v.description('WhatsApp phone number'),
        v.metadata({ examples: ['+15551234567'] }),
      ),
      provider: v.optional(
        v.pipe(
          v.literal('default'),
          v.description(
            'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
          ),
          v.metadata({ examples: ['default'], deprecated: true }),
        ),
      ),
      provider_config: v.pipe(
        v.object({
          api_key: v.pipe(
            v.string(),
            v.description('360dialog API key'),
            v.metadata({ examples: ['your-api-key'] }),
          ),
        }),
        v.description('Legacy 360dialog provider configuration'),
        v.metadata({ examples: [{ api_key: 'your-api-key' }] }),
      ),
    }),
    v.metadata({ deprecated: true }),
  ),
])

export type InboxCreateWhatsappChannelPayload = v.InferOutput<
  typeof InboxCreateWhatsappChannelPayloadSchema
>

export const InboxCreateSmsChannelPayloadSchema = v.object({
  type: v.pipe(v.literal('sms'), v.metadata({ examples: ['sms'] })),
  phone_number: v.pipe(
    v.string(),
    v.description('SMS phone number'),
    v.metadata({ examples: ['+15551234567'] }),
  ),
  provider_config: v.pipe(
    v.strictObject({
      account_id: v.pipe(v.string(), v.minCodePoints(1)),
      application_id: v.pipe(v.string(), v.minCodePoints(1)),
      client_id: v.pipe(v.string(), v.minCodePoints(1)),
      client_secret: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ writeOnly: true }),
      ),
    }),
    v.description('Bandwidth OAuth configuration. New SMS inboxes require client credentials.'),
    v.metadata({
      examples: [
        {
          account_id: 'your-account-id',
          application_id: 'your-application-id',
          client_id: 'your-client-id',
          client_secret: 'your-client-secret',
        },
      ],
    }),
  ),
})

export type InboxCreateSmsChannelPayload = v.InferOutput<typeof InboxCreateSmsChannelPayloadSchema>

export const InboxCreatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the inbox.'),
      v.metadata({ examples: ['Support'] }),
    ),
    avatar: v.pipe(v.file(), v.description('Image file for avatar.')),
    greeting_enabled: v.pipe(
      v.boolean(),
      v.description('Enable greeting message.'),
      v.metadata({ examples: [true] }),
    ),
    greeting_message: v.pipe(
      v.string(),
      v.description('Greeting message to send when greeting messages are enabled.'),
      v.metadata({ examples: ['Hello, how can I help you?'] }),
    ),
    enable_email_collect: v.pipe(
      v.boolean(),
      v.description('Enable email collection.\n\nAvailable for: `Website`\n'),
      v.metadata({ examples: [true] }),
    ),
    csat_survey_enabled: v.pipe(
      v.boolean(),
      v.description('Enable CSAT survey.'),
      v.metadata({ examples: [true] }),
    ),
    csat_config: v.pipe(
      v.object({
        response_window_days: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 14),
          v.description(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          v.metadata({ examples: [1] }),
        ),
        display_type: v.optional(
          v.pipe(
            v.picklist(['emoji', 'star']),
            v.description('Display style for the CSAT survey.'),
            v.metadata({ examples: ['emoji'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('Message shown with the CSAT survey.'),
            v.metadata({ examples: ['Please rate your conversation'] }),
          ),
        ),
        button_text: v.optional(
          v.pipe(
            v.string(),
            v.description('Text shown on the CSAT survey button.'),
            v.metadata({ examples: ['Please rate us'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description('Language code for the CSAT survey.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        survey_rules: v.optional(
          v.pipe(
            v.partial(
              v.object({
                operator: v.pipe(v.string(), v.metadata({ examples: ['contains'] })),
                values: v.pipe(v.array(v.string()), v.metadata({ examples: [['billing']] })),
              }),
            ),
            v.description('Rules that decide when to show the CSAT survey.'),
          ),
        ),
      }),
      v.description('CSAT survey configuration.'),
    ),
    enable_auto_assignment: v.pipe(
      v.boolean(),
      v.description('Enable Auto Assignment.'),
      v.metadata({ examples: [true] }),
    ),
    working_hours_enabled: v.pipe(
      v.boolean(),
      v.description('Enable working hours.'),
      v.metadata({ examples: [true] }),
    ),
    out_of_office_message: v.pipe(
      v.string(),
      v.description('Out of office message to send outside working hours.'),
      v.metadata({
        examples: [
          'We are currently out of office. Please leave a message and we will get back to you.',
        ],
      }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description('Timezone of the inbox.'),
      v.metadata({ examples: ['America/New_York'] }),
    ),
    allow_messages_after_resolved: v.pipe(
      v.boolean(),
      v.description('Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n'),
      v.metadata({ examples: [true] }),
    ),
    lock_to_single_conversation: v.pipe(
      v.boolean(),
      v.description(
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    portal_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the help center portal to attach to the inbox.'),
      v.metadata({ examples: [1] }),
    ),
    sender_name_type: v.pipe(
      v.picklist(['friendly', 'professional']),
      v.description(
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      ),
      v.metadata({ examples: ['friendly'] }),
    ),
    business_name: v.pipe(
      v.string(),
      v.description(
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      ),
      v.metadata({ examples: ['My Business'] }),
    ),
    channel: v.union([
      v.intersect([
        InboxCreateWebWidgetChannelPayloadSchema,
        v.object({ type: v.literal('web_widget') }),
      ]),
      v.intersect([InboxCreateApiChannelPayloadSchema, v.object({ type: v.literal('api') })]),
      v.intersect([InboxCreateEmailChannelPayloadSchema, v.object({ type: v.literal('email') })]),
      v.intersect([InboxCreateLineChannelPayloadSchema, v.object({ type: v.literal('line') })]),
      v.intersect([
        InboxCreateTelegramChannelPayloadSchema,
        v.object({ type: v.literal('telegram') }),
      ]),
      v.intersect([
        InboxCreateWhatsappChannelPayloadSchema,
        v.object({ type: v.literal('whatsapp') }),
      ]),
      v.intersect([InboxCreateSmsChannelPayloadSchema, v.object({ type: v.literal('sms') })]),
    ]),
  }),
)

export type InboxCreatePayload = v.InferOutput<typeof InboxCreatePayloadSchema>

export const InboxUpdateWebWidgetChannelPayloadSchema = v.partial(
  v.object({
    website_url: v.pipe(
      v.string(),
      v.description('URL at which the widget will be loaded'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    welcome_title: v.pipe(
      v.string(),
      v.description('Welcome title to be displayed on the widget'),
      v.metadata({ examples: ['Welcome to our support'] }),
    ),
    welcome_tagline: v.pipe(
      v.string(),
      v.description('Welcome tagline to be displayed on the widget'),
      v.metadata({ examples: ['We are here to help you'] }),
    ),
    widget_color: v.pipe(
      v.string(),
      v.description('A Hex-color string used to customize the widget'),
      v.metadata({ examples: ['#FF5733'] }),
    ),
    reply_time: v.pipe(
      v.picklist(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day']),
      v.description('Expected reply time shown on the widget'),
      v.metadata({ examples: ['in_a_few_minutes'] }),
    ),
    pre_chat_form_enabled: v.pipe(
      v.boolean(),
      v.description('Enable the pre-chat form before starting a conversation'),
      v.metadata({ examples: [false] }),
    ),
    pre_chat_form_options: v.pipe(
      v.object({}),
      v.description('Pre-chat form configuration'),
      v.metadata({
        examples: [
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
    continuity_via_email: v.pipe(
      v.boolean(),
      v.description('Continue conversations over email when the contact leaves the website'),
      v.metadata({ examples: [true] }),
    ),
    hmac_mandatory: v.pipe(
      v.boolean(),
      v.description('Require HMAC verification for contacts using the widget'),
      v.metadata({ examples: [false] }),
    ),
    allowed_domains: v.pipe(
      v.string(),
      v.description('Comma-separated list of domains where the widget is allowed to load'),
      v.metadata({ examples: ['example.com'] }),
    ),
    selected_feature_flags: v.pipe(
      v.array(
        v.picklist([
          'attachments',
          'emoji_picker',
          'end_conversation',
          'use_inbox_avatar_for_bot',
          'allow_mobile_webview',
        ]),
      ),
      v.description('Enabled widget feature flags'),
      v.metadata({ examples: [['attachments', 'emoji_picker', 'end_conversation']] }),
    ),
  }),
)

export type InboxUpdateWebWidgetChannelPayload = v.InferOutput<
  typeof InboxUpdateWebWidgetChannelPayloadSchema
>

export const InboxUpdateApiChannelPayloadSchema = v.partial(
  v.object({
    webhook_url: v.pipe(
      v.string(),
      v.description('Webhook URL for API channel inbox callbacks'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    hmac_mandatory: v.pipe(
      v.boolean(),
      v.description('Require HMAC verification for incoming API channel messages'),
      v.metadata({ examples: [false] }),
    ),
    additional_attributes: v.pipe(
      v.object({}),
      v.description('Additional attributes stored on contacts created through the API channel'),
      v.metadata({ examples: [{ source: 'mobile_app' }] }),
    ),
  }),
)

export type InboxUpdateApiChannelPayload = v.InferOutput<typeof InboxUpdateApiChannelPayloadSchema>

export const InboxUpdateEmailChannelPayloadSchema = v.partial(
  v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address for the inbox'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    imap_enabled: v.pipe(
      v.boolean(),
      v.description('Enable IMAP for inbound emails'),
      v.metadata({ examples: [true] }),
    ),
    imap_login: v.pipe(
      v.string(),
      v.description('IMAP login username'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    imap_password: v.pipe(
      v.string(),
      v.description('IMAP login password'),
      v.metadata({ examples: ['your-imap-password'] }),
    ),
    imap_address: v.pipe(
      v.string(),
      v.description('IMAP server address'),
      v.metadata({ examples: ['imap.example.com'] }),
    ),
    imap_port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('IMAP server port'),
      v.metadata({ examples: [993] }),
    ),
    imap_enable_ssl: v.pipe(
      v.boolean(),
      v.description('Enable SSL for IMAP'),
      v.metadata({ examples: [true] }),
    ),
    imap_authentication: v.pipe(
      v.string(),
      v.description('IMAP authentication method'),
      v.metadata({ examples: ['plain'] }),
    ),
    smtp_enabled: v.pipe(
      v.boolean(),
      v.description('Enable SMTP for outbound emails'),
      v.metadata({ examples: [true] }),
    ),
    smtp_login: v.pipe(
      v.string(),
      v.description('SMTP login username'),
      v.metadata({ examples: ['support@example.com'] }),
    ),
    smtp_password: v.pipe(
      v.string(),
      v.description('SMTP login password'),
      v.metadata({ examples: ['your-smtp-password'] }),
    ),
    smtp_address: v.pipe(
      v.string(),
      v.description('SMTP server address'),
      v.metadata({ examples: ['smtp.example.com'] }),
    ),
    smtp_port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('SMTP server port'),
      v.metadata({ examples: [587] }),
    ),
    smtp_domain: v.pipe(
      v.string(),
      v.description('SMTP HELO domain'),
      v.metadata({ examples: ['example.com'] }),
    ),
    smtp_enable_starttls_auto: v.pipe(
      v.boolean(),
      v.description('Automatically enable STARTTLS for SMTP'),
      v.metadata({ examples: [true] }),
    ),
    smtp_enable_ssl_tls: v.pipe(
      v.boolean(),
      v.description('Enable SSL/TLS for SMTP'),
      v.metadata({ examples: [false] }),
    ),
    smtp_openssl_verify_mode: v.pipe(
      v.string(),
      v.description('OpenSSL certificate verification mode for SMTP'),
      v.metadata({ examples: ['none'] }),
    ),
    smtp_authentication: v.pipe(
      v.string(),
      v.description('SMTP authentication method'),
      v.metadata({ examples: ['login'] }),
    ),
    provider: v.pipe(
      v.string(),
      v.description('Email provider'),
      v.metadata({ examples: ['google'] }),
    ),
    verified_for_sending: v.pipe(
      v.boolean(),
      v.description('Whether the inbox is verified for sending emails'),
      v.metadata({ examples: [false] }),
    ),
  }),
)

export type InboxUpdateEmailChannelPayload = v.InferOutput<
  typeof InboxUpdateEmailChannelPayloadSchema
>

export const InboxUpdateLineChannelPayloadSchema = v.partial(
  v.object({
    line_channel_id: v.pipe(
      v.string(),
      v.description('LINE channel ID'),
      v.metadata({ examples: ['1234567890'] }),
    ),
    line_channel_secret: v.pipe(
      v.string(),
      v.description('LINE channel secret'),
      v.metadata({ examples: ['line-channel-secret'] }),
    ),
    line_channel_token: v.pipe(
      v.string(),
      v.description('LINE channel access token'),
      v.metadata({ examples: ['line-channel-token'] }),
    ),
  }),
)

export type InboxUpdateLineChannelPayload = v.InferOutput<
  typeof InboxUpdateLineChannelPayloadSchema
>

export const InboxUpdateTelegramChannelPayloadSchema = v.partial(
  v.object({
    bot_token: v.pipe(
      v.string(),
      v.description('Telegram bot token'),
      v.metadata({ examples: ['123456789:telegram-bot-token'] }),
    ),
  }),
)

export type InboxUpdateTelegramChannelPayload = v.InferOutput<
  typeof InboxUpdateTelegramChannelPayloadSchema
>

export const InboxUpdateWhatsappChannelPayloadSchema = v.partial(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('WhatsApp phone number'),
      v.metadata({ examples: ['+15551234567'] }),
    ),
    provider: v.pipe(
      v.picklist(['whatsapp_cloud', 'default']),
      v.description(
        'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
      ),
      v.metadata({ examples: ['whatsapp_cloud'] }),
    ),
    provider_config: v.pipe(
      v.partial(
        v.object({
          api_key: v.pipe(
            v.string(),
            v.description('Provider API key'),
            v.metadata({ examples: ['your-api-key'] }),
          ),
          phone_number_id: v.pipe(
            v.string(),
            v.description('Phone number ID for WhatsApp Cloud'),
            v.metadata({ examples: ['your-phone-number-id'] }),
          ),
          business_account_id: v.pipe(
            v.string(),
            v.description('Business account ID for WhatsApp Cloud'),
            v.metadata({ examples: ['your-business-account-id'] }),
          ),
          app_secret: v.pipe(
            v.string(),
            v.description(
              'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
            ),
            v.metadata({ examples: ['your-app-secret'] }),
          ),
        }),
      ),
      v.description(
        'WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`.',
      ),
      v.metadata({
        examples: [
          {
            api_key: 'your-api-key',
            phone_number_id: 'your-phone-number-id',
            business_account_id: 'your-business-account-id',
            app_secret: 'your-app-secret',
          },
        ],
      }),
    ),
  }),
)

export type InboxUpdateWhatsappChannelPayload = v.InferOutput<
  typeof InboxUpdateWhatsappChannelPayloadSchema
>

export const InboxUpdateSmsChannelPayloadSchema = v.partial(
  v.object({
    phone_number: v.pipe(
      v.string(),
      v.description('SMS phone number'),
      v.metadata({ examples: ['+15551234567'] }),
    ),
    provider_config: v.pipe(
      v.object({}),
      v.description('Provider-specific SMS configuration'),
      v.metadata({
        examples: [
          {
            api_key: 'your-api-key',
            api_secret: 'your-api-secret',
            application_id: 'your-application-id',
            account_id: 'your-account-id',
          },
        ],
      }),
    ),
  }),
)

export type InboxUpdateSmsChannelPayload = v.InferOutput<typeof InboxUpdateSmsChannelPayloadSchema>

export const InboxUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the inbox.'),
      v.metadata({ examples: ['Support'] }),
    ),
    avatar: v.pipe(v.file(), v.description('Image file for avatar.')),
    greeting_enabled: v.pipe(
      v.boolean(),
      v.description('Enable greeting message.'),
      v.metadata({ examples: [true] }),
    ),
    greeting_message: v.pipe(
      v.string(),
      v.description('Greeting message to send when greeting messages are enabled.'),
      v.metadata({ examples: ['Hello, how can I help you?'] }),
    ),
    enable_email_collect: v.pipe(
      v.boolean(),
      v.description('Enable email collection.\n\nAvailable for: `Website`\n'),
      v.metadata({ examples: [true] }),
    ),
    csat_survey_enabled: v.pipe(
      v.boolean(),
      v.description('Enable CSAT survey.'),
      v.metadata({ examples: [true] }),
    ),
    csat_config: v.pipe(
      v.object({
        response_window_days: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 14),
          v.description(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          v.metadata({ examples: [1] }),
        ),
        display_type: v.optional(
          v.pipe(
            v.picklist(['emoji', 'star']),
            v.description('Display style for the CSAT survey.'),
            v.metadata({ examples: ['emoji'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.string(),
            v.description('Message shown with the CSAT survey.'),
            v.metadata({ examples: ['Please rate your conversation'] }),
          ),
        ),
        button_text: v.optional(
          v.pipe(
            v.string(),
            v.description('Text shown on the CSAT survey button.'),
            v.metadata({ examples: ['Please rate us'] }),
          ),
        ),
        language: v.optional(
          v.pipe(
            v.string(),
            v.description('Language code for the CSAT survey.'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        survey_rules: v.optional(
          v.pipe(
            v.partial(
              v.object({
                operator: v.pipe(v.string(), v.metadata({ examples: ['contains'] })),
                values: v.pipe(v.array(v.string()), v.metadata({ examples: [['billing']] })),
              }),
            ),
            v.description('Rules that decide when to show the CSAT survey.'),
          ),
        ),
      }),
      v.description('CSAT survey configuration.'),
    ),
    enable_auto_assignment: v.pipe(
      v.boolean(),
      v.description('Enable Auto Assignment.'),
      v.metadata({ examples: [true] }),
    ),
    working_hours_enabled: v.pipe(
      v.boolean(),
      v.description('Enable working hours.'),
      v.metadata({ examples: [true] }),
    ),
    out_of_office_message: v.pipe(
      v.string(),
      v.description('Out of office message to send outside working hours.'),
      v.metadata({
        examples: [
          'We are currently out of office. Please leave a message and we will get back to you.',
        ],
      }),
    ),
    timezone: v.pipe(
      v.string(),
      v.description('Timezone of the inbox.'),
      v.metadata({ examples: ['America/New_York'] }),
    ),
    allow_messages_after_resolved: v.pipe(
      v.boolean(),
      v.description('Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n'),
      v.metadata({ examples: [true] }),
    ),
    lock_to_single_conversation: v.pipe(
      v.boolean(),
      v.description(
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      ),
      v.metadata({ examples: [true] }),
    ),
    portal_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Id of the help center portal to attach to the inbox.'),
      v.metadata({ examples: [1] }),
    ),
    sender_name_type: v.pipe(
      v.picklist(['friendly', 'professional']),
      v.description(
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      ),
      v.metadata({ examples: ['friendly'] }),
    ),
    business_name: v.pipe(
      v.string(),
      v.description(
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      ),
      v.metadata({ examples: ['My Business'] }),
    ),
    branded_email_layout: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(262144))),
      v.description(
        'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
      ),
      v.metadata({ examples: ['<html><body>{{ content_for_layout }}</body></html>'] }),
    ),
    channel: v.union([
      InboxUpdateWebWidgetChannelPayloadSchema,
      InboxUpdateApiChannelPayloadSchema,
      InboxUpdateEmailChannelPayloadSchema,
      InboxUpdateLineChannelPayloadSchema,
      InboxUpdateTelegramChannelPayloadSchema,
      InboxUpdateWhatsappChannelPayloadSchema,
      InboxUpdateSmsChannelPayloadSchema,
    ]),
  }),
)

export type InboxUpdatePayload = v.InferOutput<typeof InboxUpdatePayloadSchema>

export const AccountBrandedEmailLayoutPayloadSchema = v.partial(
  v.object({
    branded_email_layout: v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(262144))),
      v.description(
        'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
      ),
      v.metadata({ examples: ['<html><body>{{ content_for_layout }}</body></html>'] }),
    ),
  }),
)

export type AccountBrandedEmailLayoutPayload = v.InferOutput<
  typeof AccountBrandedEmailLayoutPayloadSchema
>

export const TeamCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the team'),
      v.metadata({ examples: ['Support Team'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the team'),
      v.metadata({ examples: ['This is a team of support agents'] }),
    ),
    allow_auto_assign: v.pipe(
      v.boolean(),
      v.description(
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
      ),
      v.metadata({ examples: [true] }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('An emoji or icon shown next to the team'),
      v.metadata({ examples: ['🚀'] }),
    ),
    icon_color: v.pipe(
      v.string(),
      v.description('The color used for the team icon'),
      v.metadata({ examples: ['#6C5CE7'] }),
    ),
  }),
)

export type TeamCreateUpdatePayload = v.InferOutput<typeof TeamCreateUpdatePayloadSchema>

export const LabelCreateUpdatePayloadSchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The label title'),
      v.metadata({ examples: ['support'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('A short description for the label'),
      v.metadata({ examples: ['Conversations that need support follow-up'] }),
    ),
    color: v.pipe(
      v.string(),
      v.description('Hex color code for the label'),
      v.metadata({ examples: ['#1f93ff'] }),
    ),
    show_on_sidebar: v.pipe(
      v.boolean(),
      v.description('Whether the label should appear in the sidebar'),
      v.metadata({ examples: [true] }),
    ),
  }),
)

export type LabelCreateUpdatePayload = v.InferOutput<typeof LabelCreateUpdatePayloadSchema>

export const CustomFilterCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the custom filter'),
      v.metadata({ examples: ['My Custom Filter'] }),
    ),
    type: v.pipe(
      v.picklist(['conversation', 'contact', 'report']),
      v.description('The description about the custom filter'),
      v.metadata({ examples: ['conversation'] }),
    ),
    query: v.pipe(
      v.object({}),
      v.description('A query that needs to be saved as a custom filter'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type CustomFilterCreateUpdatePayload = v.InferOutput<
  typeof CustomFilterCreateUpdatePayloadSchema
>

export const WebhookCreateUpdatePayloadSchema = v.partial(
  v.object({
    url: v.pipe(
      v.string(),
      v.description('The url where the events should be sent'),
      v.metadata({ examples: ['https://example.com/webhook'] }),
    ),
    name: v.pipe(v.string(), v.description('The name of the webhook')),
    subscriptions: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description('The events you want to subscribe to.'),
      v.metadata({ examples: [['conversation_created', 'conversation_status_changed']] }),
    ),
  }),
)

export type WebhookCreateUpdatePayload = v.InferOutput<typeof WebhookCreateUpdatePayloadSchema>

export const IntegrationsHookCreatePayloadSchema = v.partial(
  v.object({
    app_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of app for which integration hook is being created'),
      v.metadata({ examples: [1] }),
    ),
    inbox_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The inbox ID, if the hook is an inbox hook'),
      v.metadata({ examples: [1] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status of the integration (0 for inactive, 1 for active)'),
      v.metadata({ examples: [1] }),
    ),
    settings: v.pipe(
      v.object({}),
      v.description('The settings required by the integration'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type IntegrationsHookCreatePayload = v.InferOutput<
  typeof IntegrationsHookCreatePayloadSchema
>

export const IntegrationsHookUpdatePayloadSchema = v.partial(
  v.object({
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status of the integration (0 for inactive, 1 for active)'),
      v.metadata({ examples: [1] }),
    ),
    settings: v.pipe(
      v.object({}),
      v.description('The settings required by the integration'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type IntegrationsHookUpdatePayload = v.InferOutput<
  typeof IntegrationsHookUpdatePayloadSchema
>

export const AutomationRuleCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Rule name'),
      v.metadata({ examples: ['Add label on message create event'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description about the automation and actions'),
      v.metadata({
        examples: [
          'Add label support and sales on message create event if incoming message content contains text help',
        ],
      }),
    ),
    event_name: v.pipe(
      v.picklist([
        'conversation_created',
        'conversation_updated',
        'conversation_resolved',
        'message_created',
      ]),
      v.description('The event when you want to execute the automation actions'),
      v.metadata({ examples: ['message_created'] }),
    ),
    active: v.pipe(v.boolean(), v.description('Enable/disable automation rule')),
    actions: v.pipe(
      v.array(
        v.pipe(
          v.object({}),
          v.metadata({ examples: [{ action_name: 'add_label', action_params: ['support'] }] }),
        ),
      ),
      v.description(
        'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
      ),
    ),
    conditions: v.pipe(
      v.array(
        v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                attribute_key: 'content',
                filter_operator: 'contains',
                query_operator: 'OR',
                values: ['help'],
              },
            ],
          }),
        ),
      ),
      v.description(
        'Array of conditions on which conversation filter would work, e.g message content contains text help.',
      ),
    ),
  }),
)

export type AutomationRuleCreateUpdatePayload = v.InferOutput<
  typeof AutomationRuleCreateUpdatePayloadSchema
>

export const PortalCreateUpdatePayloadSchema = v.partial(
  v.object({
    color: v.pipe(
      v.string(),
      v.description('Header color for help-center in hex format'),
      v.metadata({ examples: ['#FFFFFF'] }),
    ),
    custom_domain: v.pipe(
      v.string(),
      v.description('Custom domain to display help center.'),
      v.metadata({ examples: ['chatwoot.help'] }),
    ),
    header_text: v.pipe(
      v.string(),
      v.description('Help center header'),
      v.metadata({ examples: ['Handbook'] }),
    ),
    homepage_link: v.pipe(
      v.string(),
      v.description('link to main dashboard'),
      v.metadata({ examples: ['https://www.chatwoot.com/'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name for the portal'),
      v.metadata({ examples: ['Handbook'] }),
    ),
    page_title: v.pipe(
      v.string(),
      v.description('Page title for the portal'),
      v.metadata({ examples: ['Handbook'] }),
    ),
    slug: v.pipe(
      v.string(),
      v.description('Slug for the portal to display in link'),
      v.metadata({ examples: ['handbook'] }),
    ),
    archived: v.pipe(
      v.boolean(),
      v.description('Status to check if portal is live'),
      v.metadata({ examples: [false] }),
    ),
    config: v.pipe(
      v.object({}),
      v.description('Configuration about supporting locales'),
      v.metadata({ examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }] }),
    ),
  }),
)

export type PortalCreateUpdatePayload = v.InferOutput<typeof PortalCreateUpdatePayloadSchema>

export const CategoryCreateUpdatePayloadSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the category'),
      v.metadata({ examples: ['Category Name'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('A description for the category'),
      v.metadata({ examples: ['Category description'] }),
    ),
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Category position in the portal list to sort'),
      v.metadata({ examples: [1] }),
    ),
    slug: v.pipe(
      v.string(),
      v.description('The category slug used in the URL'),
      v.metadata({ examples: ['category-name'] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description('The locale of the category'),
      v.metadata({ examples: ['en'] }),
    ),
    icon: v.pipe(
      v.string(),
      v.description('The icon of the category as a string (emoji)'),
      v.metadata({ examples: ['📚'] }),
    ),
    parent_category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
      ),
      v.metadata({ examples: [1] }),
    ),
    associated_category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
      ),
      v.metadata({ examples: [2] }),
    ),
  }),
)

export type CategoryCreateUpdatePayload = v.InferOutput<typeof CategoryCreateUpdatePayloadSchema>

export const ArticleCreateUpdatePayloadSchema = v.partial(
  v.object({
    title: v.pipe(
      v.string(),
      v.description('The title of the article'),
      v.metadata({ examples: ['Article Title'] }),
    ),
    slug: v.pipe(
      v.string(),
      v.description('The slug of the article'),
      v.metadata({ examples: ['article-title'] }),
    ),
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('article position in category'),
      v.metadata({ examples: [1] }),
    ),
    content: v.pipe(
      v.string(),
      v.description('The text content.'),
      v.metadata({ examples: ['This is the content of the article'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description of the article'),
      v.metadata({ examples: ['This is the description of the article'] }),
    ),
    category_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The category id of the article'),
      v.metadata({ examples: [1] }),
    ),
    author_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The author agent id of the article'),
      v.metadata({ examples: [1] }),
    ),
    associated_article_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'To associate similar articles to each other, e.g to provide the link for the reference.',
      ),
      v.metadata({ examples: [2] }),
    ),
    status: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The status of the article. 0 for draft, 1 for published, 2 for archived'),
      v.metadata({ examples: [1] }),
    ),
    locale: v.pipe(
      v.string(),
      v.description('The locale of the article'),
      v.metadata({ examples: ['en'] }),
    ),
    meta: v.pipe(
      v.object({}),
      v.description('Use for search'),
      v.metadata({
        examples: [
          { tags: ['article_name'], title: 'article title', description: 'article description' },
        ],
      }),
    ),
  }),
)

export type ArticleCreateUpdatePayload = v.InferOutput<typeof ArticleCreateUpdatePayloadSchema>

export const PublicContactCreateUpdatePayloadSchema = v.partial(
  v.object({
    identifier: v.pipe(
      v.string(),
      v.description('External identifier of the contact'),
      v.metadata({ examples: ['1234567890'] }),
    ),
    identifier_hash: v.pipe(
      v.string(),
      v.description('Identifier hash prepared for HMAC authentication'),
      v.metadata({
        examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
      }),
    ),
    email: v.pipe(
      v.string(),
      v.description('Email of the contact'),
      v.metadata({ examples: ['alice@acme.inc'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('Name of the contact'),
      v.metadata({ examples: ['Alice'] }),
    ),
    phone_number: v.pipe(
      v.string(),
      v.description('Phone number of the contact'),
      v.metadata({ examples: ['+123456789'] }),
    ),
    avatar: v.pipe(
      v.file(),
      v.description('Send the form data with the avatar image binary or use the avatar_url'),
    ),
    custom_attributes: v.pipe(
      v.object({}),
      v.description('Custom attributes of the customer'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type PublicContactCreateUpdatePayload = v.InferOutput<
  typeof PublicContactCreateUpdatePayloadSchema
>

export const PublicMessageCreatePayloadSchema = v.partial(
  v.object({
    content: v.pipe(
      v.string(),
      v.description('Content for the message'),
      v.metadata({ examples: ['Hello, how can I help you?'] }),
    ),
    echo_id: v.pipe(
      v.string(),
      v.description('Temporary identifier which will be passed back via websockets'),
      v.metadata({ examples: ['1234567890'] }),
    ),
  }),
)

export type PublicMessageCreatePayload = v.InferOutput<typeof PublicMessageCreatePayloadSchema>

export const PublicMessageUpdatePayloadSchema = v.partial(
  v.object({
    submitted_values: v.pipe(
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('The name of the submiitted value'),
            v.metadata({ examples: ['My Name'] }),
          ),
          title: v.pipe(
            v.string(),
            v.description('The title of the submitted value'),
            v.metadata({ examples: ['My Title'] }),
          ),
          value: v.pipe(
            v.string(),
            v.description('The value of the submitted value'),
            v.metadata({ examples: ['value'] }),
          ),
          csat_survey_response: v.pipe(
            v.partial(
              v.object({
                feedback_message: v.pipe(
                  v.string(),
                  v.description('The feedback message of the CSAT survey response'),
                  v.metadata({ examples: ['Great service!'] }),
                ),
                rating: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The rating of the CSAT survey response'),
                  v.metadata({ examples: [5] }),
                ),
              }),
            ),
            v.description('The CSAT survey response'),
          ),
        }),
      ),
      v.description('Replies to the Bot Message Types'),
    ),
  }),
)

export type PublicMessageUpdatePayload = v.InferOutput<typeof PublicMessageUpdatePayloadSchema>

export const PublicConversationCreatePayloadSchema = v.partial(
  v.object({
    custom_attributes: v.pipe(
      v.object({}),
      v.description('Custom attributes of the conversation'),
      v.metadata({ examples: [{}] }),
    ),
  }),
)

export type PublicConversationCreatePayload = v.InferOutput<
  typeof PublicConversationCreatePayloadSchema
>

export const ExtendedContactSchema = v.intersect([
  ContactSchema,
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.description('Id of the user')),
      availability_status: v.pipe(
        v.picklist(['online', 'offline']),
        v.description('Availability status of the user'),
      ),
    }),
  ),
])

export type ExtendedContact = v.InferOutput<typeof ExtendedContactSchema>

export const ContactBaseSchema = v.intersect([GenericIdSchema, ContactSchema])

export type ContactBase = v.InferOutput<typeof ContactBaseSchema>

export const ContactListSchema = v.pipe(v.array(ContactSchema), v.description('array of contacts'))

export type ContactList = v.InferOutput<typeof ContactListSchema>

export const ContactConversationsSchema = v.pipe(
  v.array(
    v.intersect([
      ConversationSchema,
      v.partial(
        v.object({
          meta: v.partial(
            v.object({
              sender: v.partial(
                v.object({
                  additional_attributes: v.pipe(
                    v.object({}),
                    v.description('The additional attributes of the sender'),
                  ),
                  availability_status: v.pipe(
                    v.string(),
                    v.description('The availability status of the sender'),
                  ),
                  email: v.pipe(v.nullable(v.string()), v.description('The email of the sender')),
                  id: v.pipe(v.number(), v.description('ID fo the sender')),
                  name: v.pipe(v.string(), v.description('The name of the sender')),
                  phone_number: v.pipe(
                    v.nullable(v.string()),
                    v.description('The phone number of the sender'),
                  ),
                  blocked: v.pipe(v.boolean(), v.description('Whether the sender is blocked')),
                  identifier: v.pipe(
                    v.nullable(v.string()),
                    v.description('The identifier of the sender'),
                  ),
                  thumbnail: v.pipe(
                    v.nullable(v.string()),
                    v.description('Avatar URL of the contact'),
                  ),
                  custom_attributes: v.pipe(
                    v.object({}),
                    v.description('The custom attributes of the sender'),
                  ),
                  last_activity_at: v.pipe(
                    v.number(),
                    v.description('The last activity at of the sender'),
                  ),
                  created_at: v.pipe(v.number(), v.description('The created at of the sender')),
                }),
              ),
              channel: v.pipe(v.string(), v.description('Channel Type')),
              assignee: UserSchema,
              hmac_verified: v.pipe(v.boolean(), v.description('Whether the hmac is verified')),
            }),
          ),
        }),
      ),
      v.partial(v.object({ display_id: v.number() })),
    ]),
  ),
  v.description('array of conversations'),
)

export type ContactConversations = v.InferOutput<typeof ContactConversationsSchema>

export const ContactLabelsSchema = v.partial(
  v.object({ payload: v.pipe(v.array(v.string()), v.description('Array of labels')) }),
)

export type ContactLabels = v.InferOutput<typeof ContactLabelsSchema>

export const ConversationListSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        meta: v.partial(
          v.object({
            mine_count: v.number(),
            unassigned_count: v.number(),
            assigned_count: v.number(),
            all_count: v.number(),
          }),
        ),
        payload: v.pipe(
          v.array(
            v.intersect([
              GenericIdSchema,
              ConversationSchema,
              v.partial(
                v.object({
                  meta: v.partial(
                    v.object({
                      sender: v.partial(
                        v.object({
                          additional_attributes: v.pipe(
                            v.object({}),
                            v.description('The additional attributes of the sender'),
                          ),
                          availability_status: v.pipe(
                            v.string(),
                            v.description('The availability status of the sender'),
                          ),
                          email: v.pipe(
                            v.nullable(v.string()),
                            v.description('The email of the sender'),
                          ),
                          id: v.pipe(v.number(), v.description('ID fo the sender')),
                          name: v.pipe(v.string(), v.description('The name of the sender')),
                          phone_number: v.pipe(
                            v.nullable(v.string()),
                            v.description('The phone number of the sender'),
                          ),
                          blocked: v.pipe(
                            v.boolean(),
                            v.description('Whether the sender is blocked'),
                          ),
                          identifier: v.pipe(
                            v.nullable(v.string()),
                            v.description('The identifier of the sender'),
                          ),
                          thumbnail: v.pipe(
                            v.nullable(v.string()),
                            v.description('Avatar URL of the contact'),
                          ),
                          custom_attributes: v.pipe(
                            v.object({}),
                            v.description('The custom attributes of the sender'),
                          ),
                          last_activity_at: v.pipe(
                            v.number(),
                            v.description('The last activity at of the sender'),
                          ),
                          created_at: v.pipe(
                            v.number(),
                            v.description('The created at of the sender'),
                          ),
                        }),
                      ),
                      channel: v.pipe(v.string(), v.description('Channel Type')),
                      assignee: UserSchema,
                      hmac_verified: v.pipe(
                        v.boolean(),
                        v.description('Whether the hmac is verified'),
                      ),
                    }),
                  ),
                }),
              ),
            ]),
          ),
          v.description('array of conversations'),
        ),
      }),
    ),
  }),
)

export type ConversationList = v.InferOutput<typeof ConversationListSchema>

export const ConversationShowSchema = v.intersect([
  ConversationSchema,
  v.partial(
    v.object({
      meta: v.partial(
        v.object({
          sender: v.partial(
            v.object({
              additional_attributes: v.pipe(
                v.object({}),
                v.description('The additional attributes of the sender'),
              ),
              availability_status: v.pipe(
                v.string(),
                v.description('The availability status of the sender'),
              ),
              email: v.pipe(v.nullable(v.string()), v.description('The email of the sender')),
              id: v.pipe(v.number(), v.description('ID fo the sender')),
              name: v.pipe(v.string(), v.description('The name of the sender')),
              phone_number: v.pipe(
                v.nullable(v.string()),
                v.description('The phone number of the sender'),
              ),
              blocked: v.pipe(v.boolean(), v.description('Whether the sender is blocked')),
              identifier: v.pipe(
                v.nullable(v.string()),
                v.description('The identifier of the sender'),
              ),
              thumbnail: v.pipe(v.nullable(v.string()), v.description('Avatar URL of the contact')),
              custom_attributes: v.pipe(
                v.object({}),
                v.description('The custom attributes of the sender'),
              ),
              last_activity_at: v.pipe(
                v.number(),
                v.description('The last activity at of the sender'),
              ),
              created_at: v.pipe(v.number(), v.description('The created at of the sender')),
            }),
          ),
          channel: v.pipe(v.string(), v.description('Channel Type')),
          assignee: UserSchema,
          hmac_verified: v.pipe(v.boolean(), v.description('Whether the hmac is verified')),
        }),
      ),
    }),
  ),
])

export type ConversationShow = v.InferOutput<typeof ConversationShowSchema>

export const ConversationStatusToggleSchema = v.partial(
  v.object({
    meta: v.object({}),
    payload: v.partial(
      v.object({
        success: v.boolean(),
        current_status: v.picklist(['open', 'resolved']),
        conversation_id: v.number(),
      }),
    ),
  }),
)

export type ConversationStatusToggle = v.InferOutput<typeof ConversationStatusToggleSchema>

export const ConversationLabelsSchema = v.partial(
  v.object({ payload: v.pipe(v.array(v.string()), v.description('Array of labels')) }),
)

export type ConversationLabels = v.InferOutput<typeof ConversationLabelsSchema>

export const AccountSummarySchema = v.partial(
  v.object({
    avg_first_response_time: v.string(),
    avg_resolution_time: v.string(),
    conversations_count: v.number(),
    incoming_messages_count: v.number(),
    outgoing_messages_count: v.number(),
    resolutions_count: v.number(),
    previous: v.partial(
      v.object({
        avg_first_response_time: v.string(),
        avg_resolution_time: v.string(),
        conversations_count: v.number(),
        incoming_messages_count: v.number(),
        outgoing_messages_count: v.number(),
        resolutions_count: v.number(),
      }),
    ),
  }),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const AgentConversationMetricsSchema = v.partial(
  v.object({
    id: v.number(),
    name: v.string(),
    email: v.string(),
    thumbnail: v.string(),
    availability: v.string(),
    metric: v.partial(v.object({ open: v.number(), unattended: v.number() })),
  }),
)

export type AgentConversationMetrics = v.InferOutput<typeof AgentConversationMetricsSchema>

export const ChannelSummarySchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.partial(
        v.object({
          open: v.pipe(v.number(), v.description('Number of open conversations')),
          resolved: v.pipe(v.number(), v.description('Number of resolved conversations')),
          pending: v.pipe(v.number(), v.description('Number of pending conversations')),
          snoozed: v.pipe(v.number(), v.description('Number of snoozed conversations')),
          total: v.pipe(v.number(), v.description('Total number of conversations')),
        }),
      ),
      v.description(
        'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
      ),
    ),
  ),
  v.description(
    'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
  ),
  v.metadata({
    examples: [
      {
        'Channel::WebWidget': { open: 10, resolved: 20, pending: 5, snoozed: 2, total: 37 },
        'Channel::Api': { open: 5, resolved: 15, pending: 3, snoozed: 1, total: 24 },
      },
    ],
  }),
)

export type ChannelSummary = v.InferOutput<typeof ChannelSummarySchema>

export const FirstResponseTimeDistributionSchema = v.pipe(
  v.record(
    v.string(),
    v.pipe(
      v.partial(
        v.object({
          '0-1h': v.pipe(
            v.number(),
            v.description('Number of conversations with first response time less than 1 hour'),
          ),
          '1-4h': v.pipe(
            v.number(),
            v.description('Number of conversations with first response time between 1-4 hours'),
          ),
          '4-8h': v.pipe(
            v.number(),
            v.description('Number of conversations with first response time between 4-8 hours'),
          ),
          '8-24h': v.pipe(
            v.number(),
            v.description('Number of conversations with first response time between 8-24 hours'),
          ),
          '24h+': v.pipe(
            v.number(),
            v.description('Number of conversations with first response time greater than 24 hours'),
          ),
        }),
      ),
      v.description(
        'First response time distribution for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
      ),
    ),
  ),
  v.description(
    'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
  ),
  v.metadata({
    examples: [
      {
        'Channel::WebWidget': { '0-1h': 150, '1-4h': 80, '4-8h': 45, '8-24h': 30, '24h+': 15 },
        'Channel::Api': { '0-1h': 75, '1-4h': 40, '4-8h': 20, '8-24h': 10, '24h+': 5 },
      },
    ],
  }),
)

export type FirstResponseTimeDistribution = v.InferOutput<
  typeof FirstResponseTimeDistributionSchema
>

export const InboxLabelMatrixSchema = v.pipe(
  v.partial(
    v.object({
      inboxes: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.description('The inbox ID')),
              name: v.pipe(v.string(), v.description('The inbox name')),
            }),
          ),
        ),
        v.description('List of inboxes included in the report'),
      ),
      labels: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(v.number(), v.description('The label ID')),
              title: v.pipe(v.string(), v.description('The label title')),
            }),
          ),
        ),
        v.description('List of labels included in the report'),
      ),
      matrix: v.pipe(
        v.array(v.array(v.number())),
        v.description(
          '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
        ),
      ),
    }),
  ),
  v.description(
    'Inbox-label matrix report showing the count of conversations for each inbox-label combination.',
  ),
  v.metadata({
    examples: [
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
  }),
)

export type InboxLabelMatrix = v.InferOutput<typeof InboxLabelMatrixSchema>

export const OutgoingMessagesCountSchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        id: v.pipe(
          v.number(),
          v.description('The ID of the grouped entity (agent, team, inbox, or label).'),
        ),
        name: v.pipe(v.string(), v.description('The name of the grouped entity.')),
        outgoing_messages_count: v.pipe(
          v.number(),
          v.description(
            'The total number of outgoing messages for this entity in the given time range.',
          ),
        ),
      }),
    ),
  ),
  v.description('Outgoing messages count report grouped by entity (agent, team, inbox, or label).'),
  v.metadata({
    examples: [
      [
        { id: 1, name: 'Agent One', outgoing_messages_count: 42 },
        { id: 2, name: 'Agent Two', outgoing_messages_count: 18 },
      ],
    ],
  }),
)

export type OutgoingMessagesCount = v.InferOutput<typeof OutgoingMessagesCountSchema>

export const InboxSummarySchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.description('The inbox ID')),
        conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations created in the inbox during the date range'),
        ),
        resolved_conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations resolved in the inbox during the date range'),
        ),
        avg_resolution_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) to resolve conversations. Null if no data available.',
          ),
        ),
        avg_first_response_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) for the first response. Null if no data available.',
          ),
        ),
        avg_reply_time: v.pipe(
          v.nullable(v.number()),
          v.description('Average time (in seconds) between replies. Null if no data available.'),
        ),
      }),
    ),
  ),
  v.description('Inbox summary report containing conversation statistics grouped by inbox.'),
  v.metadata({
    examples: [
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
  }),
)

export type InboxSummary = v.InferOutput<typeof InboxSummarySchema>

export const AgentSummarySchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.description('The agent (user) ID')),
        conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations assigned to the agent during the date range'),
        ),
        resolved_conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations resolved by the agent during the date range'),
        ),
        avg_resolution_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) to resolve conversations. Null if no data available.',
          ),
        ),
        avg_first_response_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) for the first response. Null if no data available.',
          ),
        ),
        avg_reply_time: v.pipe(
          v.nullable(v.number()),
          v.description('Average time (in seconds) between replies. Null if no data available.'),
        ),
      }),
    ),
  ),
  v.description('Agent summary report containing conversation statistics grouped by agent.'),
  v.metadata({
    examples: [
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
  }),
)

export type AgentSummary = v.InferOutput<typeof AgentSummarySchema>

export const TeamSummarySchema = v.pipe(
  v.array(
    v.partial(
      v.object({
        id: v.pipe(v.number(), v.description('The team ID')),
        conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations assigned to the team during the date range'),
        ),
        resolved_conversations_count: v.pipe(
          v.number(),
          v.description('Number of conversations resolved by the team during the date range'),
        ),
        avg_resolution_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) to resolve conversations. Null if no data available.',
          ),
        ),
        avg_first_response_time: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Average time (in seconds) for the first response. Null if no data available.',
          ),
        ),
        avg_reply_time: v.pipe(
          v.nullable(v.number()),
          v.description('Average time (in seconds) between replies. Null if no data available.'),
        ),
      }),
    ),
  ),
  v.description('Team summary report containing conversation statistics grouped by team.'),
  v.metadata({
    examples: [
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
  }),
)

export type TeamSummary = v.InferOutput<typeof TeamSummarySchema>

export const ContactDetailSchema = v.partial(
  v.object({
    additional_attributes: v.pipe(
      v.partial(
        v.object({
          city: v.pipe(v.string(), v.description('City of the contact')),
          country: v.pipe(v.string(), v.description('Country of the contact')),
          country_code: v.pipe(
            v.nullable(v.string()),
            v.description('Country code of the contact'),
          ),
          created_at_ip: v.pipe(
            v.string(),
            v.description('IP address when the contact was created'),
          ),
        }),
      ),
      v.description('The object containing additional attributes related to the contact'),
    ),
    custom_attributes: v.pipe(v.object({}), v.description('The custom attributes of the contact')),
    email: v.pipe(v.string(), v.description('The email address of the contact')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the contact')),
    identifier: v.pipe(v.nullable(v.string()), v.description('The identifier of the contact')),
    name: v.pipe(v.string(), v.description('The name of the contact')),
    phone_number: v.pipe(v.nullable(v.string()), v.description('The phone number of the contact')),
    thumbnail: v.pipe(v.string(), v.description('The thumbnail of the contact')),
    blocked: v.pipe(v.boolean(), v.description('Whether the contact is blocked')),
    type: v.pipe(v.literal('contact'), v.description('The type of entity')),
  }),
)

export type ContactDetail = v.InferOutput<typeof ContactDetailSchema>

export const MessageDetailedSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('The ID of the message')),
    content: v.pipe(v.string(), v.description('The text content of the message')),
    inbox_id: v.pipe(v.number(), v.description('The ID of the inbox')),
    conversation_id: v.pipe(v.number(), v.description('The ID of the conversation')),
    message_type: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)]),
      v.description('The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)'),
    ),
    content_type: v.pipe(
      v.picklist([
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
      v.description('The type of the message content'),
    ),
    status: v.pipe(
      v.picklist(['sent', 'delivered', 'read', 'failed']),
      v.description('The status of the message'),
    ),
    content_attributes: v.pipe(
      v.partial(
        v.object({
          in_reply_to: v.pipe(
            v.nullable(v.string()),
            v.description('ID of the message this is replying to'),
          ),
        }),
      ),
      v.description('The content attributes for each content_type'),
    ),
    echo_id: v.pipe(
      v.nullable(v.string()),
      v.description('The echo ID of the message, used for deduplication'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The timestamp when message was created'),
    ),
    private: v.pipe(
      v.boolean(),
      v.description('The flag which shows whether the message is private or not'),
    ),
    source_id: v.pipe(v.nullable(v.string()), v.description('The source ID of the message')),
    sender: ContactDetailSchema,
    attachments: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.pipe(v.number(), v.description('The ID of the attachment')),
            message_id: v.pipe(v.number(), v.description('The ID of the message')),
            file_type: v.pipe(
              v.picklist([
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
              ]),
              v.description('The type of the attached file'),
            ),
            account_id: v.pipe(v.number(), v.description('The ID of the account')),
            data_url: v.pipe(v.string(), v.description('The URL of the attached file')),
            thumb_url: v.pipe(v.string(), v.description('The thumbnail URL of the attached file')),
            file_size: v.pipe(v.number(), v.description('The size of the attached file in bytes')),
          }),
        ),
      ),
      v.description('The list of attachments associated with the message'),
    ),
  }),
)

export type MessageDetailed = v.InferOutput<typeof MessageDetailedSchema>

export const ConversationMetaSchema = v.partial(
  v.object({
    labels: v.pipe(v.array(v.string()), v.description('Labels associated with the conversation')),
    additional_attributes: v.pipe(
      v.partial(
        v.object({
          browser: v.partial(
            v.object({
              device_name: v.pipe(v.string(), v.description('Name of the device')),
              browser_name: v.pipe(v.string(), v.description('Name of the browser')),
              platform_name: v.pipe(v.string(), v.description('Name of the platform')),
              browser_version: v.pipe(v.string(), v.description('Version of the browser')),
              platform_version: v.pipe(v.string(), v.description('Version of the platform')),
            }),
          ),
          referer: v.pipe(v.string(), v.description('Referrer URL')),
          initiated_at: v.partial(
            v.object({
              timestamp: v.pipe(
                v.string(),
                v.description('Timestamp when the conversation was initiated'),
              ),
            }),
          ),
          browser_language: v.pipe(v.string(), v.description('Browser language setting')),
          conversation_language: v.pipe(v.string(), v.description('Conversation language')),
        }),
      ),
      v.description('Additional attributes of the conversation'),
    ),
    contact: ContactDetailSchema,
    assignee: v.pipe(
      v.nullable(AgentSchema),
      v.description('The agent assigned to the conversation'),
    ),
    agent_last_seen_at: v.pipe(
      v.nullable(v.string()),
      v.description('Timestamp when the agent last saw the conversation'),
    ),
    assignee_last_seen_at: v.pipe(
      v.nullable(v.string()),
      v.description('Timestamp when the assignee last saw the conversation'),
    ),
  }),
)

export type ConversationMeta = v.InferOutput<typeof ConversationMetaSchema>

export const ConversationMessagesSchema = v.partial(
  v.object({
    meta: ConversationMetaSchema,
    payload: v.pipe(
      v.array(MessageDetailedSchema),
      v.description('List of messages in the conversation'),
    ),
  }),
)

export type ConversationMessages = v.InferOutput<typeof ConversationMessagesSchema>

export const ContactMetaSchema = v.partial(
  v.object({
    count: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of contacts')),
    current_page: v.pipe(
      v.union([v.string(), v.pipe(v.number(), v.integer())]),
      v.description('Current page number'),
    ),
  }),
)

export type ContactMeta = v.InferOutput<typeof ContactMetaSchema>

export const ContactInboxSchema = v.partial(
  v.object({
    source_id: v.pipe(v.string(), v.description('Source identifier for the contact inbox')),
    inbox: v.partial(
      v.object({
        id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the inbox')),
        avatar_url: v.pipe(v.string(), v.description('URL for the inbox avatar')),
        channel_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the channel')),
        name: v.pipe(v.string(), v.description('Name of the inbox')),
        channel_type: v.pipe(v.string(), v.description('Type of channel')),
        provider: v.pipe(v.nullable(v.string()), v.description('Provider of the inbox')),
      }),
    ),
  }),
)

export type ContactInbox = v.InferOutput<typeof ContactInboxSchema>

export const ContactListItemSchema = v.partial(
  v.object({
    additional_attributes: v.pipe(
      v.partial(
        v.object({
          city: v.pipe(v.string(), v.description('City of the contact')),
          country: v.pipe(v.string(), v.description('Country of the contact')),
          country_code: v.pipe(
            v.nullable(v.string()),
            v.description('Country code of the contact'),
          ),
          created_at_ip: v.pipe(
            v.string(),
            v.description('IP address when the contact was created'),
          ),
        }),
      ),
      v.description('The object containing additional attributes related to the contact'),
    ),
    availability_status: v.pipe(
      v.picklist(['online', 'offline']),
      v.description('Availability status of the contact'),
    ),
    email: v.pipe(v.nullable(v.string()), v.description('The email address of the contact')),
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the contact')),
    name: v.pipe(v.string(), v.description('The name of the contact')),
    phone_number: v.pipe(v.nullable(v.string()), v.description('The phone number of the contact')),
    blocked: v.pipe(v.boolean(), v.description('Whether the contact is blocked')),
    identifier: v.pipe(v.nullable(v.string()), v.description('The identifier of the contact')),
    thumbnail: v.pipe(v.string(), v.description('The thumbnail of the contact')),
    custom_attributes: v.pipe(v.object({}), v.description('The custom attributes of the contact')),
    last_activity_at: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Timestamp of last activity'),
    ),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when contact was created'),
    ),
    contact_inboxes: v.pipe(
      v.array(ContactInboxSchema),
      v.description('List of inboxes associated with this contact'),
    ),
  }),
)

export type ContactListItem = v.InferOutput<typeof ContactListItemSchema>

export const ContactsListResponseSchema = v.partial(
  v.object({
    meta: ContactMetaSchema,
    payload: v.pipe(v.array(ContactListItemSchema), v.description('List of contacts')),
  }),
)

export type ContactsListResponse = v.InferOutput<typeof ContactsListResponseSchema>

export const ContactShowResponseSchema = v.partial(v.object({ payload: ContactListItemSchema }))

export type ContactShowResponse = v.InferOutput<typeof ContactShowResponseSchema>

export const ContactConversationMessageSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the message')),
    content: v.pipe(v.string(), v.description('Content of the message')),
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the account')),
    inbox_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the inbox')),
    conversation_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the conversation'),
    ),
    message_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('Type of the message')),
    created_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Timestamp when message was created'),
    ),
    updated_at: v.pipe(v.string(), v.description('Formatted datetime when message was updated')),
    private: v.pipe(v.boolean(), v.description('Whether the message is private')),
    status: v.pipe(v.string(), v.description('Status of the message')),
    source_id: v.pipe(v.nullable(v.string()), v.description('Source ID of the message')),
    content_type: v.pipe(v.string(), v.description('Type of the content')),
    content_attributes: v.pipe(v.object({}), v.description('Attributes of the content')),
    sender_type: v.pipe(v.nullable(v.string()), v.description('Type of the sender')),
    sender_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('ID of the sender'),
    ),
    external_source_ids: v.pipe(v.object({}), v.description('External source IDs')),
    additional_attributes: v.pipe(
      v.object({}),
      v.description('Additional attributes of the message'),
    ),
    processed_message_content: v.pipe(
      v.nullable(v.string()),
      v.description('Processed message content'),
    ),
    sentiment: v.pipe(v.object({}), v.description('Sentiment analysis of the message')),
    conversation: v.pipe(
      v.partial(
        v.object({
          assignee_id: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('ID of the assignee'),
          ),
          unread_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Count of unread messages'),
          ),
          last_activity_at: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Timestamp of last activity'),
          ),
          contact_inbox: v.pipe(
            v.partial(
              v.object({
                source_id: v.pipe(v.string(), v.description('Source ID of the contact inbox')),
              }),
            ),
            v.description('Contact inbox details'),
          ),
        }),
      ),
      v.description('Conversation details'),
    ),
    sender: v.pipe(
      v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('ID of the sender')),
          name: v.pipe(v.string(), v.description('Name of the sender')),
          available_name: v.pipe(v.string(), v.description('Available name of the sender')),
          avatar_url: v.pipe(v.string(), v.description("URL of the sender's avatar")),
          type: v.pipe(v.string(), v.description('Type of the sender')),
          availability_status: v.pipe(
            v.string(),
            v.description('Availability status of the sender'),
          ),
          thumbnail: v.pipe(v.string(), v.description('Thumbnail URL of the sender')),
        }),
      ),
      v.description('Details of the sender'),
    ),
  }),
)

export type ContactConversationMessage = v.InferOutput<typeof ContactConversationMessageSchema>

export const ContactConversationsResponseSchema = v.partial(
  v.object({
    payload: v.pipe(
      v.array(
        v.intersect([
          ConversationSchema,
          v.partial(
            v.object({
              meta: v.partial(
                v.object({
                  sender: v.partial(
                    v.object({
                      additional_attributes: v.pipe(
                        v.object({}),
                        v.description('The additional attributes of the sender'),
                      ),
                      availability_status: v.pipe(
                        v.string(),
                        v.description('The availability status of the sender'),
                      ),
                      email: v.pipe(
                        v.nullable(v.string()),
                        v.description('The email of the sender'),
                      ),
                      id: v.pipe(v.number(), v.description('ID fo the sender')),
                      name: v.pipe(v.string(), v.description('The name of the sender')),
                      phone_number: v.pipe(
                        v.nullable(v.string()),
                        v.description('The phone number of the sender'),
                      ),
                      blocked: v.pipe(v.boolean(), v.description('Whether the sender is blocked')),
                      identifier: v.pipe(
                        v.nullable(v.string()),
                        v.description('The identifier of the sender'),
                      ),
                      thumbnail: v.pipe(
                        v.nullable(v.string()),
                        v.description('Avatar URL of the contact'),
                      ),
                      custom_attributes: v.pipe(
                        v.object({}),
                        v.description('The custom attributes of the sender'),
                      ),
                      last_activity_at: v.pipe(
                        v.number(),
                        v.description('The last activity at of the sender'),
                      ),
                      created_at: v.pipe(v.number(), v.description('The created at of the sender')),
                    }),
                  ),
                  channel: v.pipe(v.string(), v.description('Channel Type')),
                  assignee: UserSchema,
                  hmac_verified: v.pipe(v.boolean(), v.description('Whether the hmac is verified')),
                }),
              ),
            }),
          ),
        ]),
      ),
      v.description('List of conversations for the contact'),
    ),
  }),
)

export type ContactConversationsResponse = v.InferOutput<typeof ContactConversationsResponseSchema>

export const ContactableInboxesResponseSchema = v.partial(
  v.object({
    payload: v.pipe(
      v.array(ContactInboxSchema),
      v.description('List of contactable inboxes for the contact'),
    ),
  }),
)

export type ContactableInboxesResponse = v.InferOutput<typeof ContactableInboxesResponseSchema>

export const ReportingEventSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.description('ID of the reporting event')),
    name: v.pipe(
      v.string(),
      v.description('Name of the event (e.g., first_response, resolution, reply_time)'),
    ),
    value: v.pipe(v.number(), v.description('Value of the metric in seconds')),
    value_in_business_hours: v.pipe(
      v.number(),
      v.description('Value of the metric in seconds, calculated only for business hours'),
    ),
    event_start_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the event started'),
    ),
    event_end_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the event ended'),
    ),
    account_id: v.pipe(v.number(), v.description('ID of the account')),
    conversation_id: v.pipe(v.nullable(v.number()), v.description('ID of the conversation')),
    inbox_id: v.pipe(v.nullable(v.number()), v.description('ID of the inbox')),
    user_id: v.pipe(v.nullable(v.number()), v.description('ID of the user/agent')),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the reporting event was created'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The timestamp when the reporting event was last updated'),
    ),
  }),
)

export type ReportingEvent = v.InferOutput<typeof ReportingEventSchema>

export const ReportingEventMetaSchema = v.partial(
  v.object({
    count: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total number of reporting events'),
    ),
    current_page: v.pipe(v.pipe(v.number(), v.integer()), v.description('Current page number')),
    total_pages: v.pipe(v.pipe(v.number(), v.integer()), v.description('Total number of pages')),
  }),
)

export type ReportingEventMeta = v.InferOutput<typeof ReportingEventMetaSchema>

export const ReportingEventsListResponseSchema = v.partial(
  v.object({
    meta: ReportingEventMetaSchema,
    payload: v.pipe(v.array(ReportingEventSchema), v.description('List of reporting events')),
  }),
)

export type ReportingEventsListResponse = v.InferOutput<typeof ReportingEventsListResponseSchema>

export const CampaignSchema = v.partial(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Account-scoped campaign ID. Use this value in campaign API paths.'),
    ),
    title: v.string(),
    description: v.nullable(v.string()),
    account_id: v.pipe(v.number(), v.integer()),
    inbox: InboxSchema,
    sender: v.pipe(
      v.any(),
      v.description('Sender details, or an empty object when no sender is assigned.'),
    ),
    message: v.string(),
    template_params: v.nullable(v.any()),
    campaign_status: v.picklist(['active', 'processing', 'completed']),
    campaign_type: v.pipe(
      v.picklist(['ongoing', 'one_off']),
      v.description(
        'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
      ),
    ),
    enabled: v.boolean(),
    scheduled_at: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Scheduled time in Unix seconds. Only present for one-off campaigns.'),
    ),
    started_at: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Start time in Unix seconds. Only present for one-off campaigns.'),
    ),
    completed_at: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Completion time in Unix seconds. Only present for one-off campaigns.'),
    ),
    audience: v.pipe(
      v.nullable(
        v.array(v.partial(v.object({ type: v.string(), id: v.pipe(v.number(), v.integer()) }))),
      ),
      v.description('Audience for a one-off campaign. Only present for one-off campaigns.'),
    ),
    trigger_rules: v.any(),
    trigger_only_during_business_hours: v.boolean(),
    created_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updated_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Campaign = v.InferOutput<typeof CampaignSchema>

export const CampaignWhatsappTemplateParamsSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description("Name of the approved template in the selected inbox's message_templates."),
  ),
  language: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Language code matching that template in the selected inbox.'),
    v.metadata({ examples: ['en'] }),
  ),
  namespace: v.optional(
    v.pipe(v.string(), v.description('Template namespace, when present in the selected template.')),
  ),
  category: v.optional(v.pipe(v.string(), v.description('Category of the selected template.'))),
  processed_params: v.optional(
    v.pipe(
      v.partial(
        v.object({
          body: v.record(v.string(), v.string()),
          header: v.pipe(
            v.any(),
            v.description(
              'Text parameter values or media_url, media_type, and optional media_name for a media header.',
            ),
          ),
          footer: v.record(v.string(), v.string()),
          buttons: v.array(v.any()),
        }),
      ),
      v.description(
        "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
      ),
      v.metadata({ examples: [{ body: { '1': '{{ contact.name }}' } }] }),
    ),
  ),
})

export type CampaignWhatsappTemplateParams = v.InferOutput<
  typeof CampaignWhatsappTemplateParamsSchema
>

export const CampaignFieldsSchema = v.partial(
  v.object({
    title: v.pipe(v.string(), v.description('Campaign title.')),
    description: v.pipe(
      v.nullable(v.string()),
      v.description('Internal description of the campaign.'),
    ),
    inbox_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
      ),
    ),
    sender_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('ID of a user in this account to use as the campaign sender.'),
    ),
    message: v.pipe(v.string(), v.description('Campaign message content.')),
    enabled: v.pipe(
      v.boolean(),
      v.description(
        'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
      ),
    ),
    scheduled_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
      ),
      v.metadata({ examples: ['2027-01-15T10:00:00Z'] }),
    ),
    audience: v.pipe(
      v.pipe(
        v.array(
          v.object({
            type: v.literal('Label'),
            id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('ID of a label in this account.'),
            ),
          }),
        ),
        v.minLength(1),
      ),
      v.description(
        'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
      ),
    ),
    trigger_rules: v.pipe(
      v.any(),
      v.description(
        'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
      ),
      v.metadata({ examples: [{ url: 'https://example.com/pricing', time_on_page: 10 }] }),
    ),
    trigger_only_during_business_hours: v.pipe(
      v.boolean(),
      v.description('Restrict an ongoing website campaign to inbox business hours.'),
    ),
    template_params: CampaignWhatsappTemplateParamsSchema,
  }),
)

export type CampaignFields = v.InferOutput<typeof CampaignFieldsSchema>

export const CampaignCreatePayloadSchema = v.object({
  campaign: v.pipe(
    v.intersect([
      CampaignFieldsSchema,
      v.pipe(
        v.looseObject({}),
        v.check((input) => ['title', 'inbox_id', 'message'].every((key) => key in input)),
      ),
      v.union([
        v.pipe(
          v.object({ trigger_rules: v.object({ url: v.pipe(v.string(), v.url()) }) }),
          v.description(
            'For a Website inbox, supply URL trigger rules. An audience is not required.',
          ),
        ),
        v.pipe(
          v.pipe(
            v.looseObject({}),
            v.check((input) => ['audience'].every((key) => key in input)),
          ),
          v.description('For an SMS or Twilio SMS inbox, supply at least one audience label.'),
        ),
        v.pipe(
          v.pipe(
            v.looseObject({}),
            v.check((input) => ['audience', 'template_params'].every((key) => key in input)),
          ),
          v.description(
            'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
          ),
        ),
      ]),
    ]),
    v.description(
      'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
    ),
  ),
})

export type CampaignCreatePayload = v.InferOutput<typeof CampaignCreatePayloadSchema>

export const CampaignUpdatePayloadSchema = v.object({ campaign: CampaignFieldsSchema })

export type CampaignUpdatePayload = v.InferOutput<typeof CampaignUpdatePayloadSchema>

export const AccountIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AgentBotIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TeamIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const InboxIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const HookIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SourceIdParamsSchema = v.string()
export const ContactSortParamParamsSchema = v.picklist([
  'name',
  'email',
  'phone_number',
  'last_activity_at',
  '-name',
  '-email',
  '-phone_number',
  '-last_activity_at',
])
export const ConversationSortParamsSchema = v.optional(
  v.picklist([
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
  ]),
  'last_activity_at_desc',
)
export const ConversationIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ConversationUuidParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const CustomFilterIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const WebhookIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MessageIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const PageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PlatformUserIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ReportTypeParamsSchema = v.picklist(['account', 'agent', 'inbox', 'label', 'team'])
export const ReportMetricParamsSchema = v.picklist([
  'conversations_count',
  'incoming_messages_count',
  'outgoing_messages_count',
  'avg_first_response_time',
  'avg_resolution_time',
  'resolutions_count',
])
export const PublicInboxIdentifierParamsSchema = v.string()
export const PublicContactIdentifierParamsSchema = v.string()
export const PublicIdentifierHashParamsSchema = v.string()
export const PortalSlugParamsSchema = v.string()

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
  json: AccountCreateUpdatePayloadSchema,
  response: PlatformAccountSchema,
})

export const getPlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PlatformAccountSchema,
})

export const deletePlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchPlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AccountCreateUpdatePayloadSchema,
  response: PlatformAccountSchema,
})

export const getPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AccountUserSchema,
})

export const postPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AccountUserCreateUpdatePayloadSchema,
  response: v.partial(
    v.object({
      account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the account')),
      user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the user')),
      role: v.pipe(v.string(), v.description('whether user is an administrator or agent')),
    }),
  ),
})

export const deletePlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlatformApiV1AgentBotsHandler = defineHandler({
  response: v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')),
})

export const postPlatformApiV1AgentBotsHandler = defineHandler({
  json: PlatformAgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AgentBotSchema,
})

export const deletePlatformApiV1AgentBotsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PlatformAgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const postPlatformApiV1UsersHandler = defineHandler({
  json: UserCreateUpdatePayloadSchema,
  response: UserSchema,
})

export const getPlatformApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: UserSchema,
})

export const deletePlatformApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchPlatformApiV1UsersIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: UserCreateUpdatePayloadSchema,
  response: UserSchema,
})

export const getPlatformApiV1UsersIdLoginHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({ url: v.pipe(v.string(), v.description('SSO url to autenticate the user')) }),
  ),
})

export const postPlatformApiV1UsersIdTokenHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      access_token: v.pipe(v.string(), v.description('Access token of the user')),
      expiry: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Expiry timestamp'),
      ),
      user: v.partial(
        v.object({
          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User ID')),
          name: v.pipe(v.string(), v.description("User's full name")),
          display_name: v.pipe(v.string(), v.description("User's display name")),
          email: v.pipe(v.string(), v.description("User's email address")),
          pubsub_token: v.pipe(v.string(), v.description("User's pubsub token")),
        }),
      ),
    }),
  ),
})

export const getPublicApiV1InboxesInboxIdentifierHandler = defineHandler({
  param: v.object({ inbox_identifier: v.string() }),
  response: PublicInboxSchema,
})

export const postPublicApiV1InboxesInboxIdentifierContactsHandler = defineHandler({
  param: v.object({ inbox_identifier: v.string() }),
  json: PublicContactCreateUpdatePayloadSchema,
  response: PublicContactSchema,
})

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler({
  param: v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }),
  response: PublicContactSchema,
})

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler(
  {
    param: v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }),
    json: PublicContactCreateUpdatePayloadSchema,
    response: PublicContactRecordSchema,
  },
)

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    response: v.pipe(v.array(PublicConversationSchema), v.description('Array of conversations')),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    json: PublicConversationCreatePayloadSchema,
    response: PublicConversationSchema,
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    response: PublicConversationSchema,
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    response: PublicConversationSchema,
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.object({ identifier_hash: v.optional(v.string()), typing_status: v.string() }),
    json: v.partial(
      v.object({
        typing_status: v.pipe(
          v.picklist(['on', 'off']),
          v.description('The typing status to set'),
          v.metadata({ examples: ['on'] }),
        ),
      }),
    ),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    response: v.pipe(v.array(PublicMessageSchema), v.description('Array of messages')),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    json: PublicMessageCreatePayloadSchema,
    response: PublicMessageSchema,
  })

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: v.object({
      inbox_identifier: v.string(),
      contact_identifier: v.string(),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    query: v.partial(v.object({ identifier_hash: v.string() })),
    json: PublicMessageUpdatePayloadSchema,
    response: PublicMessageSchema,
  })

export const getSurveyResponsesConversationUuidHandler = defineHandler({
  param: v.object({
    conversation_uuid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getApiV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AccountShowResponseSchema,
})

export const patchApiV1AccountsAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('Name of the account'),
        v.metadata({ examples: ['My Account'] }),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale of the account'),
        v.metadata({ examples: ['en'] }),
      ),
      domain: v.pipe(
        v.string(),
        v.description('The domain of the account'),
        v.metadata({ examples: ['example.com'] }),
      ),
      support_email: v.pipe(
        v.string(),
        v.description('The support email of the account'),
        v.metadata({ examples: ['support@example.com'] }),
      ),
      auto_resolve_after: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 1439856 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(1439856),
            ),
          ),
        ),
        v.description('Auto resolve conversations after specified minutes'),
        v.metadata({ examples: [1440] }),
      ),
      auto_resolve_message: v.pipe(
        v.nullable(v.string()),
        v.description('Message to send when auto resolving'),
        v.metadata({
          examples: ['This conversation has been automatically resolved due to inactivity'],
        }),
      ),
      auto_resolve_ignore_waiting: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Whether to ignore waiting conversations for auto resolve'),
        v.metadata({ examples: [false] }),
      ),
      industry: v.pipe(
        v.string(),
        v.description('Industry type'),
        v.metadata({ examples: ['Technology'] }),
      ),
      company_size: v.pipe(
        v.string(),
        v.description('Company size'),
        v.metadata({ examples: ['50-100'] }),
      ),
      timezone: v.pipe(
        v.string(),
        v.description('Account timezone'),
        v.metadata({ examples: ['UTC'] }),
      ),
    }),
  ),
  json: AccountUpdatePayloadSchema,
  response: AccountDetailSchema,
})

export const getApiV1AccountsAccountIdAuditLogsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    q: v.optional(v.string()),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.metadata({ examples: ['Inbox'] }))),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1755388800] }),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.metadata({ examples: [1755993599] }),
      ),
    ),
    sort: v.optional(v.picklist(['desc', 'asc']), 'desc'),
  }),
  response: v.partial(
    v.object({
      per_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of items per page'),
        v.metadata({ examples: [25] }),
      ),
      total_entries: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total number of audit log entries'),
        v.metadata({ examples: [150] }),
      ),
      current_page: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current page number'),
        v.metadata({ examples: [1] }),
      ),
      audit_logs: v.pipe(v.array(AuditLogSchema), v.description('Array of audit log entries')),
    }),
  ),
})

export const getApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')),
})

export const postApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AgentBotSchema,
})

export const deleteApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
})

export const postApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AgentCreatePayloadSchema,
  response: AgentSchema,
})

export const deleteApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AgentUpdatePayloadSchema,
  response: AgentSchema,
})

export const getApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(CannedResponseSchema), v.description('Array of all canned responses')),
})

export const postApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CannedResponseCreateUpdatePayloadSchema,
  response: CannedResponseSchema,
})

export const deleteApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CannedResponseCreateUpdatePayloadSchema,
  response: CannedResponseSchema,
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ attribute_model: v.picklist(['0', '1']) }),
  response: v.pipe(v.array(CustomAttributeSchema), v.description('Array of all custom attributes')),
})

export const postApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CustomAttributeCreateUpdatePayloadSchema,
  response: CustomAttributeSchema,
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomAttributeSchema,
})

export const deleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CustomAttributeCreateUpdatePayloadSchema,
  response: CustomAttributeSchema,
})

export const getApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    sort: v.optional(
      v.picklist([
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
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ContactCreatePayloadSchema,
  response: ExtendedContactSchema,
})

export const getApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ContactShowResponseSchema,
})

export const putApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: ContactUpdatePayloadSchema,
  response: ContactBaseSchema,
})

export const deleteApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const getApiV1AccountsAccountIdContactsIdConversationsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ContactConversationsResponseSchema,
})

export const getApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ContactLabelsSchema,
})

export const postApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({
    labels: v.pipe(
      v.array(v.string()),
      v.description('Array of labels (comma-separated strings)'),
      v.metadata({ examples: [['support', 'billing']] }),
    ),
  }),
  response: ContactLabelsSchema,
})

export const getApiV1AccountsAccountIdContactsSearchHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    q: v.optional(v.string()),
    sort: v.optional(
      v.picklist([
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
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsFilterHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  json: v.partial(
    v.object({
      payload: v.pipe(
        v.array(
          v.partial(
            v.object({
              attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
              filter_operator: v.pipe(
                v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                v.description('filter operator name'),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('array of the attribute values to filter'),
              ),
              timezone: v.pipe(
                v.string(),
                v.description(
                  'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                ),
                v.metadata({ examples: ['America/Sao_Paulo'] }),
              ),
              query_operator: v.pipe(
                v.picklist(['AND', 'OR']),
                v.description('query operator name'),
              ),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                attribute_key: 'name',
                filter_operator: 'equal_to',
                values: ['en'],
                query_operator: 'AND',
              },
              {
                attribute_key: 'country_code',
                filter_operator: 'equal_to',
                values: ['us'],
                query_operator: null,
              },
            ],
          ],
        }),
      ),
    }),
  ),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsIdContactInboxesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({
    inbox_id: v.pipe(
      v.number(),
      v.description('The ID of the inbox'),
      v.metadata({ examples: [1] }),
    ),
    source_id: v.optional(v.pipe(v.string(), v.description('Contact Inbox Source Id'))),
  }),
  response: ContactInboxesSchema,
})

export const getApiV1AccountsAccountIdContactsIdContactableInboxesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ContactableInboxesResponseSchema,
})

export const postApiV1AccountsAccountIdDataExportsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.strictObject({
    column_names: v.pipe(
      v.optional(v.array(v.string()), ['id', 'name', 'email', 'phone_number', 'labels']),
      v.description('Contact column names to export. Omitted or empty uses the default columns.'),
    ),
    payload: v.optional(
      v.pipe(
        v.array(
          v.strictObject({
            attribute_key: v.string(),
            attribute_model: v.optional(v.nullable(v.string())),
            filter_operator: v.string(),
            query_operator: v.optional(v.nullable(v.string())),
            custom_attribute_type: v.optional(v.nullable(v.string())),
            values: v.pipe(
              v.array(v.union([v.string(), v.number(), v.boolean()])),
              v.description(
                'Values must match the selected attribute and operator; text attributes require strings.',
              ),
            ),
            timezone: v.optional(
              v.pipe(v.string(), v.description('IANA timezone for date filters. Omit to use UTC.')),
            ),
          }),
        ),
        v.description(
          'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
        ),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
        ),
      ),
    ),
    scope_name: v.optional(
      v.pipe(
        v.string(),
        v.description('Display name for the selection. Does not filter contacts.'),
      ),
    ),
  }),
  response: v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.pipe(v.string(), v.metadata({ examples: ['Contacts - 2026-11-09'] })),
    data_type: v.literal('contacts'),
    status: v.picklist(['pending', 'processing', 'completed', 'failed']),
    export_options: v.pipe(
      v.object({}),
      v.description(
        'Validated body options with default columns filled in and duplicate columns removed.',
      ),
    ),
    processed_records: v.pipe(v.number(), v.integer()),
    total_records: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
    error_message: v.optional(v.nullable(v.string())),
    initiated_by: v.optional(
      v.nullable(
        v.partial(
          v.object({ id: v.pipe(v.number(), v.integer()), name: v.string(), email: v.string() }),
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    started_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    completed_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    artifacts_expired_at: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    stalled: v.optional(v.boolean()),
    downloadable: v.boolean(),
    can_rerun: v.optional(v.boolean()),
  }),
})

export const postApiV1AccountsAccountIdActionsContactMergeHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    base_contact_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the contact that will remain after the merge and receive all data'),
      v.metadata({ examples: [1] }),
    ),
    mergee_contact_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('ID of the contact that will be merged into the base contact and deleted'),
      v.metadata({ examples: [2] }),
    ),
  }),
  response: ContactBaseSchema,
})

export const getApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: AutomationRuleSchema,
})

export const postApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AutomationRuleCreateUpdatePayloadSchema,
  response: AutomationRuleSchema,
})

export const getApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: AutomationRuleSchema,
})

export const deleteApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AutomationRuleCreateUpdatePayloadSchema,
  response: AutomationRuleSchema,
})

export const getApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: PortalSchema,
})

export const postApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: PortalCreateUpdatePayloadSchema,
  response: PortalSchema,
})

export const getApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    portal_slug: v.string(),
  }),
  response: PortalItemSchema,
})

export const patchApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    portal_slug: v.string(),
  }),
  json: PortalCreateUpdatePayloadSchema,
  response: PortalSingleSchema,
})

export const postApiV1AccountsAccountIdPortalsPortalSlugCategoriesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    portal_slug: v.string(),
  }),
  json: CategoryCreateUpdatePayloadSchema,
  response: CategorySchema,
})

export const postApiV1AccountsAccountIdPortalsPortalSlugArticlesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    portal_slug: v.string(),
  }),
  json: ArticleCreateUpdatePayloadSchema,
  response: ArticleSchema,
})

export const getApiV1AccountsAccountIdConversationsMetaHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
    q: v.optional(v.string()),
    inbox_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      meta: v.partial(
        v.object({
          mine_count: v.number(),
          unassigned_count: v.number(),
          assigned_count: v.number(),
          all_count: v.number(),
        }),
      ),
    }),
  ),
})

export const getApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    assignee_type: v.optional(v.picklist(['me', 'unassigned', 'all', 'assigned']), 'all'),
    status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
    sort_by: v.optional(
      v.picklist([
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
      ]),
      'last_activity_at_desc',
    ),
    q: v.optional(v.string()),
    inbox_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    team_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    labels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  response: ConversationListSchema,
})

export const postApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: ConversationCreatePayloadSchema,
  response: v.partial(
    v.object({
      id: v.pipe(v.number(), v.description('ID of the conversation')),
      account_id: v.pipe(v.number(), v.description('Account Id')),
      inbox_id: v.pipe(v.number(), v.description('ID of the inbox')),
    }),
  ),
})

export const postApiV1AccountsAccountIdConversationsFilterHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    sort_by: v.optional(
      v.picklist([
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
      ]),
      'last_activity_at_desc',
    ),
  }),
  json: v.partial(
    v.object({
      payload: v.pipe(
        v.array(
          v.partial(
            v.object({
              attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
              filter_operator: v.pipe(
                v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                v.description('filter operator name'),
              ),
              values: v.pipe(
                v.array(v.string()),
                v.description('array of the attribute values to filter'),
              ),
              timezone: v.pipe(
                v.string(),
                v.description(
                  'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                ),
                v.metadata({ examples: ['America/Sao_Paulo'] }),
              ),
              query_operator: v.pipe(
                v.picklist(['AND', 'OR']),
                v.description('query operator name'),
              ),
            }),
          ),
        ),
        v.metadata({
          examples: [
            [
              {
                attribute_key: 'browser_language',
                filter_operator: 'not_equal_to',
                values: ['en'],
                query_operator: 'AND',
              },
              {
                attribute_key: 'status',
                filter_operator: 'equal_to',
                values: ['pending'],
                query_operator: null,
              },
            ],
          ],
        }),
      ),
    }),
  ),
  response: ConversationListSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConversationShowSchema,
})

export const patchApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.partial(
    v.object({
      priority: v.pipe(
        v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
        v.description('The priority of the conversation. Set to null to clear the priority.'),
        v.metadata({ examples: ['high'] }),
      ),
      sla_policy_id: v.pipe(
        v.number(),
        v.description('The ID of the SLA policy (Available only in Enterprise edition)'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  response: ConversationSchema,
})

export const postApiV1AccountsAccountIdConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      status: v.pipe(
        v.picklist(['open', 'resolved', 'pending', 'snoozed']),
        v.description('The status of the conversation'),
        v.metadata({ examples: ['open'] }),
      ),
      snoozed_until: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
          ),
          v.metadata({ examples: [1757506877] }),
        ),
      ),
    }),
    response: v.partial(
      v.object({
        meta: v.object({}),
        payload: v.partial(
          v.object({
            success: v.boolean(),
            current_status: v.picklist(['open', 'resolved', 'pending', 'snoozed']),
            conversation_id: v.number(),
          }),
        ),
      }),
    ),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdTogglePriorityHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.partial(
      v.object({
        priority: v.pipe(
          v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
          v.description(
            'The priority of the conversation. Omit or set to null to clear the priority.',
          ),
          v.metadata({ examples: ['high'] }),
        ),
      }),
    ),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      typing_status: v.pipe(
        v.picklist(['on', 'off']),
        v.description('Typing status to set.'),
        v.metadata({ examples: ['on'] }),
      ),
      is_private: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the typing event is for private notes.'),
          v.metadata({ examples: [false] }),
        ),
      ),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: ConversationShowSchema,
  })

export const postApiV1AccountsAccountIdConversationsConversationIdCustomAttributesHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      custom_attributes: v.pipe(
        v.object({}),
        v.description('The custom attributes to be set for the conversation'),
        v.metadata({ examples: [{ order_id: '12345', previous_conversation: '67890' }] }),
      ),
      merge: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        ),
      ),
    }),
    response: v.partial(
      v.object({
        custom_attributes: v.pipe(
          v.object({}),
          v.description('The custom attributes of the conversation'),
        ),
      }),
    ),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      custom_attributes: v.pipe(
        v.array(v.string()),
        v.description('The list of custom attribute keys to remove from the conversation'),
        v.metadata({ examples: [['order_id', 'previous_conversation']] }),
      ),
    }),
    response: v.partial(
      v.object({
        custom_attributes: v.pipe(
          v.object({}),
          v.description('The remaining custom attributes of the conversation'),
        ),
      }),
    ),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdAssignmentsHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.partial(
      v.object({
        assignee_id: v.pipe(
          v.number(),
          v.description('Id of the assignee user'),
          v.metadata({ examples: [1] }),
        ),
        team_id: v.pipe(
          v.number(),
          v.description(
            'Id of the team. If the assignee_id is present, this param would be ignored',
          ),
          v.metadata({ examples: [1] }),
        ),
      }),
    ),
    response: UserSchema,
  })

export const getApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: ConversationLabelsSchema,
})

export const postApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    labels: v.pipe(
      v.array(v.string()),
      v.description('Array of labels (comma-separated strings)'),
      v.metadata({ examples: [['support', 'billing']] }),
    ),
  }),
  response: ConversationLabelsSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdReportingEventsHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    response: v.pipe(
      v.array(ReportingEventSchema),
      v.description('Array of reporting events for the conversation'),
    ),
  })

export const getApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: BrandedEmailLayoutSchema,
})

export const patchApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: AccountBrandedEmailLayoutPayloadSchema,
  response: BrandedEmailLayoutSchema,
})

export const getApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({ payload: v.pipe(v.array(InboxSchema), v.description('Array of inboxes')) }),
  ),
})

export const postApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: InboxCreatePayloadSchema,
  response: InboxSchema,
})

export const getApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: InboxSchema,
})

export const patchApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: InboxUpdatePayloadSchema,
  response: InboxSchema,
})

export const getApiV1AccountsAccountIdInboxesIdMessageTemplatesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  query: v.partial(v.object({ name: v.string() })),
  response: v.partial(
    v.object({
      payload: v.pipe(
        v.array(v.any()),
        v.description('Native or Twilio WhatsApp message templates available for the inbox'),
      ),
      meta: v.partial(
        v.object({
          last_sync_attempt_at: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Time when template synchronization was last attempted'),
          ),
        }),
      ),
    }),
  ),
})

export const getApiV1AccountsAccountIdInboxesIdAgentBotHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: AgentBotSchema,
})

export const postApiV1AccountsAccountIdInboxesIdSetAgentBotHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: v.object({
    agent_bot: v.pipe(v.number(), v.description('Agent bot ID'), v.metadata({ examples: [1] })),
  }),
})

export const getApiV1AccountsAccountIdInboxMembersInboxIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    inbox_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
    }),
  ),
})

export const postApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    inbox_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID of the inbox'),
      v.metadata({ examples: [1] }),
    ),
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be added to the inbox'),
      v.metadata({ examples: [[1]] }),
    ),
  }),
  response: v.partial(
    v.object({
      payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
    }),
  ),
})

export const deleteApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    inbox_id: v.pipe(v.string(), v.description('The ID of the inbox')),
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be deleted from the inbox'),
    ),
  }),
})

export const patchApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    inbox_id: v.pipe(
      v.string(),
      v.description('The ID of the inbox'),
      v.metadata({ examples: [1] }),
    ),
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be added to the inbox'),
      v.metadata({ examples: [[1]] }),
    ),
  }),
  response: v.partial(
    v.object({
      payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
    }),
  ),
})

export const getApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({ payload: v.pipe(v.array(LabelSchema), v.description('Array of labels')) }),
  ),
})

export const postApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: LabelCreateUpdatePayloadSchema,
  response: LabelSchema,
})

export const getApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: LabelSchema,
})

export const deleteApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  json: LabelCreateUpdatePayloadSchema,
  response: LabelSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      after: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      meta: v.partial(
        v.object({
          labels: v.array(v.string()),
          additional_attributes: v.object({}),
          contact: ContactSchema,
          assignee: AgentSchema,
          agent_last_seen_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          assignee_last_seen_at: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
      payload: v.pipe(v.array(MessageSchema), v.description('Array of messages')),
    }),
  ),
})

export const postApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  form: v.pipe(
    v.partial(
      v.object({
        content: v.pipe(
          v.string(),
          v.description('The content of the message'),
          v.metadata({ examples: ['Here is the screenshot'] }),
        ),
        message_type: v.pipe(
          v.picklist(['outgoing', 'incoming']),
          v.description('The type of the message'),
          v.metadata({ examples: ['outgoing'] }),
        ),
        private: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Flag to identify if it is a private note'),
          v.metadata({ examples: [false] }),
        ),
        content_type: v.pipe(
          v.picklist(['text', 'input_email', 'cards', 'input_select', 'form', 'article']),
          v.description('Content type of the message'),
          v.metadata({ examples: ['text'] }),
        ),
        content_attributes: v.pipe(
          v.object({}),
          v.description('Attributes based on the content type'),
          v.metadata({ examples: [{}] }),
        ),
        'attachments[]': v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.file()),
          ),
          v.description('Files to attach to the message'),
        ),
      }),
    ),
    v.description('Form data payload for creating a message with file attachments.'),
    v.metadata({
      examples: [
        {
          content: 'Here is the screenshot',
          message_type: 'outgoing',
          private: false,
          'attachments[]': ['screenshot.png'],
        },
      ],
    }),
  ),
  json: ConversationMessageCreatePayloadSchema,
  response: v.intersect([GenericIdSchema, MessageSchema]),
})

export const deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  })

export const patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: v.object({
      account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      conversation_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      message_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
    json: v.object({
      status: v.pipe(
        v.picklist(['sent', 'delivered', 'read', 'failed']),
        v.description('The new status of the message'),
      ),
      external_error: v.optional(
        v.pipe(v.string(), v.description('Error description, stored only when status is failed')),
      ),
    }),
    response: v.intersect([GenericIdSchema, MessageSchema]),
  })

export const getApiV1AccountsAccountIdIntegrationsAppsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.partial(
    v.object({
      payload: v.pipe(v.array(IntegrationsAppSchema), v.description('Array of Integration apps')),
    }),
  ),
})

export const postApiV1AccountsAccountIdIntegrationsHooksHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: IntegrationsHookCreatePayloadSchema,
  response: IntegrationsHookSchema,
})

export const deleteApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    hook_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    hook_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: IntegrationsHookUpdatePayloadSchema,
  response: IntegrationsHookSchema,
})

export const getApiV1ProfileHandler = defineHandler({ response: UserSchema })

export const putApiV1ProfileHandler = defineHandler({
  form: v.object({
    profile: v.partial(
      v.object({
        name: v.string(),
        email: v.string(),
        display_name: v.string(),
        message_signature: v.string(),
        phone_number: v.string(),
        current_password: v.string(),
        password: v.string(),
        password_confirmation: v.string(),
        avatar: v.file(),
        ui_settings: v.object({}),
      }),
    ),
  }),
  json: v.object({
    profile: v.partial(
      v.object({
        name: v.string(),
        email: v.string(),
        display_name: v.string(),
        message_signature: v.string(),
        phone_number: v.string(),
        current_password: v.string(),
        password: v.string(),
        password_confirmation: v.string(),
        ui_settings: v.object({}),
      }),
    ),
  }),
  response: UserSchema,
})

export const getApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(TeamSchema), v.description('Array of teams')),
})

export const postApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TeamCreateUpdatePayloadSchema,
  response: TeamSchema,
})

export const getApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: TeamSchema,
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: TeamCreateUpdatePayloadSchema,
  response: TeamSchema,
})

export const getApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')),
})

export const postApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be added to the team'),
      v.metadata({ examples: [[1]] }),
    ),
  }),
  response: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be deleted from the team'),
    ),
  }),
})

export const patchApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: v.object({
    user_ids: v.pipe(
      v.array(v.pipe(v.number(), v.integer())),
      v.description('IDs of users to be added to the team'),
      v.metadata({ examples: [[1]] }),
    ),
  }),
  response: v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')),
})

export const getApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ filter_type: v.picklist(['conversation', 'contact', 'report']) })),
  response: v.pipe(v.array(CustomFilterSchema), v.description('Array of custom filters')),
})

export const postApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ filter_type: v.picklist(['conversation', 'contact', 'report']) })),
  json: CustomFilterCreateUpdatePayloadSchema,
  response: CustomFilterSchema,
})

export const getApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    custom_filter_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CustomFilterSchema,
})

export const deleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    custom_filter_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    custom_filter_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CustomFilterCreateUpdatePayloadSchema,
  response: CustomFilterSchema,
})

export const getApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.pipe(v.array(WebhookSchema), v.description('Array of webhook objects')),
})

export const postApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WebhookCreateUpdatePayloadSchema,
  response: WebhookSchema,
})

export const deleteApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    webhook_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: WebhookCreateUpdatePayloadSchema,
  response: WebhookSchema,
})

export const getApiV1AccountsAccountIdReportingEventsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    since: v.optional(v.string()),
    until: v.optional(v.string()),
    inbox_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    user_id: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    name: v.optional(v.string()),
  }),
  response: ReportingEventsListResponseSchema,
})

export const getApiV2AccountsAccountIdReportsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    metric: v.picklist([
      'conversations_count',
      'incoming_messages_count',
      'outgoing_messages_count',
      'avg_first_response_time',
      'avg_resolution_time',
      'resolutions_count',
    ]),
    type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
    id: v.optional(v.string()),
    since: v.optional(v.string()),
    until: v.optional(v.string()),
  }),
  response: v.pipe(
    v.array(v.partial(v.object({ value: v.string(), timestamp: v.number() }))),
    v.description('Array of date based conversation statistics'),
  ),
})

export const getApiV2AccountsAccountIdReportsSummaryHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
    id: v.optional(v.string()),
    since: v.optional(v.string()),
    until: v.optional(v.string()),
  }),
  response: AccountSummarySchema,
})

export const getApiV2AccountsAccountIdReportsConversationsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ type: v.literal('account') }),
  response: v.pipe(
    v.partial(v.object({ open: v.number(), unattended: v.number(), unassigned: v.number() })),
    v.description('Object of account conversation metrics'),
  ),
})

export const getApiV2AccountsAccountIdReportsConversationsIndexHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({ type: v.literal('agent'), user_id: v.optional(v.string()) }),
  response: v.pipe(
    v.array(AgentConversationMetricsSchema),
    v.description('Array of agent based conversation metrics'),
  ),
})

export const getApiV2AccountsAccountIdSummaryReportsChannelHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ since: v.string(), until: v.string() })),
  response: ChannelSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsInboxHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.string(),
      until: v.string(),
      business_hours: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: InboxSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsAgentHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.string(),
      until: v.string(),
      business_hours: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AgentSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsTeamHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.string(),
      until: v.string(),
      business_hours: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: TeamSummarySchema,
})

export const getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(v.object({ since: v.string(), until: v.string() })),
  response: FirstResponseTimeDistributionSchema,
})

export const getApiV2AccountsAccountIdReportsInboxLabelMatrixHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      since: v.string(),
      until: v.string(),
      inbox_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      label_ids: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    }),
  ),
  response: InboxLabelMatrixSchema,
})

export const getApiV2AccountsAccountIdReportsOutgoingMessagesCountHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.object({
    since: v.optional(v.string()),
    until: v.optional(v.string()),
    group_by: v.picklist(['agent', 'team', 'inbox', 'label']),
  }),
  response: OutgoingMessagesCountSchema,
})

export const getApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(CampaignSchema),
})

export const postApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CampaignCreatePayloadSchema,
  response: CampaignSchema,
})

export const getApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: CampaignSchema,
})

export const deleteApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  json: CampaignUpdatePayloadSchema,
  response: CampaignSchema,
})

export const getAccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    conversation_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ConversationMessagesSchema,
})
