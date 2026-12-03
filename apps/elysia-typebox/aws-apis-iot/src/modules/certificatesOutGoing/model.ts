import { t, type UnwrapSchema } from 'elysia'

export const CertificatesOutGoingModel = {
  ListOutgoingCertificatesQuery: t.Object({
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListOutgoingCertificatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type CertificatesOutGoingModel = {
  [k in keyof typeof CertificatesOutGoingModel]: UnwrapSchema<(typeof CertificatesOutGoingModel)[k]>
}
