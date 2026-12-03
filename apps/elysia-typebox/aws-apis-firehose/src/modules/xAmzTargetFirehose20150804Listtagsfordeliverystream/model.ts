import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetFirehose20150804ListtagsfordeliverystreamModel = {
  ListTagsForDeliveryStreamHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Firehose_20150804.ListTagsForDeliveryStream'),
  }),
} as const

export type XAmzTargetFirehose20150804ListtagsfordeliverystreamModel = {
  [k in keyof typeof XAmzTargetFirehose20150804ListtagsfordeliverystreamModel]: UnwrapSchema<
    (typeof XAmzTargetFirehose20150804ListtagsfordeliverystreamModel)[k]
  >
}
