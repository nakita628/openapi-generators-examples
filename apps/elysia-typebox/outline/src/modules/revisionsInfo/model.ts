import { t, type UnwrapSchema } from 'elysia'
import { RevisionDetailSchema } from '../../components/schemas'

export const RevisionsInfoModel = {
  revisionsInfoBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
  }),
  revisionsInfoResponse200: t.Object({ data: t.Optional(RevisionDetailSchema) }),
  revisionsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type RevisionsInfoModel = {
  [k in keyof typeof RevisionsInfoModel]: UnwrapSchema<(typeof RevisionsInfoModel)[k]>
}
