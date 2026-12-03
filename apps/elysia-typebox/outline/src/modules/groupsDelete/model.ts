import { t, type UnwrapSchema } from 'elysia'

export const GroupsDeleteModel = {
  groupsDeleteBody: t.Object({ id: t.String({ format: 'uuid' }) }),
  groupsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  groupsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type GroupsDeleteModel = {
  [k in keyof typeof GroupsDeleteModel]: UnwrapSchema<(typeof GroupsDeleteModel)[k]>
}
