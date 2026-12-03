import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RequestErrorSchema = z.object({
  field: z.string().exactOptional(),
  message: z.string().exactOptional(),
  code: z.string().exactOptional(),
})

export type RequestError = z.infer<typeof RequestErrorSchema>

export const BadRequestErrorSchema = z.object({
  description: z.string().exactOptional(),
  errors: z.array(RequestErrorSchema).exactOptional(),
})

export type BadRequestError = z.infer<typeof BadRequestErrorSchema>

export const GenericIdSchema = z.object({ id: z.number().exactOptional() })

export type GenericId = z.infer<typeof GenericIdSchema>

export const CannedResponseSchema = z.object({
  id: z.int().meta({ description: 'ID of the canned response' }).exactOptional(),
  account_id: z.int().meta({ description: 'Account Id' }).exactOptional(),
  short_code: z
    .string()
    .meta({ description: 'Short Code for quick access of the canned response' })
    .exactOptional(),
  content: z.string().meta({ description: 'Message content for canned response' }).exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time when the canned response was created' })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'The date and time when the canned response was updated' })
    .exactOptional(),
})

export type CannedResponse = z.infer<typeof CannedResponseSchema>

export const CustomAttributeSchema = z.object({
  id: z.int().meta({ description: 'Identifier' }).exactOptional(),
  attribute_display_name: z
    .string()
    .meta({ description: 'Attribute display name' })
    .exactOptional(),
  attribute_display_type: z
    .string()
    .meta({
      description:
        'Attribute display type (text, number, currency, percent, link, date, list, checkbox)',
    })
    .exactOptional(),
  attribute_description: z.string().meta({ description: 'Attribute description' }).exactOptional(),
  attribute_key: z.string().meta({ description: 'Attribute unique key value' }).exactOptional(),
  regex_pattern: z.string().meta({ description: 'Regex pattern' }).exactOptional(),
  regex_cue: z.string().meta({ description: 'Regex cue' }).exactOptional(),
  attribute_values: z.string().meta({ description: 'Attribute values' }).exactOptional(),
  attribute_model: z
    .string()
    .meta({ description: 'Attribute type(conversation_attribute/contact_attribute)' })
    .exactOptional(),
  default_value: z.string().meta({ description: 'Attribute default value' }).exactOptional(),
  created_at: z
    .string()
    .meta({ description: 'The date and time when the custom attribute was created' })
    .exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'The date and time when the custom attribute was updated' })
    .exactOptional(),
})

export type CustomAttribute = z.infer<typeof CustomAttributeSchema>

export const AutomationRuleItemSchema = z.object({
  id: z.int().meta({ description: 'The ID of the automation rule' }).exactOptional(),
  account_id: z.int().meta({ description: 'Account Id' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'The name of the rule', examples: ['Add label on message create event'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'Description to give more context about the rule',
      examples: [
        'Add label support and sales on message create event if incoming message content contains text help',
      ],
    })
    .exactOptional(),
  event_name: z
    .enum(['conversation_created', 'conversation_updated', 'message_created'])
    .meta({
      description:
        'Automation Rule event, on which we call the actions(conversation_created, conversation_updated, message_created)',
      examples: ['message_created'],
    })
    .exactOptional(),
  conditions: z
    .array(
      z
        .object({
          values: z.array(z.string()).exactOptional(),
          attribute_key: z.string().exactOptional(),
          query_operator: z.string().exactOptional(),
          filter_operator: z.string().exactOptional(),
        })
        .meta({
          examples: [
            {
              attribute_key: 'content',
              filter_operator: 'contains',
              values: ['help'],
              query_operator: 'and',
            },
          ],
        }),
    )
    .meta({ description: 'Array of conditions on which conversation/message filter would work' })
    .exactOptional(),
  actions: z
    .array(
      z
        .object({
          action_name: z.string().exactOptional(),
          action_params: z.array(z.string()).exactOptional(),
        })
        .meta({ examples: [{ action_name: 'add_label', action_params: ['support', 'sales'] }] }),
    )
    .meta({ description: 'Array of actions which we perform when condition matches' })
    .exactOptional(),
  created_on: z
    .int()
    .meta({ description: 'The timestamp when the rule was created' })
    .exactOptional(),
  active: z.boolean().meta({ description: 'Enable/disable automation rule' }).exactOptional(),
})

export type AutomationRuleItem = z.infer<typeof AutomationRuleItemSchema>

export const AutomationRuleSchema = z.object({
  payload: z
    .xor([
      z
        .array(AutomationRuleItemSchema)
        .meta({ description: 'Array of automation rules (for listing endpoint)' }),
      AutomationRuleItemSchema.meta({
        description: 'Single automation rule (for show/create/update endpoints)',
      }),
    ])
    .meta({ description: 'Response payload that contains automation rule(s)' })
    .exactOptional(),
})

export type AutomationRule = z.infer<typeof AutomationRuleSchema>

export const PortalConfigSchema = z
  .object({
    allowed_locales: z
      .array(
        z.object({
          code: z.string().meta({ description: 'The language code' }).exactOptional(),
          articles_count: z
            .int()
            .meta({ description: 'Number of articles in this locale' })
            .exactOptional(),
          categories_count: z
            .int()
            .meta({ description: 'Number of categories in this locale' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'List of allowed locales for the portal' })
      .exactOptional(),
  })
  .meta({ description: 'Configuration settings for the portal' })

export type PortalConfig = z.infer<typeof PortalConfigSchema>

export const InboxSchema = z.object({
  id: z.number().meta({ description: 'ID of the inbox' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the inbox' }).exactOptional(),
  website_url: z.string().nullable().meta({ description: 'Website URL' }).exactOptional(),
  page_id: z
    .string()
    .nullable()
    .meta({ description: 'Facebook Page ID associated with the inbox' })
    .exactOptional(),
  instagram_id: z
    .string()
    .nullable()
    .meta({ description: 'Instagram account ID associated with the inbox' })
    .exactOptional(),
  business_id: z
    .string()
    .nullable()
    .meta({ description: 'TikTok business ID associated with the inbox' })
    .exactOptional(),
  provider_name: z
    .string()
    .nullable()
    .meta({ description: 'Provider username or page name associated with the social inbox' })
    .exactOptional(),
  profile_id: z
    .string()
    .nullable()
    .meta({ description: 'X profile ID associated with the inbox' })
    .exactOptional(),
  line_channel_id: z
    .string()
    .nullable()
    .meta({ description: 'LINE channel ID associated with the inbox' })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ description: 'Email address associated with the inbox' })
    .exactOptional(),
  bot_name: z
    .string()
    .nullable()
    .meta({ description: 'Telegram bot name associated with the inbox' })
    .exactOptional(),
  inbox_identifier: z
    .string()
    .nullable()
    .meta({ description: 'Public identifier associated with an API inbox' })
    .exactOptional(),
  channel_type: z.string().meta({ description: 'The type of the inbox' }).exactOptional(),
  avatar_url: z.string().meta({ description: 'The avatar image of the inbox' }).exactOptional(),
  widget_color: z
    .string()
    .nullable()
    .meta({ description: 'Widget Color used for customization of the widget' })
    .exactOptional(),
  website_token: z.string().nullable().meta({ description: 'Website Token' }).exactOptional(),
  enable_auto_assignment: z
    .boolean()
    .meta({ description: 'The flag which shows whether Auto Assignment is enabled or not' })
    .exactOptional(),
  web_widget_script: z
    .string()
    .nullable()
    .meta({ description: 'Script used to load the website widget' })
    .exactOptional(),
  welcome_title: z
    .string()
    .nullable()
    .meta({ description: 'Welcome title to be displayed on the widget' })
    .exactOptional(),
  welcome_tagline: z
    .string()
    .nullable()
    .meta({ description: 'Welcome tagline to be displayed on the widget' })
    .exactOptional(),
  greeting_enabled: z
    .boolean()
    .meta({ description: 'The flag which shows whether greeting is enabled' })
    .exactOptional(),
  greeting_message: z
    .string()
    .nullable()
    .meta({ description: 'A greeting message when the user starts the conversation' })
    .exactOptional(),
  channel_id: z
    .number()
    .meta({ description: 'ID of the channel this inbox belongs to' })
    .exactOptional(),
  working_hours_enabled: z
    .boolean()
    .meta({ description: 'The flag which shows whether working hours feature is enabled' })
    .exactOptional(),
  enable_email_collect: z
    .boolean()
    .meta({ description: 'The flag to enable collecting email from contacts' })
    .exactOptional(),
  csat_survey_enabled: z
    .boolean()
    .meta({ description: 'The flag to enable CSAT survey' })
    .exactOptional(),
  auto_assignment_config: z
    .object({})
    .meta({ description: 'Configuration settings for auto assignment' })
    .exactOptional(),
  out_of_office_message: z
    .string()
    .nullable()
    .meta({ description: 'Message to show when agents are out of office' })
    .exactOptional(),
  working_hours: z
    .array(
      z.object({
        day_of_week: z
          .number()
          .meta({ description: 'Day of the week (0-6, where 0 is Sunday)' })
          .exactOptional(),
        closed_all_day: z
          .boolean()
          .meta({ description: 'Whether the inbox is closed for the entire day' })
          .exactOptional(),
        open_hour: z
          .number()
          .nullable()
          .meta({ description: 'Hour when inbox opens (0-23)' })
          .exactOptional(),
        open_minutes: z
          .number()
          .nullable()
          .meta({ description: 'Minutes of the hour when inbox opens (0-59)' })
          .exactOptional(),
        close_hour: z
          .number()
          .nullable()
          .meta({ description: 'Hour when inbox closes (0-23)' })
          .exactOptional(),
        close_minutes: z
          .number()
          .nullable()
          .meta({ description: 'Minutes of the hour when inbox closes (0-59)' })
          .exactOptional(),
        open_all_day: z
          .boolean()
          .meta({ description: 'Whether the inbox is open for the entire day' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Configuration for working hours of the inbox' })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'Timezone configuration for the inbox' })
    .exactOptional(),
  callback_webhook_url: z
    .string()
    .nullable()
    .meta({ description: 'Webhook URL for callbacks' })
    .exactOptional(),
  allow_messages_after_resolved: z
    .boolean()
    .meta({ description: 'Whether to allow messages after a conversation is resolved' })
    .exactOptional(),
  lock_to_single_conversation: z
    .boolean()
    .meta({ description: 'Whether to lock a contact to a single conversation' })
    .exactOptional(),
  sender_name_type: z
    .string()
    .meta({ description: 'Type of sender name to display (e.g., friendly)' })
    .exactOptional(),
  business_name: z
    .string()
    .nullable()
    .meta({ description: 'Business name associated with the inbox' })
    .exactOptional(),
  branded_email_layout: z
    .string()
    .nullable()
    .meta({
      description:
        'Liquid HTML layout for branded email replies. Available to administrators for Email inbox show/update responses.',
    })
    .exactOptional(),
  hmac_mandatory: z
    .boolean()
    .nullable()
    .meta({ description: 'Whether HMAC verification is mandatory' })
    .exactOptional(),
  selected_feature_flags: z
    .array(z.string())
    .nullable()
    .meta({ description: 'Selected feature flags for the inbox' })
    .exactOptional(),
  reply_time: z.string().nullable().meta({ description: 'Expected reply time' }).exactOptional(),
  messaging_service_sid: z
    .string()
    .nullable()
    .meta({ description: 'Messaging service SID for SMS providers' })
    .exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ description: 'Phone number associated with the inbox' })
    .exactOptional(),
  medium: z
    .string()
    .meta({ description: 'Medium of communication (e.g., sms, email)' })
    .exactOptional(),
  provider: z.string().nullable().meta({ description: 'Provider of the channel' }).exactOptional(),
})

export type Inbox = z.infer<typeof InboxSchema>

export const PortalLogoSchema = z.object({
  id: z.int().meta({ description: 'ID of the logo file' }).exactOptional(),
  portal_id: z.int().meta({ description: 'ID of the portal this logo belongs to' }).exactOptional(),
  file_type: z.string().meta({ description: 'MIME type of the file' }).exactOptional(),
  account_id: z.int().meta({ description: 'ID of the account' }).exactOptional(),
  file_url: z.string().meta({ description: 'URL to access the logo file' }).exactOptional(),
  blob_id: z.int().meta({ description: 'ID of the blob' }).exactOptional(),
  filename: z.string().meta({ description: 'Name of the file' }).exactOptional(),
})

export type PortalLogo = z.infer<typeof PortalLogoSchema>

export const PortalMetaSchema = z.object({
  all_articles_count: z.int().meta({ description: 'Total number of articles' }).exactOptional(),
  archived_articles_count: z
    .int()
    .nullable()
    .meta({ description: 'Number of archived articles' })
    .exactOptional(),
  published_count: z
    .int()
    .nullable()
    .meta({ description: 'Number of published articles' })
    .exactOptional(),
  draft_articles_count: z
    .int()
    .nullable()
    .meta({ description: 'Number of draft articles' })
    .exactOptional(),
  categories_count: z.int().meta({ description: 'Number of categories' }).exactOptional(),
  default_locale: z.string().meta({ description: 'Default locale for the portal' }).exactOptional(),
})

export type PortalMeta = z.infer<typeof PortalMetaSchema>

export const PortalItemSchema = z.object({
  id: z.int().meta({ description: 'The ID of the portal' }).exactOptional(),
  archived: z.boolean().meta({ description: 'Whether the portal is archived' }).exactOptional(),
  color: z.string().meta({ description: 'The color code for the portal' }).exactOptional(),
  config: PortalConfigSchema.exactOptional(),
  custom_domain: z.string().meta({ description: 'Custom domain for the portal' }).exactOptional(),
  header_text: z.string().meta({ description: 'The header text for the portal' }).exactOptional(),
  homepage_link: z.string().meta({ description: 'Homepage link for the portal' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the portal' }).exactOptional(),
  slug: z.string().meta({ description: 'URL slug for the portal' }).exactOptional(),
  page_title: z.string().meta({ description: 'Page title for the portal' }).exactOptional(),
  account_id: z
    .int()
    .meta({ description: 'ID of the account the portal belongs to' })
    .exactOptional(),
  inbox: InboxSchema.exactOptional(),
  logo: PortalLogoSchema.exactOptional(),
  meta: PortalMetaSchema.exactOptional(),
})

export type PortalItem = z.infer<typeof PortalItemSchema>

export const PortalSchema = z.object({ payload: z.array(PortalItemSchema).exactOptional() })

export type Portal = z.infer<typeof PortalSchema>

export const PortalSingleSchema = z.object({ payload: PortalItemSchema.exactOptional() })

export type PortalSingle = z.infer<typeof PortalSingleSchema>

export const CategorySchema = z.object({
  id: z.int().exactOptional(),
  description: z.string().meta({ description: 'The text content.' }).exactOptional(),
  locale: z.string().exactOptional(),
  name: z.string().exactOptional(),
  slug: z.string().exactOptional(),
  position: z.int().exactOptional(),
  portal_id: z.int().exactOptional(),
  account_id: z.int().exactOptional(),
  associated_category_id: z
    .int()
    .meta({
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
    })
    .exactOptional(),
  parent_category_id: z
    .int()
    .meta({
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
    })
    .exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const ArticleSchema = z.object({
  id: z.int().exactOptional(),
  content: z.string().meta({ description: 'The text content.' }).exactOptional(),
  meta: z.object({}).exactOptional(),
  position: z.int().exactOptional(),
  status: z
    .union([z.literal('draft'), z.literal('published'), z.literal('archived')])
    .exactOptional(),
  title: z.string().exactOptional(),
  slug: z.string().exactOptional(),
  views: z.int().exactOptional(),
  portal_id: z.int().exactOptional(),
  account_id: z.int().exactOptional(),
  author_id: z.int().exactOptional(),
  category_id: z.int().exactOptional(),
  folder_id: z.int().exactOptional(),
  associated_article_id: z
    .int()
    .meta({
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
    })
    .exactOptional(),
})

export type Article = z.infer<typeof ArticleSchema>

export const InboxContactSchema = z.object({
  id: z.number().meta({ description: 'ID of the inbox' }).exactOptional(),
  avatar_url: z.string().meta({ description: 'The avatar image of the inbox' }).exactOptional(),
  channel_id: z.number().meta({ description: 'The ID of the channel' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the inbox' }).exactOptional(),
  channel_type: z.string().meta({ description: 'The type of the inbox' }).exactOptional(),
  provider: z.string().meta({ description: 'The provider of the inbox' }).exactOptional(),
})

export type InboxContact = z.infer<typeof InboxContactSchema>

export const ContactInboxesSchema = z.object({
  source_id: z.string().meta({ description: 'Contact Inbox Source Id' }).exactOptional(),
  inbox: InboxContactSchema.exactOptional(),
})

export type ContactInboxes = z.infer<typeof ContactInboxesSchema>

export const ContactSchema = z.object({
  payload: z
    .array(
      z.object({
        additional_attributes: z
          .object({})
          .meta({
            description: 'The object containing additional attributes related to the contact',
          })
          .exactOptional(),
        availability_status: z
          .string()
          .meta({ description: 'The availability status of the contact' })
          .exactOptional(),
        email: z.string().meta({ description: 'The email address of the contact' }).exactOptional(),
        id: z.int().meta({ description: 'The ID of the contact' }).exactOptional(),
        name: z.string().meta({ description: 'The name of the contact' }).exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'The phone number of the contact' })
          .exactOptional(),
        blocked: z
          .boolean()
          .meta({ description: 'Whether the contact is blocked' })
          .exactOptional(),
        identifier: z
          .string()
          .meta({ description: 'The identifier of the contact' })
          .exactOptional(),
        thumbnail: z.string().meta({ description: 'The thumbnail of the contact' }).exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description: 'The custom attributes of the contact',
            examples: [{ attribute_key: 'attribute_value', signed_up_at: 'dd/mm/yyyy' }],
          })
          .exactOptional(),
        last_activity_at: z
          .int()
          .meta({ description: 'The last activity at of the contact' })
          .exactOptional(),
        created_at: z.int().meta({ description: 'The created at of the contact' }).exactOptional(),
        contact_inboxes: z.array(ContactInboxesSchema).exactOptional(),
      }),
    )
    .exactOptional(),
})

export type Contact = z.infer<typeof ContactSchema>

export const MessageSchema = z.object({
  id: z.number().meta({ description: 'The ID of the message' }).exactOptional(),
  content: z.string().meta({ description: 'The text content of the message' }).exactOptional(),
  account_id: z.number().meta({ description: 'The ID of the account' }).exactOptional(),
  inbox_id: z.number().meta({ description: 'The ID of the inbox' }).exactOptional(),
  conversation_id: z.number().meta({ description: 'The ID of the conversation' }).exactOptional(),
  message_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
    .meta({ description: 'The type of the message' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'The time at which message was created' })
    .exactOptional(),
  updated_at: z
    .union([z.int(), z.string()])
    .meta({ description: 'The time at which message was updated' })
    .exactOptional(),
  private: z
    .boolean()
    .meta({ description: 'The flags which shows whether the message is private or not' })
    .exactOptional(),
  status: z
    .enum(['sent', 'delivered', 'read', 'failed'])
    .nullable()
    .meta({ description: 'The status of the message' })
    .exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({ description: 'The source ID of the message' })
    .exactOptional(),
  content_type: z
    .enum([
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
    ])
    .nullable()
    .meta({ description: 'The type of the template message' })
    .exactOptional(),
  content_attributes: z
    .object({})
    .meta({ description: 'The content attributes for each content_type' })
    .exactOptional(),
  sender_type: z
    .enum(['Contact', 'User', 'AgentBot', 'Captain::Assistant'])
    .nullable()
    .meta({ description: 'The type of the sender' })
    .exactOptional(),
  sender_id: z.number().nullable().meta({ description: 'The ID of the sender' }).exactOptional(),
  external_source_ids: z
    .object({})
    .meta({ description: 'The external source IDs of the message' })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({ description: 'The additional attributes of the message' })
    .exactOptional(),
  processed_message_content: z
    .string()
    .nullable()
    .meta({ description: 'The processed message content' })
    .exactOptional(),
  sentiment: z
    .object({})
    .nullable()
    .meta({ description: 'The sentiment of the message' })
    .exactOptional(),
  conversation: z
    .object({})
    .nullable()
    .meta({ description: 'The conversation object' })
    .exactOptional(),
  attachment: z
    .object({})
    .nullable()
    .meta({ description: 'The file object attached to the image' })
    .exactOptional(),
  sender: z.object({}).meta({ description: 'User/Agent/AgentBot object' }).exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const ConversationSchema = z.object({
  id: z.number().meta({ description: 'ID of the conversation' }).exactOptional(),
  messages: z.array(MessageSchema).exactOptional(),
  account_id: z.number().meta({ description: 'Account Id' }).exactOptional(),
  uuid: z.string().meta({ description: 'UUID of the conversation' }).exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description: 'The object containing additional attributes related to the conversation',
    })
    .exactOptional(),
  agent_last_seen_at: z
    .number()
    .meta({ description: 'The last activity at of the agent' })
    .exactOptional(),
  assignee_last_seen_at: z
    .number()
    .meta({ description: 'The last activity at of the assignee' })
    .exactOptional(),
  can_reply: z
    .boolean()
    .meta({ description: 'Whether the conversation can be replied to' })
    .exactOptional(),
  contact_last_seen_at: z
    .number()
    .meta({ description: 'The last activity at of the contact' })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({
      description:
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
    })
    .exactOptional(),
  inbox_id: z.number().meta({ description: 'ID of the inbox' }).exactOptional(),
  labels: z
    .array(z.string())
    .meta({ description: 'The labels of the conversation' })
    .exactOptional(),
  muted: z.boolean().meta({ description: 'Whether the conversation is muted' }).exactOptional(),
  snoozed_until: z
    .number()
    .nullable()
    .meta({ description: 'The time at which the conversation will be unmuted' })
    .exactOptional(),
  status: z
    .enum(['open', 'resolved', 'pending'])
    .meta({ description: 'The status of the conversation' })
    .exactOptional(),
  created_at: z
    .number()
    .meta({ description: 'The time at which conversation was created' })
    .exactOptional(),
  updated_at: z
    .number()
    .meta({ description: 'The time at which conversation was updated' })
    .exactOptional(),
  timestamp: z
    .number()
    .meta({ description: 'The time at which conversation was created' })
    .exactOptional(),
  first_reply_created_at: z
    .number()
    .nullable()
    .meta({ description: 'The time at which the first reply was created' })
    .exactOptional(),
  unread_count: z.number().meta({ description: 'The number of unread messages' }).exactOptional(),
  last_non_activity_message: z
    .xor([MessageSchema, z.null()])
    .meta({ description: 'The last non activity message' })
    .exactOptional(),
  last_message_at: z
    .number()
    .nullable()
    .meta({ description: 'Unix timestamp of the most recent public, non-activity message.' })
    .exactOptional(),
  last_activity_at: z
    .number()
    .meta({ description: 'The last activity at of the conversation' })
    .exactOptional(),
  priority: z
    .string()
    .nullable()
    .meta({ description: 'The priority of the conversation' })
    .exactOptional(),
  waiting_since: z
    .number()
    .nullable()
    .meta({ description: 'The time at which the conversation was waiting' })
    .exactOptional(),
  sla_policy_id: z
    .number()
    .nullable()
    .meta({ description: 'The ID of the SLA policy' })
    .exactOptional(),
  applied_sla: z.object({}).meta({ description: 'The applied SLA' }).exactOptional(),
  sla_events: z.array(z.object({}).meta({ description: 'SLA event objects' })).exactOptional(),
})

export type Conversation = z.infer<typeof ConversationSchema>

export const UserSchema = z.object({
  id: z.number().exactOptional(),
  access_token: z.string().exactOptional(),
  account_id: z.number().exactOptional(),
  available_name: z.string().exactOptional(),
  avatar_url: z.string().exactOptional(),
  confirmed: z.boolean().exactOptional(),
  display_name: z.string().nullable().exactOptional(),
  message_signature: z.string().nullable().exactOptional(),
  email: z.string().exactOptional(),
  hmac_identifier: z.string().exactOptional(),
  inviter_id: z.number().nullable().exactOptional(),
  name: z.string().exactOptional(),
  provider: z.string().exactOptional(),
  pubsub_token: z.string().exactOptional(),
  role: z.enum(['agent', 'administrator']).exactOptional(),
  ui_settings: z.object({}).exactOptional(),
  uid: z.string().exactOptional(),
  type: z.string().nullable().exactOptional(),
  custom_attributes: z
    .object({})
    .meta({
      description:
        'Available for users who are created through platform APIs and has custom attributes associated.',
    })
    .exactOptional(),
  accounts: z
    .array(
      z.object({
        id: z.number().exactOptional(),
        name: z.string().exactOptional(),
        status: z.string().exactOptional(),
        active_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        role: z.enum(['administrator', 'agent']).exactOptional(),
        permissions: z.array(z.string()).exactOptional(),
        availability: z.string().exactOptional(),
        availability_status: z.string().exactOptional(),
        auto_offline: z.boolean().exactOptional(),
        custom_role_id: z.number().nullable().exactOptional(),
        custom_role: z.object({}).nullable().exactOptional(),
      }),
    )
    .exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AgentSchema = z.object({
  id: z.int().exactOptional(),
  account_id: z.int().exactOptional(),
  availability_status: z
    .enum(['online', 'busy', 'offline'])
    .meta({
      description:
        "The effective availability status of the agent, derived from the configured availability, auto-offline setting, and current presence. To update an agent's configured availability, use the availability field in create or update requests.",
      readOnly: true,
    })
    .exactOptional(),
  auto_offline: z
    .boolean()
    .meta({ description: 'Whether the agent is automatically marked offline when they are away.' })
    .exactOptional(),
  confirmed: z
    .boolean()
    .meta({ description: 'Whether the agent has confirmed their email address.' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email of the agent' }).exactOptional(),
  available_name: z
    .string()
    .meta({ description: 'The available name of the agent' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the agent' }).exactOptional(),
  role: z
    .enum(['agent', 'administrator'])
    .meta({ description: 'The role of the agent' })
    .exactOptional(),
  thumbnail: z.string().meta({ description: 'The thumbnail of the agent' }).exactOptional(),
  custom_role_id: z
    .int()
    .nullable()
    .meta({ description: 'The custom role id of the agent' })
    .exactOptional(),
})

export type Agent = z.infer<typeof AgentSchema>

export const BrandedEmailLayoutSchema = z.object({
  branded_email_layout: z
    .string()
    .nullable()
    .meta({
      description: 'Account-scoped Liquid HTML layout for branded email replies.',
      examples: ['<html><body>{{ content_for_layout }}</body></html>'],
    })
    .exactOptional(),
})

export type BrandedEmailLayout = z.infer<typeof BrandedEmailLayoutSchema>

export const AgentBotSchema = z.object({
  id: z.number().meta({ description: 'ID of the agent bot' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the agent bot' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'The description about the agent bot' })
    .exactOptional(),
  thumbnail: z.string().meta({ description: 'The thumbnail of the agent bot' }).exactOptional(),
  outgoing_url: z.string().meta({ description: 'The webhook URL for the bot' }).exactOptional(),
  bot_type: z.string().meta({ description: 'The type of the bot' }).exactOptional(),
  bot_config: z.object({}).meta({ description: 'The configuration of the bot' }).exactOptional(),
  account_id: z
    .number()
    .meta({ description: "Account ID if it's an account specific bot" })
    .exactOptional(),
  access_token: z.string().meta({ description: 'The access token for the bot' }).exactOptional(),
  system_bot: z.boolean().meta({ description: 'Whether the bot is a system bot' }).exactOptional(),
})

export type AgentBot = z.infer<typeof AgentBotSchema>

export const ContactableInboxesSchema = z.object({
  source_id: z.string().meta({ description: 'Contact Inbox Source Id' }).exactOptional(),
  inbox: InboxSchema.exactOptional(),
})

export type ContactableInboxes = z.infer<typeof ContactableInboxesSchema>

export const CustomFilterSchema = z.object({
  id: z.number().meta({ description: 'The ID of the custom filter' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the custom filter' }).exactOptional(),
  type: z
    .enum(['conversation', 'contact', 'report'])
    .meta({ description: 'The description about the custom filter' })
    .exactOptional(),
  query: z
    .object({})
    .meta({ description: 'A query that needs to be saved as a custom filter' })
    .exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time at which the custom filter was created' })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The time at which the custom filter was updated' })
    .exactOptional(),
})

export type CustomFilter = z.infer<typeof CustomFilterSchema>

export const WebhookSchema = z.object({
  id: z.number().meta({ description: 'The ID of the webhook' }).exactOptional(),
  url: z.string().meta({ description: 'The url to which the events will be send' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the webhook' }).exactOptional(),
  subscriptions: z
    .array(
      z.enum([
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
    )
    .meta({ description: 'The list of subscribed events' })
    .exactOptional(),
  secret: z
    .string()
    .nullable()
    .meta({
      description:
        'Secret used to sign webhook requests. Signed webhook deliveries include `X-Chatwoot-Timestamp` and `X-Chatwoot-Signature`; the signature is `sha256=` followed by the HMAC-SHA256 of `{timestamp}.{raw_request_body}` using this secret. Deliveries also include `X-Chatwoot-Delivery` when a delivery id is available.',
    })
    .exactOptional(),
  account_id: z
    .number()
    .meta({ description: 'The id of the account which the webhook object belongs to' })
    .exactOptional(),
})

export type Webhook = z.infer<typeof WebhookSchema>

export const AccountSchema = z.object({
  id: z.number().meta({ description: 'Account ID' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the account' }).exactOptional(),
  role: z
    .enum(['administrator', 'agent'])
    .meta({ description: 'The user role in the account' })
    .exactOptional(),
})

export type Account = z.infer<typeof AccountSchema>

export const AccountDetailSchema = z.object({
  id: z.number().meta({ description: 'Account ID' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the account' }).exactOptional(),
  locale: z.string().meta({ description: 'The locale of the account' }).exactOptional(),
  domain: z.string().meta({ description: 'The domain of the account' }).exactOptional(),
  support_email: z
    .string()
    .meta({ description: 'The support email of the account' })
    .exactOptional(),
  status: z.string().meta({ description: 'The status of the account' }).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The creation date of the account' })
    .exactOptional(),
  cache_keys: z.object({}).meta({ description: 'Cache keys for the account' }).exactOptional(),
  features: z.object({}).meta({ description: 'Enabled features for the account' }).exactOptional(),
  settings: z
    .object({
      auto_resolve_after: z
        .number()
        .meta({ description: 'Auto resolve conversations after specified minutes' })
        .exactOptional(),
      auto_resolve_message: z
        .string()
        .meta({ description: 'Message to send when auto resolving' })
        .exactOptional(),
      auto_resolve_ignore_waiting: z
        .boolean()
        .meta({ description: 'Whether to ignore waiting conversations for auto resolve' })
        .exactOptional(),
    })
    .meta({ description: 'Account settings' })
    .exactOptional(),
  custom_attributes: z
    .object({
      plan_name: z
        .string()
        .nullable()
        .meta({ description: 'Subscription plan name' })
        .exactOptional(),
      subscribed_quantity: z
        .number()
        .nullable()
        .meta({ description: 'Subscribed quantity' })
        .exactOptional(),
      subscription_status: z
        .string()
        .nullable()
        .meta({ description: 'Subscription status' })
        .exactOptional(),
      subscription_ends_on: z.iso
        .date()
        .nullable()
        .meta({ description: 'Subscription end date' })
        .exactOptional(),
      industry: z.string().meta({ description: 'Industry type' }).exactOptional(),
      company_size: z.string().meta({ description: 'Company size' }).exactOptional(),
      timezone: z.string().meta({ description: 'Account timezone' }).exactOptional(),
      logo: z.string().meta({ description: 'Account logo URL' }).exactOptional(),
      onboarding_step: z.string().meta({ description: 'Current onboarding step' }).exactOptional(),
      marked_for_deletion_at: z.iso
        .datetime({ offset: true })
        .meta({ description: 'When account was marked for deletion' })
        .exactOptional(),
      marked_for_deletion_reason: z
        .string()
        .meta({ description: 'Reason for account deletion' })
        .exactOptional(),
    })
    .meta({ description: 'Custom attributes of the account' })
    .exactOptional(),
})

export type AccountDetail = z.infer<typeof AccountDetailSchema>

export const AccountShowResponseSchema = z.intersection(
  AccountDetailSchema,
  z.object({
    latest_chatwoot_version: z
      .string()
      .nullable()
      .meta({ description: 'Latest version of Chatwoot available', examples: ['3.0.0'] })
      .exactOptional(),
    subscribed_features: z
      .array(z.string())
      .meta({
        description: 'List of subscribed enterprise features (if enterprise edition is enabled)',
      })
      .exactOptional(),
  }),
)

export type AccountShowResponse = z.infer<typeof AccountShowResponseSchema>

export const AccountUserSchema = z
  .array(
    z.object({
      account_id: z.int().meta({ description: 'The ID of the account' }).exactOptional(),
      user_id: z.int().meta({ description: 'The ID of the user' }).exactOptional(),
      role: z
        .string()
        .meta({ description: 'whether user is an administrator or agent' })
        .exactOptional(),
    }),
  )
  .meta({ description: 'Array of account users' })

export type AccountUser = z.infer<typeof AccountUserSchema>

export const PlatformAccountSchema = z.object({
  id: z.number().meta({ description: 'Account ID' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the account' }).exactOptional(),
})

export type PlatformAccount = z.infer<typeof PlatformAccountSchema>

export const TeamSchema = z.object({
  id: z.number().meta({ description: 'The ID of the team' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the team' }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'The description about the team' })
    .exactOptional(),
  allow_auto_assign: z
    .boolean()
    .meta({
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
    })
    .exactOptional(),
  icon: z.string().meta({ description: 'An emoji or icon shown next to the team' }).exactOptional(),
  icon_color: z.string().meta({ description: 'The color used for the team icon' }).exactOptional(),
  account_id: z
    .number()
    .meta({ description: 'The ID of the account with the team is a part of' })
    .exactOptional(),
  is_member: z
    .boolean()
    .meta({ description: 'This field shows whether the current user is a part of the team' })
    .exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const LabelSchema = z.object({
  id: z.number().meta({ description: 'The ID of the label' }).exactOptional(),
  title: z.string().meta({ description: 'The title of the label' }).exactOptional(),
  description: z.string().meta({ description: 'The description of the label' }).exactOptional(),
  color: z.string().meta({ description: 'Hex color code for the label' }).exactOptional(),
  show_on_sidebar: z
    .boolean()
    .meta({ description: 'Whether the label should appear in the sidebar' })
    .exactOptional(),
})

export type Label = z.infer<typeof LabelSchema>

export const IntegrationsAppSchema = z.object({
  id: z.string().meta({ description: 'The ID of the integration' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the integration' }).exactOptional(),
  description: z.string().meta({ description: 'The description about the team' }).exactOptional(),
  hook_type: z
    .string()
    .meta({ description: 'Whether the integration is an account or inbox integration' })
    .exactOptional(),
  enabled: z
    .boolean()
    .meta({ description: 'Whether the integration is enabled for the account' })
    .exactOptional(),
  allow_multiple_hooks: z
    .boolean()
    .meta({ description: 'Whether multiple hooks can be created for the integration' })
    .exactOptional(),
  hooks: z
    .array(z.object({}))
    .meta({ description: 'If there are any hooks created for this integration' })
    .exactOptional(),
})

export type IntegrationsApp = z.infer<typeof IntegrationsAppSchema>

export const IntegrationsHookSchema = z.object({
  id: z.string().meta({ description: 'The ID of the integration hook' }).exactOptional(),
  app_id: z.string().meta({ description: 'The ID of the integration app' }).exactOptional(),
  inbox_id: z
    .string()
    .meta({ description: 'Inbox ID if its an Inbox integration' })
    .exactOptional(),
  account_id: z.string().meta({ description: 'Account ID of the integration' }).exactOptional(),
  status: z
    .boolean()
    .meta({ description: 'Whether the integration hook is enabled for the account' })
    .exactOptional(),
  hook_type: z
    .boolean()
    .meta({ description: 'Whether its an account or inbox integration hook' })
    .exactOptional(),
  settings: z
    .object({})
    .meta({ description: 'The associated settings for the integration' })
    .exactOptional(),
})

export type IntegrationsHook = z.infer<typeof IntegrationsHookSchema>

export const AuditLogSchema = z.object({
  id: z.int().meta({ description: 'Unique identifier for the audit log entry' }).exactOptional(),
  auditable_id: z.int().meta({ description: 'The ID of the audited object' }).exactOptional(),
  auditable_type: z
    .string()
    .meta({ description: 'The type of the audited object (e.g., Conversation, Contact, User)' })
    .exactOptional(),
  auditable: z
    .object({})
    .nullable()
    .meta({
      description:
        'The audited object data. Null for message deletion entries, which are served without the message payload.',
    })
    .exactOptional(),
  associated_id: z
    .int()
    .meta({ description: 'The ID of the associated object (typically the account ID)' })
    .exactOptional(),
  associated_type: z
    .string()
    .meta({ description: 'The type of the associated object' })
    .exactOptional(),
  user_id: z
    .int()
    .meta({ description: 'The ID of the user who performed the action' })
    .exactOptional(),
  user_type: z
    .string()
    .meta({ description: 'The type of user who performed the action' })
    .exactOptional(),
  username: z
    .string()
    .meta({ description: 'The email/username of the user who performed the action' })
    .exactOptional(),
  action: z
    .enum(['create', 'update', 'destroy'])
    .meta({ description: 'The action performed on the object' })
    .exactOptional(),
  audited_changes: z
    .object({})
    .meta({ description: 'JSON object containing the changes made to the audited object' })
    .exactOptional(),
  version: z.int().meta({ description: 'Version number of the audit log entry' }).exactOptional(),
  comment: z
    .string()
    .nullable()
    .meta({ description: 'Optional comment associated with the audit log entry' })
    .exactOptional(),
  request_uuid: z
    .string()
    .meta({ description: 'UUID to identify the request that generated this audit log' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Unix timestamp when the audit log entry was created' })
    .exactOptional(),
  remote_address: z
    .string()
    .nullable()
    .meta({
      description:
        'IP address from which the action was performed. Masked to the network portion (for example 203.0.113.x) unless the account has the audit_log_ip_address feature enabled, in which case the full address is returned.',
    })
    .exactOptional(),
  location: z
    .string()
    .nullable()
    .meta({
      description:
        'City and country resolved from remote_address, present only when the account has the ip_lookup feature enabled and the address has been resolved. Omitted when the account returns full IP addresses.',
    })
    .exactOptional(),
})

export type AuditLog = z.infer<typeof AuditLogSchema>

export const PublicContactSchema = z.object({
  id: z.int().meta({ description: 'Id of the contact' }).exactOptional(),
  source_id: z
    .string()
    .meta({ description: 'The session identifier of the contact' })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Name of the contact when available' })
    .exactOptional(),
  email: z.string().nullable().meta({ description: 'Email of the contact' }).exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ description: 'Phone number of the contact' })
    .exactOptional(),
  pubsub_token: z
    .string()
    .meta({ description: 'The token to be used to connect to chatwoot websocket' })
    .exactOptional(),
})

export type PublicContact = z.infer<typeof PublicContactSchema>

export const PublicContactRecordSchema = z
  .looseObject({
    id: z.int().meta({ description: 'Id of the contact' }).exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the contact when available' })
      .exactOptional(),
    email: z.string().nullable().meta({ description: 'Email of the contact' }).exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({ description: 'Phone number of the contact' })
      .exactOptional(),
    identifier: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the contact' })
      .exactOptional(),
    blocked: z.boolean().meta({ description: 'Whether the contact is blocked' }).exactOptional(),
    additional_attributes: z
      .object({})
      .nullable()
      .meta({ description: 'Additional attributes of the contact when present' })
      .exactOptional(),
    custom_attributes: z
      .object({})
      .nullable()
      .meta({ description: 'Custom attributes of the contact when present' })
      .exactOptional(),
    contact_type: z
      .string()
      .nullable()
      .meta({ description: 'Contact type of the contact when available' })
      .exactOptional(),
    country_code: z
      .string()
      .nullable()
      .meta({ description: 'Country code of the contact' })
      .exactOptional(),
    last_activity_at: z
      .string()
      .nullable()
      .meta({ description: 'Last activity timestamp of the contact in ISO 8601 format' })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({ description: 'Created timestamp of the contact in ISO 8601 format' })
      .exactOptional(),
    updated_at: z
      .string()
      .nullable()
      .meta({ description: 'Updated timestamp of the contact in ISO 8601 format' })
      .exactOptional(),
    last_name: z
      .string()
      .nullable()
      .meta({ description: 'Last name of the contact' })
      .exactOptional(),
    middle_name: z
      .string()
      .nullable()
      .meta({ description: 'Middle name of the contact' })
      .exactOptional(),
    location: z
      .string()
      .nullable()
      .meta({ description: 'Location of the contact' })
      .exactOptional(),
    account_id: z.int().meta({ description: 'Account id of the contact' }).exactOptional(),
    company_id: z
      .int()
      .nullable()
      .meta({ description: 'Company id of the contact' })
      .exactOptional(),
    label_list: z
      .array(z.string())
      .meta({ description: 'Labels applied to the contact' })
      .exactOptional(),
  })
  .meta({
    description:
      'Full serialized contact record returned when the public API renders a Contact model directly.',
  })

export type PublicContactRecord = z.infer<typeof PublicContactRecordSchema>

export const PublicMessageAttachmentSchema = z
  .looseObject({
    id: z.int().meta({ description: 'Id of the attachment' }).exactOptional(),
    message_id: z.int().meta({ description: 'Id of the parent message' }).exactOptional(),
    file_type: z
      .enum([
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
      ])
      .meta({ description: 'Type of the attached file' })
      .exactOptional(),
    account_id: z.int().meta({ description: 'Id of the account' }).exactOptional(),
    extension: z.string().nullable().meta({ description: 'File extension' }).exactOptional(),
    data_url: z
      .string()
      .nullable()
      .meta({
        description: 'URL of the file. Can be null when an attachment variant has no external URL.',
      })
      .exactOptional(),
    thumb_url: z.string().meta({ description: 'URL of the file thumbnail' }).exactOptional(),
    file_size: z.int().meta({ description: 'File size in bytes' }).exactOptional(),
    width: z
      .int()
      .nullable()
      .meta({ description: 'Width of the attachment when available' })
      .exactOptional(),
    height: z
      .int()
      .nullable()
      .meta({ description: 'Height of the attachment when available' })
      .exactOptional(),
    coordinates_lat: z
      .number()
      .meta({ description: 'Latitude for location attachments' })
      .exactOptional(),
    coordinates_long: z
      .number()
      .meta({ description: 'Longitude for location attachments' })
      .exactOptional(),
    fallback_title: z
      .string()
      .nullable()
      .meta({
        description:
          'Fallback title for location, fallback, and contact attachments when available',
      })
      .exactOptional(),
    meta: z.object({}).meta({ description: 'Metadata for contact attachments' }).exactOptional(),
    transcribed_text: z
      .string()
      .meta({ description: 'Transcribed text for audio attachments' })
      .exactOptional(),
  })
  .meta({ description: 'Attachment payload. Available fields vary by attachment file_type.' })

export type PublicMessageAttachment = z.infer<typeof PublicMessageAttachmentSchema>

export const PublicMessageSenderSchema = z
  .looseObject({
    id: z.int().meta({ description: 'Id of the sender' }).exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({ description: 'Name of the sender when available' })
      .exactOptional(),
    avatar_url: z
      .string()
      .meta({
        description:
          'Avatar URL of the sender. Present for senders of type user, agent_bot, and captain_assistant. Not present for contact senders (use thumbnail instead).',
      })
      .exactOptional(),
    thumbnail: z
      .string()
      .meta({
        description:
          'Avatar/thumbnail URL of the sender. Contact senders use this field; user senders may also include it.',
      })
      .exactOptional(),
    type: z
      .enum(['contact', 'user', 'agent_bot', 'captain_assistant'])
      .meta({ description: 'Type of the sender' })
      .exactOptional(),
    available_name: z
      .string()
      .nullable()
      .meta({ description: 'Display name for user senders' })
      .exactOptional(),
    availability_status: z
      .string()
      .nullable()
      .meta({ description: 'Availability status for user senders' })
      .exactOptional(),
    email: z
      .string()
      .nullable()
      .meta({ description: 'Email of the sender when the sender is a contact' })
      .exactOptional(),
    phone_number: z
      .string()
      .nullable()
      .meta({ description: 'Phone number of the sender when the sender is a contact' })
      .exactOptional(),
    identifier: z
      .string()
      .nullable()
      .meta({ description: 'Identifier of the sender when the sender is a contact' })
      .exactOptional(),
    blocked: z
      .boolean()
      .meta({ description: 'Whether the sender is blocked when the sender is a contact' })
      .exactOptional(),
    additional_attributes: z
      .object({})
      .nullable()
      .meta({ description: 'Additional attributes when the sender is a contact and available' })
      .exactOptional(),
    custom_attributes: z
      .object({})
      .nullable()
      .meta({ description: 'Custom attributes when the sender is a contact and available' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'Description when the sender is a captain assistant' })
      .exactOptional(),
    created_at: z
      .string()
      .nullable()
      .meta({
        description: 'Created timestamp in ISO 8601 format when the sender is a captain assistant',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Polymorphic sender payload returned by push_event_data. Available fields vary by sender type.',
  })

export type PublicMessageSender = z.infer<typeof PublicMessageSenderSchema>

export const PublicMessageSchema = z.object({
  id: z.int().meta({ description: 'Id of the message' }).exactOptional(),
  content: z
    .string()
    .nullable()
    .meta({ description: 'Text content of the message. Can be null for attachment-only messages.' })
    .exactOptional(),
  message_type: z
    .int()
    .meta({
      description:
        'Denotes the message type. Possible values: 0 (incoming), 1 (outgoing), 2 (activity), 3 (template)',
    })
    .exactOptional(),
  content_type: z.string().meta({ description: 'Content type of the message' }).exactOptional(),
  content_attributes: z
    .object({})
    .meta({ description: 'Additional content attributes of the message' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'Created at Unix timestamp of the message' })
    .exactOptional(),
  conversation_id: z
    .int()
    .meta({ description: 'Display Id of the conversation the message belongs to' })
    .exactOptional(),
  attachments: z
    .array(PublicMessageAttachmentSchema)
    .meta({ description: 'Attachments if any' })
    .exactOptional(),
  sender: PublicMessageSenderSchema.exactOptional(),
})

export type PublicMessage = z.infer<typeof PublicMessageSchema>

export const PublicConversationSchema = z.object({
  id: z.int().meta({ description: 'Id of the conversation' }).exactOptional(),
  uuid: z.string().meta({ description: 'UUID of the conversation' }).exactOptional(),
  inbox_id: z.int().meta({ description: 'The inbox id of the conversation' }).exactOptional(),
  contact_last_seen_at: z
    .int()
    .meta({
      description: 'Timestamp of when the contact last seen the conversation (Unix timestamp)',
    })
    .exactOptional(),
  status: z
    .enum(['open', 'resolved', 'pending', 'snoozed'])
    .meta({ description: 'The status of the conversation' })
    .exactOptional(),
  agent_last_seen_at: z
    .int()
    .meta({
      description: 'Timestamp of when the agent last seen the conversation (Unix timestamp)',
    })
    .exactOptional(),
  messages: z
    .array(PublicMessageSchema)
    .meta({ description: 'Messages in the conversation' })
    .exactOptional(),
  contact: PublicContactRecordSchema.exactOptional(),
})

export type PublicConversation = z.infer<typeof PublicConversationSchema>

export const PublicInboxSchema = z.object({
  identifier: z.string().meta({ description: 'Inbox identifier' }).exactOptional(),
  name: z.string().meta({ description: 'Name of the inbox' }).exactOptional(),
  timezone: z.string().meta({ description: 'The timezone defined on the inbox' }).exactOptional(),
  working_hours: z
    .array(
      z.object({
        day_of_week: z
          .int()
          .meta({ description: 'Day of the week as a number. Sunday -> 0, Saturday -> 6' })
          .exactOptional(),
        open_all_day: z
          .boolean()
          .meta({ description: 'Whether or not the business is open the whole day' })
          .exactOptional(),
        closed_all_day: z
          .boolean()
          .meta({ description: 'Whether or not the business is closed the whole day' })
          .exactOptional(),
        open_hour: z
          .int()
          .meta({ description: 'Opening hour. Can be null if closed all day' })
          .exactOptional(),
        open_minutes: z
          .int()
          .meta({ description: 'Opening minute. Can be null if closed all day' })
          .exactOptional(),
        close_hour: z
          .int()
          .meta({ description: 'Closing hour. Can be null if closed all day' })
          .exactOptional(),
        close_minutes: z
          .int()
          .meta({ description: 'Closing minute. Can be null if closed all day' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The working hours defined on the inbox' })
    .exactOptional(),
  working_hours_enabled: z
    .boolean()
    .meta({ description: 'Whether of not the working hours are enabled on the inbox' })
    .exactOptional(),
  csat_survey_enabled: z
    .boolean()
    .meta({
      description: 'Whether of not the Customer Satisfaction survey is enabled on the inbox',
    })
    .exactOptional(),
  greeting_enabled: z
    .boolean()
    .meta({ description: 'Whether of not the Greeting Message is enabled on the inbox' })
    .exactOptional(),
  identity_validation_enabled: z
    .boolean()
    .meta({ description: 'Whether of not the User Identity Validation is enforced on the inbox' })
    .exactOptional(),
})

export type PublicInbox = z.infer<typeof PublicInboxSchema>

export const AccountCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the account', examples: ['My Account'] })
    .exactOptional(),
  locale: z
    .string()
    .meta({ description: 'The locale of the account', examples: ['en'] })
    .exactOptional(),
  domain: z
    .string()
    .meta({ description: 'The domain of the account', examples: ['example.com'] })
    .exactOptional(),
  support_email: z
    .string()
    .meta({ description: 'The support email of the account', examples: ['support@example.com'] })
    .exactOptional(),
  status: z
    .enum(['active', 'suspended'])
    .meta({ description: 'The status of the account', examples: ['active'] })
    .exactOptional(),
  limits: z
    .object({})
    .meta({ description: 'The limits of the account', examples: [{}] })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({ description: 'The custom attributes of the account', examples: [{}] })
    .exactOptional(),
})

export type AccountCreateUpdatePayload = z.infer<typeof AccountCreateUpdatePayloadSchema>

export const AccountUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the account', examples: ['My Account'] })
    .exactOptional(),
  locale: z
    .string()
    .meta({ description: 'The locale of the account', examples: ['en'] })
    .exactOptional(),
  domain: z
    .string()
    .meta({ description: 'The domain of the account', examples: ['example.com'] })
    .exactOptional(),
  support_email: z
    .string()
    .meta({ description: 'The support email of the account', examples: ['support@example.com'] })
    .exactOptional(),
  auto_resolve_after: z
    .int()
    .min(10)
    .max(1439856)
    .nullable()
    .meta({ description: 'Auto resolve conversations after specified minutes', examples: [1440] })
    .exactOptional(),
  auto_resolve_message: z
    .string()
    .nullable()
    .meta({
      description: 'Message to send when auto resolving',
      examples: ['This conversation has been automatically resolved due to inactivity'],
    })
    .exactOptional(),
  auto_resolve_ignore_waiting: z
    .boolean()
    .nullable()
    .meta({
      description: 'Whether to ignore waiting conversations for auto resolve',
      examples: [false],
    })
    .exactOptional(),
  industry: z
    .string()
    .meta({ description: 'Industry type', examples: ['Technology'] })
    .exactOptional(),
  company_size: z
    .string()
    .meta({ description: 'Company size', examples: ['50-100'] })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'Account timezone', examples: ['UTC'] })
    .exactOptional(),
})

export type AccountUpdatePayload = z.infer<typeof AccountUpdatePayloadSchema>

export const AccountUserCreateUpdatePayloadSchema = z.object({
  user_id: z.int().meta({ description: 'The ID of the user', examples: [1] }),
  role: z
    .string()
    .meta({
      description: 'whether user is an administrator or agent',
      examples: ['administrator'],
    }),
})

export type AccountUserCreateUpdatePayload = z.infer<typeof AccountUserCreateUpdatePayloadSchema>

export const PlatformAgentBotCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the agent bot',
      examples: ['This is a sample agent bot'],
    })
    .exactOptional(),
  outgoing_url: z
    .string()
    .meta({ description: 'The webhook URL for the bot', examples: ['https://example.com/webhook'] })
    .exactOptional(),
  account_id: z
    .int()
    .meta({ description: 'The account ID to associate the agent bot with', examples: [1] })
    .exactOptional(),
  avatar: z
    .file()
    .meta({ description: 'Send the form data with the avatar image binary or use the avatar_url' })
    .exactOptional(),
  avatar_url: z
    .string()
    .meta({
      description: 'The url to a jpeg, png file for the agent bot avatar',
      examples: ['https://example.com/avatar.png'],
    })
    .exactOptional(),
})

export type PlatformAgentBotCreateUpdatePayload = z.infer<
  typeof PlatformAgentBotCreateUpdatePayloadSchema
>

export const AgentBotCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the agent bot',
      examples: ['This is a sample agent bot'],
    })
    .exactOptional(),
  outgoing_url: z
    .string()
    .meta({ description: 'The webhook URL for the bot', examples: ['https://example.com/webhook'] })
    .exactOptional(),
  avatar: z
    .file()
    .meta({ description: 'Send the form data with the avatar image binary or use the avatar_url' })
    .exactOptional(),
  avatar_url: z
    .string()
    .meta({
      description: 'The url to a jpeg, png file for the agent bot avatar',
      examples: ['https://example.com/avatar.png'],
    })
    .exactOptional(),
  bot_type: z
    .int()
    .meta({ description: 'The type of the bot (0 for webhook)', examples: [0] })
    .exactOptional(),
  bot_config: z
    .object({})
    .meta({ description: 'The configuration for the bot', examples: [{}] })
    .exactOptional(),
})

export type AgentBotCreateUpdatePayload = z.infer<typeof AgentBotCreateUpdatePayloadSchema>

export const UserCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Name of the user', examples: ['Daniel'] })
    .exactOptional(),
  display_name: z
    .string()
    .meta({ description: 'Display name of the user', examples: ['Dan'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Email of the user', examples: ['daniel@acme.inc'] })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'Password must contain uppercase, lowercase letters, number and a special character',
      examples: ['Password2!'],
    })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({ description: 'Custom attributes you want to associate with the user', examples: [{}] })
    .exactOptional(),
})

export type UserCreateUpdatePayload = z.infer<typeof UserCreateUpdatePayloadSchema>

export const CannedResponseCreateUpdatePayloadSchema = z.object({
  content: z
    .string()
    .meta({
      description: 'Message content for canned response',
      examples: ['Hello, {{contact.name}}! Welcome to our service.'],
    })
    .exactOptional(),
  short_code: z
    .string()
    .meta({
      description: 'Short Code for quick access of the canned response',
      examples: ['welcome'],
    })
    .exactOptional(),
})

export type CannedResponseCreateUpdatePayload = z.infer<
  typeof CannedResponseCreateUpdatePayloadSchema
>

export const CustomAttributeCreateUpdatePayloadSchema = z.object({
  attribute_display_name: z
    .string()
    .meta({ description: 'Attribute display name', examples: ['Custom Attribute'] })
    .exactOptional(),
  attribute_display_type: z
    .int()
    .meta({
      description:
        'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
      examples: [0],
    })
    .exactOptional(),
  attribute_description: z
    .string()
    .meta({ description: 'Attribute description', examples: ['This is a custom attribute'] })
    .exactOptional(),
  attribute_key: z
    .string()
    .meta({ description: 'Attribute unique key value', examples: ['custom_attribute'] })
    .exactOptional(),
  attribute_values: z
    .array(z.string())
    .meta({ description: 'Attribute values', examples: [['value1', 'value2']] })
    .exactOptional(),
  attribute_model: z
    .int()
    .meta({
      description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
      examples: [0],
    })
    .exactOptional(),
  regex_pattern: z
    .string()
    .meta({
      description:
        'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
      examples: ['^[a-zA-Z0-9]+$'],
    })
    .exactOptional(),
  regex_cue: z
    .string()
    .meta({
      description:
        'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
      examples: ['Please enter a valid value'],
    })
    .exactOptional(),
})

export type CustomAttributeCreateUpdatePayload = z.infer<
  typeof CustomAttributeCreateUpdatePayloadSchema
>

export const AgentCreatePayloadSchema = z.object({
  name: z.string().meta({ description: 'Full Name of the agent', examples: ['John Doe'] }),
  email: z.string().meta({ description: 'Email of the Agent', examples: ['john.doe@acme.inc'] }),
  role: z
    .enum(['agent', 'administrator'])
    .meta({ description: 'Whether its administrator or agent', examples: ['agent'] }),
  availability: z
    .enum(['online', 'busy', 'offline'])
    .meta({ description: 'The configured availability of the agent.', examples: ['online'] })
    .exactOptional(),
  auto_offline: z
    .boolean()
    .meta({
      description: 'Whether the agent is automatically marked offline when they are away.',
      examples: [true],
    })
    .exactOptional(),
})

export type AgentCreatePayload = z.infer<typeof AgentCreatePayloadSchema>

export const AgentUpdatePayloadSchema = z.object({
  role: z
    .enum(['agent', 'administrator'])
    .meta({ description: 'Whether its administrator or agent', examples: ['agent'] }),
  availability: z
    .enum(['online', 'busy', 'offline'])
    .meta({ description: 'The configured availability of the agent.', examples: ['online'] })
    .exactOptional(),
  auto_offline: z
    .boolean()
    .meta({
      description: 'Whether the agent is automatically marked offline when they are away.',
      examples: [true],
    })
    .exactOptional(),
})

export type AgentUpdatePayload = z.infer<typeof AgentUpdatePayloadSchema>

export const ContactCreatePayloadSchema = z.object({
  inbox_id: z
    .number()
    .meta({ description: 'ID of the inbox to which the contact belongs', examples: [1] }),
  name: z
    .string()
    .meta({ description: 'name of the contact', examples: ['Alice'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'email of the contact', examples: ['alice@acme.inc'] })
    .exactOptional(),
  blocked: z
    .boolean()
    .meta({ description: 'whether the contact is blocked or not', examples: [false] })
    .exactOptional(),
  phone_number: z
    .string()
    .meta({ description: 'phone number of the contact', examples: ['+123456789'] })
    .exactOptional(),
  avatar: z
    .file()
    .meta({ description: 'Send the form data with the avatar image binary or use the avatar_url' })
    .exactOptional(),
  avatar_url: z
    .string()
    .meta({
      description: 'The url to a jpeg, png file for the contact avatar',
      examples: ['https://example.com/avatar.png'],
    })
    .exactOptional(),
  identifier: z
    .string()
    .meta({
      description: 'A unique identifier for the contact in external system',
      examples: ['1234567890'],
    })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description:
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      examples: [{ type: 'customer', age: 30 }],
    })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({
      description:
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      examples: [{}],
    })
    .exactOptional(),
})

export type ContactCreatePayload = z.infer<typeof ContactCreatePayloadSchema>

export const ContactUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'name of the contact', examples: ['Alice'] })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'email of the contact', examples: ['alice@acme.inc'] })
    .exactOptional(),
  blocked: z
    .boolean()
    .meta({ description: 'whether the contact is blocked or not', examples: [false] })
    .exactOptional(),
  phone_number: z
    .string()
    .meta({ description: 'phone number of the contact', examples: ['+123456789'] })
    .exactOptional(),
  avatar: z
    .file()
    .meta({ description: 'Send the form data with the avatar image binary or use the avatar_url' })
    .exactOptional(),
  avatar_url: z
    .string()
    .meta({
      description: 'The url to a jpeg, png file for the contact avatar',
      examples: ['https://example.com/avatar.png'],
    })
    .exactOptional(),
  identifier: z
    .string()
    .meta({
      description: 'A unique identifier for the contact in external system',
      examples: ['1234567890'],
    })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description:
        'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
      examples: [{ type: 'customer', age: 30 }],
    })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({
      description:
        'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
      examples: [{}],
    })
    .exactOptional(),
})

export type ContactUpdatePayload = z.infer<typeof ContactUpdatePayloadSchema>

export const ConversationCreatePayloadSchema = z.object({
  source_id: z.string().meta({ description: 'Conversation source id', examples: ['1234567890'] }),
  inbox_id: z
    .int()
    .meta({
      description:
        'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
      examples: [1],
    })
    .exactOptional(),
  contact_id: z
    .int()
    .meta({ description: 'Contact Id for which conversation is created', examples: [1] })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description: 'Lets you specify attributes like browser information',
      examples: [
        { browser: 'Chrome', browser_version: '89.0.4389.82', os: 'Windows', os_version: '10' },
      ],
    })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({
      description:
        'The object to save custom attributes for conversation, accepts custom attributes key and value',
      examples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
    })
    .exactOptional(),
  status: z
    .enum(['open', 'resolved', 'pending'])
    .meta({
      description: "Specify the conversation whether it's pending, open, closed",
      examples: ['open'],
    })
    .exactOptional(),
  assignee_id: z
    .int()
    .meta({ description: 'Agent Id for assigning a conversation to an agent', examples: [1] })
    .exactOptional(),
  team_id: z
    .int()
    .meta({ description: 'Team Id for assigning a conversation to a team\\', examples: [1] })
    .exactOptional(),
  snoozed_until: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Snoozed until date time', examples: ['2030-07-21T17:32:28Z'] })
    .exactOptional(),
  message: z
    .object({
      content: z
        .string()
        .meta({
          description: 'The content of the message',
          examples: ['Hello, how can I help you?'],
        }),
      template_params: z
        .object({
          name: z
            .string()
            .meta({ description: 'Name of the template', examples: ['sample_issue_resolution'] })
            .exactOptional(),
          category: z
            .string()
            .meta({ description: 'Category of the template', examples: ['UTILITY'] })
            .exactOptional(),
          language: z
            .string()
            .meta({ description: 'Language of the template', examples: ['en_US'] })
            .exactOptional(),
          processed_params: z
            .object({})
            .meta({
              description: 'The processed param values for template variables in template',
              examples: [{ '1': 'Chatwoot' }],
            })
            .exactOptional(),
        })
        .meta({ description: 'The template params for the message in case of whatsapp Channel' })
        .exactOptional(),
    })
    .meta({ description: 'The initial message to be sent to the conversation' })
    .exactOptional(),
})

export type ConversationCreatePayload = z.infer<typeof ConversationCreatePayloadSchema>

export const ConversationMessageCreatePayloadSchema = z.object({
  content: z
    .string()
    .meta({ description: 'The content of the message', examples: ['Hello, how can I help you?'] }),
  message_type: z
    .enum(['outgoing', 'incoming'])
    .meta({ description: 'The type of the message', examples: ['outgoing'] })
    .exactOptional(),
  private: z
    .boolean()
    .meta({ description: 'Flag to identify if it is a private note', examples: [false] })
    .exactOptional(),
  content_type: z
    .enum(['text', 'input_email', 'cards', 'input_select', 'form', 'article'])
    .meta({ description: 'Content type of the message', examples: ['text'] })
    .exactOptional(),
  content_attributes: z
    .object({})
    .meta({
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
    })
    .exactOptional(),
  source_id: z
    .string()
    .meta({
      description:
        'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
      examples: ['external-message-123'],
    })
    .exactOptional(),
  sender_type: z
    .literal('AgentBot')
    .meta({
      description: 'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
      examples: ['AgentBot'],
    })
    .exactOptional(),
  sender_id: z
    .int()
    .meta({ description: 'Agent bot ID when `sender_type` is `AgentBot`.', examples: [1] })
    .exactOptional(),
  echo_id: z
    .string()
    .meta({
      description:
        'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
      examples: ['client-message-123'],
    })
    .exactOptional(),
  campaign_id: z
    .int()
    .meta({ description: 'The campaign id to which the message belongs', examples: [1] })
    .exactOptional(),
  template_params: z
    .object({
      name: z
        .string()
        .meta({
          description:
            'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
          examples: ['purchase_receipt'],
        }),
      category: z
        .enum(['UTILITY', 'MARKETING', 'SHIPPING_UPDATE', 'TICKET_UPDATE', 'ISSUE_RESOLUTION'])
        .meta({ description: 'Category of the template', examples: ['UTILITY'] }),
      language: z
        .string()
        .meta({
          description: 'Language code of the template (BCP 47 format)',
          examples: ['en_US'],
        }),
      content_mode: z
        .enum(['raw_template', 'rendered'])
        .default('rendered')
        .meta({
          description:
            'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
        })
        .exactOptional(),
      processed_params: z
        .object({
          body: z
            .record(z.string(), z.string())
            .meta({
              description: 'Body component parameters with variable placeholders',
              examples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }],
            })
            .exactOptional(),
          header: z
            .object({
              media_url: z
                .url()
                .meta({
                  description: 'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                  examples: [
                    'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                  ],
                })
                .exactOptional(),
              media_type: z
                .enum(['image', 'video', 'document'])
                .meta({ description: 'Type of media for the header', examples: ['document'] })
                .exactOptional(),
            })
            .meta({ description: 'Header component parameters for media templates' })
            .exactOptional(),
          buttons: z
            .array(
              z.object({
                type: z
                  .enum(['url', 'copy_code'])
                  .meta({ description: 'Type of button parameter' })
                  .exactOptional(),
                parameter: z
                  .string()
                  .meta({
                    description: 'Dynamic parameter value for the button',
                    examples: ['SSFSDFSD'],
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Button component parameters for interactive templates' })
            .exactOptional(),
        })
        .meta({ description: 'Processed template parameters organized by component type' }),
    })
    .meta({ description: 'WhatsApp template parameters for sending structured messages' })
    .exactOptional(),
})

export type ConversationMessageCreatePayload = z.infer<
  typeof ConversationMessageCreatePayloadSchema
>

export const InboxCreateWebWidgetChannelPayloadSchema = z.object({
  type: z.literal('web_widget').meta({ examples: ['web_widget'] }),
  website_url: z
    .string()
    .meta({
      description: 'URL at which the widget will be loaded',
      examples: ['https://example.com'],
    }),
  welcome_title: z
    .string()
    .meta({
      description: 'Welcome title to be displayed on the widget',
      examples: ['Welcome to our support'],
    })
    .exactOptional(),
  welcome_tagline: z
    .string()
    .meta({
      description: 'Welcome tagline to be displayed on the widget',
      examples: ['We are here to help you'],
    })
    .exactOptional(),
  widget_color: z
    .string()
    .meta({ description: 'A Hex-color string used to customize the widget', examples: ['#FF5733'] })
    .exactOptional(),
  reply_time: z
    .enum(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day'])
    .meta({
      description: 'Expected reply time shown on the widget',
      examples: ['in_a_few_minutes'],
    })
    .exactOptional(),
  pre_chat_form_enabled: z
    .boolean()
    .meta({
      description: 'Enable the pre-chat form before starting a conversation',
      examples: [false],
    })
    .exactOptional(),
  pre_chat_form_options: z
    .object({})
    .meta({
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
    })
    .exactOptional(),
  continuity_via_email: z
    .boolean()
    .meta({
      description: 'Continue conversations over email when the contact leaves the website',
      examples: [true],
    })
    .exactOptional(),
  hmac_mandatory: z
    .boolean()
    .meta({
      description: 'Require HMAC verification for contacts using the widget',
      examples: [false],
    })
    .exactOptional(),
  allowed_domains: z
    .string()
    .meta({
      description: 'Comma-separated list of domains where the widget is allowed to load',
      examples: ['example.com'],
    })
    .exactOptional(),
  selected_feature_flags: z
    .array(
      z.enum([
        'attachments',
        'emoji_picker',
        'end_conversation',
        'use_inbox_avatar_for_bot',
        'allow_mobile_webview',
      ]),
    )
    .meta({
      description: 'Enabled widget feature flags',
      examples: [['attachments', 'emoji_picker', 'end_conversation']],
    })
    .exactOptional(),
})

export type InboxCreateWebWidgetChannelPayload = z.infer<
  typeof InboxCreateWebWidgetChannelPayloadSchema
>

export const InboxCreateApiChannelPayloadSchema = z.object({
  type: z.literal('api').meta({ examples: ['api'] }),
  webhook_url: z
    .string()
    .meta({
      description: 'Webhook URL for API channel inbox callbacks',
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  hmac_mandatory: z
    .boolean()
    .meta({
      description: 'Require HMAC verification for incoming API channel messages',
      examples: [false],
    })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description: 'Additional attributes stored on contacts created through the API channel',
      examples: [{ source: 'mobile_app' }],
    })
    .exactOptional(),
})

export type InboxCreateApiChannelPayload = z.infer<typeof InboxCreateApiChannelPayloadSchema>

export const InboxCreateEmailChannelPayloadSchema = z.object({
  type: z.literal('email').meta({ examples: ['email'] }),
  email: z
    .string()
    .meta({ description: 'Email address for the inbox', examples: ['support@example.com'] }),
  imap_enabled: z
    .boolean()
    .meta({ description: 'Enable IMAP for inbound emails', examples: [true] })
    .exactOptional(),
  imap_login: z
    .string()
    .meta({ description: 'IMAP login username', examples: ['support@example.com'] })
    .exactOptional(),
  imap_password: z
    .string()
    .meta({ description: 'IMAP login password', examples: ['your-imap-password'] })
    .exactOptional(),
  imap_address: z
    .string()
    .meta({ description: 'IMAP server address', examples: ['imap.example.com'] })
    .exactOptional(),
  imap_port: z
    .int()
    .meta({ description: 'IMAP server port', examples: [993] })
    .exactOptional(),
  imap_enable_ssl: z
    .boolean()
    .meta({ description: 'Enable SSL for IMAP', examples: [true] })
    .exactOptional(),
  imap_authentication: z
    .string()
    .meta({ description: 'IMAP authentication method', examples: ['plain'] })
    .exactOptional(),
  smtp_enabled: z
    .boolean()
    .meta({ description: 'Enable SMTP for outbound emails', examples: [true] })
    .exactOptional(),
  smtp_login: z
    .string()
    .meta({ description: 'SMTP login username', examples: ['support@example.com'] })
    .exactOptional(),
  smtp_password: z
    .string()
    .meta({ description: 'SMTP login password', examples: ['your-smtp-password'] })
    .exactOptional(),
  smtp_address: z
    .string()
    .meta({ description: 'SMTP server address', examples: ['smtp.example.com'] })
    .exactOptional(),
  smtp_port: z
    .int()
    .meta({ description: 'SMTP server port', examples: [587] })
    .exactOptional(),
  smtp_domain: z
    .string()
    .meta({ description: 'SMTP HELO domain', examples: ['example.com'] })
    .exactOptional(),
  smtp_enable_starttls_auto: z
    .boolean()
    .meta({ description: 'Automatically enable STARTTLS for SMTP', examples: [true] })
    .exactOptional(),
  smtp_enable_ssl_tls: z
    .boolean()
    .meta({ description: 'Enable SSL/TLS for SMTP', examples: [false] })
    .exactOptional(),
  smtp_openssl_verify_mode: z
    .string()
    .meta({ description: 'OpenSSL certificate verification mode for SMTP', examples: ['none'] })
    .exactOptional(),
  smtp_authentication: z
    .string()
    .meta({ description: 'SMTP authentication method', examples: ['login'] })
    .exactOptional(),
  provider: z
    .string()
    .meta({ description: 'Email provider', examples: ['google'] })
    .exactOptional(),
  verified_for_sending: z
    .boolean()
    .meta({ description: 'Whether the inbox is verified for sending emails', examples: [false] })
    .exactOptional(),
})

export type InboxCreateEmailChannelPayload = z.infer<typeof InboxCreateEmailChannelPayloadSchema>

export const InboxCreateLineChannelPayloadSchema = z.object({
  type: z.literal('line').meta({ examples: ['line'] }),
  line_channel_id: z.string().meta({ description: 'LINE channel ID', examples: ['1234567890'] }),
  line_channel_secret: z
    .string()
    .meta({ description: 'LINE channel secret', examples: ['line-channel-secret'] }),
  line_channel_token: z
    .string()
    .meta({ description: 'LINE channel access token', examples: ['line-channel-token'] }),
})

export type InboxCreateLineChannelPayload = z.infer<typeof InboxCreateLineChannelPayloadSchema>

export const InboxCreateTelegramChannelPayloadSchema = z.object({
  type: z.literal('telegram').meta({ examples: ['telegram'] }),
  bot_token: z
    .string()
    .meta({ description: 'Telegram bot token', examples: ['123456789:telegram-bot-token'] }),
})

export type InboxCreateTelegramChannelPayload = z.infer<
  typeof InboxCreateTelegramChannelPayloadSchema
>

export const InboxCreateWhatsappChannelPayloadSchema = z.xor([
  z.object({
    type: z.literal('whatsapp').meta({ examples: ['whatsapp'] }),
    phone_number: z
      .string()
      .meta({ description: 'WhatsApp phone number', examples: ['+15551234567'] }),
    provider: z
      .literal('whatsapp_cloud')
      .meta({ description: 'WhatsApp provider', examples: ['whatsapp_cloud'] }),
    provider_config: z
      .object({
        api_key: z
          .string()
          .meta({ description: 'WhatsApp Cloud API key', examples: ['your-api-key'] }),
        phone_number_id: z
          .string()
          .meta({
            description: 'Phone number ID for WhatsApp Cloud',
            examples: ['your-phone-number-id'],
          }),
        business_account_id: z
          .string()
          .meta({
            description: 'Business account ID for WhatsApp Cloud',
            examples: ['your-business-account-id'],
          }),
        app_secret: z
          .string()
          .meta({
            description:
              'App secret of your Meta app, from App settings > Basic. Used to verify incoming webhook signatures.',
            examples: ['your-app-secret'],
          }),
      })
      .meta({
        description: 'WhatsApp Cloud provider configuration',
        examples: [
          {
            api_key: 'your-api-key',
            phone_number_id: 'your-phone-number-id',
            business_account_id: 'your-business-account-id',
            app_secret: 'your-app-secret',
          },
        ],
      }),
  }),
  z
    .object({
      type: z.literal('whatsapp').meta({ examples: ['whatsapp'] }),
      phone_number: z
        .string()
        .meta({ description: 'WhatsApp phone number', examples: ['+15551234567'] }),
      provider: z
        .literal('default')
        .meta({
          description:
            'Legacy 360dialog provider. Omit this field or use `default` only for existing deprecated 360dialog setups.',
          examples: ['default'],
          deprecated: true,
        })
        .exactOptional(),
      provider_config: z
        .object({
          api_key: z
            .string()
            .meta({ description: '360dialog API key', examples: ['your-api-key'] }),
        })
        .meta({
          description: 'Legacy 360dialog provider configuration',
          examples: [{ api_key: 'your-api-key' }],
        }),
    })
    .meta({ deprecated: true }),
])

export type InboxCreateWhatsappChannelPayload = z.infer<
  typeof InboxCreateWhatsappChannelPayloadSchema
>

export const InboxCreateSmsChannelPayloadSchema = z.object({
  type: z.literal('sms').meta({ examples: ['sms'] }),
  phone_number: z.string().meta({ description: 'SMS phone number', examples: ['+15551234567'] }),
  provider_config: z
    .strictObject({
      account_id: z.string().min(1),
      application_id: z.string().min(1),
      client_id: z.string().min(1),
      client_secret: z.string().min(1).meta({ writeOnly: true }),
    })
    .meta({
      description: 'Bandwidth OAuth configuration. New SMS inboxes require client credentials.',
      examples: [
        {
          account_id: 'your-account-id',
          application_id: 'your-application-id',
          client_id: 'your-client-id',
          client_secret: 'your-client-secret',
        },
      ],
    }),
})

export type InboxCreateSmsChannelPayload = z.infer<typeof InboxCreateSmsChannelPayloadSchema>

export const InboxCreatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the inbox.', examples: ['Support'] })
    .exactOptional(),
  avatar: z.file().meta({ description: 'Image file for avatar.' }).exactOptional(),
  greeting_enabled: z
    .boolean()
    .meta({ description: 'Enable greeting message.', examples: [true] })
    .exactOptional(),
  greeting_message: z
    .string()
    .meta({
      description: 'Greeting message to send when greeting messages are enabled.',
      examples: ['Hello, how can I help you?'],
    })
    .exactOptional(),
  enable_email_collect: z
    .boolean()
    .meta({
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
      examples: [true],
    })
    .exactOptional(),
  csat_survey_enabled: z
    .boolean()
    .meta({ description: 'Enable CSAT survey.', examples: [true] })
    .exactOptional(),
  csat_config: z
    .object({
      response_window_days: z
        .int()
        .min(1)
        .default(14)
        .meta({
          description:
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          examples: [1],
        })
        .exactOptional(),
      display_type: z
        .enum(['emoji', 'star'])
        .meta({ description: 'Display style for the CSAT survey.', examples: ['emoji'] })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'Message shown with the CSAT survey.',
          examples: ['Please rate your conversation'],
        })
        .exactOptional(),
      button_text: z
        .string()
        .meta({
          description: 'Text shown on the CSAT survey button.',
          examples: ['Please rate us'],
        })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: 'Language code for the CSAT survey.', examples: ['en'] })
        .exactOptional(),
      survey_rules: z
        .object({
          operator: z
            .string()
            .meta({ examples: ['contains'] })
            .exactOptional(),
          values: z
            .array(z.string())
            .meta({ examples: [['billing']] })
            .exactOptional(),
        })
        .meta({ description: 'Rules that decide when to show the CSAT survey.' })
        .exactOptional(),
    })
    .meta({ description: 'CSAT survey configuration.' })
    .exactOptional(),
  enable_auto_assignment: z
    .boolean()
    .meta({ description: 'Enable Auto Assignment.', examples: [true] })
    .exactOptional(),
  working_hours_enabled: z
    .boolean()
    .meta({ description: 'Enable working hours.', examples: [true] })
    .exactOptional(),
  out_of_office_message: z
    .string()
    .meta({
      description: 'Out of office message to send outside working hours.',
      examples: [
        'We are currently out of office. Please leave a message and we will get back to you.',
      ],
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'Timezone of the inbox.', examples: ['America/New_York'] })
    .exactOptional(),
  allow_messages_after_resolved: z
    .boolean()
    .meta({
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
      examples: [true],
    })
    .exactOptional(),
  lock_to_single_conversation: z
    .boolean()
    .meta({
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      examples: [true],
    })
    .exactOptional(),
  portal_id: z
    .int()
    .meta({ description: 'Id of the help center portal to attach to the inbox.', examples: [1] })
    .exactOptional(),
  sender_name_type: z
    .enum(['friendly', 'professional'])
    .meta({
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      examples: ['friendly'],
    })
    .exactOptional(),
  business_name: z
    .string()
    .meta({
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      examples: ['My Business'],
    })
    .exactOptional(),
  channel: z
    .xor([
      z.intersection(
        InboxCreateWebWidgetChannelPayloadSchema,
        z.object({ type: z.literal('web_widget') }),
      ),
      z.intersection(InboxCreateApiChannelPayloadSchema, z.object({ type: z.literal('api') })),
      z.intersection(InboxCreateEmailChannelPayloadSchema, z.object({ type: z.literal('email') })),
      z.intersection(InboxCreateLineChannelPayloadSchema, z.object({ type: z.literal('line') })),
      z.intersection(
        InboxCreateTelegramChannelPayloadSchema,
        z.object({ type: z.literal('telegram') }),
      ),
      z.intersection(
        InboxCreateWhatsappChannelPayloadSchema,
        z.object({ type: z.literal('whatsapp') }),
      ),
      z.intersection(InboxCreateSmsChannelPayloadSchema, z.object({ type: z.literal('sms') })),
    ])
    .exactOptional(),
})

export type InboxCreatePayload = z.infer<typeof InboxCreatePayloadSchema>

export const InboxUpdateWebWidgetChannelPayloadSchema = z.object({
  website_url: z
    .string()
    .meta({
      description: 'URL at which the widget will be loaded',
      examples: ['https://example.com'],
    })
    .exactOptional(),
  welcome_title: z
    .string()
    .meta({
      description: 'Welcome title to be displayed on the widget',
      examples: ['Welcome to our support'],
    })
    .exactOptional(),
  welcome_tagline: z
    .string()
    .meta({
      description: 'Welcome tagline to be displayed on the widget',
      examples: ['We are here to help you'],
    })
    .exactOptional(),
  widget_color: z
    .string()
    .meta({ description: 'A Hex-color string used to customize the widget', examples: ['#FF5733'] })
    .exactOptional(),
  reply_time: z
    .enum(['in_a_few_minutes', 'in_a_few_hours', 'in_a_day'])
    .meta({
      description: 'Expected reply time shown on the widget',
      examples: ['in_a_few_minutes'],
    })
    .exactOptional(),
  pre_chat_form_enabled: z
    .boolean()
    .meta({
      description: 'Enable the pre-chat form before starting a conversation',
      examples: [false],
    })
    .exactOptional(),
  pre_chat_form_options: z
    .object({})
    .meta({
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
    })
    .exactOptional(),
  continuity_via_email: z
    .boolean()
    .meta({
      description: 'Continue conversations over email when the contact leaves the website',
      examples: [true],
    })
    .exactOptional(),
  hmac_mandatory: z
    .boolean()
    .meta({
      description: 'Require HMAC verification for contacts using the widget',
      examples: [false],
    })
    .exactOptional(),
  allowed_domains: z
    .string()
    .meta({
      description: 'Comma-separated list of domains where the widget is allowed to load',
      examples: ['example.com'],
    })
    .exactOptional(),
  selected_feature_flags: z
    .array(
      z.enum([
        'attachments',
        'emoji_picker',
        'end_conversation',
        'use_inbox_avatar_for_bot',
        'allow_mobile_webview',
      ]),
    )
    .meta({
      description: 'Enabled widget feature flags',
      examples: [['attachments', 'emoji_picker', 'end_conversation']],
    })
    .exactOptional(),
})

export type InboxUpdateWebWidgetChannelPayload = z.infer<
  typeof InboxUpdateWebWidgetChannelPayloadSchema
>

export const InboxUpdateApiChannelPayloadSchema = z.object({
  webhook_url: z
    .string()
    .meta({
      description: 'Webhook URL for API channel inbox callbacks',
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  hmac_mandatory: z
    .boolean()
    .meta({
      description: 'Require HMAC verification for incoming API channel messages',
      examples: [false],
    })
    .exactOptional(),
  additional_attributes: z
    .object({})
    .meta({
      description: 'Additional attributes stored on contacts created through the API channel',
      examples: [{ source: 'mobile_app' }],
    })
    .exactOptional(),
})

export type InboxUpdateApiChannelPayload = z.infer<typeof InboxUpdateApiChannelPayloadSchema>

export const InboxUpdateEmailChannelPayloadSchema = z.object({
  email: z
    .string()
    .meta({ description: 'Email address for the inbox', examples: ['support@example.com'] })
    .exactOptional(),
  imap_enabled: z
    .boolean()
    .meta({ description: 'Enable IMAP for inbound emails', examples: [true] })
    .exactOptional(),
  imap_login: z
    .string()
    .meta({ description: 'IMAP login username', examples: ['support@example.com'] })
    .exactOptional(),
  imap_password: z
    .string()
    .meta({ description: 'IMAP login password', examples: ['your-imap-password'] })
    .exactOptional(),
  imap_address: z
    .string()
    .meta({ description: 'IMAP server address', examples: ['imap.example.com'] })
    .exactOptional(),
  imap_port: z
    .int()
    .meta({ description: 'IMAP server port', examples: [993] })
    .exactOptional(),
  imap_enable_ssl: z
    .boolean()
    .meta({ description: 'Enable SSL for IMAP', examples: [true] })
    .exactOptional(),
  imap_authentication: z
    .string()
    .meta({ description: 'IMAP authentication method', examples: ['plain'] })
    .exactOptional(),
  smtp_enabled: z
    .boolean()
    .meta({ description: 'Enable SMTP for outbound emails', examples: [true] })
    .exactOptional(),
  smtp_login: z
    .string()
    .meta({ description: 'SMTP login username', examples: ['support@example.com'] })
    .exactOptional(),
  smtp_password: z
    .string()
    .meta({ description: 'SMTP login password', examples: ['your-smtp-password'] })
    .exactOptional(),
  smtp_address: z
    .string()
    .meta({ description: 'SMTP server address', examples: ['smtp.example.com'] })
    .exactOptional(),
  smtp_port: z
    .int()
    .meta({ description: 'SMTP server port', examples: [587] })
    .exactOptional(),
  smtp_domain: z
    .string()
    .meta({ description: 'SMTP HELO domain', examples: ['example.com'] })
    .exactOptional(),
  smtp_enable_starttls_auto: z
    .boolean()
    .meta({ description: 'Automatically enable STARTTLS for SMTP', examples: [true] })
    .exactOptional(),
  smtp_enable_ssl_tls: z
    .boolean()
    .meta({ description: 'Enable SSL/TLS for SMTP', examples: [false] })
    .exactOptional(),
  smtp_openssl_verify_mode: z
    .string()
    .meta({ description: 'OpenSSL certificate verification mode for SMTP', examples: ['none'] })
    .exactOptional(),
  smtp_authentication: z
    .string()
    .meta({ description: 'SMTP authentication method', examples: ['login'] })
    .exactOptional(),
  provider: z
    .string()
    .meta({ description: 'Email provider', examples: ['google'] })
    .exactOptional(),
  verified_for_sending: z
    .boolean()
    .meta({ description: 'Whether the inbox is verified for sending emails', examples: [false] })
    .exactOptional(),
})

export type InboxUpdateEmailChannelPayload = z.infer<typeof InboxUpdateEmailChannelPayloadSchema>

export const InboxUpdateLineChannelPayloadSchema = z.object({
  line_channel_id: z
    .string()
    .meta({ description: 'LINE channel ID', examples: ['1234567890'] })
    .exactOptional(),
  line_channel_secret: z
    .string()
    .meta({ description: 'LINE channel secret', examples: ['line-channel-secret'] })
    .exactOptional(),
  line_channel_token: z
    .string()
    .meta({ description: 'LINE channel access token', examples: ['line-channel-token'] })
    .exactOptional(),
})

export type InboxUpdateLineChannelPayload = z.infer<typeof InboxUpdateLineChannelPayloadSchema>

export const InboxUpdateTelegramChannelPayloadSchema = z.object({
  bot_token: z
    .string()
    .meta({ description: 'Telegram bot token', examples: ['123456789:telegram-bot-token'] })
    .exactOptional(),
})

export type InboxUpdateTelegramChannelPayload = z.infer<
  typeof InboxUpdateTelegramChannelPayloadSchema
>

export const InboxUpdateWhatsappChannelPayloadSchema = z.object({
  phone_number: z
    .string()
    .meta({ description: 'WhatsApp phone number', examples: ['+15551234567'] })
    .exactOptional(),
  provider: z
    .enum(['whatsapp_cloud', 'default'])
    .meta({
      description:
        'WhatsApp provider. `default` is supported only for existing deprecated 360dialog setups.',
      examples: ['whatsapp_cloud'],
    })
    .exactOptional(),
  provider_config: z
    .object({
      api_key: z
        .string()
        .meta({ description: 'Provider API key', examples: ['your-api-key'] })
        .exactOptional(),
      phone_number_id: z
        .string()
        .meta({
          description: 'Phone number ID for WhatsApp Cloud',
          examples: ['your-phone-number-id'],
        })
        .exactOptional(),
      business_account_id: z
        .string()
        .meta({
          description: 'Business account ID for WhatsApp Cloud',
          examples: ['your-business-account-id'],
        })
        .exactOptional(),
      app_secret: z
        .string()
        .meta({
          description:
            'App secret of your Meta app, used to verify incoming webhook signatures. Required for manually configured Cloud channels that already have one, when moving an embedded signup channel to manual setup, and when switching a channel to `whatsapp_cloud`. It cannot be removed once set.',
          examples: ['your-app-secret'],
        })
        .exactOptional(),
    })
    .meta({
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
    })
    .exactOptional(),
})

export type InboxUpdateWhatsappChannelPayload = z.infer<
  typeof InboxUpdateWhatsappChannelPayloadSchema
>

export const InboxUpdateSmsChannelPayloadSchema = z.object({
  phone_number: z
    .string()
    .meta({ description: 'SMS phone number', examples: ['+15551234567'] })
    .exactOptional(),
  provider_config: z
    .object({})
    .meta({
      description: 'Provider-specific SMS configuration',
      examples: [
        {
          api_key: 'your-api-key',
          api_secret: 'your-api-secret',
          application_id: 'your-application-id',
          account_id: 'your-account-id',
        },
      ],
    })
    .exactOptional(),
})

export type InboxUpdateSmsChannelPayload = z.infer<typeof InboxUpdateSmsChannelPayloadSchema>

export const InboxUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the inbox.', examples: ['Support'] })
    .exactOptional(),
  avatar: z.file().meta({ description: 'Image file for avatar.' }).exactOptional(),
  greeting_enabled: z
    .boolean()
    .meta({ description: 'Enable greeting message.', examples: [true] })
    .exactOptional(),
  greeting_message: z
    .string()
    .meta({
      description: 'Greeting message to send when greeting messages are enabled.',
      examples: ['Hello, how can I help you?'],
    })
    .exactOptional(),
  enable_email_collect: z
    .boolean()
    .meta({
      description: 'Enable email collection.\n\nAvailable for: `Website`\n',
      examples: [true],
    })
    .exactOptional(),
  csat_survey_enabled: z
    .boolean()
    .meta({ description: 'Enable CSAT survey.', examples: [true] })
    .exactOptional(),
  csat_config: z
    .object({
      response_window_days: z
        .int()
        .min(1)
        .default(14)
        .meta({
          description:
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          examples: [1],
        })
        .exactOptional(),
      display_type: z
        .enum(['emoji', 'star'])
        .meta({ description: 'Display style for the CSAT survey.', examples: ['emoji'] })
        .exactOptional(),
      message: z
        .string()
        .meta({
          description: 'Message shown with the CSAT survey.',
          examples: ['Please rate your conversation'],
        })
        .exactOptional(),
      button_text: z
        .string()
        .meta({
          description: 'Text shown on the CSAT survey button.',
          examples: ['Please rate us'],
        })
        .exactOptional(),
      language: z
        .string()
        .meta({ description: 'Language code for the CSAT survey.', examples: ['en'] })
        .exactOptional(),
      survey_rules: z
        .object({
          operator: z
            .string()
            .meta({ examples: ['contains'] })
            .exactOptional(),
          values: z
            .array(z.string())
            .meta({ examples: [['billing']] })
            .exactOptional(),
        })
        .meta({ description: 'Rules that decide when to show the CSAT survey.' })
        .exactOptional(),
    })
    .meta({ description: 'CSAT survey configuration.' })
    .exactOptional(),
  enable_auto_assignment: z
    .boolean()
    .meta({ description: 'Enable Auto Assignment.', examples: [true] })
    .exactOptional(),
  working_hours_enabled: z
    .boolean()
    .meta({ description: 'Enable working hours.', examples: [true] })
    .exactOptional(),
  out_of_office_message: z
    .string()
    .meta({
      description: 'Out of office message to send outside working hours.',
      examples: [
        'We are currently out of office. Please leave a message and we will get back to you.',
      ],
    })
    .exactOptional(),
  timezone: z
    .string()
    .meta({ description: 'Timezone of the inbox.', examples: ['America/New_York'] })
    .exactOptional(),
  allow_messages_after_resolved: z
    .boolean()
    .meta({
      description: 'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
      examples: [true],
    })
    .exactOptional(),
  lock_to_single_conversation: z
    .boolean()
    .meta({
      description:
        'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
      examples: [true],
    })
    .exactOptional(),
  portal_id: z
    .int()
    .meta({ description: 'Id of the help center portal to attach to the inbox.', examples: [1] })
    .exactOptional(),
  sender_name_type: z
    .enum(['friendly', 'professional'])
    .meta({
      description:
        'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      examples: ['friendly'],
    })
    .exactOptional(),
  business_name: z
    .string()
    .meta({
      description:
        'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
      examples: ['My Business'],
    })
    .exactOptional(),
  branded_email_layout: z
    .string()
    .max(262144)
    .nullable()
    .meta({
      description:
        'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
      examples: ['<html><body>{{ content_for_layout }}</body></html>'],
    })
    .exactOptional(),
  channel: z
    .union([
      InboxUpdateWebWidgetChannelPayloadSchema,
      InboxUpdateApiChannelPayloadSchema,
      InboxUpdateEmailChannelPayloadSchema,
      InboxUpdateLineChannelPayloadSchema,
      InboxUpdateTelegramChannelPayloadSchema,
      InboxUpdateWhatsappChannelPayloadSchema,
      InboxUpdateSmsChannelPayloadSchema,
    ])
    .exactOptional(),
})

export type InboxUpdatePayload = z.infer<typeof InboxUpdatePayloadSchema>

export const AccountBrandedEmailLayoutPayloadSchema = z.object({
  branded_email_layout: z
    .string()
    .max(262144)
    .nullable()
    .meta({
      description:
        'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
      examples: ['<html><body>{{ content_for_layout }}</body></html>'],
    })
    .exactOptional(),
})

export type AccountBrandedEmailLayoutPayload = z.infer<
  typeof AccountBrandedEmailLayoutPayloadSchema
>

export const TeamCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the team', examples: ['Support Team'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the team',
      examples: ['This is a team of support agents'],
    })
    .exactOptional(),
  allow_auto_assign: z
    .boolean()
    .meta({
      description:
        'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
      examples: [true],
    })
    .exactOptional(),
  icon: z
    .string()
    .meta({ description: 'An emoji or icon shown next to the team', examples: ['🚀'] })
    .exactOptional(),
  icon_color: z
    .string()
    .meta({ description: 'The color used for the team icon', examples: ['#6C5CE7'] })
    .exactOptional(),
})

export type TeamCreateUpdatePayload = z.infer<typeof TeamCreateUpdatePayloadSchema>

export const LabelCreateUpdatePayloadSchema = z.object({
  title: z
    .string()
    .meta({ description: 'The label title', examples: ['support'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'A short description for the label',
      examples: ['Conversations that need support follow-up'],
    })
    .exactOptional(),
  color: z
    .string()
    .meta({ description: 'Hex color code for the label', examples: ['#1f93ff'] })
    .exactOptional(),
  show_on_sidebar: z
    .boolean()
    .meta({ description: 'Whether the label should appear in the sidebar', examples: [true] })
    .exactOptional(),
})

export type LabelCreateUpdatePayload = z.infer<typeof LabelCreateUpdatePayloadSchema>

export const CustomFilterCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the custom filter', examples: ['My Custom Filter'] })
    .exactOptional(),
  type: z
    .enum(['conversation', 'contact', 'report'])
    .meta({ description: 'The description about the custom filter', examples: ['conversation'] })
    .exactOptional(),
  query: z
    .object({})
    .meta({ description: 'A query that needs to be saved as a custom filter', examples: [{}] })
    .exactOptional(),
})

export type CustomFilterCreateUpdatePayload = z.infer<typeof CustomFilterCreateUpdatePayloadSchema>

export const WebhookCreateUpdatePayloadSchema = z.object({
  url: z
    .string()
    .meta({
      description: 'The url where the events should be sent',
      examples: ['https://example.com/webhook'],
    })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the webhook' }).exactOptional(),
  subscriptions: z
    .array(
      z.enum([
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
    )
    .meta({
      description: 'The events you want to subscribe to.',
      examples: [['conversation_created', 'conversation_status_changed']],
    })
    .exactOptional(),
})

export type WebhookCreateUpdatePayload = z.infer<typeof WebhookCreateUpdatePayloadSchema>

export const IntegrationsHookCreatePayloadSchema = z.object({
  app_id: z
    .int()
    .meta({
      description: 'The ID of app for which integration hook is being created',
      examples: [1],
    })
    .exactOptional(),
  inbox_id: z
    .int()
    .meta({ description: 'The inbox ID, if the hook is an inbox hook', examples: [1] })
    .exactOptional(),
  status: z
    .int()
    .meta({
      description: 'The status of the integration (0 for inactive, 1 for active)',
      examples: [1],
    })
    .exactOptional(),
  settings: z
    .object({})
    .meta({ description: 'The settings required by the integration', examples: [{}] })
    .exactOptional(),
})

export type IntegrationsHookCreatePayload = z.infer<typeof IntegrationsHookCreatePayloadSchema>

export const IntegrationsHookUpdatePayloadSchema = z.object({
  status: z
    .int()
    .meta({
      description: 'The status of the integration (0 for inactive, 1 for active)',
      examples: [1],
    })
    .exactOptional(),
  settings: z
    .object({})
    .meta({ description: 'The settings required by the integration', examples: [{}] })
    .exactOptional(),
})

export type IntegrationsHookUpdatePayload = z.infer<typeof IntegrationsHookUpdatePayloadSchema>

export const AutomationRuleCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Rule name', examples: ['Add label on message create event'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description about the automation and actions',
      examples: [
        'Add label support and sales on message create event if incoming message content contains text help',
      ],
    })
    .exactOptional(),
  event_name: z
    .enum([
      'conversation_created',
      'conversation_updated',
      'conversation_resolved',
      'message_created',
    ])
    .meta({
      description: 'The event when you want to execute the automation actions',
      examples: ['message_created'],
    })
    .exactOptional(),
  active: z.boolean().meta({ description: 'Enable/disable automation rule' }).exactOptional(),
  actions: z
    .array(
      z.object({}).meta({ examples: [{ action_name: 'add_label', action_params: ['support'] }] }),
    )
    .meta({
      description:
        'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
    })
    .exactOptional(),
  conditions: z
    .array(
      z
        .object({})
        .meta({
          examples: [
            {
              attribute_key: 'content',
              filter_operator: 'contains',
              query_operator: 'OR',
              values: ['help'],
            },
          ],
        }),
    )
    .meta({
      description:
        'Array of conditions on which conversation filter would work, e.g message content contains text help.',
    })
    .exactOptional(),
})

export type AutomationRuleCreateUpdatePayload = z.infer<
  typeof AutomationRuleCreateUpdatePayloadSchema
>

export const PortalCreateUpdatePayloadSchema = z.object({
  color: z
    .string()
    .meta({ description: 'Header color for help-center in hex format', examples: ['#FFFFFF'] })
    .exactOptional(),
  custom_domain: z
    .string()
    .meta({ description: 'Custom domain to display help center.', examples: ['chatwoot.help'] })
    .exactOptional(),
  header_text: z
    .string()
    .meta({ description: 'Help center header', examples: ['Handbook'] })
    .exactOptional(),
  homepage_link: z
    .string()
    .meta({ description: 'link to main dashboard', examples: ['https://www.chatwoot.com/'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name for the portal', examples: ['Handbook'] })
    .exactOptional(),
  page_title: z
    .string()
    .meta({ description: 'Page title for the portal', examples: ['Handbook'] })
    .exactOptional(),
  slug: z
    .string()
    .meta({ description: 'Slug for the portal to display in link', examples: ['handbook'] })
    .exactOptional(),
  archived: z
    .boolean()
    .meta({ description: 'Status to check if portal is live', examples: [false] })
    .exactOptional(),
  config: z
    .object({})
    .meta({
      description: 'Configuration about supporting locales',
      examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
    })
    .exactOptional(),
})

export type PortalCreateUpdatePayload = z.infer<typeof PortalCreateUpdatePayloadSchema>

export const CategoryCreateUpdatePayloadSchema = z.object({
  name: z
    .string()
    .meta({ description: 'The name of the category', examples: ['Category Name'] })
    .exactOptional(),
  description: z
    .string()
    .meta({ description: 'A description for the category', examples: ['Category description'] })
    .exactOptional(),
  position: z
    .int()
    .meta({ description: 'Category position in the portal list to sort', examples: [1] })
    .exactOptional(),
  slug: z
    .string()
    .meta({ description: 'The category slug used in the URL', examples: ['category-name'] })
    .exactOptional(),
  locale: z
    .string()
    .meta({ description: 'The locale of the category', examples: ['en'] })
    .exactOptional(),
  icon: z
    .string()
    .meta({ description: 'The icon of the category as a string (emoji)', examples: ['📚'] })
    .exactOptional(),
  parent_category_id: z
    .int()
    .meta({
      description:
        'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
      examples: [1],
    })
    .exactOptional(),
  associated_category_id: z
    .int()
    .meta({
      description:
        'To associate similar categories to each other, e.g same category of product documentation in different languages',
      examples: [2],
    })
    .exactOptional(),
})

export type CategoryCreateUpdatePayload = z.infer<typeof CategoryCreateUpdatePayloadSchema>

export const ArticleCreateUpdatePayloadSchema = z.object({
  title: z
    .string()
    .meta({ description: 'The title of the article', examples: ['Article Title'] })
    .exactOptional(),
  slug: z
    .string()
    .meta({ description: 'The slug of the article', examples: ['article-title'] })
    .exactOptional(),
  position: z
    .int()
    .meta({ description: 'article position in category', examples: [1] })
    .exactOptional(),
  content: z
    .string()
    .meta({ description: 'The text content.', examples: ['This is the content of the article'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description of the article',
      examples: ['This is the description of the article'],
    })
    .exactOptional(),
  category_id: z
    .int()
    .meta({ description: 'The category id of the article', examples: [1] })
    .exactOptional(),
  author_id: z
    .int()
    .meta({ description: 'The author agent id of the article', examples: [1] })
    .exactOptional(),
  associated_article_id: z
    .int()
    .meta({
      description:
        'To associate similar articles to each other, e.g to provide the link for the reference.',
      examples: [2],
    })
    .exactOptional(),
  status: z
    .int()
    .meta({
      description: 'The status of the article. 0 for draft, 1 for published, 2 for archived',
      examples: [1],
    })
    .exactOptional(),
  locale: z
    .string()
    .meta({ description: 'The locale of the article', examples: ['en'] })
    .exactOptional(),
  meta: z
    .object({})
    .meta({
      description: 'Use for search',
      examples: [
        { tags: ['article_name'], title: 'article title', description: 'article description' },
      ],
    })
    .exactOptional(),
})

export type ArticleCreateUpdatePayload = z.infer<typeof ArticleCreateUpdatePayloadSchema>

export const PublicContactCreateUpdatePayloadSchema = z.object({
  identifier: z
    .string()
    .meta({ description: 'External identifier of the contact', examples: ['1234567890'] })
    .exactOptional(),
  identifier_hash: z
    .string()
    .meta({
      description: 'Identifier hash prepared for HMAC authentication',
      examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
    })
    .exactOptional(),
  email: z
    .string()
    .meta({ description: 'Email of the contact', examples: ['alice@acme.inc'] })
    .exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the contact', examples: ['Alice'] })
    .exactOptional(),
  phone_number: z
    .string()
    .meta({ description: 'Phone number of the contact', examples: ['+123456789'] })
    .exactOptional(),
  avatar: z
    .file()
    .meta({ description: 'Send the form data with the avatar image binary or use the avatar_url' })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({ description: 'Custom attributes of the customer', examples: [{}] })
    .exactOptional(),
})

export type PublicContactCreateUpdatePayload = z.infer<
  typeof PublicContactCreateUpdatePayloadSchema
>

export const PublicMessageCreatePayloadSchema = z.object({
  content: z
    .string()
    .meta({ description: 'Content for the message', examples: ['Hello, how can I help you?'] })
    .exactOptional(),
  echo_id: z
    .string()
    .meta({
      description: 'Temporary identifier which will be passed back via websockets',
      examples: ['1234567890'],
    })
    .exactOptional(),
})

export type PublicMessageCreatePayload = z.infer<typeof PublicMessageCreatePayloadSchema>

export const PublicMessageUpdatePayloadSchema = z.object({
  submitted_values: z
    .object({
      name: z
        .string()
        .meta({ description: 'The name of the submiitted value', examples: ['My Name'] })
        .exactOptional(),
      title: z
        .string()
        .meta({ description: 'The title of the submitted value', examples: ['My Title'] })
        .exactOptional(),
      value: z
        .string()
        .meta({ description: 'The value of the submitted value', examples: ['value'] })
        .exactOptional(),
      csat_survey_response: z
        .object({
          feedback_message: z
            .string()
            .meta({
              description: 'The feedback message of the CSAT survey response',
              examples: ['Great service!'],
            })
            .exactOptional(),
          rating: z
            .int()
            .meta({ description: 'The rating of the CSAT survey response', examples: [5] })
            .exactOptional(),
        })
        .meta({ description: 'The CSAT survey response' })
        .exactOptional(),
    })
    .meta({ description: 'Replies to the Bot Message Types' })
    .exactOptional(),
})

export type PublicMessageUpdatePayload = z.infer<typeof PublicMessageUpdatePayloadSchema>

export const PublicConversationCreatePayloadSchema = z.object({
  custom_attributes: z
    .object({})
    .meta({ description: 'Custom attributes of the conversation', examples: [{}] })
    .exactOptional(),
})

export type PublicConversationCreatePayload = z.infer<typeof PublicConversationCreatePayloadSchema>

export const ExtendedContactSchema = z.intersection(
  ContactSchema,
  z.object({
    id: z.number().meta({ description: 'Id of the user' }).exactOptional(),
    availability_status: z
      .enum(['online', 'offline'])
      .meta({ description: 'Availability status of the user' })
      .exactOptional(),
  }),
)

export type ExtendedContact = z.infer<typeof ExtendedContactSchema>

export const ContactBaseSchema = z.intersection(GenericIdSchema, ContactSchema)

export type ContactBase = z.infer<typeof ContactBaseSchema>

export const ContactListSchema = z.array(ContactSchema).meta({ description: 'array of contacts' })

export type ContactList = z.infer<typeof ContactListSchema>

export const ContactConversationsSchema = z
  .array(
    z.intersection(
      z.intersection(
        ConversationSchema,
        z.object({
          meta: z
            .object({
              sender: z
                .object({
                  additional_attributes: z
                    .object({})
                    .meta({ description: 'The additional attributes of the sender' })
                    .exactOptional(),
                  availability_status: z
                    .string()
                    .meta({ description: 'The availability status of the sender' })
                    .exactOptional(),
                  email: z
                    .string()
                    .nullable()
                    .meta({ description: 'The email of the sender' })
                    .exactOptional(),
                  id: z.number().meta({ description: 'ID fo the sender' }).exactOptional(),
                  name: z.string().meta({ description: 'The name of the sender' }).exactOptional(),
                  phone_number: z
                    .string()
                    .nullable()
                    .meta({ description: 'The phone number of the sender' })
                    .exactOptional(),
                  blocked: z
                    .boolean()
                    .meta({ description: 'Whether the sender is blocked' })
                    .exactOptional(),
                  identifier: z
                    .string()
                    .nullable()
                    .meta({ description: 'The identifier of the sender' })
                    .exactOptional(),
                  thumbnail: z
                    .string()
                    .nullable()
                    .meta({ description: 'Avatar URL of the contact' })
                    .exactOptional(),
                  custom_attributes: z
                    .object({})
                    .meta({ description: 'The custom attributes of the sender' })
                    .exactOptional(),
                  last_activity_at: z
                    .number()
                    .meta({ description: 'The last activity at of the sender' })
                    .exactOptional(),
                  created_at: z
                    .number()
                    .meta({ description: 'The created at of the sender' })
                    .exactOptional(),
                })
                .exactOptional(),
              channel: z.string().meta({ description: 'Channel Type' }).exactOptional(),
              assignee: UserSchema.exactOptional(),
              hmac_verified: z
                .boolean()
                .meta({ description: 'Whether the hmac is verified' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
      z.object({ display_id: z.number().exactOptional() }),
    ),
  )
  .meta({ description: 'array of conversations' })

export type ContactConversations = z.infer<typeof ContactConversationsSchema>

export const ContactLabelsSchema = z.object({
  payload: z.array(z.string()).meta({ description: 'Array of labels' }).exactOptional(),
})

export type ContactLabels = z.infer<typeof ContactLabelsSchema>

export const ConversationListSchema = z.object({
  data: z
    .object({
      meta: z
        .object({
          mine_count: z.number().exactOptional(),
          unassigned_count: z.number().exactOptional(),
          assigned_count: z.number().exactOptional(),
          all_count: z.number().exactOptional(),
        })
        .exactOptional(),
      payload: z
        .array(
          z.intersection(
            z.intersection(GenericIdSchema, ConversationSchema),
            z.object({
              meta: z
                .object({
                  sender: z
                    .object({
                      additional_attributes: z
                        .object({})
                        .meta({ description: 'The additional attributes of the sender' })
                        .exactOptional(),
                      availability_status: z
                        .string()
                        .meta({ description: 'The availability status of the sender' })
                        .exactOptional(),
                      email: z
                        .string()
                        .nullable()
                        .meta({ description: 'The email of the sender' })
                        .exactOptional(),
                      id: z.number().meta({ description: 'ID fo the sender' }).exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the sender' })
                        .exactOptional(),
                      phone_number: z
                        .string()
                        .nullable()
                        .meta({ description: 'The phone number of the sender' })
                        .exactOptional(),
                      blocked: z
                        .boolean()
                        .meta({ description: 'Whether the sender is blocked' })
                        .exactOptional(),
                      identifier: z
                        .string()
                        .nullable()
                        .meta({ description: 'The identifier of the sender' })
                        .exactOptional(),
                      thumbnail: z
                        .string()
                        .nullable()
                        .meta({ description: 'Avatar URL of the contact' })
                        .exactOptional(),
                      custom_attributes: z
                        .object({})
                        .meta({ description: 'The custom attributes of the sender' })
                        .exactOptional(),
                      last_activity_at: z
                        .number()
                        .meta({ description: 'The last activity at of the sender' })
                        .exactOptional(),
                      created_at: z
                        .number()
                        .meta({ description: 'The created at of the sender' })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  channel: z.string().meta({ description: 'Channel Type' }).exactOptional(),
                  assignee: UserSchema.exactOptional(),
                  hmac_verified: z
                    .boolean()
                    .meta({ description: 'Whether the hmac is verified' })
                    .exactOptional(),
                })
                .exactOptional(),
            }),
          ),
        )
        .meta({ description: 'array of conversations' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ConversationList = z.infer<typeof ConversationListSchema>

export const ConversationShowSchema = z.intersection(
  ConversationSchema,
  z.object({
    meta: z
      .object({
        sender: z
          .object({
            additional_attributes: z
              .object({})
              .meta({ description: 'The additional attributes of the sender' })
              .exactOptional(),
            availability_status: z
              .string()
              .meta({ description: 'The availability status of the sender' })
              .exactOptional(),
            email: z
              .string()
              .nullable()
              .meta({ description: 'The email of the sender' })
              .exactOptional(),
            id: z.number().meta({ description: 'ID fo the sender' }).exactOptional(),
            name: z.string().meta({ description: 'The name of the sender' }).exactOptional(),
            phone_number: z
              .string()
              .nullable()
              .meta({ description: 'The phone number of the sender' })
              .exactOptional(),
            blocked: z
              .boolean()
              .meta({ description: 'Whether the sender is blocked' })
              .exactOptional(),
            identifier: z
              .string()
              .nullable()
              .meta({ description: 'The identifier of the sender' })
              .exactOptional(),
            thumbnail: z
              .string()
              .nullable()
              .meta({ description: 'Avatar URL of the contact' })
              .exactOptional(),
            custom_attributes: z
              .object({})
              .meta({ description: 'The custom attributes of the sender' })
              .exactOptional(),
            last_activity_at: z
              .number()
              .meta({ description: 'The last activity at of the sender' })
              .exactOptional(),
            created_at: z
              .number()
              .meta({ description: 'The created at of the sender' })
              .exactOptional(),
          })
          .exactOptional(),
        channel: z.string().meta({ description: 'Channel Type' }).exactOptional(),
        assignee: UserSchema.exactOptional(),
        hmac_verified: z
          .boolean()
          .meta({ description: 'Whether the hmac is verified' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
)

export type ConversationShow = z.infer<typeof ConversationShowSchema>

export const ConversationStatusToggleSchema = z.object({
  meta: z.object({}).exactOptional(),
  payload: z
    .object({
      success: z.boolean().exactOptional(),
      current_status: z.enum(['open', 'resolved']).exactOptional(),
      conversation_id: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type ConversationStatusToggle = z.infer<typeof ConversationStatusToggleSchema>

export const ConversationLabelsSchema = z.object({
  payload: z.array(z.string()).meta({ description: 'Array of labels' }).exactOptional(),
})

export type ConversationLabels = z.infer<typeof ConversationLabelsSchema>

export const AccountSummarySchema = z.object({
  avg_first_response_time: z.string().exactOptional(),
  avg_resolution_time: z.string().exactOptional(),
  conversations_count: z.number().exactOptional(),
  incoming_messages_count: z.number().exactOptional(),
  outgoing_messages_count: z.number().exactOptional(),
  resolutions_count: z.number().exactOptional(),
  previous: z
    .object({
      avg_first_response_time: z.string().exactOptional(),
      avg_resolution_time: z.string().exactOptional(),
      conversations_count: z.number().exactOptional(),
      incoming_messages_count: z.number().exactOptional(),
      outgoing_messages_count: z.number().exactOptional(),
      resolutions_count: z.number().exactOptional(),
    })
    .exactOptional(),
})

export type AccountSummary = z.infer<typeof AccountSummarySchema>

export const AgentConversationMetricsSchema = z.object({
  id: z.number().exactOptional(),
  name: z.string().exactOptional(),
  email: z.string().exactOptional(),
  thumbnail: z.string().exactOptional(),
  availability: z.string().exactOptional(),
  metric: z
    .object({ open: z.number().exactOptional(), unattended: z.number().exactOptional() })
    .exactOptional(),
})

export type AgentConversationMetrics = z.infer<typeof AgentConversationMetricsSchema>

export const ChannelSummarySchema = z
  .record(
    z.string(),
    z
      .object({
        open: z.number().meta({ description: 'Number of open conversations' }).exactOptional(),
        resolved: z
          .number()
          .meta({ description: 'Number of resolved conversations' })
          .exactOptional(),
        pending: z
          .number()
          .meta({ description: 'Number of pending conversations' })
          .exactOptional(),
        snoozed: z
          .number()
          .meta({ description: 'Number of snoozed conversations' })
          .exactOptional(),
        total: z.number().meta({ description: 'Total number of conversations' }).exactOptional(),
      })
      .meta({
        description:
          'Conversation statistics for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
      }),
  )
  .meta({
    description:
      'Channel summary report containing conversation counts grouped by channel type and status. Available in version 4.10.0+.',
    examples: [
      {
        'Channel::WebWidget': { open: 10, resolved: 20, pending: 5, snoozed: 2, total: 37 },
        'Channel::Api': { open: 5, resolved: 15, pending: 3, snoozed: 1, total: 24 },
      },
    ],
  })

export type ChannelSummary = z.infer<typeof ChannelSummarySchema>

export const FirstResponseTimeDistributionSchema = z
  .record(
    z.string(),
    z
      .object({
        '0-1h': z
          .number()
          .meta({
            description: 'Number of conversations with first response time less than 1 hour',
          })
          .exactOptional(),
        '1-4h': z
          .number()
          .meta({
            description: 'Number of conversations with first response time between 1-4 hours',
          })
          .exactOptional(),
        '4-8h': z
          .number()
          .meta({
            description: 'Number of conversations with first response time between 4-8 hours',
          })
          .exactOptional(),
        '8-24h': z
          .number()
          .meta({
            description: 'Number of conversations with first response time between 8-24 hours',
          })
          .exactOptional(),
        '24h+': z
          .number()
          .meta({
            description: 'Number of conversations with first response time greater than 24 hours',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'First response time distribution for a specific channel type (e.g., Channel::WebWidget, Channel::Api)',
      }),
  )
  .meta({
    description:
      'First response time distribution report grouped by channel type. Shows the count of conversations with first response times in different time buckets.',
    examples: [
      {
        'Channel::WebWidget': { '0-1h': 150, '1-4h': 80, '4-8h': 45, '8-24h': 30, '24h+': 15 },
        'Channel::Api': { '0-1h': 75, '1-4h': 40, '4-8h': 20, '8-24h': 10, '24h+': 5 },
      },
    ],
  })

export type FirstResponseTimeDistribution = z.infer<typeof FirstResponseTimeDistributionSchema>

export const InboxLabelMatrixSchema = z
  .object({
    inboxes: z
      .array(
        z.object({
          id: z.number().meta({ description: 'The inbox ID' }).exactOptional(),
          name: z.string().meta({ description: 'The inbox name' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of inboxes included in the report' })
      .exactOptional(),
    labels: z
      .array(
        z.object({
          id: z.number().meta({ description: 'The label ID' }).exactOptional(),
          title: z.string().meta({ description: 'The label title' }).exactOptional(),
        }),
      )
      .meta({ description: 'List of labels included in the report' })
      .exactOptional(),
    matrix: z
      .array(z.array(z.number()))
      .meta({
        description:
          '2D array where matrix[i][j] represents the count of conversations in inboxes[i] with labels[j]',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type InboxLabelMatrix = z.infer<typeof InboxLabelMatrixSchema>

export const OutgoingMessagesCountSchema = z
  .array(
    z.object({
      id: z
        .number()
        .meta({ description: 'The ID of the grouped entity (agent, team, inbox, or label).' })
        .exactOptional(),
      name: z.string().meta({ description: 'The name of the grouped entity.' }).exactOptional(),
      outgoing_messages_count: z
        .number()
        .meta({
          description:
            'The total number of outgoing messages for this entity in the given time range.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description: 'Outgoing messages count report grouped by entity (agent, team, inbox, or label).',
    examples: [
      [
        { id: 1, name: 'Agent One', outgoing_messages_count: 42 },
        { id: 2, name: 'Agent Two', outgoing_messages_count: 18 },
      ],
    ],
  })

export type OutgoingMessagesCount = z.infer<typeof OutgoingMessagesCountSchema>

export const InboxSummarySchema = z
  .array(
    z.object({
      id: z.number().meta({ description: 'The inbox ID' }).exactOptional(),
      conversations_count: z
        .number()
        .meta({ description: 'Number of conversations created in the inbox during the date range' })
        .exactOptional(),
      resolved_conversations_count: z
        .number()
        .meta({
          description: 'Number of conversations resolved in the inbox during the date range',
        })
        .exactOptional(),
      avg_resolution_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        })
        .exactOptional(),
      avg_first_response_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        })
        .exactOptional(),
      avg_reply_time: z
        .number()
        .nullable()
        .meta({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type InboxSummary = z.infer<typeof InboxSummarySchema>

export const AgentSummarySchema = z
  .array(
    z.object({
      id: z.number().meta({ description: 'The agent (user) ID' }).exactOptional(),
      conversations_count: z
        .number()
        .meta({
          description: 'Number of conversations assigned to the agent during the date range',
        })
        .exactOptional(),
      resolved_conversations_count: z
        .number()
        .meta({
          description: 'Number of conversations resolved by the agent during the date range',
        })
        .exactOptional(),
      avg_resolution_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        })
        .exactOptional(),
      avg_first_response_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        })
        .exactOptional(),
      avg_reply_time: z
        .number()
        .nullable()
        .meta({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AgentSummary = z.infer<typeof AgentSummarySchema>

export const TeamSummarySchema = z
  .array(
    z.object({
      id: z.number().meta({ description: 'The team ID' }).exactOptional(),
      conversations_count: z
        .number()
        .meta({ description: 'Number of conversations assigned to the team during the date range' })
        .exactOptional(),
      resolved_conversations_count: z
        .number()
        .meta({ description: 'Number of conversations resolved by the team during the date range' })
        .exactOptional(),
      avg_resolution_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) to resolve conversations. Null if no data available.',
        })
        .exactOptional(),
      avg_first_response_time: z
        .number()
        .nullable()
        .meta({
          description:
            'Average time (in seconds) for the first response. Null if no data available.',
        })
        .exactOptional(),
      avg_reply_time: z
        .number()
        .nullable()
        .meta({
          description: 'Average time (in seconds) between replies. Null if no data available.',
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type TeamSummary = z.infer<typeof TeamSummarySchema>

export const ContactDetailSchema = z.object({
  additional_attributes: z
    .object({
      city: z.string().meta({ description: 'City of the contact' }).exactOptional(),
      country: z.string().meta({ description: 'Country of the contact' }).exactOptional(),
      country_code: z
        .string()
        .nullable()
        .meta({ description: 'Country code of the contact' })
        .exactOptional(),
      created_at_ip: z
        .string()
        .meta({ description: 'IP address when the contact was created' })
        .exactOptional(),
    })
    .meta({ description: 'The object containing additional attributes related to the contact' })
    .exactOptional(),
  custom_attributes: z
    .object({})
    .meta({ description: 'The custom attributes of the contact' })
    .exactOptional(),
  email: z.string().meta({ description: 'The email address of the contact' }).exactOptional(),
  id: z.int().meta({ description: 'The ID of the contact' }).exactOptional(),
  identifier: z
    .string()
    .nullable()
    .meta({ description: 'The identifier of the contact' })
    .exactOptional(),
  name: z.string().meta({ description: 'The name of the contact' }).exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ description: 'The phone number of the contact' })
    .exactOptional(),
  thumbnail: z.string().meta({ description: 'The thumbnail of the contact' }).exactOptional(),
  blocked: z.boolean().meta({ description: 'Whether the contact is blocked' }).exactOptional(),
  type: z.literal('contact').meta({ description: 'The type of entity' }).exactOptional(),
})

export type ContactDetail = z.infer<typeof ContactDetailSchema>

export const MessageDetailedSchema = z.object({
  id: z.number().meta({ description: 'The ID of the message' }).exactOptional(),
  content: z.string().meta({ description: 'The text content of the message' }).exactOptional(),
  inbox_id: z.number().meta({ description: 'The ID of the inbox' }).exactOptional(),
  conversation_id: z.number().meta({ description: 'The ID of the conversation' }).exactOptional(),
  message_type: z
    .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description: 'The type of the message (0: incoming, 1: outgoing, 2: activity, 3: template)',
    })
    .exactOptional(),
  content_type: z
    .enum([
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
    ])
    .meta({ description: 'The type of the message content' })
    .exactOptional(),
  status: z
    .enum(['sent', 'delivered', 'read', 'failed'])
    .meta({ description: 'The status of the message' })
    .exactOptional(),
  content_attributes: z
    .object({
      in_reply_to: z
        .string()
        .nullable()
        .meta({ description: 'ID of the message this is replying to' })
        .exactOptional(),
    })
    .meta({ description: 'The content attributes for each content_type' })
    .exactOptional(),
  echo_id: z
    .string()
    .nullable()
    .meta({ description: 'The echo ID of the message, used for deduplication' })
    .exactOptional(),
  created_at: z
    .int()
    .meta({ description: 'The timestamp when message was created' })
    .exactOptional(),
  private: z
    .boolean()
    .meta({ description: 'The flag which shows whether the message is private or not' })
    .exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({ description: 'The source ID of the message' })
    .exactOptional(),
  sender: ContactDetailSchema.exactOptional(),
  attachments: z
    .array(
      z.object({
        id: z.number().meta({ description: 'The ID of the attachment' }).exactOptional(),
        message_id: z.number().meta({ description: 'The ID of the message' }).exactOptional(),
        file_type: z
          .enum([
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
          ])
          .meta({ description: 'The type of the attached file' })
          .exactOptional(),
        account_id: z.number().meta({ description: 'The ID of the account' }).exactOptional(),
        data_url: z.string().meta({ description: 'The URL of the attached file' }).exactOptional(),
        thumb_url: z
          .string()
          .meta({ description: 'The thumbnail URL of the attached file' })
          .exactOptional(),
        file_size: z
          .number()
          .meta({ description: 'The size of the attached file in bytes' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The list of attachments associated with the message' })
    .exactOptional(),
})

export type MessageDetailed = z.infer<typeof MessageDetailedSchema>

export const ConversationMetaSchema = z.object({
  labels: z
    .array(z.string())
    .meta({ description: 'Labels associated with the conversation' })
    .exactOptional(),
  additional_attributes: z
    .object({
      browser: z
        .object({
          device_name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
          browser_name: z.string().meta({ description: 'Name of the browser' }).exactOptional(),
          platform_name: z.string().meta({ description: 'Name of the platform' }).exactOptional(),
          browser_version: z
            .string()
            .meta({ description: 'Version of the browser' })
            .exactOptional(),
          platform_version: z
            .string()
            .meta({ description: 'Version of the platform' })
            .exactOptional(),
        })
        .exactOptional(),
      referer: z.string().meta({ description: 'Referrer URL' }).exactOptional(),
      initiated_at: z
        .object({
          timestamp: z
            .string()
            .meta({ description: 'Timestamp when the conversation was initiated' })
            .exactOptional(),
        })
        .exactOptional(),
      browser_language: z
        .string()
        .meta({ description: 'Browser language setting' })
        .exactOptional(),
      conversation_language: z
        .string()
        .meta({ description: 'Conversation language' })
        .exactOptional(),
    })
    .meta({ description: 'Additional attributes of the conversation' })
    .exactOptional(),
  contact: ContactDetailSchema.exactOptional(),
  assignee: AgentSchema.nullable()
    .meta({ description: 'The agent assigned to the conversation' })
    .exactOptional(),
  agent_last_seen_at: z
    .string()
    .nullable()
    .meta({ description: 'Timestamp when the agent last saw the conversation' })
    .exactOptional(),
  assignee_last_seen_at: z
    .string()
    .nullable()
    .meta({ description: 'Timestamp when the assignee last saw the conversation' })
    .exactOptional(),
})

export type ConversationMeta = z.infer<typeof ConversationMetaSchema>

export const ConversationMessagesSchema = z.object({
  meta: ConversationMetaSchema.exactOptional(),
  payload: z
    .array(MessageDetailedSchema)
    .meta({ description: 'List of messages in the conversation' })
    .exactOptional(),
})

export type ConversationMessages = z.infer<typeof ConversationMessagesSchema>

export const ContactMetaSchema = z.object({
  count: z.int().meta({ description: 'Total number of contacts' }).exactOptional(),
  current_page: z
    .union([z.string(), z.int()])
    .meta({ description: 'Current page number' })
    .exactOptional(),
})

export type ContactMeta = z.infer<typeof ContactMetaSchema>

export const ContactInboxSchema = z.object({
  source_id: z
    .string()
    .meta({ description: 'Source identifier for the contact inbox' })
    .exactOptional(),
  inbox: z
    .object({
      id: z.int().meta({ description: 'ID of the inbox' }).exactOptional(),
      avatar_url: z.string().meta({ description: 'URL for the inbox avatar' }).exactOptional(),
      channel_id: z.int().meta({ description: 'ID of the channel' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the inbox' }).exactOptional(),
      channel_type: z.string().meta({ description: 'Type of channel' }).exactOptional(),
      provider: z
        .string()
        .nullable()
        .meta({ description: 'Provider of the inbox' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ContactInbox = z.infer<typeof ContactInboxSchema>

export const ContactListItemSchema = z.object({
  additional_attributes: z
    .object({
      city: z.string().meta({ description: 'City of the contact' }).exactOptional(),
      country: z.string().meta({ description: 'Country of the contact' }).exactOptional(),
      country_code: z
        .string()
        .nullable()
        .meta({ description: 'Country code of the contact' })
        .exactOptional(),
      created_at_ip: z
        .string()
        .meta({ description: 'IP address when the contact was created' })
        .exactOptional(),
    })
    .meta({ description: 'The object containing additional attributes related to the contact' })
    .exactOptional(),
  availability_status: z
    .enum(['online', 'offline'])
    .meta({ description: 'Availability status of the contact' })
    .exactOptional(),
  email: z
    .string()
    .nullable()
    .meta({ description: 'The email address of the contact' })
    .exactOptional(),
  id: z.int().meta({ description: 'The ID of the contact' }).exactOptional(),
  name: z.string().meta({ description: 'The name of the contact' }).exactOptional(),
  phone_number: z
    .string()
    .nullable()
    .meta({ description: 'The phone number of the contact' })
    .exactOptional(),
  blocked: z.boolean().meta({ description: 'Whether the contact is blocked' }).exactOptional(),
  identifier: z
    .string()
    .nullable()
    .meta({ description: 'The identifier of the contact' })
    .exactOptional(),
  thumbnail: z.string().meta({ description: 'The thumbnail of the contact' }).exactOptional(),
  custom_attributes: z
    .object({})
    .meta({ description: 'The custom attributes of the contact' })
    .exactOptional(),
  last_activity_at: z
    .int()
    .nullable()
    .meta({ description: 'Timestamp of last activity' })
    .exactOptional(),
  created_at: z.int().meta({ description: 'Timestamp when contact was created' }).exactOptional(),
  contact_inboxes: z
    .array(ContactInboxSchema)
    .meta({ description: 'List of inboxes associated with this contact' })
    .exactOptional(),
})

export type ContactListItem = z.infer<typeof ContactListItemSchema>

export const ContactsListResponseSchema = z.object({
  meta: ContactMetaSchema.exactOptional(),
  payload: z.array(ContactListItemSchema).meta({ description: 'List of contacts' }).exactOptional(),
})

export type ContactsListResponse = z.infer<typeof ContactsListResponseSchema>

export const ContactShowResponseSchema = z.object({
  payload: ContactListItemSchema.exactOptional(),
})

export type ContactShowResponse = z.infer<typeof ContactShowResponseSchema>

export const ContactConversationMessageSchema = z.object({
  id: z.int().meta({ description: 'ID of the message' }).exactOptional(),
  content: z.string().meta({ description: 'Content of the message' }).exactOptional(),
  account_id: z.int().meta({ description: 'ID of the account' }).exactOptional(),
  inbox_id: z.int().meta({ description: 'ID of the inbox' }).exactOptional(),
  conversation_id: z.int().meta({ description: 'ID of the conversation' }).exactOptional(),
  message_type: z.int().meta({ description: 'Type of the message' }).exactOptional(),
  created_at: z.int().meta({ description: 'Timestamp when message was created' }).exactOptional(),
  updated_at: z
    .string()
    .meta({ description: 'Formatted datetime when message was updated' })
    .exactOptional(),
  private: z.boolean().meta({ description: 'Whether the message is private' }).exactOptional(),
  status: z.string().meta({ description: 'Status of the message' }).exactOptional(),
  source_id: z
    .string()
    .nullable()
    .meta({ description: 'Source ID of the message' })
    .exactOptional(),
  content_type: z.string().meta({ description: 'Type of the content' }).exactOptional(),
  content_attributes: z
    .object({})
    .meta({ description: 'Attributes of the content' })
    .exactOptional(),
  sender_type: z.string().nullable().meta({ description: 'Type of the sender' }).exactOptional(),
  sender_id: z.int().nullable().meta({ description: 'ID of the sender' }).exactOptional(),
  external_source_ids: z.object({}).meta({ description: 'External source IDs' }).exactOptional(),
  additional_attributes: z
    .object({})
    .meta({ description: 'Additional attributes of the message' })
    .exactOptional(),
  processed_message_content: z
    .string()
    .nullable()
    .meta({ description: 'Processed message content' })
    .exactOptional(),
  sentiment: z
    .object({})
    .meta({ description: 'Sentiment analysis of the message' })
    .exactOptional(),
  conversation: z
    .object({
      assignee_id: z.int().nullable().meta({ description: 'ID of the assignee' }).exactOptional(),
      unread_count: z.int().meta({ description: 'Count of unread messages' }).exactOptional(),
      last_activity_at: z.int().meta({ description: 'Timestamp of last activity' }).exactOptional(),
      contact_inbox: z
        .object({
          source_id: z
            .string()
            .meta({ description: 'Source ID of the contact inbox' })
            .exactOptional(),
        })
        .meta({ description: 'Contact inbox details' })
        .exactOptional(),
    })
    .meta({ description: 'Conversation details' })
    .exactOptional(),
  sender: z
    .object({
      id: z.int().meta({ description: 'ID of the sender' }).exactOptional(),
      name: z.string().meta({ description: 'Name of the sender' }).exactOptional(),
      available_name: z
        .string()
        .meta({ description: 'Available name of the sender' })
        .exactOptional(),
      avatar_url: z.string().meta({ description: "URL of the sender's avatar" }).exactOptional(),
      type: z.string().meta({ description: 'Type of the sender' }).exactOptional(),
      availability_status: z
        .string()
        .meta({ description: 'Availability status of the sender' })
        .exactOptional(),
      thumbnail: z.string().meta({ description: 'Thumbnail URL of the sender' }).exactOptional(),
    })
    .meta({ description: 'Details of the sender' })
    .exactOptional(),
})

export type ContactConversationMessage = z.infer<typeof ContactConversationMessageSchema>

export const ContactConversationsResponseSchema = z.object({
  payload: z
    .array(
      z.intersection(
        ConversationSchema,
        z.object({
          meta: z
            .object({
              sender: z
                .object({
                  additional_attributes: z
                    .object({})
                    .meta({ description: 'The additional attributes of the sender' })
                    .exactOptional(),
                  availability_status: z
                    .string()
                    .meta({ description: 'The availability status of the sender' })
                    .exactOptional(),
                  email: z
                    .string()
                    .nullable()
                    .meta({ description: 'The email of the sender' })
                    .exactOptional(),
                  id: z.number().meta({ description: 'ID fo the sender' }).exactOptional(),
                  name: z.string().meta({ description: 'The name of the sender' }).exactOptional(),
                  phone_number: z
                    .string()
                    .nullable()
                    .meta({ description: 'The phone number of the sender' })
                    .exactOptional(),
                  blocked: z
                    .boolean()
                    .meta({ description: 'Whether the sender is blocked' })
                    .exactOptional(),
                  identifier: z
                    .string()
                    .nullable()
                    .meta({ description: 'The identifier of the sender' })
                    .exactOptional(),
                  thumbnail: z
                    .string()
                    .nullable()
                    .meta({ description: 'Avatar URL of the contact' })
                    .exactOptional(),
                  custom_attributes: z
                    .object({})
                    .meta({ description: 'The custom attributes of the sender' })
                    .exactOptional(),
                  last_activity_at: z
                    .number()
                    .meta({ description: 'The last activity at of the sender' })
                    .exactOptional(),
                  created_at: z
                    .number()
                    .meta({ description: 'The created at of the sender' })
                    .exactOptional(),
                })
                .exactOptional(),
              channel: z.string().meta({ description: 'Channel Type' }).exactOptional(),
              assignee: UserSchema.exactOptional(),
              hmac_verified: z
                .boolean()
                .meta({ description: 'Whether the hmac is verified' })
                .exactOptional(),
            })
            .exactOptional(),
        }),
      ),
    )
    .meta({ description: 'List of conversations for the contact' })
    .exactOptional(),
})

export type ContactConversationsResponse = z.infer<typeof ContactConversationsResponseSchema>

export const ContactableInboxesResponseSchema = z.object({
  payload: z
    .array(ContactInboxSchema)
    .meta({ description: 'List of contactable inboxes for the contact' })
    .exactOptional(),
})

export type ContactableInboxesResponse = z.infer<typeof ContactableInboxesResponseSchema>

export const ReportingEventSchema = z.object({
  id: z.number().meta({ description: 'ID of the reporting event' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Name of the event (e.g., first_response, resolution, reply_time)' })
    .exactOptional(),
  value: z.number().meta({ description: 'Value of the metric in seconds' }).exactOptional(),
  value_in_business_hours: z
    .number()
    .meta({ description: 'Value of the metric in seconds, calculated only for business hours' })
    .exactOptional(),
  event_start_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the event started' })
    .exactOptional(),
  event_end_time: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the event ended' })
    .exactOptional(),
  account_id: z.number().meta({ description: 'ID of the account' }).exactOptional(),
  conversation_id: z
    .number()
    .nullable()
    .meta({ description: 'ID of the conversation' })
    .exactOptional(),
  inbox_id: z.number().nullable().meta({ description: 'ID of the inbox' }).exactOptional(),
  user_id: z.number().nullable().meta({ description: 'ID of the user/agent' }).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the reporting event was created' })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The timestamp when the reporting event was last updated' })
    .exactOptional(),
})

export type ReportingEvent = z.infer<typeof ReportingEventSchema>

export const ReportingEventMetaSchema = z.object({
  count: z.int().meta({ description: 'Total number of reporting events' }).exactOptional(),
  current_page: z.int().meta({ description: 'Current page number' }).exactOptional(),
  total_pages: z.int().meta({ description: 'Total number of pages' }).exactOptional(),
})

export type ReportingEventMeta = z.infer<typeof ReportingEventMetaSchema>

export const ReportingEventsListResponseSchema = z.object({
  meta: ReportingEventMetaSchema.exactOptional(),
  payload: z
    .array(ReportingEventSchema)
    .meta({ description: 'List of reporting events' })
    .exactOptional(),
})

export type ReportingEventsListResponse = z.infer<typeof ReportingEventsListResponseSchema>

export const CampaignSchema = z.object({
  id: z
    .int()
    .meta({ description: 'Account-scoped campaign ID. Use this value in campaign API paths.' })
    .exactOptional(),
  title: z.string().exactOptional(),
  description: z.string().nullable().exactOptional(),
  account_id: z.int().exactOptional(),
  inbox: InboxSchema.exactOptional(),
  sender: z
    .any()
    .meta({ description: 'Sender details, or an empty object when no sender is assigned.' })
    .exactOptional(),
  message: z.string().exactOptional(),
  template_params: z.any().nullable().exactOptional(),
  campaign_status: z.enum(['active', 'processing', 'completed']).exactOptional(),
  campaign_type: z
    .enum(['ongoing', 'one_off'])
    .meta({
      description:
        'Derived from the inbox type; website campaigns are ongoing and supported messaging campaigns are one-off.',
    })
    .exactOptional(),
  enabled: z.boolean().exactOptional(),
  scheduled_at: z
    .int()
    .meta({ description: 'Scheduled time in Unix seconds. Only present for one-off campaigns.' })
    .exactOptional(),
  started_at: z
    .int()
    .nullable()
    .meta({ description: 'Start time in Unix seconds. Only present for one-off campaigns.' })
    .exactOptional(),
  completed_at: z
    .int()
    .nullable()
    .meta({ description: 'Completion time in Unix seconds. Only present for one-off campaigns.' })
    .exactOptional(),
  audience: z
    .array(z.object({ type: z.string().exactOptional(), id: z.int().exactOptional() }))
    .nullable()
    .meta({ description: 'Audience for a one-off campaign. Only present for one-off campaigns.' })
    .exactOptional(),
  trigger_rules: z.any().exactOptional(),
  trigger_only_during_business_hours: z.boolean().exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  updated_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Campaign = z.infer<typeof CampaignSchema>

export const CampaignWhatsappTemplateParamsSchema = z.object({
  name: z
    .string()
    .min(1)
    .meta({
      description: "Name of the approved template in the selected inbox's message_templates.",
    }),
  language: z
    .string()
    .min(1)
    .meta({
      description: 'Language code matching that template in the selected inbox.',
      examples: ['en'],
    }),
  namespace: z
    .string()
    .meta({ description: 'Template namespace, when present in the selected template.' })
    .exactOptional(),
  category: z.string().meta({ description: 'Category of the selected template.' }).exactOptional(),
  processed_params: z
    .object({
      body: z.record(z.string(), z.string()).exactOptional(),
      header: z
        .any()
        .meta({
          description:
            'Text parameter values or media_url, media_type, and optional media_name for a media header.',
        })
        .exactOptional(),
      footer: z.record(z.string(), z.string()).exactOptional(),
      buttons: z.array(z.any()).exactOptional(),
    })
    .meta({
      description:
        "Values for the selected template's variables, grouped by component. Supply all parameters needed by that template. May be omitted for a template without variables. Body keys use positional numbers or the template's named parameters. Liquid expressions such as {{ contact.name }} are rendered separately for each recipient.",
      examples: [{ body: { '1': '{{ contact.name }}' } }],
    })
    .exactOptional(),
})

export type CampaignWhatsappTemplateParams = z.infer<typeof CampaignWhatsappTemplateParamsSchema>

export const CampaignFieldsSchema = z.object({
  title: z.string().meta({ description: 'Campaign title.' }).exactOptional(),
  description: z
    .string()
    .nullable()
    .meta({ description: 'Internal description of the campaign.' })
    .exactOptional(),
  inbox_id: z
    .int()
    .meta({
      description:
        'ID of an inbox in this account. Supported inbox types are Website, Twilio SMS, SMS, and WhatsApp.',
    })
    .exactOptional(),
  sender_id: z
    .int()
    .nullable()
    .meta({ description: 'ID of a user in this account to use as the campaign sender.' })
    .exactOptional(),
  message: z.string().meta({ description: 'Campaign message content.' }).exactOptional(),
  enabled: z
    .boolean()
    .meta({
      description:
        'Whether an ongoing website campaign is enabled. This does not cancel a scheduled one-off campaign.',
    })
    .exactOptional(),
  scheduled_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'Scheduled time for a one-off campaign, as an ISO 8601 timestamp with timezone. Defaults to the current time when omitted; website campaigns ignore this field. Responses return Unix seconds instead.',
      examples: ['2027-01-15T10:00:00Z'],
    })
    .exactOptional(),
  audience: z
    .array(
      z.object({
        type: z.literal('Label'),
        id: z.int().meta({ description: 'ID of a label in this account.' }),
      }),
    )
    .min(1)
    .meta({
      description:
        'Required when creating a one-off SMS or WhatsApp campaign. Provide at least one label from this account. Contacts matching any selected label are included. When updating, omit this field to retain the existing audience.',
    })
    .exactOptional(),
  trigger_rules: z
    .any()
    .meta({
      description:
        'Website campaign trigger rules. Defaults to an empty object and can be omitted for a one-off campaign.',
      examples: [{ url: 'https://example.com/pricing', time_on_page: 10 }],
    })
    .exactOptional(),
  trigger_only_during_business_hours: z
    .boolean()
    .meta({ description: 'Restrict an ongoing website campaign to inbox business hours.' })
    .exactOptional(),
  template_params: CampaignWhatsappTemplateParamsSchema.exactOptional(),
})

export type CampaignFields = z.infer<typeof CampaignFieldsSchema>

export const CampaignCreatePayloadSchema = z.object({
  campaign: z
    .intersection(
      z.intersection(
        CampaignFieldsSchema,
        z
          .looseObject({})
          .refine((val) => ['title', 'inbox_id', 'message'].every((key) => key in val)),
      ),
      z.union([
        z
          .object({ trigger_rules: z.object({ url: z.url() }) })
          .meta({
            description:
              'For a Website inbox, supply URL trigger rules. An audience is not required.',
          }),
        z
          .looseObject({})
          .refine((val) => ['audience'].every((key) => key in val))
          .meta({
            description: 'For an SMS or Twilio SMS inbox, supply at least one audience label.',
          }),
        z
          .looseObject({})
          .refine((val) => ['audience', 'template_params'].every((key) => key in val))
          .meta({
            description:
              'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
          }),
      ]),
    )
    .meta({
      description:
        'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
    }),
})

export type CampaignCreatePayload = z.infer<typeof CampaignCreatePayloadSchema>

export const CampaignUpdatePayloadSchema = z.object({ campaign: CampaignFieldsSchema })

export type CampaignUpdatePayload = z.infer<typeof CampaignUpdatePayloadSchema>

export const AccountIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AgentBotIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TeamIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const InboxIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const HookIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SourceIdParamsSchema = z.string()
export const ContactSortParamParamsSchema = z.enum([
  'name',
  'email',
  'phone_number',
  'last_activity_at',
  '-name',
  '-email',
  '-phone_number',
  '-last_activity_at',
])
export const ConversationSortParamsSchema = z
  .enum([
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
  ])
  .default('last_activity_at_desc')
export const ConversationIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ConversationUuidParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CustomFilterIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const WebhookIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MessageIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  )
  .default(1)
export const PlatformUserIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ReportTypeParamsSchema = z.enum(['account', 'agent', 'inbox', 'label', 'team'])
export const ReportMetricParamsSchema = z.enum([
  'conversations_count',
  'incoming_messages_count',
  'outgoing_messages_count',
  'avg_first_response_time',
  'avg_resolution_time',
  'resolutions_count',
])
export const PublicInboxIdentifierParamsSchema = z.string()
export const PublicContactIdentifierParamsSchema = z.string()
export const PublicIdentifierHashParamsSchema = z.string()
export const PortalSlugParamsSchema = z.string()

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
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PlatformAccountSchema,
})

export const deletePlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchPlatformApiV1AccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AccountCreateUpdatePayloadSchema,
  response: PlatformAccountSchema,
})

export const getPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AccountUserSchema,
})

export const postPlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AccountUserCreateUpdatePayloadSchema,
  response: z.object({
    account_id: z.int().meta({ description: 'The ID of the account' }).exactOptional(),
    user_id: z.int().meta({ description: 'The ID of the user' }).exactOptional(),
    role: z
      .string()
      .meta({ description: 'whether user is an administrator or agent' })
      .exactOptional(),
  }),
})

export const deletePlatformApiV1AccountsAccountIdAccountUsersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlatformApiV1AgentBotsHandler = defineHandler({
  response: z.array(AgentBotSchema).meta({ description: 'Array of agent bots' }),
})

export const postPlatformApiV1AgentBotsHandler = defineHandler({
  json: PlatformAgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AgentBotSchema,
})

export const deletePlatformApiV1AgentBotsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchPlatformApiV1AgentBotsIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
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
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: UserSchema,
})

export const deletePlatformApiV1UsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchPlatformApiV1UsersIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: UserCreateUpdatePayloadSchema,
  response: UserSchema,
})

export const getPlatformApiV1UsersIdLoginHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    url: z.string().meta({ description: 'SSO url to autenticate the user' }).exactOptional(),
  }),
})

export const postPlatformApiV1UsersIdTokenHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    access_token: z.string().meta({ description: 'Access token of the user' }).exactOptional(),
    expiry: z.int().nullable().meta({ description: 'Expiry timestamp' }).exactOptional(),
    user: z
      .object({
        id: z.int().meta({ description: 'User ID' }).exactOptional(),
        name: z.string().meta({ description: "User's full name" }).exactOptional(),
        display_name: z.string().meta({ description: "User's display name" }).exactOptional(),
        email: z.string().meta({ description: "User's email address" }).exactOptional(),
        pubsub_token: z.string().meta({ description: "User's pubsub token" }).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getPublicApiV1InboxesInboxIdentifierHandler = defineHandler({
  param: z.object({ inbox_identifier: z.string() }),
  response: PublicInboxSchema,
})

export const postPublicApiV1InboxesInboxIdentifierContactsHandler = defineHandler({
  param: z.object({ inbox_identifier: z.string() }),
  json: PublicContactCreateUpdatePayloadSchema,
  response: PublicContactSchema,
})

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler({
  param: z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }),
  response: PublicContactSchema,
})

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierHandler = defineHandler(
  {
    param: z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }),
    json: PublicContactCreateUpdatePayloadSchema,
    response: PublicContactRecordSchema,
  },
)

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    response: z.array(PublicConversationSchema).meta({ description: 'Array of conversations' }),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsHandler =
  defineHandler({
    param: z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    json: PublicConversationCreatePayloadSchema,
    response: PublicConversationSchema,
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    response: PublicConversationSchema,
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    response: PublicConversationSchema,
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTypingHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional(), typing_status: z.string() }),
    json: z.object({
      typing_status: z
        .enum(['on', 'off'])
        .meta({ description: 'The typing status to set', examples: ['on'] })
        .exactOptional(),
    }),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
  })

export const getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    response: z.array(PublicMessageSchema).meta({ description: 'Array of messages' }),
  })

export const postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    json: PublicMessageCreatePayloadSchema,
    response: PublicMessageSchema,
  })

export const patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: z.object({
      inbox_identifier: z.string(),
      contact_identifier: z.string(),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      message_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    query: z.object({ identifier_hash: z.string().exactOptional() }),
    json: PublicMessageUpdatePayloadSchema,
    response: PublicMessageSchema,
  })

export const getSurveyResponsesConversationUuidHandler = defineHandler({
  param: z.object({
    conversation_uuid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getApiV1AccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AccountShowResponseSchema,
})

export const patchApiV1AccountsAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z.object({
    name: z
      .string()
      .meta({ description: 'Name of the account', examples: ['My Account'] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale of the account', examples: ['en'] })
      .exactOptional(),
    domain: z
      .string()
      .meta({ description: 'The domain of the account', examples: ['example.com'] })
      .exactOptional(),
    support_email: z
      .string()
      .meta({ description: 'The support email of the account', examples: ['support@example.com'] })
      .exactOptional(),
    auto_resolve_after: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(10).max(1439856),
          )
          .nullable()
          .meta({
            description: 'Auto resolve conversations after specified minutes',
            examples: [1440],
          }),
      )
      .exactOptional(),
    auto_resolve_message: z
      .string()
      .nullable()
      .meta({
        description: 'Message to send when auto resolving',
        examples: ['This conversation has been automatically resolved due to inactivity'],
      })
      .exactOptional(),
    auto_resolve_ignore_waiting: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .stringbool()
          .nullable()
          .meta({
            description: 'Whether to ignore waiting conversations for auto resolve',
            examples: [false],
          }),
      )
      .exactOptional(),
    industry: z
      .string()
      .meta({ description: 'Industry type', examples: ['Technology'] })
      .exactOptional(),
    company_size: z
      .string()
      .meta({ description: 'Company size', examples: ['50-100'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ description: 'Account timezone', examples: ['UTC'] })
      .exactOptional(),
  }),
  json: AccountUpdatePayloadSchema,
  response: AccountDetailSchema,
})

export const getApiV1AccountsAccountIdAuditLogsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    q: z.string().exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().meta({ examples: ['Inbox'] })),
      )
      .exactOptional(),
    since: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1755388800] })
      .exactOptional(),
    until: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ examples: [1755993599] })
      .exactOptional(),
    sort: z.enum(['desc', 'asc']).default('desc').exactOptional(),
  }),
  response: z.object({
    per_page: z
      .int()
      .meta({ description: 'Number of items per page', examples: [25] })
      .exactOptional(),
    total_entries: z
      .int()
      .meta({ description: 'Total number of audit log entries', examples: [150] })
      .exactOptional(),
    current_page: z
      .int()
      .meta({ description: 'Current page number', examples: [1] })
      .exactOptional(),
    audit_logs: z
      .array(AuditLogSchema)
      .meta({ description: 'Array of audit log entries' })
      .exactOptional(),
  }),
})

export const getApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AgentBotSchema).meta({ description: 'Array of agent bots' }),
})

export const postApiV1AccountsAccountIdAgentBotsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AgentBotSchema,
})

export const deleteApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAgentBotsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AgentBotCreateUpdatePayloadSchema,
  response: AgentBotSchema,
})

export const getApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AgentSchema).meta({ description: 'Array of all active agents' }),
})

export const postApiV1AccountsAccountIdAgentsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AgentCreatePayloadSchema,
  response: AgentSchema,
})

export const deleteApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAgentsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AgentUpdatePayloadSchema,
  response: AgentSchema,
})

export const getApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(CannedResponseSchema).meta({ description: 'Array of all canned responses' }),
})

export const postApiV1AccountsAccountIdCannedResponsesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CannedResponseCreateUpdatePayloadSchema,
  response: CannedResponseSchema,
})

export const deleteApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCannedResponsesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CannedResponseCreateUpdatePayloadSchema,
  response: CannedResponseSchema,
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ attribute_model: z.enum(['0', '1']) }),
  response: z.array(CustomAttributeSchema).meta({ description: 'Array of all custom attributes' }),
})

export const postApiV1AccountsAccountIdCustomAttributeDefinitionsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomAttributeCreateUpdatePayloadSchema,
  response: CustomAttributeSchema,
})

export const getApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomAttributeSchema,
})

export const deleteApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCustomAttributeDefinitionsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomAttributeCreateUpdatePayloadSchema,
  response: CustomAttributeSchema,
})

export const getApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    sort: z
      .enum([
        'name',
        'email',
        'phone_number',
        'last_activity_at',
        '-name',
        '-email',
        '-phone_number',
        '-last_activity_at',
      ])
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ContactCreatePayloadSchema,
  response: ExtendedContactSchema,
})

export const getApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ContactShowResponseSchema,
})

export const putApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: ContactUpdatePayloadSchema,
  response: ContactBaseSchema,
})

export const deleteApiV1AccountsAccountIdContactsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const getApiV1AccountsAccountIdContactsIdConversationsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ContactConversationsResponseSchema,
})

export const getApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ContactLabelsSchema,
})

export const postApiV1AccountsAccountIdContactsIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({
    labels: z
      .array(z.string())
      .meta({
        description: 'Array of labels (comma-separated strings)',
        examples: [['support', 'billing']],
      }),
  }),
  response: ContactLabelsSchema,
})

export const getApiV1AccountsAccountIdContactsSearchHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    q: z.string().exactOptional(),
    sort: z
      .enum([
        'name',
        'email',
        'phone_number',
        'last_activity_at',
        '-name',
        '-email',
        '-phone_number',
        '-last_activity_at',
      ])
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsFilterHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  json: z.object({
    payload: z
      .array(
        z.object({
          attribute_key: z.string().meta({ description: 'filter attribute name' }).exactOptional(),
          filter_operator: z
            .enum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'])
            .meta({ description: 'filter operator name' })
            .exactOptional(),
          values: z
            .array(z.string())
            .meta({ description: 'array of the attribute values to filter' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
              examples: ['America/Sao_Paulo'],
            })
            .exactOptional(),
          query_operator: z
            .enum(['AND', 'OR'])
            .meta({ description: 'query operator name' })
            .exactOptional(),
        }),
      )
      .meta({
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
      })
      .exactOptional(),
  }),
  response: ContactsListResponseSchema,
})

export const postApiV1AccountsAccountIdContactsIdContactInboxesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({
    inbox_id: z.number().meta({ description: 'The ID of the inbox', examples: [1] }),
    source_id: z.string().meta({ description: 'Contact Inbox Source Id' }).exactOptional(),
  }),
  response: ContactInboxesSchema,
})

export const getApiV1AccountsAccountIdContactsIdContactableInboxesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ContactableInboxesResponseSchema,
})

export const postApiV1AccountsAccountIdDataExportsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.strictObject({
    column_names: z
      .array(z.string())
      .default(['id', 'name', 'email', 'phone_number', 'labels'])
      .meta({
        description: 'Contact column names to export. Omitted or empty uses the default columns.',
      })
      .exactOptional(),
    payload: z
      .array(
        z.strictObject({
          attribute_key: z.string(),
          attribute_model: z.string().nullable().exactOptional(),
          filter_operator: z.string(),
          query_operator: z.string().nullable().exactOptional(),
          custom_attribute_type: z.string().nullable().exactOptional(),
          values: z
            .array(z.union([z.string(), z.number(), z.boolean()]))
            .meta({
              description:
                'Values must match the selected attribute and operator; text attributes require strings.',
            }),
          timezone: z
            .string()
            .meta({ description: 'IANA timezone for date filters. Omit to use UTC.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
      })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description:
          'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
      })
      .exactOptional(),
    scope_name: z
      .string()
      .meta({ description: 'Display name for the selection. Does not filter contacts.' })
      .exactOptional(),
  }),
  response: z.object({
    id: z.int(),
    name: z.string().meta({ examples: ['Contacts - 2026-11-09'] }),
    data_type: z.literal('contacts'),
    status: z.enum(['pending', 'processing', 'completed', 'failed']),
    export_options: z
      .object({})
      .meta({
        description:
          'Validated body options with default columns filled in and duplicate columns removed.',
      }),
    processed_records: z.int(),
    total_records: z.int().nullable().exactOptional(),
    error_message: z.string().nullable().exactOptional(),
    initiated_by: z
      .object({
        id: z.int().exactOptional(),
        name: z.string().exactOptional(),
        email: z.string().exactOptional(),
      })
      .nullable()
      .exactOptional(),
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    updated_at: z.iso.datetime({ offset: true }).exactOptional(),
    started_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    completed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    artifacts_expired_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
    stalled: z.boolean().exactOptional(),
    downloadable: z.boolean(),
    can_rerun: z.boolean().exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdActionsContactMergeHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    base_contact_id: z
      .int()
      .meta({
        description: 'ID of the contact that will remain after the merge and receive all data',
        examples: [1],
      }),
    mergee_contact_id: z
      .int()
      .meta({
        description: 'ID of the contact that will be merged into the base contact and deleted',
        examples: [2],
      }),
  }),
  response: ContactBaseSchema,
})

export const getApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: AutomationRuleSchema,
})

export const postApiV1AccountsAccountIdAutomationRulesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AutomationRuleCreateUpdatePayloadSchema,
  response: AutomationRuleSchema,
})

export const getApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: AutomationRuleSchema,
})

export const deleteApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdAutomationRulesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AutomationRuleCreateUpdatePayloadSchema,
  response: AutomationRuleSchema,
})

export const getApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: PortalSchema,
})

export const postApiV1AccountsAccountIdPortalsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: PortalCreateUpdatePayloadSchema,
  response: PortalSchema,
})

export const getApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    portal_slug: z.string(),
  }),
  response: PortalItemSchema,
})

export const patchApiV1AccountsAccountIdPortalsPortalSlugHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    portal_slug: z.string(),
  }),
  json: PortalCreateUpdatePayloadSchema,
  response: PortalSingleSchema,
})

export const postApiV1AccountsAccountIdPortalsPortalSlugCategoriesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    portal_slug: z.string(),
  }),
  json: CategoryCreateUpdatePayloadSchema,
  response: CategorySchema,
})

export const postApiV1AccountsAccountIdPortalsPortalSlugArticlesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    portal_slug: z.string(),
  }),
  json: ArticleCreateUpdatePayloadSchema,
  response: ArticleSchema,
})

export const getApiV1AccountsAccountIdConversationsMetaHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    status: z
      .enum(['all', 'open', 'resolved', 'pending', 'snoozed'])
      .default('open')
      .exactOptional(),
    q: z.string().exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    team_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.object({
    meta: z
      .object({
        mine_count: z.number().exactOptional(),
        unassigned_count: z.number().exactOptional(),
        assigned_count: z.number().exactOptional(),
        all_count: z.number().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    assignee_type: z.enum(['me', 'unassigned', 'all', 'assigned']).default('all').exactOptional(),
    status: z
      .enum(['all', 'open', 'resolved', 'pending', 'snoozed'])
      .default('open')
      .exactOptional(),
    sort_by: z
      .enum([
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
      ])
      .default('last_activity_at_desc')
      .exactOptional(),
    q: z.string().exactOptional(),
    inbox_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    team_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
  }),
  response: ConversationListSchema,
})

export const postApiV1AccountsAccountIdConversationsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: ConversationCreatePayloadSchema,
  response: z.object({
    id: z.number().meta({ description: 'ID of the conversation' }).exactOptional(),
    account_id: z.number().meta({ description: 'Account Id' }).exactOptional(),
    inbox_id: z.number().meta({ description: 'ID of the inbox' }).exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdConversationsFilterHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    sort_by: z
      .enum([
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
      ])
      .default('last_activity_at_desc')
      .exactOptional(),
  }),
  json: z.object({
    payload: z
      .array(
        z.object({
          attribute_key: z.string().meta({ description: 'filter attribute name' }).exactOptional(),
          filter_operator: z
            .enum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'])
            .meta({ description: 'filter operator name' })
            .exactOptional(),
          values: z
            .array(z.string())
            .meta({ description: 'array of the attribute values to filter' })
            .exactOptional(),
          timezone: z
            .string()
            .meta({
              description:
                'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
              examples: ['America/Sao_Paulo'],
            })
            .exactOptional(),
          query_operator: z
            .enum(['AND', 'OR'])
            .meta({ description: 'query operator name' })
            .exactOptional(),
        }),
      )
      .meta({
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
      })
      .exactOptional(),
  }),
  response: ConversationListSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConversationShowSchema,
})

export const patchApiV1AccountsAccountIdConversationsConversationIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    priority: z
      .enum(['urgent', 'high', 'medium', 'low'])
      .nullable()
      .meta({
        description: 'The priority of the conversation. Set to null to clear the priority.',
        examples: ['high'],
      })
      .exactOptional(),
    sla_policy_id: z
      .number()
      .meta({
        description: 'The ID of the SLA policy (Available only in Enterprise edition)',
        examples: [1],
      })
      .exactOptional(),
  }),
  response: ConversationSchema,
})

export const postApiV1AccountsAccountIdConversationsConversationIdToggleStatusHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      status: z
        .enum(['open', 'resolved', 'pending', 'snoozed'])
        .meta({ description: 'The status of the conversation', examples: ['open'] }),
      snoozed_until: z
        .number()
        .meta({
          description:
            'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
          examples: [1757506877],
        })
        .exactOptional(),
    }),
    response: z.object({
      meta: z.object({}).exactOptional(),
      payload: z
        .object({
          success: z.boolean().exactOptional(),
          current_status: z.enum(['open', 'resolved', 'pending', 'snoozed']).exactOptional(),
          conversation_id: z.number().exactOptional(),
        })
        .exactOptional(),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdTogglePriorityHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      priority: z
        .enum(['urgent', 'high', 'medium', 'low'])
        .nullable()
        .meta({
          description:
            'The priority of the conversation. Omit or set to null to clear the priority.',
          examples: ['high'],
        })
        .exactOptional(),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatusHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      typing_status: z
        .enum(['on', 'off'])
        .meta({ description: 'Typing status to set.', examples: ['on'] }),
      is_private: z
        .boolean()
        .meta({ description: 'Whether the typing event is for private notes.', examples: [false] })
        .exactOptional(),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeenHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: ConversationShowSchema,
  })

export const postApiV1AccountsAccountIdConversationsConversationIdCustomAttributesHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      custom_attributes: z
        .object({})
        .meta({
          description: 'The custom attributes to be set for the conversation',
          examples: [{ order_id: '12345', previous_conversation: '67890' }],
        }),
      merge: z
        .boolean()
        .default(false)
        .meta({
          description:
            'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        })
        .exactOptional(),
    }),
    response: z.object({
      custom_attributes: z
        .object({})
        .meta({ description: 'The custom attributes of the conversation' })
        .exactOptional(),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributesHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      custom_attributes: z
        .array(z.string())
        .meta({
          description: 'The list of custom attribute keys to remove from the conversation',
          examples: [['order_id', 'previous_conversation']],
        }),
    }),
    response: z.object({
      custom_attributes: z
        .object({})
        .meta({ description: 'The remaining custom attributes of the conversation' })
        .exactOptional(),
    }),
  })

export const postApiV1AccountsAccountIdConversationsConversationIdAssignmentsHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      assignee_id: z
        .number()
        .meta({ description: 'Id of the assignee user', examples: [1] })
        .exactOptional(),
      team_id: z
        .number()
        .meta({
          description: 'Id of the team. If the assignee_id is present, this param would be ignored',
          examples: [1],
        })
        .exactOptional(),
    }),
    response: UserSchema,
  })

export const getApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: ConversationLabelsSchema,
})

export const postApiV1AccountsAccountIdConversationsConversationIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    labels: z
      .array(z.string())
      .meta({
        description: 'Array of labels (comma-separated strings)',
        examples: [['support', 'billing']],
      }),
  }),
  response: ConversationLabelsSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdReportingEventsHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    response: z
      .array(ReportingEventSchema)
      .meta({ description: 'Array of reporting events for the conversation' }),
  })

export const getApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: BrandedEmailLayoutSchema,
})

export const patchApiV1AccountsAccountIdBrandedEmailLayoutHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: AccountBrandedEmailLayoutPayloadSchema,
  response: BrandedEmailLayoutSchema,
})

export const getApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    payload: z.array(InboxSchema).meta({ description: 'Array of inboxes' }).exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdInboxesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: InboxCreatePayloadSchema,
  response: InboxSchema,
})

export const getApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: InboxSchema,
})

export const patchApiV1AccountsAccountIdInboxesIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: InboxUpdatePayloadSchema,
  response: InboxSchema,
})

export const getApiV1AccountsAccountIdInboxesIdMessageTemplatesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  query: z.object({ name: z.string().exactOptional() }),
  response: z.object({
    payload: z
      .array(z.any())
      .meta({ description: 'Native or Twilio WhatsApp message templates available for the inbox' })
      .exactOptional(),
    meta: z
      .object({
        last_sync_attempt_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'Time when template synchronization was last attempted' })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1AccountsAccountIdInboxesIdAgentBotHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: AgentBotSchema,
})

export const postApiV1AccountsAccountIdInboxesIdSetAgentBotHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: z.object({ agent_bot: z.number().meta({ description: 'Agent bot ID', examples: [1] }) }),
})

export const getApiV1AccountsAccountIdInboxMembersInboxIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    inbox_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    payload: z
      .array(AgentSchema)
      .meta({ description: 'Array of all active agents' })
      .exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    inbox_id: z.int().meta({ description: 'The ID of the inbox', examples: [1] }),
    user_ids: z
      .array(z.int())
      .meta({ description: 'IDs of users to be added to the inbox', examples: [[1]] }),
  }),
  response: z.object({
    payload: z
      .array(AgentSchema)
      .meta({ description: 'Array of all active agents' })
      .exactOptional(),
  }),
})

export const deleteApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    inbox_id: z.string().meta({ description: 'The ID of the inbox' }),
    user_ids: z.array(z.int()).meta({ description: 'IDs of users to be deleted from the inbox' }),
  }),
})

export const patchApiV1AccountsAccountIdInboxMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    inbox_id: z.string().meta({ description: 'The ID of the inbox', examples: [1] }),
    user_ids: z
      .array(z.int())
      .meta({ description: 'IDs of users to be added to the inbox', examples: [[1]] }),
  }),
  response: z.object({
    payload: z
      .array(AgentSchema)
      .meta({ description: 'Array of all active agents' })
      .exactOptional(),
  }),
})

export const getApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    payload: z.array(LabelSchema).meta({ description: 'Array of labels' }).exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdLabelsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: LabelCreateUpdatePayloadSchema,
  response: LabelSchema,
})

export const getApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: LabelSchema,
})

export const deleteApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdLabelsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  json: LabelCreateUpdatePayloadSchema,
  response: LabelSchema,
})

export const getApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    after: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: z.object({
    meta: z
      .object({
        labels: z.array(z.string()).exactOptional(),
        additional_attributes: z.object({}).exactOptional(),
        contact: ContactSchema.exactOptional(),
        assignee: AgentSchema.exactOptional(),
        agent_last_seen_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        assignee_last_seen_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      })
      .exactOptional(),
    payload: z.array(MessageSchema).meta({ description: 'Array of messages' }).exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  form: z
    .object({
      content: z
        .string()
        .meta({ description: 'The content of the message', examples: ['Here is the screenshot'] })
        .exactOptional(),
      message_type: z
        .enum(['outgoing', 'incoming'])
        .meta({ description: 'The type of the message', examples: ['outgoing'] })
        .exactOptional(),
      private: z
        .stringbool()
        .meta({ description: 'Flag to identify if it is a private note', examples: [false] })
        .exactOptional(),
      content_type: z
        .enum(['text', 'input_email', 'cards', 'input_select', 'form', 'article'])
        .meta({ description: 'Content type of the message', examples: ['text'] })
        .exactOptional(),
      content_attributes: z
        .object({})
        .meta({ description: 'Attributes based on the content type', examples: [{}] })
        .exactOptional(),
      'attachments[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.file()),
        )
        .meta({ description: 'Files to attach to the message' })
        .exactOptional(),
    })
    .meta({
      description: 'Form data payload for creating a message with file attachments.',
      examples: [
        {
          content: 'Here is the screenshot',
          message_type: 'outgoing',
          private: false,
          'attachments[]': ['screenshot.png'],
        },
      ],
    }),
  json: ConversationMessageCreatePayloadSchema,
  response: z.intersection(GenericIdSchema, MessageSchema),
})

export const deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      message_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  })

export const patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageIdHandler =
  defineHandler({
    param: z.object({
      account_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      conversation_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      message_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
    json: z.object({
      status: z
        .enum(['sent', 'delivered', 'read', 'failed'])
        .meta({ description: 'The new status of the message' }),
      external_error: z
        .string()
        .meta({ description: 'Error description, stored only when status is failed' })
        .exactOptional(),
    }),
    response: z.intersection(GenericIdSchema, MessageSchema),
  })

export const getApiV1AccountsAccountIdIntegrationsAppsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.object({
    payload: z
      .array(IntegrationsAppSchema)
      .meta({ description: 'Array of Integration apps' })
      .exactOptional(),
  }),
})

export const postApiV1AccountsAccountIdIntegrationsHooksHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: IntegrationsHookCreatePayloadSchema,
  response: IntegrationsHookSchema,
})

export const deleteApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    hook_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdIntegrationsHooksHookIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    hook_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: IntegrationsHookUpdatePayloadSchema,
  response: IntegrationsHookSchema,
})

export const getApiV1ProfileHandler = defineHandler({ response: UserSchema })

export const putApiV1ProfileHandler = defineHandler({
  form: z.object({
    profile: z.object({
      name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      display_name: z.string().exactOptional(),
      message_signature: z.string().exactOptional(),
      phone_number: z.string().exactOptional(),
      current_password: z.string().exactOptional(),
      password: z.string().exactOptional(),
      password_confirmation: z.string().exactOptional(),
      avatar: z.file().exactOptional(),
      ui_settings: z.object({}).exactOptional(),
    }),
  }),
  json: z.object({
    profile: z.object({
      name: z.string().exactOptional(),
      email: z.string().exactOptional(),
      display_name: z.string().exactOptional(),
      message_signature: z.string().exactOptional(),
      phone_number: z.string().exactOptional(),
      current_password: z.string().exactOptional(),
      password: z.string().exactOptional(),
      password_confirmation: z.string().exactOptional(),
      ui_settings: z.object({}).exactOptional(),
    }),
  }),
  response: UserSchema,
})

export const getApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(TeamSchema).meta({ description: 'Array of teams' }),
})

export const postApiV1AccountsAccountIdTeamsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TeamCreateUpdatePayloadSchema,
  response: TeamSchema,
})

export const getApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: TeamSchema,
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdTeamsTeamIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: TeamCreateUpdatePayloadSchema,
  response: TeamSchema,
})

export const getApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(AgentSchema).meta({ description: 'Array of all agents in the team' }),
})

export const postApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    user_ids: z
      .array(z.int())
      .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
  }),
  response: z.array(AgentSchema).meta({ description: 'Array of all active agents' }),
})

export const deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    user_ids: z.array(z.int()).meta({ description: 'IDs of users to be deleted from the team' }),
  }),
})

export const patchApiV1AccountsAccountIdTeamsTeamIdTeamMembersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: z.object({
    user_ids: z
      .array(z.int())
      .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
  }),
  response: z.array(AgentSchema).meta({ description: 'Array of all agents in the team' }),
})

export const getApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ filter_type: z.enum(['conversation', 'contact', 'report']).exactOptional() }),
  response: z.array(CustomFilterSchema).meta({ description: 'Array of custom filters' }),
})

export const postApiV1AccountsAccountIdCustomFiltersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ filter_type: z.enum(['conversation', 'contact', 'report']).exactOptional() }),
  json: CustomFilterCreateUpdatePayloadSchema,
  response: CustomFilterSchema,
})

export const getApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    custom_filter_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CustomFilterSchema,
})

export const deleteApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    custom_filter_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCustomFiltersCustomFilterIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    custom_filter_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CustomFilterCreateUpdatePayloadSchema,
  response: CustomFilterSchema,
})

export const getApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(WebhookSchema).meta({ description: 'Array of webhook objects' }),
})

export const postApiV1AccountsAccountIdWebhooksHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhookCreateUpdatePayloadSchema,
  response: WebhookSchema,
})

export const deleteApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    webhook_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    webhook_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: WebhookCreateUpdatePayloadSchema,
  response: WebhookSchema,
})

export const getApiV1AccountsAccountIdReportingEventsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(1)
      .exactOptional(),
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    inbox_id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    user_id: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: ReportingEventsListResponseSchema,
})

export const getApiV2AccountsAccountIdReportsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    metric: z.enum([
      'conversations_count',
      'incoming_messages_count',
      'outgoing_messages_count',
      'avg_first_response_time',
      'avg_resolution_time',
      'resolutions_count',
    ]),
    type: z.enum(['account', 'agent', 'inbox', 'label', 'team']),
    id: z.string().exactOptional(),
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
  }),
  response: z
    .array(z.object({ value: z.string().exactOptional(), timestamp: z.number().exactOptional() }))
    .meta({ description: 'Array of date based conversation statistics' }),
})

export const getApiV2AccountsAccountIdReportsSummaryHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    type: z.enum(['account', 'agent', 'inbox', 'label', 'team']),
    id: z.string().exactOptional(),
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
  }),
  response: AccountSummarySchema,
})

export const getApiV2AccountsAccountIdReportsConversationsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ type: z.literal('account') }),
  response: z
    .object({
      open: z.number().exactOptional(),
      unattended: z.number().exactOptional(),
      unassigned: z.number().exactOptional(),
    })
    .meta({ description: 'Object of account conversation metrics' }),
})

export const getApiV2AccountsAccountIdReportsConversationsIndexHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ type: z.literal('agent'), user_id: z.string().exactOptional() }),
  response: z
    .array(AgentConversationMetricsSchema)
    .meta({ description: 'Array of agent based conversation metrics' }),
})

export const getApiV2AccountsAccountIdSummaryReportsChannelHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ since: z.string().exactOptional(), until: z.string().exactOptional() }),
  response: ChannelSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsInboxHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    business_hours: z.stringbool().exactOptional(),
  }),
  response: InboxSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsAgentHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    business_hours: z.stringbool().exactOptional(),
  }),
  response: AgentSummarySchema,
})

export const getApiV2AccountsAccountIdSummaryReportsTeamHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    business_hours: z.stringbool().exactOptional(),
  }),
  response: TeamSummarySchema,
})

export const getApiV2AccountsAccountIdReportsFirstResponseTimeDistributionHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({ since: z.string().exactOptional(), until: z.string().exactOptional() }),
  response: FirstResponseTimeDistributionSchema,
})

export const getApiV2AccountsAccountIdReportsInboxLabelMatrixHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    inbox_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    label_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
  }),
  response: InboxLabelMatrixSchema,
})

export const getApiV2AccountsAccountIdReportsOutgoingMessagesCountHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    since: z.string().exactOptional(),
    until: z.string().exactOptional(),
    group_by: z.enum(['agent', 'team', 'inbox', 'label']),
  }),
  response: OutgoingMessagesCountSchema,
})

export const getApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(CampaignSchema),
})

export const postApiV1AccountsAccountIdCampaignsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CampaignCreatePayloadSchema,
  response: CampaignSchema,
})

export const getApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: CampaignSchema,
})

export const deleteApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchApiV1AccountsAccountIdCampaignsIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  json: CampaignUpdatePayloadSchema,
  response: CampaignSchema,
})

export const getAccountsAccountIdConversationsConversationIdMessagesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    conversation_id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  response: ConversationMessagesSchema,
})
