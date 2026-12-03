import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const TemplatesDuplicateModel = {
  templatesDuplicateBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the template to duplicate. Either the UUID or the urlId is acceptable.',
    }),
    title: t.Optional(t.String({ description: 'Override the title of the duplicated template.' })),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            "Identifier for the collection to place the duplicated template in. If not provided, uses the original template's collection.",
        }),
        t.Null(),
      ]),
    ),
  }),
  templatesDuplicateResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  templatesDuplicateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesDuplicateModel = {
  [k in keyof typeof TemplatesDuplicateModel]: UnwrapSchema<(typeof TemplatesDuplicateModel)[k]>
}
