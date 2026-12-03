import { t } from 'elysia'

export const AltParamsSchema = t.UnionEnum(['csv', 'json'], { default: undefined })

export const FieldsParamsSchema = t.String()

export const KeyParamsSchema = t.String()

export const OauthTokenParamsSchema = t.String()

export const PrettyPrintParamsSchema = t.Boolean()

export const QuotaUserParamsSchema = t.String()

export const UserIpParamsSchema = t.String()
