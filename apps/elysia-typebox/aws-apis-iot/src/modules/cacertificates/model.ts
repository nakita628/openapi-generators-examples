import { t, type UnwrapSchema } from 'elysia'

export const CacertificatesModel = {
  ListCACertificatesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    isAscendingOrder: t.Optional(t.Boolean()),
    templateName: t.Optional(
      t.String({ pattern: '^[0-9A-Za-z_-]+$', minLength: 1, maxLength: 36 }),
    ),
  }),
  ListCACertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CacertificatesModel = {
  [k in keyof typeof CacertificatesModel]: UnwrapSchema<(typeof CacertificatesModel)[k]>
}
