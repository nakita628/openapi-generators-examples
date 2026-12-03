import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesis20131202ListstreamsModel = {
  ListStreamsQuery: t.Object({ Limit: t.Optional(t.String()), NextToken: t.Optional(t.String()) }),
  ListStreamsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Kinesis_20131202.ListStreams'),
  }),
} as const

export type XAmzTargetKinesis20131202ListstreamsModel = {
  [k in keyof typeof XAmzTargetKinesis20131202ListstreamsModel]: UnwrapSchema<
    (typeof XAmzTargetKinesis20131202ListstreamsModel)[k]
  >
}
