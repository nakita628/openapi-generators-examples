import { t, type UnwrapSchema } from 'elysia'
import { StreamKeyArnSchema } from '../../components/schemas'

export const BatchgetstreamkeyModel = {
  BatchGetStreamKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetStreamKeyBody: t.Object({
    arns: t.Array(StreamKeyArnSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'Array of ARNs, one per stream key.',
    }),
  }),
} as const

export type BatchgetstreamkeyModel = {
  [k in keyof typeof BatchgetstreamkeyModel]: UnwrapSchema<(typeof BatchgetstreamkeyModel)[k]>
}
