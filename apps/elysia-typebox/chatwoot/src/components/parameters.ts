import { t } from 'elysia'

export const AccountIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AgentBotIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TeamIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const InboxIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const HookIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SourceIdParamsSchema = t.String()

export const ContactSortParamParamsSchema = t.UnionEnum(
  [
    'name',
    'email',
    'phone_number',
    'last_activity_at',
    '-name',
    '-email',
    '-phone_number',
    '-last_activity_at',
  ],
  { default: undefined },
)

export const ConversationSortParamsSchema = t.UnionEnum(
  [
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
  ],
  { default: 'last_activity_at_desc' },
)

export const ConversationIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ConversationUuidParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CustomFilterIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const WebhookIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MessageIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const PageParamsSchema = t.Integer({ maximum: 9007199254740991, default: 1 })

export const PlatformUserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ReportTypeParamsSchema = t.UnionEnum(['account', 'agent', 'inbox', 'label', 'team'], {
  default: undefined,
})

export const ReportMetricParamsSchema = t.UnionEnum(
  [
    'conversations_count',
    'incoming_messages_count',
    'outgoing_messages_count',
    'avg_first_response_time',
    'avg_resolution_time',
    'resolutions_count',
  ],
  { default: undefined },
)

export const PublicInboxIdentifierParamsSchema = t.String()

export const PublicContactIdentifierParamsSchema = t.String()

export const PublicIdentifierHashParamsSchema = t.String()

export const PortalSlugParamsSchema = t.String()
