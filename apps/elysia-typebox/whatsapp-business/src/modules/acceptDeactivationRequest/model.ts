import { t, type UnwrapSchema } from 'elysia'

export const AcceptDeactivationRequestModel = {
  acceptWhatsAppBusinessSolutionDeactivationRequestParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$', example: 'v23.0' }),
    'Solution-ID': t.String({ example: '12345678901234567' }),
  }),
  acceptWhatsAppBusinessSolutionDeactivationRequestQuery: t.Object({
    fields: t.Optional(t.String({ example: 'id,name,status,status_for_pending_request' })),
  }),
  acceptWhatsAppBusinessSolutionDeactivationRequestHeaders: t.Object({
    'user-agent': t.Optional(
      t.String({
        pattern:
          '^[a-zA-Z0-9\\-_]+\\/[0-9]+\\.[0-9]+\\.[0-9]+(;[a-zA-Z0-9\\-=\\.]+)?(\\s+[a-zA-Z0-9\\-_]+\\/[0-9\\-\\.]+)?$',
        example: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
        default: 'Meta-Business-Messaging-OpenAPI/1.0.0;spec=2025-10-21',
      }),
    ),
    authorization: t.String({
      pattern: '^Bearer\\s+[A-Za-z0-9\\-_.]+.*$',
      example: 'Bearer EAABwzLixnjYBOzYmNMJJGfHq9DgNh...',
    }),
  }),
  acceptWhatsAppBusinessSolutionDeactivationRequestBody: t.Object({}, { example: {} }),
} as const

export type AcceptDeactivationRequestModel = {
  [k in keyof typeof AcceptDeactivationRequestModel]: UnwrapSchema<
    (typeof AcceptDeactivationRequestModel)[k]
  >
}
