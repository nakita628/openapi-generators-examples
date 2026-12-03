import { t } from 'elysia'

export const UserGroupIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const QueueIdParamsSchema = t.String()

export const ChannelIdInPathParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ClientGravatarParamsSchema = t.Boolean({ default: true })

export const MessageIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const UserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MutedUserIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IncludeSubscribersParamsSchema = t.UnionEnum(['true', 'false', 'partial'], {
  default: 'false',
})

export const IncludeCustomProfileFieldsParamsSchema = t.Boolean({ default: false })

export const DirectMemberOnlyParamsSchema = t.Boolean()

export const ChannelFolderIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const BotIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CustomProfileFieldIdParamsSchema = t.Integer({ maximum: 9007199254740991 })
