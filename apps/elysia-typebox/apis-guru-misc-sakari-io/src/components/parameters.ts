import { t } from 'elysia'

export const AccountIdParamsSchema = t.String()

export const ContactIdFilterParamsSchema = t.String()

export const ConversationIdFilterParamsSchema = t.String()

export const EmailParamsSchema = t.String()

export const EmailFilterParamsSchema = t.String()

export const FirstNameParamsSchema = t.String()

export const FirstNameFilterParamsSchema = t.String()

export const LastNameParamsSchema = t.String()

export const LastNameFilterParamsSchema = t.String()

export const LimitParamsSchema = t.Integer({ format: 'int64', minimum: 1, maximum: 100 })

export const MobileParamsSchema = t.String()

export const MobileFilterParamsSchema = t.String()

export const NameFilterParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({
  format: 'int64',
  minimum: 0,
  maximum: 9007199254740991,
})

export const TagsParamsSchema = t.String()

export const TagsFilterParamsSchema = t.String()
