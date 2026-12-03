import { t, type UnwrapSchema } from 'elysia'
import { PublishBatchRequestEntrySchema } from '../../components/schemas'

export const ActionPublishbatchModel = {
  GET_PublishBatchQuery: t.Object({
    TopicArn: t.String(),
    PublishBatchRequestEntries: t.Array(PublishBatchRequestEntrySchema),
    Action: t.Literal('PublishBatch'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_PublishBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PublishBatchQuery: t.Object({
    Action: t.Literal('PublishBatch'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_PublishBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPublishbatchModel = {
  [k in keyof typeof ActionPublishbatchModel]: UnwrapSchema<(typeof ActionPublishbatchModel)[k]>
}
