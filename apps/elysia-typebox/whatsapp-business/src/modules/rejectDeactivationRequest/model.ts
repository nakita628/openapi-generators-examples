import { t, type UnwrapSchema } from 'elysia'

export const RejectDeactivationRequestModel = {
  rejectSolutionDeactivationRequestParams: t.Object({
    Version: t.String({ pattern: '^v[0-9]+\\.[0-9]+$' }),
    'Solution-ID': t.String({ pattern: '^[0-9]+$' }),
  }),
  rejectSolutionDeactivationRequestQuery: t.Object({ fields: t.Optional(t.String()) }),
  rejectSolutionDeactivationRequestHeaders: t.Object({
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
  rejectSolutionDeactivationRequestBody: t.Object({
    reject_deactivation_request: t.Boolean({
      example: true,
      description: 'Set to true to reject the pending deactivation request',
    }),
  }),
} as const

export type RejectDeactivationRequestModel = {
  [k in keyof typeof RejectDeactivationRequestModel]: UnwrapSchema<
    (typeof RejectDeactivationRequestModel)[k]
  >
}
