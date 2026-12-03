import { t, type UnwrapSchema } from 'elysia'
import { StringSchema, TagValueSchema } from '../../components/schemas'

export const ActionCreatequeueModel = {
  GET_CreateQueueQuery: t.Object({
    QueueName: t.String(),
    Attribute: t.Optional(t.Record(t.String(), StringSchema)),
    Tag: t.Optional(t.Record(t.String(), TagValueSchema)),
    Action: t.Literal('CreateQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_CreateQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateQueueQuery: t.Object({
    Action: t.Literal('CreateQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_CreateQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreatequeueModel = {
  [k in keyof typeof ActionCreatequeueModel]: UnwrapSchema<(typeof ActionCreatequeueModel)[k]>
}
