import { t, type UnwrapSchema } from 'elysia'
import { PolicySchema, TemplateSchema } from '../../components/schemas'

export const TemplatesCreateModel = {
  templatesCreateBody: t.Object({
    id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Optionally provide a specific UUID for the template.',
      }),
    ),
    title: t.Optional(
      t.String({
        maxLength: 255,
        description: 'The title of the template. Required when publishing.',
      }),
    ),
    data: t.Optional(
      t.Object(
        {},
        {
          description:
            'The body of the template as a Prosemirror document. Required when publishing.',
        },
      ),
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
    collectionId: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Identifier for the collection to which the template belongs.',
      }),
    ),
    publish: t.Optional(
      t.Boolean({
        description:
          'Whether the template is available to other members. Set to false to create a draft that is only visible to its creator.',
        default: true,
      }),
    ),
  }),
  templatesCreateResponse200: t.Object({
    data: t.Optional(TemplateSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  templatesCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type TemplatesCreateModel = {
  [k in keyof typeof TemplatesCreateModel]: UnwrapSchema<(typeof TemplatesCreateModel)[k]>
}
