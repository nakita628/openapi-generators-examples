import { t, type UnwrapSchema } from 'elysia'
import { ChannelArnSchema } from '../../components/schemas'

export const BatchgetchannelModel = {
  BatchGetChannelHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  BatchGetChannelBody: t.Object({
    arns: t.Array(ChannelArnSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'Array of ARNs, one per channel.',
    }),
  }),
} as const

export type BatchgetchannelModel = {
  [k in keyof typeof BatchgetchannelModel]: UnwrapSchema<(typeof BatchgetchannelModel)[k]>
}
