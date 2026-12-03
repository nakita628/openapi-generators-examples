import { t, type UnwrapSchema } from 'elysia'

export const TemplatesDeleteModel = {
  templatesDeleteBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
    }),
  }),
  templatesDeleteResponse200: t.Object({ success: t.Optional(t.Boolean()) }),
  templatesDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesDeleteModel = {
  [k in keyof typeof TemplatesDeleteModel]: UnwrapSchema<(typeof TemplatesDeleteModel)[k]>
}
