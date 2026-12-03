import { t, type UnwrapSchema } from 'elysia'

export const ActionListdeadlettersourcequeuesModel = {
  GET_ListDeadLetterSourceQueuesParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_ListDeadLetterSourceQueuesQuery: t.Object({
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListDeadLetterSourceQueues'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ListDeadLetterSourceQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListDeadLetterSourceQueuesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListDeadLetterSourceQueues'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ListDeadLetterSourceQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListdeadlettersourcequeuesModel = {
  [k in keyof typeof ActionListdeadlettersourcequeuesModel]: UnwrapSchema<
    (typeof ActionListdeadlettersourcequeuesModel)[k]
  >
}
