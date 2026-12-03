import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const TemplatesUpdateModel = {
  templatesUpdateBody: t.Object({
    id: t.String({
      description:
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
    }),
    title: t.Optional(t.String({ description: 'The title of the template.' })),
    data: t.Optional(
      t.Object({}, { description: 'The body of the template as a Prosemirror document.' }),
    ),
    icon: t.Optional(
      t.Union([t.String({ description: 'An emoji to use as the template icon.' }), t.Null()]),
    ),
    color: t.Optional(
      t.Union([
        t.String({
          pattern: '^#[0-9A-Fa-f]{6}$',
          description: 'The color of the template icon in hex format.',
        }),
        t.Null(),
      ]),
    ),
    fullWidth: t.Optional(
      t.Boolean({ description: 'Whether the template should be displayed full width.' }),
    ),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Identifier for the collection to which the template belongs. Set to null for a workspace-wide template.',
        }),
        t.Null(),
      ]),
    ),
    publish: t.Optional(
      t.Boolean({
        description:
          'Set to true to publish a draft template so it becomes available to other members.',
      }),
    ),
  }),
  templatesUpdateResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  templatesUpdateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesUpdateModel = {
  [k in keyof typeof TemplatesUpdateModel]: UnwrapSchema<(typeof TemplatesUpdateModel)[k]>
}
