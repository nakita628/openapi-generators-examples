import { t, type UnwrapSchema } from 'elysia'

export const IntegrationsModel = {
  ListAccountIntegrationsQuery: t.Object({
    'next-token': t.Optional(t.String({ minLength: 1, maxLength: 1024 })),
    'max-results': t.Optional(t.Integer({ minimum: 1, maximum: 100 })),
    'include-hidden': t.Optional(t.Boolean()),
  }),
  ListAccountIntegrationsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAccountIntegrationsBody: t.Object({
    Uri: t.String({
      minLength: 1,
      maxLength: 255,
      description: 'The URI of the S3 bucket or any other type of data source.',
    }),
  }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
