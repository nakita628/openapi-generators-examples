import { t, type UnwrapSchema } from 'elysia'
import { AccessRequestSchema, PolicySchema } from '../../components/schemas'

export const AccessrequestsCreateModel = {
  accessRequestsCreateBody: t.Object({
    documentId: t.String({
      format: 'uuid',
      description: 'Identifier for the document to request access to.',
    }),
  }),
  accessRequestsCreateResponse200: t.Object({
    data: t.Optional(AccessRequestSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  accessRequestsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AccessrequestsCreateModel = {
  [k in keyof typeof AccessrequestsCreateModel]: UnwrapSchema<(typeof AccessrequestsCreateModel)[k]>
}
