import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetKinesis20131202DescribestreamconsumerModel = {
  DescribeStreamConsumerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('Kinesis_20131202.DescribeStreamConsumer'),
  }),
} as const

export type XAmzTargetKinesis20131202DescribestreamconsumerModel = {
  [k in keyof typeof XAmzTargetKinesis20131202DescribestreamconsumerModel]: UnwrapSchema<
    (typeof XAmzTargetKinesis20131202DescribestreamconsumerModel)[k]
  >
}
