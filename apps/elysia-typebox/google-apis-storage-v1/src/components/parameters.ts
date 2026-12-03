import { t } from 'elysia'

export const AltParamsSchema = t.Literal('json')

export const FieldsParamsSchema = t.String()

export const KeyParamsSchema = t.String()

export const OauthTokenParamsSchema = t.String()

export const PrettyPrintParamsSchema = t.Boolean()

export const QuotaUserParamsSchema = t.String()

export const UploadTypeParamsSchema = t.String()

export const UserIpParamsSchema = t.String()
