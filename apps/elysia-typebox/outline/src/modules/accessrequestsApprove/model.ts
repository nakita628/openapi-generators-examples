import { t, type UnwrapSchema } from 'elysia'
import { AccessRequestSchema, PolicySchema } from '../../components/schemas'

export const AccessrequestsApproveModel = {
  accessRequestsApproveBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the access request.' }),
    permission: t.Optional(
      t.UnionEnum(['read', 'read_write', 'admin'], {
        description: 'The permission to grant the requesting user.',
        default: 'read',
      }),
    ),
  }),
  accessRequestsApproveResponse200: t.Object({
    data: t.Optional(AccessRequestSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  accessRequestsApproveResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type AccessrequestsApproveModel = {
  [k in keyof typeof AccessrequestsApproveModel]: UnwrapSchema<
    (typeof AccessrequestsApproveModel)[k]
  >
}
