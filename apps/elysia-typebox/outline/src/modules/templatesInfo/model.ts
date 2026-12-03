import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const TemplatesInfoModel = {
  templatesInfoBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
    }),
  }),
  templatesInfoResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  templatesInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesInfoModel = {
  [k in keyof typeof TemplatesInfoModel]: UnwrapSchema<(typeof TemplatesInfoModel)[k]>
}
