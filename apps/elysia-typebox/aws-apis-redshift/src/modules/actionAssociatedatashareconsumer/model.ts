import { t, type UnwrapSchema } from 'elysia'

export const ActionAssociatedatashareconsumerModel = {
  GET_AssociateDataShareConsumerQuery: t.Object({
    DataShareArn: t.String({ maxLength: 2147483647 }),
    AssociateEntireAccount: t.Optional(t.Boolean()),
    ConsumerArn: t.Optional(t.String({ maxLength: 2147483647 })),
    ConsumerRegion: t.Optional(t.String({ maxLength: 2147483647 })),
    Action: t.Literal('AssociateDataShareConsumer'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_AssociateDataShareConsumerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_AssociateDataShareConsumerQuery: t.Object({
    Action: t.Literal('AssociateDataShareConsumer'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_AssociateDataShareConsumerHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionAssociatedatashareconsumerModel = {
  [k in keyof typeof ActionAssociatedatashareconsumerModel]: UnwrapSchema<
    (typeof ActionAssociatedatashareconsumerModel)[k]
  >
}
