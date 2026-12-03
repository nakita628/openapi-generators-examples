import { t, type UnwrapSchema } from 'elysia'
import { AccessRequestSchema, PolicySchema } from '../../components/schemas'

export const AccessrequestsInfoModel = {
  accessRequestsInfoBody: t.Object({
    id: t.Optional(
      t.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
    ),
    documentId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier for the document to find a pending request for the current user.',
      }),
    ),
  }),
  accessRequestsInfoResponse200: t.Object({
    data: t.Optional(AccessRequestSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  accessRequestsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AccessrequestsInfoModel = {
  [k in keyof typeof AccessrequestsInfoModel]: UnwrapSchema<(typeof AccessrequestsInfoModel)[k]>
}
