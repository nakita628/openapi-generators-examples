import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const TemplatesRestoreModel = {
  templatesRestoreBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
    }),
  }),
  templatesRestoreResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  templatesRestoreResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesRestoreModel = {
  [k in keyof typeof TemplatesRestoreModel]: UnwrapSchema<(typeof TemplatesRestoreModel)[k]>
}
