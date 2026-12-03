import { t, type UnwrapSchema } from 'elysia'
import { AttributeValueSchema } from '../../components/schemas'

export const ActionSubscribeModel = {
  GET_SubscribeQuery: t.Object({
    TopicArn: t.String(),
    Protocol: t.String(),
    Endpoint: t.Optional(t.String()),
    Attributes: t.Optional(t.Record(t.String(), AttributeValueSchema)),
    ReturnSubscriptionArn: t.Optional(t.Boolean()),
    Action: t.Literal('Subscribe'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SubscribeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SubscribeQuery: t.Object({
    Action: t.Literal('Subscribe'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SubscribeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSubscribeModel = {
  [k in keyof typeof ActionSubscribeModel]: UnwrapSchema<(typeof ActionSubscribeModel)[k]>
}
