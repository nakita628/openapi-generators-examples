import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const DocumentsTemplatizeModel = {
  documentsTemplatizeBody: t.Object({
    id: t.String({ format: 'uuid' }),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Identifier for the collection where the template should be created',
        }),
        t.Null(),
      ]),
    ),
    publish: t.Boolean({ description: 'Whether the new template should be published' }),
  }),
  documentsTemplatizeResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  documentsTemplatizeResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsTemplatizeModel = {
  [k in keyof typeof DocumentsTemplatizeModel]: UnwrapSchema<(typeof DocumentsTemplatizeModel)[k]>
}
