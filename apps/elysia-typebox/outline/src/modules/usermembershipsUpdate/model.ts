import { t, type UnwrapSchema } from 'elysia'
import { MembershipSchema, PolicySchema } from '../../components/schemas'

export const UsermembershipsUpdateModel = {
  userMembershipsUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the membership.' }),
    index: t.String({
      description: 'The fractional index to move the document to in the sidebar.',
    }),
  }),
  userMembershipsUpdateResponse200: t.Object({
    data: t.Optional(MembershipSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  userMembershipsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type UsermembershipsUpdateModel = {
  [k in keyof typeof UsermembershipsUpdateModel]: UnwrapSchema<
    (typeof UsermembershipsUpdateModel)[k]
  >
}
