import { t, type UnwrapSchema } from 'elysia'

export const DocumentsDeleteModel = {
  documentsDeleteBody: t.Object({
    id: t.String({
      example: 'hDYep1TPAM',
      description:
        'Unique identifier for the document. Either the UUID or the urlId is acceptable.',
    }),
    permanent: t.Optional(
      t.Boolean({
        example: false,
        description:
          'If set to true the document will be destroyed with no way to recover rather than moved to the trash.',
      }),
    ),
    reason: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'An optional reason for deleting the document. This is stored and returned as `deprecatedReason`.',
        }),
        t.Null(),
      ]),
    ),
  }),
  documentsDeleteResponse200: t.Object({ success: t.Optional(t.Boolean({ example: true })) }),
  documentsDeleteResponse429: t.Object({
    ok: t.Optional(t.Boolean({ example: false })),
    error: t.Optional(t.String({ example: 'rate_limit_exceeded' })),
    status: t.Optional(t.Number({ example: 429 })),
  }),
} as const

export type DocumentsDeleteModel = {
  [k in keyof typeof DocumentsDeleteModel]: UnwrapSchema<(typeof DocumentsDeleteModel)[k]>
}
