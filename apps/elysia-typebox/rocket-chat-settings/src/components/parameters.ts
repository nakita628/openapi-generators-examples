import { t } from 'elysia'

export const XUserIdParamsSchema = t.String()

export const XAuthTokenParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CountParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SortParamsSchema = t.Unknown()

export const X2faCodeParamsSchema = t.String()

export const X2faMethodParamsSchema = t.String()
