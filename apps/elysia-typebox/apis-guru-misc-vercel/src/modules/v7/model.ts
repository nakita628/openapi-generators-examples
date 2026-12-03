import { t, type UnwrapSchema } from 'elysia'

export const V7Model = {
  uploadCertQuery: t.Object({ teamId: t.Optional(t.String()) }),
  uploadCertBody: t.Object(
    {
      ca: t.String({ description: 'The certificate authority' }),
      cert: t.String({ description: 'The certificate' }),
      key: t.String({ description: 'The certificate key' }),
      skipValidation: t.Optional(t.Boolean({ description: 'Skip validation of the certificate' })),
    },
    { additionalProperties: false },
  ),
  uploadCertResponse200: t.Object({
    autoRenew: t.Boolean(),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  issueCertQuery: t.Object({ teamId: t.Optional(t.String()) }),
  issueCertBody: t.Object({
    cns: t.Optional(
      t.Array(t.String(), { description: 'The common names the cert should be issued for' }),
    ),
  }),
  issueCertResponse200: t.Object({
    autoRenew: t.Boolean(),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  getCertByIdParams: t.Object({ id: t.String({ description: 'The cert id' }) }),
  getCertByIdQuery: t.Object({ teamId: t.Optional(t.String()) }),
  getCertByIdResponse200: t.Object({
    autoRenew: t.Boolean(),
    cns: t.Array(t.String()),
    createdAt: t.Number(),
    expiresAt: t.Number(),
    id: t.String(),
  }),
  removeCertParams: t.Object({ id: t.String({ description: 'The cert id to remove' }) }),
  removeCertQuery: t.Object({ teamId: t.Optional(t.String()) }),
  removeCertResponse200: t.Object({}),
} as const

export type V7Model = { [k in keyof typeof V7Model]: UnwrapSchema<(typeof V7Model)[k]> }
