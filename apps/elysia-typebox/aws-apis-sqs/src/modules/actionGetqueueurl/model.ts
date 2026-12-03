import { t, type UnwrapSchema } from 'elysia'

export const ActionGetqueueurlModel = {
  GET_GetQueueUrlQuery: t.Object({
    QueueName: t.String(),
    QueueOwnerAWSAccountId: t.Optional(t.String()),
    Action: t.Literal('GetQueueUrl'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_GetQueueUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetQueueUrlQuery: t.Object({
    Action: t.Literal('GetQueueUrl'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_GetQueueUrlHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetqueueurlModel = {
  [k in keyof typeof ActionGetqueueurlModel]: UnwrapSchema<(typeof ActionGetqueueurlModel)[k]>
}
