import { t, type UnwrapSchema } from 'elysia'
import { ChangeMessageVisibilityBatchRequestEntrySchema } from '../../components/schemas'

export const ActionChangemessagevisibilitybatchModel = {
  GET_ChangeMessageVisibilityBatchParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_ChangeMessageVisibilityBatchQuery: t.Object({
    Entries: t.Array(t.Intersect([ChangeMessageVisibilityBatchRequestEntrySchema, t.Unknown()])),
    Action: t.Literal('ChangeMessageVisibilityBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ChangeMessageVisibilityBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ChangeMessageVisibilityBatchQuery: t.Object({
    Action: t.Literal('ChangeMessageVisibilityBatch'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ChangeMessageVisibilityBatchHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionChangemessagevisibilitybatchModel = {
  [k in keyof typeof ActionChangemessagevisibilitybatchModel]: UnwrapSchema<
    (typeof ActionChangemessagevisibilitybatchModel)[k]
  >
}
