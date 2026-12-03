import { t } from 'elysia'

export const XgafvParamsSchema = t.UnionEnum(['1', '2'], { default: undefined })

export const AccessTokenParamsSchema = t.String()

export const AltParamsSchema = t.UnionEnum(['json', 'media', 'proto'], { default: undefined })

export const CallbackParamsSchema = t.String()

export const FieldsParamsSchema = t.String()

export const KeyParamsSchema = t.String()

export const OauthTokenParamsSchema = t.String()

export const PrettyPrintParamsSchema = t.Boolean()

export const QuotaUserParamsSchema = t.String()

export const UploadTypeParamsSchema = t.String()

export const UploadProtocolParamsSchema = t.String()

export const UserIpParamsSchema = t.String()
