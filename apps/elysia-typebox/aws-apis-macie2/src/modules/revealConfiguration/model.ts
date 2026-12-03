import { t, type UnwrapSchema } from 'elysia'
import { RevealStatusSchema, StringMin1Max2048Schema } from '../../components/schemas'

export const RevealConfigurationModel = {
  GetRevealConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRevealConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateRevealConfigurationBody: t.Object({
    configuration: t.Object(
      {
        kmsKeyId: t.Optional(t.Intersect([StringMin1Max2048Schema, t.Unknown()])),
        status: t.Optional(t.Intersect([RevealStatusSchema, t.Unknown()])),
      },
      {
        description:
          'Specifies the configuration settings for retrieving occurrences of sensitive data reported by findings, and the status of the configuration for an Amazon Macie account. When you enable the configuration for the first time, your request must specify an Key Management Service (KMS) key. Otherwise, an error occurs. Macie uses the specified key to encrypt the sensitive data that you retrieve.',
      },
    ),
  }),
} as const

export type RevealConfigurationModel = {
  [k in keyof typeof RevealConfigurationModel]: UnwrapSchema<(typeof RevealConfigurationModel)[k]>
}
