import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const ActionTagqueueModel = {
  GET_TagQueueParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_TagQueueQuery: t.Object({
    Tags: t.Record(t.String(), TagValueSchema),
    Action: t.Literal('TagQueue'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_TagQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TagQueueQuery: t.Object({ Action: t.Literal('TagQueue'), Version: t.Literal('2012-11-05') }),
  POST_TagQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTagqueueModel = {
  [k in keyof typeof ActionTagqueueModel]: UnwrapSchema<(typeof ActionTagqueueModel)[k]>
}
