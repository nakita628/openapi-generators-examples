import { t } from 'elysia'

export const TokenSchema = t.Object(
  {
    access_token: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    token_type: t.String(),
    expires_in: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  },
  { title: 'Token' },
)
