import { t, type UnwrapSchema } from 'elysia'

export const ActionListqueuetagsModel = {
  GET_ListQueueTagsParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_ListQueueTagsQuery: t.Object({
    Action: t.Literal('ListQueueTags'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ListQueueTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListQueueTagsQuery: t.Object({
    Action: t.Literal('ListQueueTags'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ListQueueTagsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListqueuetagsModel = {
  [k in keyof typeof ActionListqueuetagsModel]: UnwrapSchema<(typeof ActionListqueuetagsModel)[k]>
}
