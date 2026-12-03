import { t, type UnwrapSchema } from 'elysia'
import { RevisionSchema } from '../../components/schemas'

export const RevisionsUpdateModel = {
  revisionsUpdateBody: t.Object({
    id: t.String({ format: 'uuid', description: 'Unique identifier for the revision.' }),
    name: t.Union([
      t.String({
        maxLength: 255,
        description: 'The name of the revision, or `null` to remove an existing name.',
      }),
      t.Null(),
    ]),
  }),
  revisionsUpdateResponse200: t.Object({ data: t.Optional(RevisionSchema) }),
  revisionsUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type RevisionsUpdateModel = {
  [k in keyof typeof RevisionsUpdateModel]: UnwrapSchema<(typeof RevisionsUpdateModel)[k]>
}
