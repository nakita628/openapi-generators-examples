import { t } from 'elysia'

export const AuthTokenParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const X2faCodeParamsSchema = t.String()

export const X2faMethodParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SortParamsSchema = t.Unknown()

export const CountParamsSchema = t.Integer({ maximum: 9007199254740991 })
