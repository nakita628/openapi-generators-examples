import { t, type UnwrapSchema } from 'elysia'
import { AccessRequestSchema, PolicySchema } from '../../components/schemas'

export const AccessrequestsDismissModel = {
  accessRequestsDismissBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
  }),
  accessRequestsDismissResponse200: t.Object({
    data: t.Optional(AccessRequestSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  accessRequestsDismissResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AccessrequestsDismissModel = {
  [k in keyof typeof AccessrequestsDismissModel]: UnwrapSchema<
    (typeof AccessrequestsDismissModel)[k]
  >
}
