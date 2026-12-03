import { t, type UnwrapSchema } from 'elysia'
import { PinSchema, PolicySchema } from '../../components/schemas'

export const PinsInfoModel = {
  pinsInfoBody: t.Object({
    documentId: t.String({ format: 'uuid', description: 'Identifier for the pinned document.' }),
    collectionId: t.Optional(
      t.Union([
        t.String({
          format: 'uuid',
          description: 'Identifier for the collection. Omit to retrieve the home screen pin.',
        }),
        t.Null(),
      ]),
    ),
  }),
  pinsInfoResponse200: t.Object({
    data: t.Optional(PinSchema),
    policies: t.Optional(t.Array(PolicySchema)),
  }),
  pinsInfoResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type PinsInfoModel = {
  [k in keyof typeof PinsInfoModel]: UnwrapSchema<(typeof PinsInfoModel)[k]>
}
