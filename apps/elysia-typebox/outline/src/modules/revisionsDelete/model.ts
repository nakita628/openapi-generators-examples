import { t, type UnwrapSchema } from 'elysia'

export const RevisionsDeleteModel = {
  revisionsDeleteBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
  }),
  revisionsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  revisionsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type RevisionsDeleteModel = {
  [k in keyof typeof RevisionsDeleteModel]: UnwrapSchema<(typeof RevisionsDeleteModel)[k]>
}
