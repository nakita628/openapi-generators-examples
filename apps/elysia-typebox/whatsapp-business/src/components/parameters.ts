import { t } from 'elysia'

export const UserAgentParamsSchema = t.String({
  pattern:
    '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
  example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
  default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
})

export const ContentTypeParamsSchema = t.UnionEnum(
  ['application/json', 'application/x-www-form-urlencoded', 'multipart/form-data'],
  { example: 'application/json', default: 'application/json' },
)

export const AcceptParamsSchema = t.String({
  example: 'application/json',
  default: 'application/json',
})

export const AuthorizationParamsSchema = t.String({
  pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
  example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
})
