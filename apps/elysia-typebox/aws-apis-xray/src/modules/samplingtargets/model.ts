import { t, type UnwrapSchema } from 'elysia'
import { SamplingStatisticsDocumentSchema } from '../../components/schemas'

export const SamplingtargetsModel = {
  GetSamplingTargetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetSamplingTargetsBody: t.Object({
    SamplingStatisticsDocuments: t.Array(SamplingStatisticsDocumentSchema, {
      maxItems: 25,
      description: 'Information about rules that the service is using to sample requests.',
    }),
  }),
} as const

export type SamplingtargetsModel = {
  [k in keyof typeof SamplingtargetsModel]: UnwrapSchema<(typeof SamplingtargetsModel)[k]>
}
