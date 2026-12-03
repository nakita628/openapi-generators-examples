import { t, type UnwrapSchema } from 'elysia'
import { PinSchema, PolicySchema } from '../../components/schemas'

export const PinsCreateModel = {
  pinsCreateBody: t.Object({
    documentId: t.String({
      description:
        'Identifier for the document to pin. Either the UUID or the urlId is acceptable.',
    }),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description:
            'Identifier for the collection to pin the document to. Omit to pin to the home screen.',
        }),
        t.Null(),
      ]),
    ),
    index: t.Optional(
      t.String({ description: 'An optional fractional index to control the position of the pin.' }),
    ),
  }),
  pinsCreateResponse200: t.Object({
    data: t.Optional(PinSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  pinsCreateResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type PinsCreateModel = {
  [k in keyof typeof PinsCreateModel]: UnwrapSchema<(typeof PinsCreateModel)[k]>
}
