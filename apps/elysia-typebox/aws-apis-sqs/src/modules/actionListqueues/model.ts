import { t, type UnwrapSchema } from 'elysia'

export const ActionListqueuesModel = {
  GET_ListQueuesQuery: t.Object({
    QueueNamePrefix: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('ListQueues'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ListQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ListQueuesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListQueues'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ListQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionListqueuesModel = {
  [k in keyof typeof ActionListqueuesModel]: UnwrapSchema<(typeof ActionListqueuesModel)[k]>
}
