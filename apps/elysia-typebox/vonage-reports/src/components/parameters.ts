import { t } from 'elysia'

export const AccountIdParamsSchema = t.String({ minLength: 8, maxLength: 8 })
