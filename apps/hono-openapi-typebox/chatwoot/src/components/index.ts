import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const RequestErrorSchema = Type.Object(
  {
    field: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    code: Type.Optional(Type.String()),
  },
  { ref: 'request_error' },
)

export type RequestError = Static<typeof RequestErrorSchema>

export const BadRequestErrorSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    errors: Type.Optional(Type.Array(RequestErrorSchema)),
  },
  { ref: 'bad_request_error' },
)

export type BadRequestError = Static<typeof BadRequestErrorSchema>

export const GenericIdSchema = Type.Object(
  { id: Type.Optional(Type.Number()) },
  { ref: 'generic_id' },
)

export type GenericId = Static<typeof GenericIdSchema>

export const CannedResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the canned response' })),
    account_id: Type.Optional(Type.Integer({ description: 'Account Id' })),
    short_code: Type.Optional(
      Type.String({ description: 'Short Code for quick access of the canned response' }),
    ),
    content: Type.Optional(Type.String({ description: 'Message content for canned response' })),
    created_at: Type.Optional(
      Type.String({ description: 'The date and time when the canned response was created' }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'The date and time when the canned response was updated' }),
    ),
  },
  { ref: 'canned_response' },
)

export type CannedResponse = Static<typeof CannedResponseSchema>

export const CustomAttributeSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Identifier' })),
    attribute_display_name: Type.Optional(Type.String({ description: 'Attribute display name' })),
    attribute_display_type: Type.Optional(
      Type.String({
        description:
          'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
      }),
    ),
    attribute_description: Type.Optional(Type.String({ description: 'Attribute description' })),
    attribute_key: Type.Optional(Type.String({ description: 'Attribute unique key value' })),
    regex_pattern: Type.Optional(Type.String({ description: 'Regex pattern' })),
    regex_cue: Type.Optional(Type.String({ description: 'Regex cue' })),
    attribute_values: Type.Optional(Type.String({ description: 'Attribute values' })),
    attribute_model: Type.Optional(
      Type.String({ description: 'Attribute type(conversation_attribute/contact_attribute)' }),
    ),
    default_value: Type.Optional(Type.String({ description: 'Attribute default value' })),
    created_at: Type.Optional(
      Type.String({ description: 'The date and time when the custom attribute was created' }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'The date and time when the custom attribute was updated' }),
    ),
  },
  { ref: 'custom_attribute' },
)

export type CustomAttribute = Static<typeof CustomAttributeSchema>

export const AutomationRuleItemSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the automation rule' })),
    account_id: Type.Optional(Type.Integer({ description: 'Account Id' })),
    name: Type.Optional(
      Type.String({
        description: 'The name of the rule',
        examples: ['Add label on message create event'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Description to give more context about the rule',
        examples: [
          'Add label support and sales on message create event if incoming message content contains text help',
        ],
      }),
    ),
    event_name: Type.Optional(
      Type.Union(
        [
          Type.Literal('conversation_created'),
          Type.Literal('conversation_updated'),
          Type.Literal('message_created'),
        ],
        {
          description:
            'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
          examples: ['message_created'],
        },
      ),
    ),
    conditions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            values: Type.Optional(Type.Array(Type.String())),
            attribute_key: Type.Optional(Type.String()),
            query_operator: Type.Optional(Type.String()),
            filter_operator: Type.Optional(Type.String()),
          },
          {
            examples: [
              {
                attribute_key: 'content',
                filter_operator: 'contains',
                values: ['help'],
                query_operator: 'and',
              },
            ],
          },
        ),
        { description: 'Array of conditions on which conversation/message filter would work' },
      ),
    ),
    actions: Type.Optional(
      Type.Array(
        Type.Object(
          {
            action_name: Type.Optional(Type.String()),
            action_params: Type.Optional(Type.Array(Type.String())),
          },
          { examples: [{ action_name: 'add_label', action_params: ['support', 'sales'] }] },
        ),
        { description: 'Array of actions which we perform when condition matches' },
      ),
    ),
    created_on: Type.Optional(
      Type.Integer({ description: 'The timestamp when the rule was created' }),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Enable/disable automation rule' })),
  },
  { ref: 'automation_rule_item' },
)

export type AutomationRuleItem = Static<typeof AutomationRuleItemSchema>

export const AutomationRuleSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Union(
        [
          Type.Array(AutomationRuleItemSchema, {
            description: 'Array of automation rules (for listing endpoint)',
          }),
          AutomationRuleItemSchema,
        ],
        { description: 'Response payload that contains automation rule(s)' },
      ),
    ),
  },
  { ref: 'automation_rule' },
)

export type AutomationRule = Static<typeof AutomationRuleSchema>

export const PortalConfigSchema = Type.Object(
  {
    allowed_locales: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(Type.String({ description: 'The language code' })),
          articles_count: Type.Optional(
            Type.Integer({ description: 'Number of articles in this locale' }),
          ),
          categories_count: Type.Optional(
            Type.Integer({ description: 'Number of categories in this locale' }),
          ),
        }),
        { description: 'List of allowed locales for the portal' },
      ),
    ),
  },
  { ref: 'portal_config', description: 'Configuration settings for the portal' },
)

export type PortalConfig = Static<typeof PortalConfigSchema>

export const InboxSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'ID of the inbox' })),
    name: Type.Optional(Type.String({ description: 'The name of the inbox' })),
    website_url: Type.Optional(
      Type.Union([Type.String({ description: 'Website URL' }), Type.Null()]),
    ),
    page_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Facebook Page ID associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    instagram_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'Instagram account ID associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    business_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'TikTok business ID associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    provider_name: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Provider username or page name associated with the social inbox',
        }),
        Type.Null(),
      ]),
    ),
    profile_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'X profile ID associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    line_channel_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'LINE channel ID associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'Email address associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    bot_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Telegram bot name associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    inbox_identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Public identifier associated with an API inbox' }),
        Type.Null(),
      ]),
    ),
    channel_type: Type.Optional(Type.String({ description: 'The type of the inbox' })),
    avatar_url: Type.Optional(Type.String({ description: 'The avatar image of the inbox' })),
    widget_color: Type.Optional(
      Type.Union([
        Type.String({ description: 'Widget Color used for customization of the widget' }),
        Type.Null(),
      ]),
    ),
    website_token: Type.Optional(
      Type.Union([Type.String({ description: 'Website Token' }), Type.Null()]),
    ),
    enable_auto_assignment: Type.Optional(
      Type.Boolean({
        description: 'The flag which shows whether Auto Assignment is enabled or not',
      }),
    ),
    web_widget_script: Type.Optional(
      Type.Union([
        Type.String({ description: 'Script used to load the website widget' }),
        Type.Null(),
      ]),
    ),
    welcome_title: Type.Optional(
      Type.Union([
        Type.String({ description: 'Welcome title to be displayed on the widget' }),
        Type.Null(),
      ]),
    ),
    welcome_tagline: Type.Optional(
      Type.Union([
        Type.String({ description: 'Welcome tagline to be displayed on the widget' }),
        Type.Null(),
      ]),
    ),
    greeting_enabled: Type.Optional(
      Type.Boolean({ description: 'The flag which shows whether greeting is enabled' }),
    ),
    greeting_message: Type.Optional(
      Type.Union([
        Type.String({ description: 'A greeting message when the user starts the conversation' }),
        Type.Null(),
      ]),
    ),
    channel_id: Type.Optional(
      Type.Number({ description: 'ID of the channel this inbox belongs to' }),
    ),
    working_hours_enabled: Type.Optional(
      Type.Boolean({
        description: 'The flag which shows whether working hours feature is enabled',
      }),
    ),
    enable_email_collect: Type.Optional(
      Type.Boolean({ description: 'The flag to enable collecting email from contacts' }),
    ),
    csat_survey_enabled: Type.Optional(
      Type.Boolean({ description: 'The flag to enable CSAT survey' }),
    ),
    auto_assignment_config: Type.Optional(
      Type.Object({}, { description: 'Configuration settings for auto assignment' }),
    ),
    out_of_office_message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Message to show when agents are out of office' }),
        Type.Null(),
      ]),
    ),
    working_hours: Type.Optional(
      Type.Array(
        Type.Object({
          day_of_week: Type.Optional(
            Type.Number({ description: 'Day of the week (0-6, where 0 is Sunday)' }),
          ),
          closed_all_day: Type.Optional(
            Type.Boolean({ description: 'Whether the inbox is closed for the entire day' }),
          ),
          open_hour: Type.Optional(
            Type.Union([Type.Number({ description: 'Hour when inbox opens (0-23)' }), Type.Null()]),
          ),
          open_minutes: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Minutes of the hour when inbox opens (0-59)' }),
              Type.Null(),
            ]),
          ),
          close_hour: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Hour when inbox closes (0-23)' }),
              Type.Null(),
            ]),
          ),
          close_minutes: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Minutes of the hour when inbox closes (0-59)' }),
              Type.Null(),
            ]),
          ),
          open_all_day: Type.Optional(
            Type.Boolean({ description: 'Whether the inbox is open for the entire day' }),
          ),
        }),
        { description: 'Configuration for working hours of the inbox' },
      ),
    ),
    timezone: Type.Optional(Type.String({ description: 'Timezone configuration for the inbox' })),
    callback_webhook_url: Type.Optional(
      Type.Union([Type.String({ description: 'Webhook URL for callbacks' }), Type.Null()]),
    ),
    allow_messages_after_resolved: Type.Optional(
      Type.Boolean({ description: 'Whether to allow messages after a conversation is resolved' }),
    ),
    lock_to_single_conversation: Type.Optional(
      Type.Boolean({ description: 'Whether to lock a contact to a single conversation' }),
    ),
    sender_name_type: Type.Optional(
      Type.String({ description: 'Type of sender name to display (e.g., friendly)' }),
    ),
    business_name: Type.Optional(
      Type.Union([
        Type.String({ description: 'Business name associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    branded_email_layout: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
        }),
        Type.Null(),
      ]),
    ),
    hmac_mandatory: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Whether HMAC verification is mandatory' }),
        Type.Null(),
      ]),
    ),
    selected_feature_flags: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'Selected feature flags for the inbox' }),
        Type.Null(),
      ]),
    ),
    reply_time: Type.Optional(
      Type.Union([Type.String({ description: 'Expected reply time' }), Type.Null()]),
    ),
    messaging_service_sid: Type.Optional(
      Type.Union([
        Type.String({ description: 'Messaging service SID for SMS providers' }),
        Type.Null(),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'Phone number associated with the inbox' }),
        Type.Null(),
      ]),
    ),
    medium: Type.Optional(
      Type.String({ description: 'Medium of communication (e.g., sms, email)' }),
    ),
    provider: Type.Optional(
      Type.Union([Type.String({ description: 'Provider of the channel' }), Type.Null()]),
    ),
  },
  { ref: 'inbox' },
)

export type Inbox = Static<typeof InboxSchema>

export const PortalLogoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the logo file' })),
    portal_id: Type.Optional(
      Type.Integer({ description: 'ID of the portal this logo belongs to' }),
    ),
    file_type: Type.Optional(Type.String({ description: 'MIME type of the file' })),
    account_id: Type.Optional(Type.Integer({ description: 'ID of the account' })),
    file_url: Type.Optional(Type.String({ description: 'URL to access the logo file' })),
    blob_id: Type.Optional(Type.Integer({ description: 'ID of the blob' })),
    filename: Type.Optional(Type.String({ description: 'Name of the file' })),
  },
  { ref: 'portal_logo' },
)

export type PortalLogo = Static<typeof PortalLogoSchema>

export const PortalMetaSchema = Type.Object(
  {
    all_articles_count: Type.Optional(Type.Integer({ description: 'Total number of articles' })),
    archived_articles_count: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of archived articles' }), Type.Null()]),
    ),
    published_count: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of published articles' }), Type.Null()]),
    ),
    draft_articles_count: Type.Optional(
      Type.Union([Type.Integer({ description: 'Number of draft articles' }), Type.Null()]),
    ),
    categories_count: Type.Optional(Type.Integer({ description: 'Number of categories' })),
    default_locale: Type.Optional(Type.String({ description: 'Default locale for the portal' })),
  },
  { ref: 'portal_meta' },
)

export type PortalMeta = Static<typeof PortalMetaSchema>

export const PortalItemSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID of the portal' })),
    archived: Type.Optional(Type.Boolean({ description: 'Whether the portal is archived' })),
    color: Type.Optional(Type.String({ description: 'The color code for the portal' })),
    config: Type.Optional(PortalConfigSchema),
    custom_domain: Type.Optional(Type.String({ description: 'Custom domain for the portal' })),
    header_text: Type.Optional(Type.String({ description: 'The header text for the portal' })),
    homepage_link: Type.Optional(Type.String({ description: 'Homepage link for the portal' })),
    name: Type.Optional(Type.String({ description: 'Name of the portal' })),
    slug: Type.Optional(Type.String({ description: 'URL slug for the portal' })),
    page_title: Type.Optional(Type.String({ description: 'Page title for the portal' })),
    account_id: Type.Optional(
      Type.Integer({ description: 'ID of the account the portal belongs to' }),
    ),
    inbox: Type.Optional(InboxSchema),
    logo: Type.Optional(PortalLogoSchema),
    meta: Type.Optional(PortalMetaSchema),
  },
  { ref: 'portal_item' },
)

export type PortalItem = Static<typeof PortalItemSchema>

export const PortalSchema = Type.Object(
  { payload: Type.Optional(Type.Array(PortalItemSchema)) },
  { ref: 'portal' },
)

export type Portal = Static<typeof PortalSchema>

export const PortalSingleSchema = Type.Object(
  { payload: Type.Optional(PortalItemSchema) },
  { ref: 'portal_single' },
)

export type PortalSingle = Static<typeof PortalSingleSchema>

export const CategorySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String({ description: 'The text content.' })),
    locale: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    position: Type.Optional(Type.Integer()),
    portal_id: Type.Optional(Type.Integer()),
    account_id: Type.Optional(Type.Integer()),
    associated_category_id: Type.Optional(
      Type.Integer({
        description:
          'To associate similar categories to each other, e.g same category of product documentation in different languages',
      }),
    ),
    parent_category_id: Type.Optional(
      Type.Integer({
        description:
          'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
      }),
    ),
  },
  { ref: 'category' },
)

export type Category = Static<typeof CategorySchema>

export const ArticleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    content: Type.Optional(Type.String({ description: 'The text content.' })),
    meta: Type.Optional(Type.Object({})),
    position: Type.Optional(Type.Integer()),
    status: Type.Optional(
      Type.Union([Type.Literal('draft'), Type.Literal('published'), Type.Literal('archived')]),
    ),
    title: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    views: Type.Optional(Type.Integer()),
    portal_id: Type.Optional(Type.Integer()),
    account_id: Type.Optional(Type.Integer()),
    author_id: Type.Optional(Type.Integer()),
    category_id: Type.Optional(Type.Integer()),
    folder_id: Type.Optional(Type.Integer()),
    associated_article_id: Type.Optional(
      Type.Integer({
        description:
          'To associate similar articles to each other, e.g to provide the link for the reference.',
      }),
    ),
  },
  { ref: 'article' },
)

export type Article = Static<typeof ArticleSchema>

export const InboxContactSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'ID of the inbox' })),
    avatar_url: Type.Optional(Type.String({ description: 'The avatar image of the inbox' })),
    channel_id: Type.Optional(Type.Number({ description: 'The ID of the channel' })),
    name: Type.Optional(Type.String({ description: 'The name of the inbox' })),
    channel_type: Type.Optional(Type.String({ description: 'The type of the inbox' })),
    provider: Type.Optional(Type.String({ description: 'The provider of the inbox' })),
  },
  { ref: 'inbox_contact' },
)

export type InboxContact = Static<typeof InboxContactSchema>

export const ContactInboxesSchema = Type.Object(
  {
    source_id: Type.Optional(Type.String({ description: 'Contact Inbox Source Id' })),
    inbox: Type.Optional(InboxContactSchema),
  },
  { ref: 'contact_inboxes' },
)

export type ContactInboxes = Static<typeof ContactInboxesSchema>

export const ContactSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Array(
        Type.Object({
          additional_attributes: Type.Optional(
            Type.Object(
              {},
              { description: 'The object containing additional attributes related to the contact' },
            ),
          ),
          availability_status: Type.Optional(
            Type.String({ description: 'The availability status of the contact' }),
          ),
          email: Type.Optional(Type.String({ description: 'The email address of the contact' })),
          id: Type.Optional(Type.Integer({ description: 'The ID of the contact' })),
          name: Type.Optional(Type.String({ description: 'The name of the contact' })),
          phone_number: Type.Optional(
            Type.String({ description: 'The phone number of the contact' }),
          ),
          blocked: Type.Optional(Type.Boolean({ description: 'Whether the contact is blocked' })),
          identifier: Type.Optional(Type.String({ description: 'The identifier of the contact' })),
          thumbnail: Type.Optional(Type.String({ description: 'The thumbnail of the contact' })),
          custom_attributes: Type.Optional(
            Type.Object(
              {},
              {
                description: 'The custom attributes of the contact',
                examples: [{ attribute_key: 'attribute_value', signed_up_at: 'dd/mm/yyyy' }],
              },
            ),
          ),
          last_activity_at: Type.Optional(
            Type.Integer({ description: 'The last activity at of the contact' }),
          ),
          created_at: Type.Optional(Type.Integer({ description: 'The created at of the contact' })),
          contact_inboxes: Type.Optional(Type.Array(ContactInboxesSchema)),
        }),
      ),
    ),
  },
  { ref: 'contact' },
)

export type Contact = Static<typeof ContactSchema>

export const MessageSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the message' })),
    content: Type.Optional(Type.String({ description: 'The text content of the message' })),
    account_id: Type.Optional(Type.Number({ description: 'The ID of the account' })),
    inbox_id: Type.Optional(Type.Number({ description: 'The ID of the inbox' })),
    conversation_id: Type.Optional(Type.Number({ description: 'The ID of the conversation' })),
    message_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: 'The type of the message',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'The time at which message was created' }),
    ),
    updated_at: Type.Optional(
      Type.String({ description: 'The time at which message was updated' }),
    ),
    private: Type.Optional(
      Type.Boolean({ description: 'The flags which shows whether the message is private or not' }),
    ),
    status: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('sent'),
            Type.Literal('delivered'),
            Type.Literal('read'),
            Type.Literal('failed'),
          ],
          { description: 'The status of the message' },
        ),
        Type.Null(),
      ]),
    ),
    source_id: Type.Optional(
      Type.Union([Type.String({ description: 'The source ID of the message' }), Type.Null()]),
    ),
    content_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('text'),
            Type.Literal('input_text'),
            Type.Literal('input_textarea'),
            Type.Literal('input_email'),
            Type.Literal('input_select'),
            Type.Literal('cards'),
            Type.Literal('form'),
            Type.Literal('article'),
            Type.Literal('incoming_email'),
            Type.Literal('input_csat'),
            Type.Literal('integrations'),
            Type.Literal('sticker'),
            Type.Literal('voice_call'),
          ],
          { description: 'The type of the template message' },
        ),
        Type.Null(),
      ]),
    ),
    content_attributes: Type.Optional(
      Type.Object({}, { description: 'The content attributes for each content_type' }),
    ),
    sender_type: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('Contact'),
            Type.Literal('User'),
            Type.Literal('AgentBot'),
            Type.Literal('Captain::Assistant'),
          ],
          { description: 'The type of the sender' },
        ),
        Type.Null(),
      ]),
    ),
    sender_id: Type.Optional(
      Type.Union([Type.Number({ description: 'The ID of the sender' }), Type.Null()]),
    ),
    external_source_ids: Type.Optional(
      Type.Object({}, { description: 'The external source IDs of the message' }),
    ),
    additional_attributes: Type.Optional(
      Type.Object({}, { description: 'The additional attributes of the message' }),
    ),
    processed_message_content: Type.Optional(
      Type.Union([Type.String({ description: 'The processed message content' }), Type.Null()]),
    ),
    sentiment: Type.Optional(
      Type.Union([Type.Object({}, { description: 'The sentiment of the message' }), Type.Null()]),
    ),
    conversation: Type.Optional(
      Type.Union([Type.Object({}, { description: 'The conversation object' }), Type.Null()]),
    ),
    attachment: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The file object attached to the image' }),
        Type.Null(),
      ]),
    ),
    sender: Type.Optional(Type.Object({}, { description: 'User/Agent/AgentBot object' })),
  },
  { ref: 'message' },
)

export type Message = Static<typeof MessageSchema>

export const ConversationSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'ID of the conversation' })),
    messages: Type.Optional(Type.Array(MessageSchema)),
    account_id: Type.Optional(Type.Number({ description: 'Account Id' })),
    uuid: Type.Optional(Type.String({ description: 'UUID of the conversation' })),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        { description: 'The object containing additional attributes related to the conversation' },
      ),
    ),
    agent_last_seen_at: Type.Optional(
      Type.Number({ description: 'The last activity at of the agent' }),
    ),
    assignee_last_seen_at: Type.Optional(
      Type.Number({ description: 'The last activity at of the assignee' }),
    ),
    can_reply: Type.Optional(
      Type.Boolean({ description: 'Whether the conversation can be replied to' }),
    ),
    contact_last_seen_at: Type.Optional(
      Type.Number({ description: 'The last activity at of the contact' }),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The object to save custom attributes for conversation, accepts custom attributes key and value',
        },
      ),
    ),
    inbox_id: Type.Optional(Type.Number({ description: 'ID of the inbox' })),
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'The labels of the conversation' }),
    ),
    muted: Type.Optional(Type.Boolean({ description: 'Whether the conversation is muted' })),
    snoozed_until: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The time at which the conversation will be unmuted' }),
        Type.Null(),
      ]),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('pending')], {
        description: 'The status of the conversation',
      }),
    ),
    created_at: Type.Optional(
      Type.Number({ description: 'The time at which conversation was created' }),
    ),
    updated_at: Type.Optional(
      Type.Number({ description: 'The time at which conversation was updated' }),
    ),
    timestamp: Type.Optional(
      Type.Number({ description: 'The time at which conversation was created' }),
    ),
    first_reply_created_at: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The time at which the first reply was created' }),
        Type.Null(),
      ]),
    ),
    unread_count: Type.Optional(Type.Number({ description: 'The number of unread messages' })),
    last_non_activity_message: Type.Optional(
      Type.Union([MessageSchema, Type.Null()], { description: 'The last non activity message' }),
    ),
    last_message_at: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Unix timestamp of the most recent public, non-activity message.',
        }),
        Type.Null(),
      ]),
    ),
    last_activity_at: Type.Optional(
      Type.Number({ description: 'The last activity at of the conversation' }),
    ),
    priority: Type.Optional(
      Type.Union([Type.String({ description: 'The priority of the conversation' }), Type.Null()]),
    ),
    waiting_since: Type.Optional(
      Type.Union([
        Type.Number({ description: 'The time at which the conversation was waiting' }),
        Type.Null(),
      ]),
    ),
    sla_policy_id: Type.Optional(
      Type.Union([Type.Number({ description: 'The ID of the SLA policy' }), Type.Null()]),
    ),
    applied_sla: Type.Optional(Type.Object({}, { description: 'The applied SLA' })),
    sla_events: Type.Optional(Type.Array(Type.Object({}, { description: 'SLA event objects' }))),
  },
  { ref: 'conversation' },
)

export type Conversation = Static<typeof ConversationSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    access_token: Type.Optional(Type.String()),
    account_id: Type.Optional(Type.Number()),
    available_name: Type.Optional(Type.String()),
    avatar_url: Type.Optional(Type.String()),
    confirmed: Type.Optional(Type.Boolean()),
    display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    message_signature: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.String()),
    hmac_identifier: Type.Optional(Type.String()),
    inviter_id: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    name: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    pubsub_token: Type.Optional(Type.String()),
    role: Type.Optional(Type.Union([Type.Literal('agent'), Type.Literal('administrator')])),
    ui_settings: Type.Optional(Type.Object({})),
    uid: Type.Optional(Type.String()),
    type: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Available for users who are created through platform APIs and has custom attributes associated.',
        },
      ),
    ),
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Number()),
          name: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          active_at: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
          role: Type.Optional(Type.Union([Type.Literal('administrator'), Type.Literal('agent')])),
          permissions: Type.Optional(Type.Array(Type.String())),
          availability: Type.Optional(Type.String()),
          availability_status: Type.Optional(Type.String()),
          auto_offline: Type.Optional(Type.Boolean()),
          custom_role_id: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          custom_role: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
        }),
      ),
    ),
  },
  { ref: 'user' },
)

export type User = Static<typeof UserSchema>

export const AgentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    account_id: Type.Optional(Type.Integer()),
    availability_status: Type.Optional(
      Type.Union([Type.Literal('online'), Type.Literal('busy'), Type.Literal('offline')], {
        description:
          "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
        readOnly: true,
      }),
    ),
    auto_offline: Type.Optional(
      Type.Boolean({
        description: 'Whether the agent is automatically marked offline when they are away.',
      }),
    ),
    confirmed: Type.Optional(
      Type.Boolean({ description: 'Whether the agent has confirmed their email address.' }),
    ),
    email: Type.Optional(Type.String({ description: 'The email of the agent' })),
    available_name: Type.Optional(Type.String({ description: 'The available name of the agent' })),
    name: Type.Optional(Type.String({ description: 'The name of the agent' })),
    role: Type.Optional(
      Type.Union([Type.Literal('agent'), Type.Literal('administrator')], {
        description: 'The role of the agent',
      }),
    ),
    thumbnail: Type.Optional(Type.String({ description: 'The thumbnail of the agent' })),
    custom_role_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'The custom role id of the agent' }), Type.Null()]),
    ),
  },
  { ref: 'agent' },
)

export type Agent = Static<typeof AgentSchema>

export const BrandedEmailLayoutSchema = Type.Object(
  {
    branded_email_layout: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Account-scoped Liquid HTML layout for branded email replies.',
          examples: ['<html><body>{{ content_for_layout }}</body></html>'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'branded_email_layout' },
)

export type BrandedEmailLayout = Static<typeof BrandedEmailLayoutSchema>

export const AgentBotSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'ID of the agent bot' })),
    name: Type.Optional(Type.String({ description: 'The name of the agent bot' })),
    description: Type.Optional(Type.String({ description: 'The description about the agent bot' })),
    thumbnail: Type.Optional(Type.String({ description: 'The thumbnail of the agent bot' })),
    outgoing_url: Type.Optional(Type.String({ description: 'The webhook URL for the bot' })),
    bot_type: Type.Optional(Type.String({ description: 'The type of the bot' })),
    bot_config: Type.Optional(Type.Object({}, { description: 'The configuration of the bot' })),
    account_id: Type.Optional(
      Type.Number({ description: "Account ID if it's an account specific bot" }),
    ),
    access_token: Type.Optional(Type.String({ description: 'The access token for the bot' })),
    system_bot: Type.Optional(Type.Boolean({ description: 'Whether the bot is a system bot' })),
  },
  { ref: 'agent_bot' },
)

export type AgentBot = Static<typeof AgentBotSchema>

export const ContactableInboxesSchema = Type.Object(
  {
    source_id: Type.Optional(Type.String({ description: 'Contact Inbox Source Id' })),
    inbox: Type.Optional(InboxSchema),
  },
  { ref: 'contactable_inboxes' },
)

export type ContactableInboxes = Static<typeof ContactableInboxesSchema>

export const CustomFilterSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the custom filter' })),
    name: Type.Optional(Type.String({ description: 'The name of the custom filter' })),
    type: Type.Optional(
      Type.Union([Type.Literal('conversation'), Type.Literal('contact'), Type.Literal('report')], {
        description: 'The description about the custom filter',
      }),
    ),
    query: Type.Optional(
      Type.Object({}, { description: 'A query that needs to be saved as a custom filter' }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the custom filter was created',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The time at which the custom filter was updated',
      }),
    ),
  },
  { ref: 'custom_filter' },
)

export type CustomFilter = Static<typeof CustomFilterSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the webhook' })),
    url: Type.Optional(Type.String({ description: 'The url to which the events will be send' })),
    name: Type.Optional(Type.String({ description: 'The name of the webhook' })),
    subscriptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('conversation_created'),
          Type.Literal('conversation_status_changed'),
          Type.Literal('conversation_updated'),
          Type.Literal('contact_created'),
          Type.Literal('contact_updated'),
          Type.Literal('message_created'),
          Type.Literal('message_updated'),
          Type.Literal('webwidget_triggered'),
          Type.Literal('conversation_typing_on'),
          Type.Literal('conversation_typing_off'),
          Type.Literal('article_created'),
          Type.Literal('article_updated'),
          Type.Literal('article_deleted'),
        ]),
        { description: 'The list of subscribed events' },
      ),
    ),
    secret: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
        }),
        Type.Null(),
      ]),
    ),
    account_id: Type.Optional(
      Type.Number({ description: 'The id of the account which the webhook object belongs to' }),
    ),
  },
  { ref: 'webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const AccountSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'Account ID' })),
    name: Type.Optional(Type.String({ description: 'Name of the account' })),
    role: Type.Optional(
      Type.Union([Type.Literal('administrator'), Type.Literal('agent')], {
        description: 'The user role in the account',
      }),
    ),
  },
  { ref: 'account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountDetailSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'Account ID' })),
    name: Type.Optional(Type.String({ description: 'Name of the account' })),
    locale: Type.Optional(Type.String({ description: 'The locale of the account' })),
    domain: Type.Optional(Type.String({ description: 'The domain of the account' })),
    support_email: Type.Optional(Type.String({ description: 'The support email of the account' })),
    status: Type.Optional(Type.String({ description: 'The status of the account' })),
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'The creation date of the account' }),
    ),
    cache_keys: Type.Optional(Type.Object({}, { description: 'Cache keys for the account' })),
    features: Type.Optional(Type.Object({}, { description: 'Enabled features for the account' })),
    settings: Type.Optional(
      Type.Object(
        {
          auto_resolve_after: Type.Optional(
            Type.Number({ description: 'Auto resolve conversations after specified minutes' }),
          ),
          auto_resolve_message: Type.Optional(
            Type.String({ description: 'Message to send when auto resolving' }),
          ),
          auto_resolve_ignore_waiting: Type.Optional(
            Type.Boolean({
              description: 'Whether to ignore waiting conversations for auto resolve',
            }),
          ),
        },
        { description: 'Account settings' },
      ),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {
          plan_name: Type.Optional(
            Type.Union([Type.String({ description: 'Subscription plan name' }), Type.Null()]),
          ),
          subscribed_quantity: Type.Optional(
            Type.Union([Type.Number({ description: 'Subscribed quantity' }), Type.Null()]),
          ),
          subscription_status: Type.Optional(
            Type.Union([Type.String({ description: 'Subscription status' }), Type.Null()]),
          ),
          subscription_ends_on: Type.Optional(
            Type.Union([
              Type.String({ format: 'date', description: 'Subscription end date' }),
              Type.Null(),
            ]),
          ),
          industry: Type.Optional(Type.String({ description: 'Industry type' })),
          company_size: Type.Optional(Type.String({ description: 'Company size' })),
          timezone: Type.Optional(Type.String({ description: 'Account timezone' })),
          logo: Type.Optional(Type.String({ description: 'Account logo URL' })),
          onboarding_step: Type.Optional(Type.String({ description: 'Current onboarding step' })),
          marked_for_deletion_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'When account was marked for deletion',
            }),
          ),
          marked_for_deletion_reason: Type.Optional(
            Type.String({ description: 'Reason for account deletion' }),
          ),
        },
        { description: 'Custom attributes of the account' },
      ),
    ),
  },
  { ref: 'account_detail' },
)

export type AccountDetail = Static<typeof AccountDetailSchema>

export const AccountShowResponseSchema = Type.Intersect(
  [
    AccountDetailSchema,
    Type.Object({
      latest_chatwoot_version: Type.Optional(
        Type.Union([
          Type.String({ description: 'Latest version of Chatwoot available', examples: ['3.0.0'] }),
          Type.Null(),
        ]),
      ),
      subscribed_features: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of subscribed enterprise features (if enterprise edition is enabled)',
        }),
      ),
    }),
  ],
  { ref: 'account_show_response' },
)

export type AccountShowResponse = Static<typeof AccountShowResponseSchema>

export const AccountUserSchema = Type.Array(
  Type.Object({
    account_id: Type.Optional(Type.Integer({ description: 'The ID of the account' })),
    user_id: Type.Optional(Type.Integer({ description: 'The ID of the user' })),
    role: Type.Optional(Type.String({ description: 'whether user is an administrator or agent' })),
  }),
  { ref: 'account_user', description: 'Array of account users' },
)

export type AccountUser = Static<typeof AccountUserSchema>

export const PlatformAccountSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'Account ID' })),
    name: Type.Optional(Type.String({ description: 'Name of the account' })),
  },
  { ref: 'platform_account' },
)

export type PlatformAccount = Static<typeof PlatformAccountSchema>

export const TeamSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the team' })),
    name: Type.Optional(Type.String({ description: 'The name of the team' })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'The description about the team' }), Type.Null()]),
    ),
    allow_auto_assign: Type.Optional(
      Type.Boolean({
        description:
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
      }),
    ),
    icon: Type.Optional(Type.String({ description: 'An emoji or icon shown next to the team' })),
    icon_color: Type.Optional(Type.String({ description: 'The color used for the team icon' })),
    account_id: Type.Optional(
      Type.Number({ description: 'The ID of the account with the team is a part of' }),
    ),
    is_member: Type.Optional(
      Type.Boolean({
        description: 'This field shows whether the current user is a part of the team',
      }),
    ),
  },
  { ref: 'team' },
)

export type Team = Static<typeof TeamSchema>

export const LabelSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the label' })),
    title: Type.Optional(Type.String({ description: 'The title of the label' })),
    description: Type.Optional(Type.String({ description: 'The description of the label' })),
    color: Type.Optional(Type.String({ description: 'Hex color code for the label' })),
    show_on_sidebar: Type.Optional(
      Type.Boolean({ description: 'Whether the label should appear in the sidebar' }),
    ),
  },
  { ref: 'label' },
)

export type Label = Static<typeof LabelSchema>

export const IntegrationsAppSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the integration' })),
    name: Type.Optional(Type.String({ description: 'The name of the integration' })),
    description: Type.Optional(Type.String({ description: 'The description about the team' })),
    hook_type: Type.Optional(
      Type.String({ description: 'Whether the integration is an account or inbox integration' }),
    ),
    enabled: Type.Optional(
      Type.Boolean({ description: 'Whether the integration is enabled for the account' }),
    ),
    allow_multiple_hooks: Type.Optional(
      Type.Boolean({ description: 'Whether multiple hooks can be created for the integration' }),
    ),
    hooks: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'If there are any hooks created for this integration',
      }),
    ),
  },
  { ref: 'integrations_app' },
)

export type IntegrationsApp = Static<typeof IntegrationsAppSchema>

export const IntegrationsHookSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'The ID of the integration hook' })),
    app_id: Type.Optional(Type.String({ description: 'The ID of the integration app' })),
    inbox_id: Type.Optional(Type.String({ description: 'Inbox ID if its an Inbox integration' })),
    account_id: Type.Optional(Type.String({ description: 'Account ID of the integration' })),
    status: Type.Optional(
      Type.Boolean({ description: 'Whether the integration hook is enabled for the account' }),
    ),
    hook_type: Type.Optional(
      Type.Boolean({ description: 'Whether its an account or inbox integration hook' }),
    ),
    settings: Type.Optional(
      Type.Object({}, { description: 'The associated settings for the integration' }),
    ),
  },
  { ref: 'integrations_hook' },
)

export type IntegrationsHook = Static<typeof IntegrationsHookSchema>

export const AuditLogSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Unique identifier for the audit log entry' })),
    auditable_id: Type.Optional(Type.Integer({ description: 'The ID of the audited object' })),
    auditable_type: Type.Optional(
      Type.String({
        description: 'The type of the audited object (e.g., Conversation, Contact, User)',
      }),
    ),
    auditable: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'The audited object data. Null for message deletion entries, which are served without the message payload.',
          },
        ),
        Type.Null(),
      ]),
    ),
    associated_id: Type.Optional(
      Type.Integer({ description: 'The ID of the associated object (typically the account ID)' }),
    ),
    associated_type: Type.Optional(
      Type.String({ description: 'The type of the associated object' }),
    ),
    user_id: Type.Optional(
      Type.Integer({ description: 'The ID of the user who performed the action' }),
    ),
    user_type: Type.Optional(
      Type.String({ description: 'The type of user who performed the action' }),
    ),
    username: Type.Optional(
      Type.String({ description: 'The email/username of the user who performed the action' }),
    ),
    action: Type.Optional(
      Type.Union([Type.Literal('create'), Type.Literal('update'), Type.Literal('destroy')], {
        description: 'The action performed on the object',
      }),
    ),
    audited_changes: Type.Optional(
      Type.Object(
        {},
        { description: 'JSON object containing the changes made to the audited object' },
      ),
    ),
    version: Type.Optional(Type.Integer({ description: 'Version number of the audit log entry' })),
    comment: Type.Optional(
      Type.Union([
        Type.String({ description: 'Optional comment associated with the audit log entry' }),
        Type.Null(),
      ]),
    ),
    request_uuid: Type.Optional(
      Type.String({ description: 'UUID to identify the request that generated this audit log' }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Unix timestamp when the audit log entry was created' }),
    ),
    remote_address: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
        }),
        Type.Null(),
      ]),
    ),
    location: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'audit_log' },
)

export type AuditLog = Static<typeof AuditLogSchema>

export const PublicContactSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the contact' })),
    source_id: Type.Optional(Type.String({ description: 'The session identifier of the contact' })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the contact when available' }), Type.Null()]),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: 'Email of the contact' }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([Type.String({ description: 'Phone number of the contact' }), Type.Null()]),
    ),
    pubsub_token: Type.Optional(
      Type.String({ description: 'The token to be used to connect to chatwoot websocket' }),
    ),
  },
  { ref: 'public_contact' },
)

export type PublicContact = Static<typeof PublicContactSchema>

export const PublicContactRecordSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the contact' })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the contact when available' }), Type.Null()]),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: 'Email of the contact' }), Type.Null()]),
    ),
    phone_number: Type.Optional(
      Type.Union([Type.String({ description: 'Phone number of the contact' }), Type.Null()]),
    ),
    identifier: Type.Optional(
      Type.Union([Type.String({ description: 'Identifier of the contact' }), Type.Null()]),
    ),
    blocked: Type.Optional(Type.Boolean({ description: 'Whether the contact is blocked' })),
    additional_attributes: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Additional attributes of the contact when present' }),
        Type.Null(),
      ]),
    ),
    custom_attributes: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'Custom attributes of the contact when present' }),
        Type.Null(),
      ]),
    ),
    contact_type: Type.Optional(
      Type.Union([
        Type.String({ description: 'Contact type of the contact when available' }),
        Type.Null(),
      ]),
    ),
    country_code: Type.Optional(
      Type.Union([Type.String({ description: 'Country code of the contact' }), Type.Null()]),
    ),
    last_activity_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Last activity timestamp of the contact in ISO 8601 format' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Created timestamp of the contact in ISO 8601 format' }),
        Type.Null(),
      ]),
    ),
    updated_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Updated timestamp of the contact in ISO 8601 format' }),
        Type.Null(),
      ]),
    ),
    last_name: Type.Optional(
      Type.Union([Type.String({ description: 'Last name of the contact' }), Type.Null()]),
    ),
    middle_name: Type.Optional(
      Type.Union([Type.String({ description: 'Middle name of the contact' }), Type.Null()]),
    ),
    location: Type.Optional(
      Type.Union([Type.String({ description: 'Location of the contact' }), Type.Null()]),
    ),
    account_id: Type.Optional(Type.Integer({ description: 'Account id of the contact' })),
    company_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'Company id of the contact' }), Type.Null()]),
    ),
    label_list: Type.Optional(
      Type.Array(Type.String(), { description: 'Labels applied to the contact' }),
    ),
  },
  {
    ref: 'public_contact_record',
    description:
      'Full serialized contact record returned when the public API renders a Contact model directly.',
  },
)

export type PublicContactRecord = Static<typeof PublicContactRecordSchema>

export const PublicMessageAttachmentSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the attachment' })),
    message_id: Type.Optional(Type.Integer({ description: 'Id of the parent message' })),
    file_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('image'),
          Type.Literal('audio'),
          Type.Literal('video'),
          Type.Literal('file'),
          Type.Literal('location'),
          Type.Literal('fallback'),
          Type.Literal('share'),
          Type.Literal('story_mention'),
          Type.Literal('contact'),
          Type.Literal('ig_reel'),
          Type.Literal('ig_post'),
          Type.Literal('ig_story'),
          Type.Literal('embed'),
        ],
        { description: 'Type of the attached file' },
      ),
    ),
    account_id: Type.Optional(Type.Integer({ description: 'Id of the account' })),
    extension: Type.Optional(
      Type.Union([Type.String({ description: 'File extension' }), Type.Null()]),
    ),
    data_url: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'URL of the file. Can be null when an attachment variant has no external URL.',
        }),
        Type.Null(),
      ]),
    ),
    thumb_url: Type.Optional(Type.String({ description: 'URL of the file thumbnail' })),
    file_size: Type.Optional(Type.Integer({ description: 'File size in bytes' })),
    width: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Width of the attachment when available' }),
        Type.Null(),
      ]),
    ),
    height: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Height of the attachment when available' }),
        Type.Null(),
      ]),
    ),
    coordinates_lat: Type.Optional(
      Type.Number({ description: 'Latitude for location attachments' }),
    ),
    coordinates_long: Type.Optional(
      Type.Number({ description: 'Longitude for location attachments' }),
    ),
    fallback_title: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Fallback title for location, fallback, and contact attachments when available',
        }),
        Type.Null(),
      ]),
    ),
    meta: Type.Optional(Type.Object({}, { description: 'Metadata for contact attachments' })),
    transcribed_text: Type.Optional(
      Type.String({ description: 'Transcribed text for audio attachments' }),
    ),
  },
  {
    ref: 'public_message_attachment',
    description: 'Attachment payload. Available fields vary by attachment file_type.',
  },
)

export type PublicMessageAttachment = Static<typeof PublicMessageAttachmentSchema>

export const PublicMessageSenderSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the sender' })),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Name of the sender when available' }), Type.Null()]),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description:
          'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
      }),
    ),
    thumbnail: Type.Optional(
      Type.String({
        description:
          'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('contact'),
          Type.Literal('user'),
          Type.Literal('agent_bot'),
          Type.Literal('captain_assistant'),
        ],
        { description: 'Type of the sender' },
      ),
    ),
    available_name: Type.Optional(
      Type.Union([Type.String({ description: 'Display name for user senders' }), Type.Null()]),
    ),
    availability_status: Type.Optional(
      Type.Union([
        Type.String({ description: 'Availability status for user senders' }),
        Type.Null(),
      ]),
    ),
    email: Type.Optional(
      Type.Union([
        Type.String({ description: 'Email of the sender when the sender is a contact' }),
        Type.Null(),
      ]),
    ),
    phone_number: Type.Optional(
      Type.Union([
        Type.String({ description: 'Phone number of the sender when the sender is a contact' }),
        Type.Null(),
      ]),
    ),
    identifier: Type.Optional(
      Type.Union([
        Type.String({ description: 'Identifier of the sender when the sender is a contact' }),
        Type.Null(),
      ]),
    ),
    blocked: Type.Optional(
      Type.Boolean({ description: 'Whether the sender is blocked when the sender is a contact' }),
    ),
    additional_attributes: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'Additional attributes when the sender is a contact and available' },
        ),
        Type.Null(),
      ]),
    ),
    custom_attributes: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          { description: 'Custom attributes when the sender is a contact and available' },
        ),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Description when the sender is a captain assistant' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Created timestamp in ISO 8601 format when the sender is a captain assistant',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'public_message_sender',
    description:
      'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
  },
)

export type PublicMessageSender = Static<typeof PublicMessageSenderSchema>

export const PublicMessageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the message' })),
    content: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Text content of the message. Can be null for attachment-only messages.',
        }),
        Type.Null(),
      ]),
    ),
    message_type: Type.Optional(
      Type.Integer({
        description:
          'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
      }),
    ),
    content_type: Type.Optional(Type.String({ description: 'Content type of the message' })),
    content_attributes: Type.Optional(
      Type.Object({}, { description: 'Additional content attributes of the message' }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'Created at Unix timestamp of the message' }),
    ),
    conversation_id: Type.Optional(
      Type.Integer({ description: 'Display Id of the conversation the message belongs to' }),
    ),
    attachments: Type.Optional(
      Type.Array(PublicMessageAttachmentSchema, { description: 'Attachments if any' }),
    ),
    sender: Type.Optional(PublicMessageSenderSchema),
  },
  { ref: 'public_message' },
)

export type PublicMessage = Static<typeof PublicMessageSchema>

export const PublicConversationSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Id of the conversation' })),
    uuid: Type.Optional(Type.String({ description: 'UUID of the conversation' })),
    inbox_id: Type.Optional(Type.Integer({ description: 'The inbox id of the conversation' })),
    contact_last_seen_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp of when the contact last seen the conversation (Unix timestamp)',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('open'),
          Type.Literal('resolved'),
          Type.Literal('pending'),
          Type.Literal('snoozed'),
        ],
        { description: 'The status of the conversation' },
      ),
    ),
    agent_last_seen_at: Type.Optional(
      Type.Integer({
        description: 'Timestamp of when the agent last seen the conversation (Unix timestamp)',
      }),
    ),
    messages: Type.Optional(
      Type.Array(PublicMessageSchema, { description: 'Messages in the conversation' }),
    ),
    contact: Type.Optional(PublicContactRecordSchema),
  },
  { ref: 'public_conversation' },
)

export type PublicConversation = Static<typeof PublicConversationSchema>

export const PublicInboxSchema = Type.Object(
  {
    identifier: Type.Optional(Type.String({ description: 'Inbox identifier' })),
    name: Type.Optional(Type.String({ description: 'Name of the inbox' })),
    timezone: Type.Optional(Type.String({ description: 'The timezone defined on the inbox' })),
    working_hours: Type.Optional(
      Type.Array(
        Type.Object({
          day_of_week: Type.Optional(
            Type.Integer({
              description: 'Day of the week as a number. Sunday -> 0, Saturday -> 6',
            }),
          ),
          open_all_day: Type.Optional(
            Type.Boolean({ description: 'Whether or not the business is open the whole day' }),
          ),
          closed_all_day: Type.Optional(
            Type.Boolean({ description: 'Whether or not the business is closed the whole day' }),
          ),
          open_hour: Type.Optional(
            Type.Integer({ description: 'Opening hour. Can be null if closed all day' }),
          ),
          open_minutes: Type.Optional(
            Type.Integer({ description: 'Opening minute. Can be null if closed all day' }),
          ),
          close_hour: Type.Optional(
            Type.Integer({ description: 'Closing hour. Can be null if closed all day' }),
          ),
          close_minutes: Type.Optional(
            Type.Integer({ description: 'Closing minute. Can be null if closed all day' }),
          ),
        }),
        { description: 'The working hours defined on the inbox' },
      ),
    ),
    working_hours_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether of not the working hours are enabled on the inbox' }),
    ),
    csat_survey_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether of not the Customer Satisfaction survey is enabled on the inbox',
      }),
    ),
    greeting_enabled: Type.Optional(
      Type.Boolean({ description: 'Whether of not the Greeting Message is enabled on the inbox' }),
    ),
    identity_validation_enabled: Type.Optional(
      Type.Boolean({
        description: 'Whether of not the User Identity Validation is enforced on the inbox',
      }),
    ),
  },
  { ref: 'public_inbox' },
)

export type PublicInbox = Static<typeof PublicInboxSchema>

export const AccountCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the account', examples: ['My Account'] }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the account', examples: ['en'] }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'The domain of the account', examples: ['example.com'] }),
    ),
    support_email: Type.Optional(
      Type.String({
        description: 'The support email of the account',
        examples: ['support@example.com'],
      }),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('suspended')], {
        description: 'The status of the account',
        examples: ['active'],
      }),
    ),
    limits: Type.Optional(
      Type.Object({}, { description: 'The limits of the account', examples: [{}] }),
    ),
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'The custom attributes of the account', examples: [{}] }),
    ),
  },
  { ref: 'account_create_update_payload' },
)

export type AccountCreateUpdatePayload = Static<typeof AccountCreateUpdatePayloadSchema>

export const AccountUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Name of the account', examples: ['My Account'] }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the account', examples: ['en'] }),
    ),
    domain: Type.Optional(
      Type.String({ description: 'The domain of the account', examples: ['example.com'] }),
    ),
    support_email: Type.Optional(
      Type.String({
        description: 'The support email of the account',
        examples: ['support@example.com'],
      }),
    ),
    auto_resolve_after: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 10,
          maximum: 1439856,
          description: 'Auto resolve conversations after specified minutes',
          examples: [1440],
        }),
        Type.Null(),
      ]),
    ),
    auto_resolve_message: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Message to send when auto resolving',
          examples: ['This conversation has been automatically resolved due to inactivity'],
        }),
        Type.Null(),
      ]),
    ),
    auto_resolve_ignore_waiting: Type.Optional(
      Type.Union([
        Type.Boolean({
          description: 'Whether to ignore waiting conversations for auto resolve',
          examples: [false],
        }),
        Type.Null(),
      ]),
    ),
    industry: Type.Optional(
      Type.String({ description: 'Industry type', examples: ['Technology'] }),
    ),
    company_size: Type.Optional(Type.String({ description: 'Company size', examples: ['50-100'] })),
    timezone: Type.Optional(Type.String({ description: 'Account timezone', examples: ['UTC'] })),
  },
  { ref: 'account_update_payload' },
)

export type AccountUpdatePayload = Static<typeof AccountUpdatePayloadSchema>

export const AccountUserCreateUpdatePayloadSchema = Type.Object(
  {
    user_id: Type.Integer({ description: 'The ID of the user', examples: [1] }),
    role: Type.String({
      description: 'whether user is an administrator or agent',
      examples: ['administrator'],
    }),
  },
  { ref: 'account_user_create_update_payload' },
)

export type AccountUserCreateUpdatePayload = Static<typeof AccountUserCreateUpdatePayloadSchema>

export const PlatformAgentBotCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the agent bot', examples: ['My Agent Bot'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the agent bot',
        examples: ['This is a sample agent bot'],
      }),
    ),
    outgoing_url: Type.Optional(
      Type.String({
        description: 'The webhook URL for the bot',
        examples: ['https://example.com/webhook'],
      }),
    ),
    account_id: Type.Optional(
      Type.Integer({
        description: 'The account ID to associate the agent bot with',
        examples: [1],
      }),
    ),
    avatar: Type.Optional(
      Type.String({
        description: 'Send the form data with the avatar image binary or use the avatar_url',
      }),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description: 'The url to a jpeg, png file for the agent bot avatar',
        examples: ['https://example.com/avatar.png'],
      }),
    ),
  },
  { ref: 'platform_agent_bot_create_update_payload' },
)

export type PlatformAgentBotCreateUpdatePayload = Static<
  typeof PlatformAgentBotCreateUpdatePayloadSchema
>

export const AgentBotCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the agent bot', examples: ['My Agent Bot'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the agent bot',
        examples: ['This is a sample agent bot'],
      }),
    ),
    outgoing_url: Type.Optional(
      Type.String({
        description: 'The webhook URL for the bot',
        examples: ['https://example.com/webhook'],
      }),
    ),
    avatar: Type.Optional(
      Type.String({
        description: 'Send the form data with the avatar image binary or use the avatar_url',
      }),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description: 'The url to a jpeg, png file for the agent bot avatar',
        examples: ['https://example.com/avatar.png'],
      }),
    ),
    bot_type: Type.Optional(
      Type.Integer({ description: 'The type of the bot (0 for webhook)', examples: [0] }),
    ),
    bot_config: Type.Optional(
      Type.Object({}, { description: 'The configuration for the bot', examples: [{}] }),
    ),
  },
  { ref: 'agent_bot_create_update_payload' },
)

export type AgentBotCreateUpdatePayload = Static<typeof AgentBotCreateUpdatePayloadSchema>

export const UserCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the user', examples: ['Daniel'] })),
    display_name: Type.Optional(
      Type.String({ description: 'Display name of the user', examples: ['Dan'] }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of the user', examples: ['daniel@acme.inc'] }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Password must contain uppercase, lowercase letters, number and a special character',
        examples: ['Password2!'],
      }),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        { description: 'Custom attributes you want to associate with the user', examples: [{}] },
      ),
    ),
  },
  { ref: 'user_create_update_payload' },
)

export type UserCreateUpdatePayload = Static<typeof UserCreateUpdatePayloadSchema>

export const CannedResponseCreateUpdatePayloadSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'Message content for canned response',
        examples: ['Hello, {{contact.name}}! Welcome to our service.'],
      }),
    ),
    short_code: Type.Optional(
      Type.String({
        description: 'Short Code for quick access of the canned response',
        examples: ['welcome'],
      }),
    ),
  },
  { ref: 'canned_response_create_update_payload' },
)

export type CannedResponseCreateUpdatePayload = Static<
  typeof CannedResponseCreateUpdatePayloadSchema
>

export const CustomAttributeCreateUpdatePayloadSchema = Type.Object(
  {
    attribute_display_name: Type.Optional(
      Type.String({ description: 'Attribute display name', examples: ['Custom Attribute'] }),
    ),
    attribute_display_type: Type.Optional(
      Type.Integer({
        description:
          'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
        examples: [0],
      }),
    ),
    attribute_description: Type.Optional(
      Type.String({
        description: 'Attribute description',
        examples: ['This is a custom attribute'],
      }),
    ),
    attribute_key: Type.Optional(
      Type.String({ description: 'Attribute unique key value', examples: ['custom_attribute'] }),
    ),
    attribute_values: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Attribute values',
        examples: [['value1', 'value2']],
      }),
    ),
    attribute_model: Type.Optional(
      Type.Integer({
        description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
        examples: [0],
      }),
    ),
    regex_pattern: Type.Optional(
      Type.String({
        description:
          'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
        examples: ['^[a-zA-Z0-9]+$'],
      }),
    ),
    regex_cue: Type.Optional(
      Type.String({
        description:
          'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
        examples: ['Please enter a valid value'],
      }),
    ),
  },
  { ref: 'custom_attribute_create_update_payload' },
)

export type CustomAttributeCreateUpdatePayload = Static<
  typeof CustomAttributeCreateUpdatePayloadSchema
>

export const AgentCreatePayloadSchema = Type.Object(
  {
    name: Type.String({ description: 'Full Name of the agent', examples: ['John Doe'] }),
    email: Type.String({ description: 'Email of the Agent', examples: ['john.doe@acme.inc'] }),
    role: Type.Union([Type.Literal('agent'), Type.Literal('administrator')], {
      description: 'Whether its administrator or agent',
      examples: ['agent'],
    }),
    availability: Type.Optional(
      Type.Union([Type.Literal('online'), Type.Literal('busy'), Type.Literal('offline')], {
        description: 'The configured availability of the agent.',
        examples: ['online'],
      }),
    ),
    auto_offline: Type.Optional(
      Type.Boolean({
        description: 'Whether the agent is automatically marked offline when they are away.',
        examples: [true],
      }),
    ),
  },
  { ref: 'agent_create_payload' },
)

export type AgentCreatePayload = Static<typeof AgentCreatePayloadSchema>

export const AgentUpdatePayloadSchema = Type.Object(
  {
    role: Type.Union([Type.Literal('agent'), Type.Literal('administrator')], {
      description: 'Whether its administrator or agent',
      examples: ['agent'],
    }),
    availability: Type.Optional(
      Type.Union([Type.Literal('online'), Type.Literal('busy'), Type.Literal('offline')], {
        description: 'The configured availability of the agent.',
        examples: ['online'],
      }),
    ),
    auto_offline: Type.Optional(
      Type.Boolean({
        description: 'Whether the agent is automatically marked offline when they are away.',
        examples: [true],
      }),
    ),
  },
  { ref: 'agent_update_payload' },
)

export type AgentUpdatePayload = Static<typeof AgentUpdatePayloadSchema>

export const ContactCreatePayloadSchema = Type.Object(
  {
    inbox_id: Type.Number({
      description: 'ID of the inbox to which the contact belongs',
      examples: [1],
    }),
    name: Type.Optional(Type.String({ description: 'name of the contact', examples: ['Alice'] })),
    email: Type.Optional(
      Type.String({ description: 'email of the contact', examples: ['alice@acme.inc'] }),
    ),
    blocked: Type.Optional(
      Type.Boolean({ description: 'whether the contact is blocked or not', examples: [false] }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: 'phone number of the contact', examples: ['+123456789'] }),
    ),
    avatar: Type.Optional(
      Type.String({
        description: 'Send the form data with the avatar image binary or use the avatar_url',
      }),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description: 'The url to a jpeg, png file for the contact avatar',
        examples: ['https://example.com/avatar.png'],
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        description: 'A unique identifier for the contact in external system',
        examples: ['1234567890'],
      }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
          examples: [{ type: 'customer', age: 30 }],
        },
      ),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
          examples: [{}],
        },
      ),
    ),
  },
  { ref: 'contact_create_payload' },
)

export type ContactCreatePayload = Static<typeof ContactCreatePayloadSchema>

export const ContactUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'name of the contact', examples: ['Alice'] })),
    email: Type.Optional(
      Type.String({ description: 'email of the contact', examples: ['alice@acme.inc'] }),
    ),
    blocked: Type.Optional(
      Type.Boolean({ description: 'whether the contact is blocked or not', examples: [false] }),
    ),
    phone_number: Type.Optional(
      Type.String({ description: 'phone number of the contact', examples: ['+123456789'] }),
    ),
    avatar: Type.Optional(
      Type.String({
        description: 'Send the form data with the avatar image binary or use the avatar_url',
      }),
    ),
    avatar_url: Type.Optional(
      Type.String({
        description: 'The url to a jpeg, png file for the contact avatar',
        examples: ['https://example.com/avatar.png'],
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        description: 'A unique identifier for the contact in external system',
        examples: ['1234567890'],
      }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
          examples: [{ type: 'customer', age: 30 }],
        },
      ),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
          examples: [{}],
        },
      ),
    ),
  },
  { ref: 'contact_update_payload' },
)

export type ContactUpdatePayload = Static<typeof ContactUpdatePayloadSchema>

export const ConversationCreatePayloadSchema = Type.Object(
  {
    source_id: Type.String({ description: 'Conversation source id', examples: ['1234567890'] }),
    inbox_id: Type.Optional(
      Type.Integer({
        description:
          'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
        examples: [1],
      }),
    ),
    contact_id: Type.Optional(
      Type.Integer({ description: 'Contact Id for which conversation is created', examples: [1] }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Lets you specify attributes like browser information',
          examples: [
            { browser: 'Chrome', browser_version: '89.0.4389.82', os: 'Windows', os_version: '10' },
          ],
        },
      ),
    ),
    custom_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The object to save custom attributes for conversation, accepts custom attributes key and value',
          examples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
        },
      ),
    ),
    status: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('resolved'), Type.Literal('pending')], {
        description: "Specify the conversation whether it's pending, open, closed",
        examples: ['open'],
      }),
    ),
    assignee_id: Type.Optional(
      Type.Integer({
        description: 'Agent Id for assigning a conversation to an agent',
        examples: [1],
      }),
    ),
    team_id: Type.Optional(
      Type.Integer({
        description: 'Team Id for assigning a conversation to a team\\',
        examples: [1],
      }),
    ),
    snoozed_until: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Snoozed until date time',
        examples: ['2030-07-21T17:32:28Z'],
      }),
    ),
    message: Type.Optional(
      Type.Object(
        {
          content: Type.String({
            description: 'The content of the message',
            examples: ['Hello, how can I help you?'],
          }),
          template_params: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(
                  Type.String({
                    description: 'Name of the template',
                    examples: ['sample_issue_resolution'],
                  }),
                ),
                category: Type.Optional(
                  Type.String({ description: 'Category of the template', examples: ['UTILITY'] }),
                ),
                language: Type.Optional(
                  Type.String({ description: 'Language of the template', examples: ['en_US'] }),
                ),
                processed_params: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description: 'The processed param values for template variables in template',
                      examples: [{ '1': 'Chatwoot' }],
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
  },
  { ref: 'conversation_create_payload' },
)

export type ConversationCreatePayload = Static<typeof ConversationCreatePayloadSchema>

export const ConversationMessageCreatePayloadSchema = Type.Object(
  {
    content: Type.String({
      description: 'The content of the message',
      examples: ['Hello, how can I help you?'],
    }),
    message_type: Type.Optional(
      Type.Union([Type.Literal('outgoing'), Type.Literal('incoming')], {
        description: 'The type of the message',
        examples: ['outgoing'],
      }),
    ),
    private: Type.Optional(
      Type.Boolean({ description: 'Flag to identify if it is a private note', examples: [false] }),
    ),
    content_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('input_email'),
          Type.Literal('cards'),
          Type.Literal('input_select'),
          Type.Literal('form'),
          Type.Literal('article'),
        ],
        { description: 'Content type of the message', examples: ['text'] },
      ),
    ),
    content_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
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
        },
      ),
    ),
    source_id: Type.Optional(
      Type.String({
        description:
          'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
        examples: ['external-message-123'],
      }),
    ),
    sender_type: Type.Optional(
      Type.Literal('AgentBot', {
        description: 'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
        examples: ['AgentBot'],
      }),
    ),
    sender_id: Type.Optional(
      Type.Integer({
        description: 'Agent bot ID when `sender_type` is `AgentBot`.',
        examples: [1],
      }),
    ),
    echo_id: Type.Optional(
      Type.String({
        description:
          'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
        examples: ['client-message-123'],
      }),
    ),
    campaign_id: Type.Optional(
      Type.Integer({ description: 'The campaign id to which the message belongs', examples: [1] }),
    ),
    template_params: Type.Optional(
      Type.Object(
        {
          name: Type.String({
            description:
              'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
            examples: ['purchase_receipt'],
          }),
          category: Type.Union(
            [
              Type.Literal('UTILITY'),
              Type.Literal('MARKETING'),
              Type.Literal('SHIPPING_UPDATE'),
              Type.Literal('TICKET_UPDATE'),
              Type.Literal('ISSUE_RESOLUTION'),
            ],
            { description: 'Category of the template', examples: ['UTILITY'] },
          ),
          language: Type.String({
            description: 'Language code of the template (BCP 47 format)',
            examples: ['en_US'],
          }),
          content_mode: Type.Optional(
            Type.Union([Type.Literal('raw_template'), Type.Literal('rendered')], {
              description:
                'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
              default: 'rendered',
            }),
          ),
          processed_params: Type.Object(
            {
              body: Type.Optional(
                Type.Record(Type.String(), Type.String(), {
                  description: 'Body component parameters with variable placeholders',
                  examples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }],
                }),
              ),
              header: Type.Optional(
                Type.Object(
                  {
                    media_url: Type.Optional(
                      Type.String({
                        format: 'uri',
                        description:
                          'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                        examples: [
                          'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                        ],
                      }),
                    ),
                    media_type: Type.Optional(
                      Type.Union(
                        [Type.Literal('image'), Type.Literal('video'), Type.Literal('document')],
                        { description: 'Type of media for the header', examples: ['document'] },
                      ),
                    ),
                  },
                  { description: 'Header component parameters for media templates' },
                ),
              ),
              buttons: Type.Optional(
                Type.Array(
                  Type.Object({
                    type: Type.Optional(
                      Type.Union([Type.Literal('url'), Type.Literal('copy_code')], {
                        description: 'Type of button parameter',
                      }),
                    ),
                    parameter: Type.Optional(
                      Type.String({
                        description: 'Dynamic parameter value for the button',
                        examples: ['SSFSDFSD'],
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
  },
  { ref: 'conversation_message_create_payload' },
)

export type ConversationMessageCreatePayload = Static<typeof ConversationMessageCreatePayloadSchema>

export const InboxCreateWebWidgetChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('web_widget', { examples: ['web_widget'] }),
    website_url: Type.String({
      description: 'URL at which the widget will be loaded',
      examples: ['https://example.com'],
    }),
    welcome_title: Type.Optional(
      Type.String({
        description: 'Welcome title to be displayed on the widget',
        examples: ['Welcome to our support'],
      }),
    ),
    welcome_tagline: Type.Optional(
      Type.String({
        description: 'Welcome tagline to be displayed on the widget',
        examples: ['We are here to help you'],
      }),
    ),
    widget_color: Type.Optional(
      Type.String({
        description: 'A Hex-color string used to customize the widget',
        examples: ['#FF5733'],
      }),
    ),
    reply_time: Type.Optional(
      Type.Union(
        [
          Type.Literal('in_a_few_minutes'),
          Type.Literal('in_a_few_hours'),
          Type.Literal('in_a_day'),
        ],
        { description: 'Expected reply time shown on the widget', examples: ['in_a_few_minutes'] },
      ),
    ),
    pre_chat_form_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enable the pre-chat form before starting a conversation',
        examples: [false],
      }),
    ),
    pre_chat_form_options: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Pre-chat form configuration',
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
        },
      ),
    ),
    continuity_via_email: Type.Optional(
      Type.Boolean({
        description: 'Continue conversations over email when the contact leaves the website',
        examples: [true],
      }),
    ),
    hmac_mandatory: Type.Optional(
      Type.Boolean({
        description: 'Require HMAC verification for contacts using the widget',
        examples: [false],
      }),
    ),
    allowed_domains: Type.Optional(
      Type.String({
        description: 'Comma-separated list of domains where the widget is allowed to load',
        examples: ['example.com'],
      }),
    ),
    selected_feature_flags: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('attachments'),
          Type.Literal('emoji_picker'),
          Type.Literal('end_conversation'),
          Type.Literal('use_inbox_avatar_for_bot'),
          Type.Literal('allow_mobile_webview'),
        ]),
        {
          description: 'Enabled widget feature flags',
          examples: [['attachments', 'emoji_picker', 'end_conversation']],
        },
      ),
    ),
  },
  { ref: 'inbox_create_web_widget_channel_payload' },
)

export type InboxCreateWebWidgetChannelPayload = Static<
  typeof InboxCreateWebWidgetChannelPayloadSchema
>

export const InboxCreateApiChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('api', { examples: ['api'] }),
    webhook_url: Type.Optional(
      Type.String({
        description: 'Webhook URL for API channel inbox callbacks',
        examples: ['https://example.com/webhook'],
      }),
    ),
    hmac_mandatory: Type.Optional(
      Type.Boolean({
        description: 'Require HMAC verification for incoming API channel messages',
        examples: [false],
      }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional attributes stored on contacts created through the API channel',
          examples: [{ source: 'mobile_app' }],
        },
      ),
    ),
  },
  { ref: 'inbox_create_api_channel_payload' },
)

export type InboxCreateApiChannelPayload = Static<typeof InboxCreateApiChannelPayloadSchema>

export const InboxCreateEmailChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('email', { examples: ['email'] }),
    email: Type.String({
      description: 'Email address for the inbox',
      examples: ['support@example.com'],
    }),
    imap_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable IMAP for inbound emails', examples: [true] }),
    ),
    imap_login: Type.Optional(
      Type.String({ description: 'IMAP login username', examples: ['support@example.com'] }),
    ),
    imap_password: Type.Optional(
      Type.String({ description: 'IMAP login password', examples: ['your-imap-password'] }),
    ),
    imap_address: Type.Optional(
      Type.String({ description: 'IMAP server address', examples: ['imap.example.com'] }),
    ),
    imap_port: Type.Optional(Type.Integer({ description: 'IMAP server port', examples: [993] })),
    imap_enable_ssl: Type.Optional(
      Type.Boolean({ description: 'Enable SSL for IMAP', examples: [true] }),
    ),
    imap_authentication: Type.Optional(
      Type.String({ description: 'IMAP authentication method', examples: ['plain'] }),
    ),
    smtp_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable SMTP for outbound emails', examples: [true] }),
    ),
    smtp_login: Type.Optional(
      Type.String({ description: 'SMTP login username', examples: ['support@example.com'] }),
    ),
    smtp_password: Type.Optional(
      Type.String({ description: 'SMTP login password', examples: ['your-smtp-password'] }),
    ),
    smtp_address: Type.Optional(
      Type.String({ description: 'SMTP server address', examples: ['smtp.example.com'] }),
    ),
    smtp_port: Type.Optional(Type.Integer({ description: 'SMTP server port', examples: [587] })),
    smtp_domain: Type.Optional(
      Type.String({ description: 'SMTP HELO domain', examples: ['example.com'] }),
    ),
    smtp_enable_starttls_auto: Type.Optional(
      Type.Boolean({ description: 'Automatically enable STARTTLS for SMTP', examples: [true] }),
    ),
    smtp_enable_ssl_tls: Type.Optional(
      Type.Boolean({ description: 'Enable SSL/TLS for SMTP', examples: [false] }),
    ),
    smtp_openssl_verify_mode: Type.Optional(
      Type.String({
        description: 'OpenSSL certificate verification mode for SMTP',
        examples: ['none'],
      }),
    ),
    smtp_authentication: Type.Optional(
      Type.String({ description: 'SMTP authentication method', examples: ['login'] }),
    ),
    provider: Type.Optional(Type.String({ description: 'Email provider', examples: ['google'] })),
    verified_for_sending: Type.Optional(
      Type.Boolean({
        description: 'Whether the inbox is verified for sending emails',
        examples: [false],
      }),
    ),
  },
  { ref: 'inbox_create_email_channel_payload' },
)

export type InboxCreateEmailChannelPayload = Static<typeof InboxCreateEmailChannelPayloadSchema>

export const InboxCreateLineChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('line', { examples: ['line'] }),
    line_channel_id: Type.String({ description: 'LINE channel ID', examples: ['1234567890'] }),
    line_channel_secret: Type.String({
      description: 'LINE channel secret',
      examples: ['line-channel-secret'],
    }),
    line_channel_token: Type.String({
      description: 'LINE channel access token',
      examples: ['line-channel-token'],
    }),
  },
  { ref: 'inbox_create_line_channel_payload' },
)

export type InboxCreateLineChannelPayload = Static<typeof InboxCreateLineChannelPayloadSchema>

export const InboxCreateTelegramChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('telegram', { examples: ['telegram'] }),
    bot_token: Type.String({
      description: 'Telegram bot token',
      examples: ['123456789:telegram-bot-token'],
    }),
  },
  { ref: 'inbox_create_telegram_channel_payload' },
)

export type InboxCreateTelegramChannelPayload = Static<
  typeof InboxCreateTelegramChannelPayloadSchema
>

export const InboxCreateWhatsappChannelPayloadSchema = Type.Union(
  [
    Type.Object({
      type: Type.Literal('whatsapp', { examples: ['whatsapp'] }),
      phone_number: Type.String({
        description: 'WhatsApp phone number',
        examples: ['+15551234567'],
      }),
      provider: Type.Literal('whatsapp_cloud', {
        description: 'WhatsApp provider',
        examples: ['whatsapp_cloud'],
      }),
      provider_config: Type.Object(
        {
          api_key: Type.String({
            description: 'WhatsApp Cloud API key',
            examples: ['your-api-key'],
          }),
          phone_number_id: Type.String({
            description: 'Phone number ID for WhatsApp Cloud',
            examples: ['your-phone-number-id'],
          }),
          business_account_id: Type.String({
            description: 'Business account ID for WhatsApp Cloud',
            examples: ['your-business-account-id'],
          }),
          app_secret: Type.String({
            description:
              'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
            examples: ['your-app-secret'],
          }),
        },
        {
          description: 'WhatsApp Cloud provider configuration',
          examples: [
            {
              api_key: 'your-api-key',
              phone_number_id: 'your-phone-number-id',
              business_account_id: 'your-business-account-id',
              app_secret: 'your-app-secret',
            },
          ],
        },
      ),
    }),
    Type.Object(
      {
        type: Type.Literal('whatsapp', { examples: ['whatsapp'] }),
        phone_number: Type.String({
          description: 'WhatsApp phone number',
          examples: ['+15551234567'],
        }),
        provider: Type.Optional(
          Type.Literal('default', {
            description:
              'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
            examples: ['default'],
            deprecated: true,
          }),
        ),
        provider_config: Type.Object(
          {
            api_key: Type.String({ description: '360dialog API key', examples: ['your-api-key'] }),
          },
          {
            description: 'Legacy 360dialog provider configuration',
            examples: [{ api_key: 'your-api-key' }],
          },
        ),
      },
      { deprecated: true },
    ),
  ],
  { ref: 'inbox_create_whatsapp_channel_payload' },
)

export type InboxCreateWhatsappChannelPayload = Static<
  typeof InboxCreateWhatsappChannelPayloadSchema
>

export const InboxCreateSmsChannelPayloadSchema = Type.Object(
  {
    type: Type.Literal('sms', { examples: ['sms'] }),
    phone_number: Type.String({ description: 'SMS phone number', examples: ['+15551234567'] }),
    provider_config: Type.Object(
      {
        account_id: Type.String({ minLength: 1 }),
        application_id: Type.String({ minLength: 1 }),
        client_id: Type.String({ minLength: 1 }),
        client_secret: Type.String({ minLength: 1, writeOnly: true }),
      },
      {
        additionalProperties: false,
        description: 'Bandwidth OAuth configuration. New SMS inboxes require client credentials.',
        examples: [
          {
            account_id: 'your-account-id',
            application_id: 'your-application-id',
            client_id: 'your-client-id',
            client_secret: 'your-client-secret',
          },
        ],
      },
    ),
  },
  { ref: 'inbox_create_sms_channel_payload' },
)

export type InboxCreateSmsChannelPayload = Static<typeof InboxCreateSmsChannelPayloadSchema>

export const InboxCreatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the inbox.', examples: ['Support'] }),
    ),
    avatar: Type.Optional(Type.String({ description: 'Image file for avatar.' })),
    greeting_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable greeting message.', examples: [true] }),
    ),
    greeting_message: Type.Optional(
      Type.String({
        description: 'Greeting message to send when greeting messages are enabled.',
        examples: ['Hello, how can I help you?'],
      }),
    ),
    enable_email_collect: Type.Optional(
      Type.Boolean({
        description: 'Enable email collection.\n\nAvailable for: `Website`\n',
        examples: [true],
      }),
    ),
    csat_survey_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable CSAT survey.', examples: [true] }),
    ),
    csat_config: Type.Optional(
      Type.Object(
        {
          response_window_days: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
              examples: [1],
              default: 14,
            }),
          ),
          display_type: Type.Optional(
            Type.Union([Type.Literal('emoji'), Type.Literal('star')], {
              description: 'Display style for the CSAT survey.',
              examples: ['emoji'],
            }),
          ),
          message: Type.Optional(
            Type.String({
              description: 'Message shown with the CSAT survey.',
              examples: ['Please rate your conversation'],
            }),
          ),
          button_text: Type.Optional(
            Type.String({
              description: 'Text shown on the CSAT survey button.',
              examples: ['Please rate us'],
            }),
          ),
          language: Type.Optional(
            Type.String({ description: 'Language code for the CSAT survey.', examples: ['en'] }),
          ),
          survey_rules: Type.Optional(
            Type.Object(
              {
                operator: Type.Optional(Type.String({ examples: ['contains'] })),
                values: Type.Optional(Type.Array(Type.String(), { examples: [['billing']] })),
              },
              { description: 'Rules that decide when to show the CSAT survey.' },
            ),
          ),
        },
        { description: 'CSAT survey configuration.' },
      ),
    ),
    enable_auto_assignment: Type.Optional(
      Type.Boolean({ description: 'Enable Auto Assignment.', examples: [true] }),
    ),
    working_hours_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable working hours.', examples: [true] }),
    ),
    out_of_office_message: Type.Optional(
      Type.String({
        description: 'Out of office message to send outside working hours.',
        examples: [
          'We are currently out of office. Please leave a message and we will get back to you.',
        ],
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: 'Timezone of the inbox.', examples: ['America/New_York'] }),
    ),
    allow_messages_after_resolved: Type.Optional(
      Type.Boolean({
        description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        examples: [true],
      }),
    ),
    lock_to_single_conversation: Type.Optional(
      Type.Boolean({
        description:
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        examples: [true],
      }),
    ),
    portal_id: Type.Optional(
      Type.Integer({
        description: 'Id of the help center portal to attach to the inbox.',
        examples: [1],
      }),
    ),
    sender_name_type: Type.Optional(
      Type.Union([Type.Literal('friendly'), Type.Literal('professional')], {
        description:
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        examples: ['friendly'],
      }),
    ),
    business_name: Type.Optional(
      Type.String({
        description:
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        examples: ['My Business'],
      }),
    ),
    channel: Type.Optional(
      Type.Union([
        Type.Intersect([
          InboxCreateWebWidgetChannelPayloadSchema,
          Type.Object({ type: Type.Literal('web_widget') }),
        ]),
        Type.Intersect([
          InboxCreateApiChannelPayloadSchema,
          Type.Object({ type: Type.Literal('api') }),
        ]),
        Type.Intersect([
          InboxCreateEmailChannelPayloadSchema,
          Type.Object({ type: Type.Literal('email') }),
        ]),
        Type.Intersect([
          InboxCreateLineChannelPayloadSchema,
          Type.Object({ type: Type.Literal('line') }),
        ]),
        Type.Intersect([
          InboxCreateTelegramChannelPayloadSchema,
          Type.Object({ type: Type.Literal('telegram') }),
        ]),
        Type.Intersect([
          InboxCreateWhatsappChannelPayloadSchema,
          Type.Object({ type: Type.Literal('whatsapp') }),
        ]),
        Type.Intersect([
          InboxCreateSmsChannelPayloadSchema,
          Type.Object({ type: Type.Literal('sms') }),
        ]),
      ]),
    ),
  },
  { ref: 'inbox_create_payload' },
)

export type InboxCreatePayload = Static<typeof InboxCreatePayloadSchema>

export const InboxUpdateWebWidgetChannelPayloadSchema = Type.Object(
  {
    website_url: Type.Optional(
      Type.String({
        description: 'URL at which the widget will be loaded',
        examples: ['https://example.com'],
      }),
    ),
    welcome_title: Type.Optional(
      Type.String({
        description: 'Welcome title to be displayed on the widget',
        examples: ['Welcome to our support'],
      }),
    ),
    welcome_tagline: Type.Optional(
      Type.String({
        description: 'Welcome tagline to be displayed on the widget',
        examples: ['We are here to help you'],
      }),
    ),
    widget_color: Type.Optional(
      Type.String({
        description: 'A Hex-color string used to customize the widget',
        examples: ['#FF5733'],
      }),
    ),
    reply_time: Type.Optional(
      Type.Union(
        [
          Type.Literal('in_a_few_minutes'),
          Type.Literal('in_a_few_hours'),
          Type.Literal('in_a_day'),
        ],
        { description: 'Expected reply time shown on the widget', examples: ['in_a_few_minutes'] },
      ),
    ),
    pre_chat_form_enabled: Type.Optional(
      Type.Boolean({
        description: 'Enable the pre-chat form before starting a conversation',
        examples: [false],
      }),
    ),
    pre_chat_form_options: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Pre-chat form configuration',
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
        },
      ),
    ),
    continuity_via_email: Type.Optional(
      Type.Boolean({
        description: 'Continue conversations over email when the contact leaves the website',
        examples: [true],
      }),
    ),
    hmac_mandatory: Type.Optional(
      Type.Boolean({
        description: 'Require HMAC verification for contacts using the widget',
        examples: [false],
      }),
    ),
    allowed_domains: Type.Optional(
      Type.String({
        description: 'Comma-separated list of domains where the widget is allowed to load',
        examples: ['example.com'],
      }),
    ),
    selected_feature_flags: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('attachments'),
          Type.Literal('emoji_picker'),
          Type.Literal('end_conversation'),
          Type.Literal('use_inbox_avatar_for_bot'),
          Type.Literal('allow_mobile_webview'),
        ]),
        {
          description: 'Enabled widget feature flags',
          examples: [['attachments', 'emoji_picker', 'end_conversation']],
        },
      ),
    ),
  },
  { ref: 'inbox_update_web_widget_channel_payload' },
)

export type InboxUpdateWebWidgetChannelPayload = Static<
  typeof InboxUpdateWebWidgetChannelPayloadSchema
>

export const InboxUpdateApiChannelPayloadSchema = Type.Object(
  {
    webhook_url: Type.Optional(
      Type.String({
        description: 'Webhook URL for API channel inbox callbacks',
        examples: ['https://example.com/webhook'],
      }),
    ),
    hmac_mandatory: Type.Optional(
      Type.Boolean({
        description: 'Require HMAC verification for incoming API channel messages',
        examples: [false],
      }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Additional attributes stored on contacts created through the API channel',
          examples: [{ source: 'mobile_app' }],
        },
      ),
    ),
  },
  { ref: 'inbox_update_api_channel_payload' },
)

export type InboxUpdateApiChannelPayload = Static<typeof InboxUpdateApiChannelPayloadSchema>

export const InboxUpdateEmailChannelPayloadSchema = Type.Object(
  {
    email: Type.Optional(
      Type.String({
        description: 'Email address for the inbox',
        examples: ['support@example.com'],
      }),
    ),
    imap_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable IMAP for inbound emails', examples: [true] }),
    ),
    imap_login: Type.Optional(
      Type.String({ description: 'IMAP login username', examples: ['support@example.com'] }),
    ),
    imap_password: Type.Optional(
      Type.String({ description: 'IMAP login password', examples: ['your-imap-password'] }),
    ),
    imap_address: Type.Optional(
      Type.String({ description: 'IMAP server address', examples: ['imap.example.com'] }),
    ),
    imap_port: Type.Optional(Type.Integer({ description: 'IMAP server port', examples: [993] })),
    imap_enable_ssl: Type.Optional(
      Type.Boolean({ description: 'Enable SSL for IMAP', examples: [true] }),
    ),
    imap_authentication: Type.Optional(
      Type.String({ description: 'IMAP authentication method', examples: ['plain'] }),
    ),
    smtp_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable SMTP for outbound emails', examples: [true] }),
    ),
    smtp_login: Type.Optional(
      Type.String({ description: 'SMTP login username', examples: ['support@example.com'] }),
    ),
    smtp_password: Type.Optional(
      Type.String({ description: 'SMTP login password', examples: ['your-smtp-password'] }),
    ),
    smtp_address: Type.Optional(
      Type.String({ description: 'SMTP server address', examples: ['smtp.example.com'] }),
    ),
    smtp_port: Type.Optional(Type.Integer({ description: 'SMTP server port', examples: [587] })),
    smtp_domain: Type.Optional(
      Type.String({ description: 'SMTP HELO domain', examples: ['example.com'] }),
    ),
    smtp_enable_starttls_auto: Type.Optional(
      Type.Boolean({ description: 'Automatically enable STARTTLS for SMTP', examples: [true] }),
    ),
    smtp_enable_ssl_tls: Type.Optional(
      Type.Boolean({ description: 'Enable SSL/TLS for SMTP', examples: [false] }),
    ),
    smtp_openssl_verify_mode: Type.Optional(
      Type.String({
        description: 'OpenSSL certificate verification mode for SMTP',
        examples: ['none'],
      }),
    ),
    smtp_authentication: Type.Optional(
      Type.String({ description: 'SMTP authentication method', examples: ['login'] }),
    ),
    provider: Type.Optional(Type.String({ description: 'Email provider', examples: ['google'] })),
    verified_for_sending: Type.Optional(
      Type.Boolean({
        description: 'Whether the inbox is verified for sending emails',
        examples: [false],
      }),
    ),
  },
  { ref: 'inbox_update_email_channel_payload' },
)

export type InboxUpdateEmailChannelPayload = Static<typeof InboxUpdateEmailChannelPayloadSchema>

export const InboxUpdateLineChannelPayloadSchema = Type.Object(
  {
    line_channel_id: Type.Optional(
      Type.String({ description: 'LINE channel ID', examples: ['1234567890'] }),
    ),
    line_channel_secret: Type.Optional(
      Type.String({ description: 'LINE channel secret', examples: ['line-channel-secret'] }),
    ),
    line_channel_token: Type.Optional(
      Type.String({ description: 'LINE channel access token', examples: ['line-channel-token'] }),
    ),
  },
  { ref: 'inbox_update_line_channel_payload' },
)

export type InboxUpdateLineChannelPayload = Static<typeof InboxUpdateLineChannelPayloadSchema>

export const InboxUpdateTelegramChannelPayloadSchema = Type.Object(
  {
    bot_token: Type.Optional(
      Type.String({
        description: 'Telegram bot token',
        examples: ['123456789:telegram-bot-token'],
      }),
    ),
  },
  { ref: 'inbox_update_telegram_channel_payload' },
)

export type InboxUpdateTelegramChannelPayload = Static<
  typeof InboxUpdateTelegramChannelPayloadSchema
>

export const InboxUpdateWhatsappChannelPayloadSchema = Type.Object(
  {
    phone_number: Type.Optional(
      Type.String({ description: 'WhatsApp phone number', examples: ['+15551234567'] }),
    ),
    provider: Type.Optional(
      Type.Union([Type.Literal('whatsapp_cloud'), Type.Literal('default')], {
        description:
          'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
        examples: ['whatsapp_cloud'],
      }),
    ),
    provider_config: Type.Optional(
      Type.Object(
        {
          api_key: Type.Optional(
            Type.String({ description: 'Provider API key', examples: ['your-api-key'] }),
          ),
          phone_number_id: Type.Optional(
            Type.String({
              description: 'Phone number ID for WhatsApp Cloud',
              examples: ['your-phone-number-id'],
            }),
          ),
          business_account_id: Type.Optional(
            Type.String({
              description: 'Business account ID for WhatsApp Cloud',
              examples: ['your-business-account-id'],
            }),
          ),
          app_secret: Type.Optional(
            Type.String({
              description:
                'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
              examples: ['your-app-secret'],
            }),
          ),
        },
        {
          description:
            'WhatsApp provider configuration. Cloud channels use `api_key`, `phone_number_id`, `business_account_id`, and `app_secret`; legacy 360dialog channels use `api_key`.',
          examples: [
            {
              api_key: 'your-api-key',
              phone_number_id: 'your-phone-number-id',
              business_account_id: 'your-business-account-id',
              app_secret: 'your-app-secret',
            },
          ],
        },
      ),
    ),
  },
  { ref: 'inbox_update_whatsapp_channel_payload' },
)

export type InboxUpdateWhatsappChannelPayload = Static<
  typeof InboxUpdateWhatsappChannelPayloadSchema
>

export const InboxUpdateSmsChannelPayloadSchema = Type.Object(
  {
    phone_number: Type.Optional(
      Type.String({ description: 'SMS phone number', examples: ['+15551234567'] }),
    ),
    provider_config: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Provider-specific SMS configuration',
          examples: [
            {
              api_key: 'your-api-key',
              api_secret: 'your-api-secret',
              application_id: 'your-application-id',
              account_id: 'your-account-id',
            },
          ],
        },
      ),
    ),
  },
  { ref: 'inbox_update_sms_channel_payload' },
)

export type InboxUpdateSmsChannelPayload = Static<typeof InboxUpdateSmsChannelPayloadSchema>

export const InboxUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the inbox.', examples: ['Support'] }),
    ),
    avatar: Type.Optional(Type.String({ description: 'Image file for avatar.' })),
    greeting_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable greeting message.', examples: [true] }),
    ),
    greeting_message: Type.Optional(
      Type.String({
        description: 'Greeting message to send when greeting messages are enabled.',
        examples: ['Hello, how can I help you?'],
      }),
    ),
    enable_email_collect: Type.Optional(
      Type.Boolean({
        description: 'Enable email collection.\n\nAvailable for: `Website`\n',
        examples: [true],
      }),
    ),
    csat_survey_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable CSAT survey.', examples: [true] }),
    ),
    csat_config: Type.Optional(
      Type.Object(
        {
          response_window_days: Type.Optional(
            Type.Integer({
              minimum: 1,
              description:
                'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
              examples: [1],
              default: 14,
            }),
          ),
          display_type: Type.Optional(
            Type.Union([Type.Literal('emoji'), Type.Literal('star')], {
              description: 'Display style for the CSAT survey.',
              examples: ['emoji'],
            }),
          ),
          message: Type.Optional(
            Type.String({
              description: 'Message shown with the CSAT survey.',
              examples: ['Please rate your conversation'],
            }),
          ),
          button_text: Type.Optional(
            Type.String({
              description: 'Text shown on the CSAT survey button.',
              examples: ['Please rate us'],
            }),
          ),
          language: Type.Optional(
            Type.String({ description: 'Language code for the CSAT survey.', examples: ['en'] }),
          ),
          survey_rules: Type.Optional(
            Type.Object(
              {
                operator: Type.Optional(Type.String({ examples: ['contains'] })),
                values: Type.Optional(Type.Array(Type.String(), { examples: [['billing']] })),
              },
              { description: 'Rules that decide when to show the CSAT survey.' },
            ),
          ),
        },
        { description: 'CSAT survey configuration.' },
      ),
    ),
    enable_auto_assignment: Type.Optional(
      Type.Boolean({ description: 'Enable Auto Assignment.', examples: [true] }),
    ),
    working_hours_enabled: Type.Optional(
      Type.Boolean({ description: 'Enable working hours.', examples: [true] }),
    ),
    out_of_office_message: Type.Optional(
      Type.String({
        description: 'Out of office message to send outside working hours.',
        examples: [
          'We are currently out of office. Please leave a message and we will get back to you.',
        ],
      }),
    ),
    timezone: Type.Optional(
      Type.String({ description: 'Timezone of the inbox.', examples: ['America/New_York'] }),
    ),
    allow_messages_after_resolved: Type.Optional(
      Type.Boolean({
        description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        examples: [true],
      }),
    ),
    lock_to_single_conversation: Type.Optional(
      Type.Boolean({
        description:
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        examples: [true],
      }),
    ),
    portal_id: Type.Optional(
      Type.Integer({
        description: 'Id of the help center portal to attach to the inbox.',
        examples: [1],
      }),
    ),
    sender_name_type: Type.Optional(
      Type.Union([Type.Literal('friendly'), Type.Literal('professional')], {
        description:
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        examples: ['friendly'],
      }),
    ),
    business_name: Type.Optional(
      Type.String({
        description:
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        examples: ['My Business'],
      }),
    ),
    branded_email_layout: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 262144,
          description:
            'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
          examples: ['<html><body>{{ content_for_layout }}</body></html>'],
        }),
        Type.Null(),
      ]),
    ),
    channel: Type.Optional(
      Type.Union([
        InboxUpdateWebWidgetChannelPayloadSchema,
        InboxUpdateApiChannelPayloadSchema,
        InboxUpdateEmailChannelPayloadSchema,
        InboxUpdateLineChannelPayloadSchema,
        InboxUpdateTelegramChannelPayloadSchema,
        InboxUpdateWhatsappChannelPayloadSchema,
        InboxUpdateSmsChannelPayloadSchema,
      ]),
    ),
  },
  { ref: 'inbox_update_payload' },
)

export type InboxUpdatePayload = Static<typeof InboxUpdatePayloadSchema>

export const AccountBrandedEmailLayoutPayloadSchema = Type.Object(
  {
    branded_email_layout: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 262144,
          description:
            'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
          examples: ['<html><body>{{ content_for_layout }}</body></html>'],
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'account_branded_email_layout_payload' },
)

export type AccountBrandedEmailLayoutPayload = Static<typeof AccountBrandedEmailLayoutPayloadSchema>

export const TeamCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the team', examples: ['Support Team'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the team',
        examples: ['This is a team of support agents'],
      }),
    ),
    allow_auto_assign: Type.Optional(
      Type.Boolean({
        description:
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
        examples: [true],
      }),
    ),
    icon: Type.Optional(
      Type.String({ description: 'An emoji or icon shown next to the team', examples: ['🚀'] }),
    ),
    icon_color: Type.Optional(
      Type.String({ description: 'The color used for the team icon', examples: ['#6C5CE7'] }),
    ),
  },
  { ref: 'team_create_update_payload' },
)

export type TeamCreateUpdatePayload = Static<typeof TeamCreateUpdatePayloadSchema>

export const LabelCreateUpdatePayloadSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'The label title', examples: ['support'] })),
    description: Type.Optional(
      Type.String({
        description: 'A short description for the label',
        examples: ['Conversations that need support follow-up'],
      }),
    ),
    color: Type.Optional(
      Type.String({ description: 'Hex color code for the label', examples: ['#1f93ff'] }),
    ),
    show_on_sidebar: Type.Optional(
      Type.Boolean({
        description: 'Whether the label should appear in the sidebar',
        examples: [true],
      }),
    ),
  },
  { ref: 'label_create_update_payload' },
)

export type LabelCreateUpdatePayload = Static<typeof LabelCreateUpdatePayloadSchema>

export const CustomFilterCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the custom filter', examples: ['My Custom Filter'] }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('conversation'), Type.Literal('contact'), Type.Literal('report')], {
        description: 'The description about the custom filter',
        examples: ['conversation'],
      }),
    ),
    query: Type.Optional(
      Type.Object(
        {},
        { description: 'A query that needs to be saved as a custom filter', examples: [{}] },
      ),
    ),
  },
  { ref: 'custom_filter_create_update_payload' },
)

export type CustomFilterCreateUpdatePayload = Static<typeof CustomFilterCreateUpdatePayloadSchema>

export const WebhookCreateUpdatePayloadSchema = Type.Object(
  {
    url: Type.Optional(
      Type.String({
        description: 'The url where the events should be sent',
        examples: ['https://example.com/webhook'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the webhook' })),
    subscriptions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('conversation_created'),
          Type.Literal('conversation_status_changed'),
          Type.Literal('conversation_updated'),
          Type.Literal('message_created'),
          Type.Literal('message_updated'),
          Type.Literal('contact_created'),
          Type.Literal('contact_updated'),
          Type.Literal('webwidget_triggered'),
          Type.Literal('conversation_typing_on'),
          Type.Literal('conversation_typing_off'),
          Type.Literal('article_created'),
          Type.Literal('article_updated'),
          Type.Literal('article_deleted'),
        ]),
        {
          description: 'The events you want to subscribe to.',
          examples: [['conversation_created', 'conversation_status_changed']],
        },
      ),
    ),
  },
  { ref: 'webhook_create_update_payload' },
)

export type WebhookCreateUpdatePayload = Static<typeof WebhookCreateUpdatePayloadSchema>

export const IntegrationsHookCreatePayloadSchema = Type.Object(
  {
    app_id: Type.Optional(
      Type.Integer({
        description: 'The ID of app for which integration hook is being created',
        examples: [1],
      }),
    ),
    inbox_id: Type.Optional(
      Type.Integer({ description: 'The inbox ID, if the hook is an inbox hook', examples: [1] }),
    ),
    status: Type.Optional(
      Type.Integer({
        description: 'The status of the integration (0 for inactive, 1 for active)',
        examples: [1],
      }),
    ),
    settings: Type.Optional(
      Type.Object({}, { description: 'The settings required by the integration', examples: [{}] }),
    ),
  },
  { ref: 'integrations_hook_create_payload' },
)

export type IntegrationsHookCreatePayload = Static<typeof IntegrationsHookCreatePayloadSchema>

export const IntegrationsHookUpdatePayloadSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Integer({
        description: 'The status of the integration (0 for inactive, 1 for active)',
        examples: [1],
      }),
    ),
    settings: Type.Optional(
      Type.Object({}, { description: 'The settings required by the integration', examples: [{}] }),
    ),
  },
  { ref: 'integrations_hook_update_payload' },
)

export type IntegrationsHookUpdatePayload = Static<typeof IntegrationsHookUpdatePayloadSchema>

export const AutomationRuleCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'Rule name', examples: ['Add label on message create event'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description about the automation and actions',
        examples: [
          'Add label support and sales on message create event if incoming message content contains text help',
        ],
      }),
    ),
    event_name: Type.Optional(
      Type.Union(
        [
          Type.Literal('conversation_created'),
          Type.Literal('conversation_updated'),
          Type.Literal('conversation_resolved'),
          Type.Literal('message_created'),
        ],
        {
          description: 'The event when you want to execute the automation actions',
          examples: ['message_created'],
        },
      ),
    ),
    active: Type.Optional(Type.Boolean({ description: 'Enable/disable automation rule' })),
    actions: Type.Optional(
      Type.Array(
        Type.Object({}, { examples: [{ action_name: 'add_label', action_params: ['support'] }] }),
        {
          description:
            'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
        },
      ),
    ),
    conditions: Type.Optional(
      Type.Array(
        Type.Object(
          {},
          {
            examples: [
              {
                attribute_key: 'content',
                filter_operator: 'contains',
                query_operator: 'OR',
                values: ['help'],
              },
            ],
          },
        ),
        {
          description:
            'Array of conditions on which conversation filter would work, e.g message content contains text help.',
        },
      ),
    ),
  },
  { ref: 'automation_rule_create_update_payload' },
)

export type AutomationRuleCreateUpdatePayload = Static<
  typeof AutomationRuleCreateUpdatePayloadSchema
>

export const PortalCreateUpdatePayloadSchema = Type.Object(
  {
    color: Type.Optional(
      Type.String({
        description: 'Header color for help-center in hex format',
        examples: ['#FFFFFF'],
      }),
    ),
    custom_domain: Type.Optional(
      Type.String({
        description: 'Custom domain to display help center.',
        examples: ['chatwoot.help'],
      }),
    ),
    header_text: Type.Optional(
      Type.String({ description: 'Help center header', examples: ['Handbook'] }),
    ),
    homepage_link: Type.Optional(
      Type.String({
        description: 'link to main dashboard',
        examples: ['https://www.chatwoot.com/'],
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Name for the portal', examples: ['Handbook'] }),
    ),
    page_title: Type.Optional(
      Type.String({ description: 'Page title for the portal', examples: ['Handbook'] }),
    ),
    slug: Type.Optional(
      Type.String({
        description: 'Slug for the portal to display in link',
        examples: ['handbook'],
      }),
    ),
    archived: Type.Optional(
      Type.Boolean({ description: 'Status to check if portal is live', examples: [false] }),
    ),
    config: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Configuration about supporting locales',
          examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
        },
      ),
    ),
  },
  { ref: 'portal_create_update_payload' },
)

export type PortalCreateUpdatePayload = Static<typeof PortalCreateUpdatePayloadSchema>

export const CategoryCreateUpdatePayloadSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ description: 'The name of the category', examples: ['Category Name'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'A description for the category',
        examples: ['Category description'],
      }),
    ),
    position: Type.Optional(
      Type.Integer({ description: 'Category position in the portal list to sort', examples: [1] }),
    ),
    slug: Type.Optional(
      Type.String({
        description: 'The category slug used in the URL',
        examples: ['category-name'],
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the category', examples: ['en'] }),
    ),
    icon: Type.Optional(
      Type.String({
        description: 'The icon of the category as a string (emoji)',
        examples: ['📚'],
      }),
    ),
    parent_category_id: Type.Optional(
      Type.Integer({
        description:
          'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
        examples: [1],
      }),
    ),
    associated_category_id: Type.Optional(
      Type.Integer({
        description:
          'To associate similar categories to each other, e.g same category of product documentation in different languages',
        examples: [2],
      }),
    ),
  },
  { ref: 'category_create_update_payload' },
)

export type CategoryCreateUpdatePayload = Static<typeof CategoryCreateUpdatePayloadSchema>

export const ArticleCreateUpdatePayloadSchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({ description: 'The title of the article', examples: ['Article Title'] }),
    ),
    slug: Type.Optional(
      Type.String({ description: 'The slug of the article', examples: ['article-title'] }),
    ),
    position: Type.Optional(
      Type.Integer({ description: 'article position in category', examples: [1] }),
    ),
    content: Type.Optional(
      Type.String({
        description: 'The text content.',
        examples: ['This is the content of the article'],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description of the article',
        examples: ['This is the description of the article'],
      }),
    ),
    category_id: Type.Optional(
      Type.Integer({ description: 'The category id of the article', examples: [1] }),
    ),
    author_id: Type.Optional(
      Type.Integer({ description: 'The author agent id of the article', examples: [1] }),
    ),
    associated_article_id: Type.Optional(
      Type.Integer({
        description:
          'To associate similar articles to each other, e.g to provide the link for the reference.',
        examples: [2],
      }),
    ),
    status: Type.Optional(
      Type.Integer({
        description: 'The status of the article. 0 for draft, 1 for published, 2 for archived',
        examples: [1],
      }),
    ),
    locale: Type.Optional(
      Type.String({ description: 'The locale of the article', examples: ['en'] }),
    ),
    meta: Type.Optional(
      Type.Object(
        {},
        {
          description: 'Use for search',
          examples: [
            { tags: ['article_name'], title: 'article title', description: 'article description' },
          ],
        },
      ),
    ),
  },
  { ref: 'article_create_update_payload' },
)

export type ArticleCreateUpdatePayload = Static<typeof ArticleCreateUpdatePayloadSchema>

export const PublicContactCreateUpdatePayloadSchema = Type.Object(
  {
    identifier: Type.Optional(
      Type.String({ description: 'External identifier of the contact', examples: ['1234567890'] }),
    ),
    identifier_hash: Type.Optional(
      Type.String({
        description: 'Identifier hash prepared for HMAC authentication',
        examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
      }),
    ),
    email: Type.Optional(
      Type.String({ description: 'Email of the contact', examples: ['alice@acme.inc'] }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of the contact', examples: ['Alice'] })),
    phone_number: Type.Optional(
      Type.String({ description: 'Phone number of the contact', examples: ['+123456789'] }),
    ),
    avatar: Type.Optional(
      Type.String({
        description: 'Send the form data with the avatar image binary or use the avatar_url',
      }),
    ),
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'Custom attributes of the customer', examples: [{}] }),
    ),
  },
  { ref: 'public_contact_create_update_payload' },
)

export type PublicContactCreateUpdatePayload = Static<typeof PublicContactCreateUpdatePayloadSchema>

export const PublicMessageCreatePayloadSchema = Type.Object(
  {
    content: Type.Optional(
      Type.String({
        description: 'Content for the message',
        examples: ['Hello, how can I help you?'],
      }),
    ),
    echo_id: Type.Optional(
      Type.String({
        description: 'Temporary identifier which will be passed back via websockets',
        examples: ['1234567890'],
      }),
    ),
  },
  { ref: 'public_message_create_payload' },
)

export type PublicMessageCreatePayload = Static<typeof PublicMessageCreatePayloadSchema>

export const PublicMessageUpdatePayloadSchema = Type.Object(
  {
    submitted_values: Type.Optional(
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'The name of the submiitted value', examples: ['My Name'] }),
          ),
          title: Type.Optional(
            Type.String({
              description: 'The title of the submitted value',
              examples: ['My Title'],
            }),
          ),
          value: Type.Optional(
            Type.String({ description: 'The value of the submitted value', examples: ['value'] }),
          ),
          csat_survey_response: Type.Optional(
            Type.Object(
              {
                feedback_message: Type.Optional(
                  Type.String({
                    description: 'The feedback message of the CSAT survey response',
                    examples: ['Great service!'],
                  }),
                ),
                rating: Type.Optional(
                  Type.Integer({
                    description: 'The rating of the CSAT survey response',
                    examples: [5],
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
  },
  { ref: 'public_message_update_payload' },
)

export type PublicMessageUpdatePayload = Static<typeof PublicMessageUpdatePayloadSchema>

export const PublicConversationCreatePayloadSchema = Type.Object(
  {
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'Custom attributes of the conversation', examples: [{}] }),
    ),
  },
  { ref: 'public_conversation_create_payload' },
)

export type PublicConversationCreatePayload = Static<typeof PublicConversationCreatePayloadSchema>

export const ExtendedContactSchema = Type.Intersect(
  [
    ContactSchema,
    Type.Object({
      id: Type.Optional(Type.Number({ description: 'Id of the user' })),
      availability_status: Type.Optional(
        Type.Union([Type.Literal('online'), Type.Literal('offline')], {
          description: 'Availability status of the user',
        }),
      ),
    }),
  ],
  { ref: 'extended_contact' },
)

export type ExtendedContact = Static<typeof ExtendedContactSchema>

export const ContactBaseSchema = Type.Intersect([GenericIdSchema, ContactSchema], {
  ref: 'contact_base',
})

export type ContactBase = Static<typeof ContactBaseSchema>

export const ContactListSchema = Type.Array(ContactSchema, {
  ref: 'contact_list',
  description: 'array of contacts',
})

export type ContactList = Static<typeof ContactListSchema>

export const ContactConversationsSchema = Type.Array(
  Type.Intersect([
    ConversationSchema,
    Type.Object({
      meta: Type.Optional(
        Type.Object({
          sender: Type.Optional(
            Type.Object({
              additional_attributes: Type.Optional(
                Type.Object({}, { description: 'The additional attributes of the sender' }),
              ),
              availability_status: Type.Optional(
                Type.String({ description: 'The availability status of the sender' }),
              ),
              email: Type.Optional(
                Type.Union([Type.String({ description: 'The email of the sender' }), Type.Null()]),
              ),
              id: Type.Optional(Type.Number({ description: 'ID fo the sender' })),
              name: Type.Optional(Type.String({ description: 'The name of the sender' })),
              phone_number: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The phone number of the sender' }),
                  Type.Null(),
                ]),
              ),
              blocked: Type.Optional(
                Type.Boolean({ description: 'Whether the sender is blocked' }),
              ),
              identifier: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The identifier of the sender' }),
                  Type.Null(),
                ]),
              ),
              thumbnail: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Avatar URL of the contact' }),
                  Type.Null(),
                ]),
              ),
              custom_attributes: Type.Optional(
                Type.Object({}, { description: 'The custom attributes of the sender' }),
              ),
              last_activity_at: Type.Optional(
                Type.Number({ description: 'The last activity at of the sender' }),
              ),
              created_at: Type.Optional(
                Type.Number({ description: 'The created at of the sender' }),
              ),
            }),
          ),
          channel: Type.Optional(Type.String({ description: 'Channel Type' })),
          assignee: Type.Optional(UserSchema),
          hmac_verified: Type.Optional(
            Type.Boolean({ description: 'Whether the hmac is verified' }),
          ),
        }),
      ),
    }),
    Type.Object({ display_id: Type.Optional(Type.Number()) }),
  ]),
  { ref: 'contact_conversations', description: 'array of conversations' },
)

export type ContactConversations = Static<typeof ContactConversationsSchema>

export const ContactLabelsSchema = Type.Object(
  { payload: Type.Optional(Type.Array(Type.String(), { description: 'Array of labels' })) },
  { ref: 'contact_labels' },
)

export type ContactLabels = Static<typeof ContactLabelsSchema>

export const ConversationListSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        meta: Type.Optional(
          Type.Object({
            mine_count: Type.Optional(Type.Number()),
            unassigned_count: Type.Optional(Type.Number()),
            assigned_count: Type.Optional(Type.Number()),
            all_count: Type.Optional(Type.Number()),
          }),
        ),
        payload: Type.Optional(
          Type.Array(
            Type.Intersect([
              GenericIdSchema,
              ConversationSchema,
              Type.Object({
                meta: Type.Optional(
                  Type.Object({
                    sender: Type.Optional(
                      Type.Object({
                        additional_attributes: Type.Optional(
                          Type.Object(
                            {},
                            { description: 'The additional attributes of the sender' },
                          ),
                        ),
                        availability_status: Type.Optional(
                          Type.String({ description: 'The availability status of the sender' }),
                        ),
                        email: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The email of the sender' }),
                            Type.Null(),
                          ]),
                        ),
                        id: Type.Optional(Type.Number({ description: 'ID fo the sender' })),
                        name: Type.Optional(Type.String({ description: 'The name of the sender' })),
                        phone_number: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The phone number of the sender' }),
                            Type.Null(),
                          ]),
                        ),
                        blocked: Type.Optional(
                          Type.Boolean({ description: 'Whether the sender is blocked' }),
                        ),
                        identifier: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The identifier of the sender' }),
                            Type.Null(),
                          ]),
                        ),
                        thumbnail: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'Avatar URL of the contact' }),
                            Type.Null(),
                          ]),
                        ),
                        custom_attributes: Type.Optional(
                          Type.Object({}, { description: 'The custom attributes of the sender' }),
                        ),
                        last_activity_at: Type.Optional(
                          Type.Number({ description: 'The last activity at of the sender' }),
                        ),
                        created_at: Type.Optional(
                          Type.Number({ description: 'The created at of the sender' }),
                        ),
                      }),
                    ),
                    channel: Type.Optional(Type.String({ description: 'Channel Type' })),
                    assignee: Type.Optional(UserSchema),
                    hmac_verified: Type.Optional(
                      Type.Boolean({ description: 'Whether the hmac is verified' }),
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
  },
  { ref: 'conversation_list' },
)

export type ConversationList = Static<typeof ConversationListSchema>

export const ConversationShowSchema = Type.Intersect(
  [
    ConversationSchema,
    Type.Object({
      meta: Type.Optional(
        Type.Object({
          sender: Type.Optional(
            Type.Object({
              additional_attributes: Type.Optional(
                Type.Object({}, { description: 'The additional attributes of the sender' }),
              ),
              availability_status: Type.Optional(
                Type.String({ description: 'The availability status of the sender' }),
              ),
              email: Type.Optional(
                Type.Union([Type.String({ description: 'The email of the sender' }), Type.Null()]),
              ),
              id: Type.Optional(Type.Number({ description: 'ID fo the sender' })),
              name: Type.Optional(Type.String({ description: 'The name of the sender' })),
              phone_number: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The phone number of the sender' }),
                  Type.Null(),
                ]),
              ),
              blocked: Type.Optional(
                Type.Boolean({ description: 'Whether the sender is blocked' }),
              ),
              identifier: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The identifier of the sender' }),
                  Type.Null(),
                ]),
              ),
              thumbnail: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Avatar URL of the contact' }),
                  Type.Null(),
                ]),
              ),
              custom_attributes: Type.Optional(
                Type.Object({}, { description: 'The custom attributes of the sender' }),
              ),
              last_activity_at: Type.Optional(
                Type.Number({ description: 'The last activity at of the sender' }),
              ),
              created_at: Type.Optional(
                Type.Number({ description: 'The created at of the sender' }),
              ),
            }),
          ),
          channel: Type.Optional(Type.String({ description: 'Channel Type' })),
          assignee: Type.Optional(UserSchema),
          hmac_verified: Type.Optional(
            Type.Boolean({ description: 'Whether the hmac is verified' }),
          ),
        }),
      ),
    }),
  ],
  { ref: 'conversation_show' },
)

export type ConversationShow = Static<typeof ConversationShowSchema>

export const ConversationStatusToggleSchema = Type.Object(
  {
    meta: Type.Optional(Type.Object({})),
    payload: Type.Optional(
      Type.Object({
        success: Type.Optional(Type.Boolean()),
        current_status: Type.Optional(Type.Union([Type.Literal('open'), Type.Literal('resolved')])),
        conversation_id: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'conversation_status_toggle' },
)

export type ConversationStatusToggle = Static<typeof ConversationStatusToggleSchema>

export const ConversationLabelsSchema = Type.Object(
  { payload: Type.Optional(Type.Array(Type.String(), { description: 'Array of labels' })) },
  { ref: 'conversation_labels' },
)

export type ConversationLabels = Static<typeof ConversationLabelsSchema>

export const AccountSummarySchema = Type.Object(
  {
    avg_first_response_time: Type.Optional(Type.String()),
    avg_resolution_time: Type.Optional(Type.String()),
    conversations_count: Type.Optional(Type.Number()),
    incoming_messages_count: Type.Optional(Type.Number()),
    outgoing_messages_count: Type.Optional(Type.Number()),
    resolutions_count: Type.Optional(Type.Number()),
    previous: Type.Optional(
      Type.Object({
        avg_first_response_time: Type.Optional(Type.String()),
        avg_resolution_time: Type.Optional(Type.String()),
        conversations_count: Type.Optional(Type.Number()),
        incoming_messages_count: Type.Optional(Type.Number()),
        outgoing_messages_count: Type.Optional(Type.Number()),
        resolutions_count: Type.Optional(Type.Number()),
      }),
    ),
  },
  { ref: 'account_summary' },
)

export type AccountSummary = Static<typeof AccountSummarySchema>

export const AgentConversationMetricsSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    thumbnail: Type.Optional(Type.String()),
    availability: Type.Optional(Type.String()),
    metric: Type.Optional(
      Type.Object({ open: Type.Optional(Type.Number()), unattended: Type.Optional(Type.Number()) }),
    ),
  },
  { ref: 'agent_conversation_metrics' },
)

export type AgentConversationMetrics = Static<typeof AgentConversationMetricsSchema>

export const ChannelSummarySchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      open: Type.Optional(Type.Number({ description: 'Number of open conversations' })),
      resolved: Type.Optional(Type.Number({ description: 'Number of resolved conversations' })),
      pending: Type.Optional(Type.Number({ description: 'Number of pending conversations' })),
      snoozed: Type.Optional(Type.Number({ description: 'Number of snoozed conversations' })),
      total: Type.Optional(Type.Number({ description: 'Total number of conversations' })),
    },
    {
      description:
        'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
    },
  ),
  {
    ref: 'channel_summary',
    description:
      'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
    examples: [
      {
        'Channel::WebWidget': { open: 10, resolved: 20, pending: 5, snoozed: 2, total: 37 },
        'Channel::Api': { open: 5, resolved: 15, pending: 3, snoozed: 1, total: 24 },
      },
    ],
  },
)

export type ChannelSummary = Static<typeof ChannelSummarySchema>

export const FirstResponseTimeDistributionSchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      '0-1h': Type.Optional(
        Type.Number({
          description: 'Number of conversations with first response time less than 1 hour',
        }),
      ),
      '1-4h': Type.Optional(
        Type.Number({
          description: 'Number of conversations with first response time between 1-4 hours',
        }),
      ),
      '4-8h': Type.Optional(
        Type.Number({
          description: 'Number of conversations with first response time between 4-8 hours',
        }),
      ),
      '8-24h': Type.Optional(
        Type.Number({
          description: 'Number of conversations with first response time between 8-24 hours',
        }),
      ),
      '24h+': Type.Optional(
        Type.Number({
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
    ref: 'first_response_time_distribution',
    description:
      'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
    examples: [
      {
        'Channel::WebWidget': { '0-1h': 150, '1-4h': 80, '4-8h': 45, '8-24h': 30, '24h+': 15 },
        'Channel::Api': { '0-1h': 75, '1-4h': 40, '4-8h': 20, '8-24h': 10, '24h+': 5 },
      },
    ],
  },
)

export type FirstResponseTimeDistribution = Static<typeof FirstResponseTimeDistributionSchema>

export const InboxLabelMatrixSchema = Type.Object(
  {
    inboxes: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Number({ description: 'The inbox ID' })),
          name: Type.Optional(Type.String({ description: 'The inbox name' })),
        }),
        { description: 'List of inboxes included in the report' },
      ),
    ),
    labels: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Number({ description: 'The label ID' })),
          title: Type.Optional(Type.String({ description: 'The label title' })),
        }),
        { description: 'List of labels included in the report' },
      ),
    ),
    matrix: Type.Optional(
      Type.Array(Type.Array(Type.Number()), {
        description:
          '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
      }),
    ),
  },
  {
    ref: 'inbox_label_matrix',
    description:
      'Inbox-label matrix report showing the count of conversations for each inbox-label combination.',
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
  },
)

export type InboxLabelMatrix = Static<typeof InboxLabelMatrixSchema>

export const OutgoingMessagesCountSchema = Type.Array(
  Type.Object({
    id: Type.Optional(
      Type.Number({ description: 'The ID of the grouped entity (agent, team, inbox, or label).' }),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the grouped entity.' })),
    outgoing_messages_count: Type.Optional(
      Type.Number({
        description:
          'The total number of outgoing messages for this entity in the given time range.',
      }),
    ),
  }),
  {
    ref: 'outgoing_messages_count',
    description: 'Outgoing messages count report grouped by entity (agent, team, inbox, or label).',
    examples: [
      [
        { id: 1, name: 'Agent One', outgoing_messages_count: 42 },
        { id: 2, name: 'Agent Two', outgoing_messages_count: 18 },
      ],
    ],
  },
)

export type OutgoingMessagesCount = Static<typeof OutgoingMessagesCountSchema>

export const InboxSummarySchema = Type.Array(
  Type.Object({
    id: Type.Optional(Type.Number({ description: 'The inbox ID' })),
    conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations created in the inbox during the date range',
      }),
    ),
    resolved_conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations resolved in the inbox during the date range',
      }),
    ),
    avg_resolution_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_first_response_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_reply_time: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
  }),
  {
    ref: 'inbox_summary',
    description: 'Inbox summary report containing conversation statistics grouped by inbox.',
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
  },
)

export type InboxSummary = Static<typeof InboxSummarySchema>

export const AgentSummarySchema = Type.Array(
  Type.Object({
    id: Type.Optional(Type.Number({ description: 'The agent (user) ID' })),
    conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations assigned to the agent during the date range',
      }),
    ),
    resolved_conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations resolved by the agent during the date range',
      }),
    ),
    avg_resolution_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_first_response_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_reply_time: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
  }),
  {
    ref: 'agent_summary',
    description: 'Agent summary report containing conversation statistics grouped by agent.',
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
  },
)

export type AgentSummary = Static<typeof AgentSummarySchema>

export const TeamSummarySchema = Type.Array(
  Type.Object({
    id: Type.Optional(Type.Number({ description: 'The team ID' })),
    conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations assigned to the team during the date range',
      }),
    ),
    resolved_conversations_count: Type.Optional(
      Type.Number({
        description: 'Number of conversations resolved by the team during the date range',
      }),
    ),
    avg_resolution_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_first_response_time: Type.Optional(
      Type.Union([
        Type.Number({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
    avg_reply_time: Type.Optional(
      Type.Union([
        Type.Number({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        }),
        Type.Null(),
      ]),
    ),
  }),
  {
    ref: 'team_summary',
    description: 'Team summary report containing conversation statistics grouped by team.',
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
  },
)

export type TeamSummary = Static<typeof TeamSummarySchema>

export const ContactDetailSchema = Type.Object(
  {
    additional_attributes: Type.Optional(
      Type.Object(
        {
          city: Type.Optional(Type.String({ description: 'City of the contact' })),
          country: Type.Optional(Type.String({ description: 'Country of the contact' })),
          country_code: Type.Optional(
            Type.Union([Type.String({ description: 'Country code of the contact' }), Type.Null()]),
          ),
          created_at_ip: Type.Optional(
            Type.String({ description: 'IP address when the contact was created' }),
          ),
        },
        { description: 'The object containing additional attributes related to the contact' },
      ),
    ),
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'The custom attributes of the contact' }),
    ),
    email: Type.Optional(Type.String({ description: 'The email address of the contact' })),
    id: Type.Optional(Type.Integer({ description: 'The ID of the contact' })),
    identifier: Type.Optional(
      Type.Union([Type.String({ description: 'The identifier of the contact' }), Type.Null()]),
    ),
    name: Type.Optional(Type.String({ description: 'The name of the contact' })),
    phone_number: Type.Optional(
      Type.Union([Type.String({ description: 'The phone number of the contact' }), Type.Null()]),
    ),
    thumbnail: Type.Optional(Type.String({ description: 'The thumbnail of the contact' })),
    blocked: Type.Optional(Type.Boolean({ description: 'Whether the contact is blocked' })),
    type: Type.Optional(Type.Literal('contact', { description: 'The type of entity' })),
  },
  { ref: 'contact_detail' },
)

export type ContactDetail = Static<typeof ContactDetailSchema>

export const MessageDetailedSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'The ID of the message' })),
    content: Type.Optional(Type.String({ description: 'The text content of the message' })),
    inbox_id: Type.Optional(Type.Number({ description: 'The ID of the inbox' })),
    conversation_id: Type.Optional(Type.Number({ description: 'The ID of the conversation' })),
    message_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description: 'The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)',
      }),
    ),
    content_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('text'),
          Type.Literal('input_text'),
          Type.Literal('input_textarea'),
          Type.Literal('input_email'),
          Type.Literal('input_select'),
          Type.Literal('cards'),
          Type.Literal('form'),
          Type.Literal('article'),
          Type.Literal('incoming_email'),
          Type.Literal('input_csat'),
          Type.Literal('integrations'),
          Type.Literal('sticker'),
          Type.Literal('voice_call'),
        ],
        { description: 'The type of the message content' },
      ),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('sent'),
          Type.Literal('delivered'),
          Type.Literal('read'),
          Type.Literal('failed'),
        ],
        { description: 'The status of the message' },
      ),
    ),
    content_attributes: Type.Optional(
      Type.Object(
        {
          in_reply_to: Type.Optional(
            Type.Union([
              Type.String({ description: 'ID of the message this is replying to' }),
              Type.Null(),
            ]),
          ),
        },
        { description: 'The content attributes for each content_type' },
      ),
    ),
    echo_id: Type.Optional(
      Type.Union([
        Type.String({ description: 'The echo ID of the message, used for deduplication' }),
        Type.Null(),
      ]),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'The timestamp when message was created' }),
    ),
    private: Type.Optional(
      Type.Boolean({ description: 'The flag which shows whether the message is private or not' }),
    ),
    source_id: Type.Optional(
      Type.Union([Type.String({ description: 'The source ID of the message' }), Type.Null()]),
    ),
    sender: Type.Optional(ContactDetailSchema),
    attachments: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.Number({ description: 'The ID of the attachment' })),
          message_id: Type.Optional(Type.Number({ description: 'The ID of the message' })),
          file_type: Type.Optional(
            Type.Union(
              [
                Type.Literal('image'),
                Type.Literal('video'),
                Type.Literal('audio'),
                Type.Literal('file'),
                Type.Literal('location'),
                Type.Literal('fallback'),
                Type.Literal('share'),
                Type.Literal('story_mention'),
                Type.Literal('contact'),
                Type.Literal('ig_reel'),
              ],
              { description: 'The type of the attached file' },
            ),
          ),
          account_id: Type.Optional(Type.Number({ description: 'The ID of the account' })),
          data_url: Type.Optional(Type.String({ description: 'The URL of the attached file' })),
          thumb_url: Type.Optional(
            Type.String({ description: 'The thumbnail URL of the attached file' }),
          ),
          file_size: Type.Optional(
            Type.Number({ description: 'The size of the attached file in bytes' }),
          ),
        }),
        { description: 'The list of attachments associated with the message' },
      ),
    ),
  },
  { ref: 'message_detailed' },
)

export type MessageDetailed = Static<typeof MessageDetailedSchema>

export const ConversationMetaSchema = Type.Object(
  {
    labels: Type.Optional(
      Type.Array(Type.String(), { description: 'Labels associated with the conversation' }),
    ),
    additional_attributes: Type.Optional(
      Type.Object(
        {
          browser: Type.Optional(
            Type.Object({
              device_name: Type.Optional(Type.String({ description: 'Name of the device' })),
              browser_name: Type.Optional(Type.String({ description: 'Name of the browser' })),
              platform_name: Type.Optional(Type.String({ description: 'Name of the platform' })),
              browser_version: Type.Optional(
                Type.String({ description: 'Version of the browser' }),
              ),
              platform_version: Type.Optional(
                Type.String({ description: 'Version of the platform' }),
              ),
            }),
          ),
          referer: Type.Optional(Type.String({ description: 'Referrer URL' })),
          initiated_at: Type.Optional(
            Type.Object({
              timestamp: Type.Optional(
                Type.String({ description: 'Timestamp when the conversation was initiated' }),
              ),
            }),
          ),
          browser_language: Type.Optional(Type.String({ description: 'Browser language setting' })),
          conversation_language: Type.Optional(
            Type.String({ description: 'Conversation language' }),
          ),
        },
        { description: 'Additional attributes of the conversation' },
      ),
    ),
    contact: Type.Optional(ContactDetailSchema),
    assignee: Type.Optional(Type.Union([AgentSchema, Type.Null()])),
    agent_last_seen_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the agent last saw the conversation' }),
        Type.Null(),
      ]),
    ),
    assignee_last_seen_at: Type.Optional(
      Type.Union([
        Type.String({ description: 'Timestamp when the assignee last saw the conversation' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'conversation_meta' },
)

export type ConversationMeta = Static<typeof ConversationMetaSchema>

export const ConversationMessagesSchema = Type.Object(
  {
    meta: Type.Optional(ConversationMetaSchema),
    payload: Type.Optional(
      Type.Array(MessageDetailedSchema, { description: 'List of messages in the conversation' }),
    ),
  },
  { ref: 'conversation_messages' },
)

export type ConversationMessages = Static<typeof ConversationMessagesSchema>

export const ContactMetaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Total number of contacts' })),
    current_page: Type.Optional(Type.String({ description: 'Current page number' })),
  },
  { ref: 'contact_meta' },
)

export type ContactMeta = Static<typeof ContactMetaSchema>

export const ContactInboxSchema = Type.Object(
  {
    source_id: Type.Optional(
      Type.String({ description: 'Source identifier for the contact inbox' }),
    ),
    inbox: Type.Optional(
      Type.Object({
        id: Type.Optional(Type.Integer({ description: 'ID of the inbox' })),
        avatar_url: Type.Optional(Type.String({ description: 'URL for the inbox avatar' })),
        channel_id: Type.Optional(Type.Integer({ description: 'ID of the channel' })),
        name: Type.Optional(Type.String({ description: 'Name of the inbox' })),
        channel_type: Type.Optional(Type.String({ description: 'Type of channel' })),
        provider: Type.Optional(
          Type.Union([Type.String({ description: 'Provider of the inbox' }), Type.Null()]),
        ),
      }),
    ),
  },
  { ref: 'contact_inbox' },
)

export type ContactInbox = Static<typeof ContactInboxSchema>

export const ContactListItemSchema = Type.Object(
  {
    additional_attributes: Type.Optional(
      Type.Object(
        {
          city: Type.Optional(Type.String({ description: 'City of the contact' })),
          country: Type.Optional(Type.String({ description: 'Country of the contact' })),
          country_code: Type.Optional(
            Type.Union([Type.String({ description: 'Country code of the contact' }), Type.Null()]),
          ),
          created_at_ip: Type.Optional(
            Type.String({ description: 'IP address when the contact was created' }),
          ),
        },
        { description: 'The object containing additional attributes related to the contact' },
      ),
    ),
    availability_status: Type.Optional(
      Type.Union([Type.Literal('online'), Type.Literal('offline')], {
        description: 'Availability status of the contact',
      }),
    ),
    email: Type.Optional(
      Type.Union([Type.String({ description: 'The email address of the contact' }), Type.Null()]),
    ),
    id: Type.Optional(Type.Integer({ description: 'The ID of the contact' })),
    name: Type.Optional(Type.String({ description: 'The name of the contact' })),
    phone_number: Type.Optional(
      Type.Union([Type.String({ description: 'The phone number of the contact' }), Type.Null()]),
    ),
    blocked: Type.Optional(Type.Boolean({ description: 'Whether the contact is blocked' })),
    identifier: Type.Optional(
      Type.Union([Type.String({ description: 'The identifier of the contact' }), Type.Null()]),
    ),
    thumbnail: Type.Optional(Type.String({ description: 'The thumbnail of the contact' })),
    custom_attributes: Type.Optional(
      Type.Object({}, { description: 'The custom attributes of the contact' }),
    ),
    last_activity_at: Type.Optional(
      Type.Union([Type.Integer({ description: 'Timestamp of last activity' }), Type.Null()]),
    ),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp when contact was created' })),
    contact_inboxes: Type.Optional(
      Type.Array(ContactInboxSchema, {
        description: 'List of inboxes associated with this contact',
      }),
    ),
  },
  { ref: 'contact_list_item' },
)

export type ContactListItem = Static<typeof ContactListItemSchema>

export const ContactsListResponseSchema = Type.Object(
  {
    meta: Type.Optional(ContactMetaSchema),
    payload: Type.Optional(Type.Array(ContactListItemSchema, { description: 'List of contacts' })),
  },
  { ref: 'contacts_list_response' },
)

export type ContactsListResponse = Static<typeof ContactsListResponseSchema>

export const ContactShowResponseSchema = Type.Object(
  { payload: Type.Optional(ContactListItemSchema) },
  { ref: 'contact_show_response' },
)

export type ContactShowResponse = Static<typeof ContactShowResponseSchema>

export const ContactConversationMessageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'ID of the message' })),
    content: Type.Optional(Type.String({ description: 'Content of the message' })),
    account_id: Type.Optional(Type.Integer({ description: 'ID of the account' })),
    inbox_id: Type.Optional(Type.Integer({ description: 'ID of the inbox' })),
    conversation_id: Type.Optional(Type.Integer({ description: 'ID of the conversation' })),
    message_type: Type.Optional(Type.Integer({ description: 'Type of the message' })),
    created_at: Type.Optional(Type.Integer({ description: 'Timestamp when message was created' })),
    updated_at: Type.Optional(
      Type.String({ description: 'Formatted datetime when message was updated' }),
    ),
    private: Type.Optional(Type.Boolean({ description: 'Whether the message is private' })),
    status: Type.Optional(Type.String({ description: 'Status of the message' })),
    source_id: Type.Optional(
      Type.Union([Type.String({ description: 'Source ID of the message' }), Type.Null()]),
    ),
    content_type: Type.Optional(Type.String({ description: 'Type of the content' })),
    content_attributes: Type.Optional(
      Type.Object({}, { description: 'Attributes of the content' }),
    ),
    sender_type: Type.Optional(
      Type.Union([Type.String({ description: 'Type of the sender' }), Type.Null()]),
    ),
    sender_id: Type.Optional(
      Type.Union([Type.Integer({ description: 'ID of the sender' }), Type.Null()]),
    ),
    external_source_ids: Type.Optional(Type.Object({}, { description: 'External source IDs' })),
    additional_attributes: Type.Optional(
      Type.Object({}, { description: 'Additional attributes of the message' }),
    ),
    processed_message_content: Type.Optional(
      Type.Union([Type.String({ description: 'Processed message content' }), Type.Null()]),
    ),
    sentiment: Type.Optional(Type.Object({}, { description: 'Sentiment analysis of the message' })),
    conversation: Type.Optional(
      Type.Object(
        {
          assignee_id: Type.Optional(
            Type.Union([Type.Integer({ description: 'ID of the assignee' }), Type.Null()]),
          ),
          unread_count: Type.Optional(Type.Integer({ description: 'Count of unread messages' })),
          last_activity_at: Type.Optional(
            Type.Integer({ description: 'Timestamp of last activity' }),
          ),
          contact_inbox: Type.Optional(
            Type.Object(
              {
                source_id: Type.Optional(
                  Type.String({ description: 'Source ID of the contact inbox' }),
                ),
              },
              { description: 'Contact inbox details' },
            ),
          ),
        },
        { description: 'Conversation details' },
      ),
    ),
    sender: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.Integer({ description: 'ID of the sender' })),
          name: Type.Optional(Type.String({ description: 'Name of the sender' })),
          available_name: Type.Optional(
            Type.String({ description: 'Available name of the sender' }),
          ),
          avatar_url: Type.Optional(Type.String({ description: "URL of the sender's avatar" })),
          type: Type.Optional(Type.String({ description: 'Type of the sender' })),
          availability_status: Type.Optional(
            Type.String({ description: 'Availability status of the sender' }),
          ),
          thumbnail: Type.Optional(Type.String({ description: 'Thumbnail URL of the sender' })),
        },
        { description: 'Details of the sender' },
      ),
    ),
  },
  { ref: 'contact_conversation_message' },
)

export type ContactConversationMessage = Static<typeof ContactConversationMessageSchema>

export const ContactConversationsResponseSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Array(
        Type.Intersect([
          ConversationSchema,
          Type.Object({
            meta: Type.Optional(
              Type.Object({
                sender: Type.Optional(
                  Type.Object({
                    additional_attributes: Type.Optional(
                      Type.Object({}, { description: 'The additional attributes of the sender' }),
                    ),
                    availability_status: Type.Optional(
                      Type.String({ description: 'The availability status of the sender' }),
                    ),
                    email: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The email of the sender' }),
                        Type.Null(),
                      ]),
                    ),
                    id: Type.Optional(Type.Number({ description: 'ID fo the sender' })),
                    name: Type.Optional(Type.String({ description: 'The name of the sender' })),
                    phone_number: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The phone number of the sender' }),
                        Type.Null(),
                      ]),
                    ),
                    blocked: Type.Optional(
                      Type.Boolean({ description: 'Whether the sender is blocked' }),
                    ),
                    identifier: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The identifier of the sender' }),
                        Type.Null(),
                      ]),
                    ),
                    thumbnail: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Avatar URL of the contact' }),
                        Type.Null(),
                      ]),
                    ),
                    custom_attributes: Type.Optional(
                      Type.Object({}, { description: 'The custom attributes of the sender' }),
                    ),
                    last_activity_at: Type.Optional(
                      Type.Number({ description: 'The last activity at of the sender' }),
                    ),
                    created_at: Type.Optional(
                      Type.Number({ description: 'The created at of the sender' }),
                    ),
                  }),
                ),
                channel: Type.Optional(Type.String({ description: 'Channel Type' })),
                assignee: Type.Optional(UserSchema),
                hmac_verified: Type.Optional(
                  Type.Boolean({ description: 'Whether the hmac is verified' }),
                ),
              }),
            ),
          }),
        ]),
        { description: 'List of conversations for the contact' },
      ),
    ),
  },
  { ref: 'contact_conversations_response' },
)

export type ContactConversationsResponse = Static<typeof ContactConversationsResponseSchema>

export const ContactableInboxesResponseSchema = Type.Object(
  {
    payload: Type.Optional(
      Type.Array(ContactInboxSchema, {
        description: 'List of contactable inboxes for the contact',
      }),
    ),
  },
  { ref: 'contactable_inboxes_response' },
)

export type ContactableInboxesResponse = Static<typeof ContactableInboxesResponseSchema>

export const ReportingEventSchema = Type.Object(
  {
    id: Type.Optional(Type.Number({ description: 'ID of the reporting event' })),
    name: Type.Optional(
      Type.String({
        description: 'Name of the event (e.g., first_response, resolution, reply_time)',
      }),
    ),
    value: Type.Optional(Type.Number({ description: 'Value of the metric in seconds' })),
    value_in_business_hours: Type.Optional(
      Type.Number({
        description: 'Value of the metric in seconds, calculated only for business hours',
      }),
    ),
    event_start_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp when the event started' }),
    ),
    event_end_time: Type.Optional(
      Type.String({ format: 'date-time', description: 'The timestamp when the event ended' }),
    ),
    account_id: Type.Optional(Type.Number({ description: 'ID of the account' })),
    conversation_id: Type.Optional(
      Type.Union([Type.Number({ description: 'ID of the conversation' }), Type.Null()]),
    ),
    inbox_id: Type.Optional(
      Type.Union([Type.Number({ description: 'ID of the inbox' }), Type.Null()]),
    ),
    user_id: Type.Optional(
      Type.Union([Type.Number({ description: 'ID of the user/agent' }), Type.Null()]),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the reporting event was created',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The timestamp when the reporting event was last updated',
      }),
    ),
  },
  { ref: 'reporting_event' },
)

export type ReportingEvent = Static<typeof ReportingEventSchema>

export const ReportingEventMetaSchema = Type.Object(
  {
    count: Type.Optional(Type.Integer({ description: 'Total number of reporting events' })),
    current_page: Type.Optional(Type.Integer({ description: 'Current page number' })),
    total_pages: Type.Optional(Type.Integer({ description: 'Total number of pages' })),
  },
  { ref: 'reporting_event_meta' },
)

export type ReportingEventMeta = Static<typeof ReportingEventMetaSchema>

export const ReportingEventsListResponseSchema = Type.Object(
  {
    meta: Type.Optional(ReportingEventMetaSchema),
    payload: Type.Optional(
      Type.Array(ReportingEventSchema, { description: 'List of reporting events' }),
    ),
  },
  { ref: 'reporting_events_list_response' },
)

export type ReportingEventsListResponse = Static<typeof ReportingEventsListResponseSchema>

export const CampaignSchema = Type.Object(
  {
    id: Type.Optional(
      Type.Integer({
        description: 'Account-scoped campaign ID. Use this value in campaign API paths.',
      }),
    ),
    title: Type.Optional(Type.String()),
    description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    account_id: Type.Optional(Type.Integer()),
    inbox: Type.Optional(InboxSchema),
    sender: Type.Optional(
      Type.Any({ description: 'Sender details, or an empty object when no sender is assigned.' }),
    ),
    message: Type.Optional(Type.String()),
    template_params: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
    campaign_status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('processing'), Type.Literal('completed')]),
    ),
    campaign_type: Type.Optional(
      Type.Union([Type.Literal('ongoing'), Type.Literal('one_off')], {
        description:
          'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
      }),
    ),
    enabled: Type.Optional(Type.Boolean()),
    scheduled_at: Type.Optional(
      Type.Integer({
        description: 'Scheduled time in Unix seconds. Only present for one-off campaigns.',
      }),
    ),
    started_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Start time in Unix seconds. Only present for one-off campaigns.',
        }),
        Type.Null(),
      ]),
    ),
    completed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Completion time in Unix seconds. Only present for one-off campaigns.',
        }),
        Type.Null(),
      ]),
    ),
    audience: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Object({ type: Type.Optional(Type.String()), id: Type.Optional(Type.Integer()) }),
          { description: 'Audience for a one-off campaign. Only present for one-off campaigns.' },
        ),
        Type.Null(),
      ]),
    ),
    trigger_rules: Type.Optional(Type.Any()),
    trigger_only_during_business_hours: Type.Optional(Type.Boolean()),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    updated_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'campaign' },
)

export type Campaign = Static<typeof CampaignSchema>

export const CampaignWhatsappTemplateParamsSchema = Type.Object(
  {
    name: Type.String({
      minLength: 1,
      description: "Name of the approved template in the selected inbox's message_templates.",
    }),
    language: Type.String({
      minLength: 1,
      description: 'Language code matching that template in the selected inbox.',
      examples: ['en'],
    }),
    namespace: Type.Optional(
      Type.String({ description: 'Template namespace, when present in the selected template.' }),
    ),
    category: Type.Optional(Type.String({ description: 'Category of the selected template.' })),
    processed_params: Type.Optional(
      Type.Object(
        {
          body: Type.Optional(Type.Record(Type.String(), Type.String())),
          header: Type.Optional(
            Type.Any({
              description:
                'Text parameter values or media_url, media_type, and optional media_name for a media header.',
            }),
          ),
          footer: Type.Optional(Type.Record(Type.String(), Type.String())),
          buttons: Type.Optional(Type.Array(Type.Any())),
        },
        {
          description:
            "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
          examples: [{ body: { '1': '{{ contact.name }}' } }],
        },
      ),
    ),
  },
  { ref: 'campaign_whatsapp_template_params' },
)

export type CampaignWhatsappTemplateParams = Static<typeof CampaignWhatsappTemplateParamsSchema>

export const CampaignFieldsSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Campaign title.' })),
    description: Type.Optional(
      Type.Union([
        Type.String({ description: 'Internal description of the campaign.' }),
        Type.Null(),
      ]),
    ),
    inbox_id: Type.Optional(
      Type.Integer({
        description:
          'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
      }),
    ),
    sender_id: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'ID of a user in this account to use as the campaign sender.',
        }),
        Type.Null(),
      ]),
    ),
    message: Type.Optional(Type.String({ description: 'Campaign message content.' })),
    enabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
      }),
    ),
    scheduled_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
        examples: ['2027-01-15T10:00:00Z'],
      }),
    ),
    audience: Type.Optional(
      Type.Array(
        Type.Object({
          type: Type.Literal('Label'),
          id: Type.Integer({ description: 'ID of a label in this account.' }),
        }),
        {
          minItems: 1,
          description:
            'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
        },
      ),
    ),
    trigger_rules: Type.Optional(
      Type.Any({
        description:
          'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
        examples: [{ url: 'https://example.com/pricing', time_on_page: 10 }],
      }),
    ),
    trigger_only_during_business_hours: Type.Optional(
      Type.Boolean({
        description: 'Restrict an ongoing website campaign to inbox business hours.',
      }),
    ),
    template_params: Type.Optional(CampaignWhatsappTemplateParamsSchema),
  },
  { ref: 'campaign_fields' },
)

export type CampaignFields = Static<typeof CampaignFieldsSchema>

export const CampaignCreatePayloadSchema = Type.Object(
  {
    campaign: Type.Intersect(
      [
        CampaignFieldsSchema,
        Type.Object({}, { required: ['title', 'inbox_id', 'message'] }),
        Type.Union([
          Type.Object(
            { trigger_rules: Type.Object({ url: Type.String({ format: 'uri' }) }) },
            {
              description:
                'For a Website inbox, supply URL trigger rules. An audience is not required.',
            },
          ),
          Type.Object(
            {},
            {
              required: ['audience'],
              description: 'For an SMS or Twilio SMS inbox, supply at least one audience label.',
            },
          ),
          Type.Object(
            {},
            {
              required: ['audience', 'template_params'],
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
  },
  { ref: 'campaign_create_payload' },
)

export type CampaignCreatePayload = Static<typeof CampaignCreatePayloadSchema>

export const CampaignUpdatePayloadSchema = Type.Object(
  { campaign: CampaignFieldsSchema },
  { ref: 'campaign_update_payload' },
)

export type CampaignUpdatePayload = Static<typeof CampaignUpdatePayloadSchema>

export const AccountIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const AgentBotIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const TeamIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const InboxIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const HookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SourceIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ContactSortParamParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('name'),
      Type.Literal('email'),
      Type.Literal('phone_number'),
      Type.Literal('last_activity_at'),
      Type.Literal('-name'),
      Type.Literal('-email'),
      Type.Literal('-phone_number'),
      Type.Literal('-last_activity_at'),
    ]),
  ),
)
export const ConversationSortParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Type.Union(
        [
          Type.Literal('last_activity_at_asc'),
          Type.Literal('last_activity_at_desc'),
          Type.Literal('last_message_at_desc'),
          Type.Literal('last_message_at_asc'),
          Type.Literal('created_at_asc'),
          Type.Literal('created_at_desc'),
          Type.Literal('priority_asc'),
          Type.Literal('priority_desc'),
          Type.Literal('waiting_since_asc'),
          Type.Literal('waiting_since_desc'),
          Type.Literal('priority_desc_created_at_asc'),
          Type.Literal('unread'),
        ],
        { default: 'last_activity_at_desc' },
      ),
    ),
  ),
)
export const ConversationIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ConversationUuidParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CustomFilterIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const WebhookIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const MessageIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PlatformUserIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ReportTypeParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('account'),
      Type.Literal('agent'),
      Type.Literal('inbox'),
      Type.Literal('label'),
      Type.Literal('team'),
    ]),
  ),
)
export const ReportMetricParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([
      Type.Literal('conversations_count'),
      Type.Literal('incoming_messages_count'),
      Type.Literal('outgoing_messages_count'),
      Type.Literal('avg_first_response_time'),
      Type.Literal('avg_resolution_time'),
      Type.Literal('resolutions_count'),
    ]),
  ),
)
export const PublicInboxIdentifierParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PublicContactIdentifierParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PublicIdentifierHashParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PortalSlugParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
