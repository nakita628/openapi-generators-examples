import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionSetqueueattributesModel = {
  GET_SetQueueAttributesParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_SetQueueAttributesQuery: t.Object({
    Attribute: t.Record(t.String(), StringSchema),
    Action: t.Literal('SetQueueAttributes'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_SetQueueAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetQueueAttributesQuery: t.Object({
    Action: t.Literal('SetQueueAttributes'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_SetQueueAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetqueueattributesModel = {
  [k in keyof typeof ActionSetqueueattributesModel]: UnwrapSchema<
    (typeof ActionSetqueueattributesModel)[k]
  >
}
