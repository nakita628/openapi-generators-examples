import { t } from 'elysia'

export const PaginationLimitParamsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const PaginationAfterParamsSchema = t.String()

export const PaginationBeforeParamsSchema = t.String()

export const InboxIdOrEmailAddressParamsSchema = t.String()
