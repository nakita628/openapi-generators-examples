import { t } from 'elysia'

export const StartParamsSchema = t.String()

export const EndParamsSchema = t.String()

export const DepartmentIdParamsSchema = t.String()

export const AuthTokenParamsSchema = t.String()

export const UserIdParamsSchema = t.String()

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CountParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SortParamsSchema = t.Unknown()
