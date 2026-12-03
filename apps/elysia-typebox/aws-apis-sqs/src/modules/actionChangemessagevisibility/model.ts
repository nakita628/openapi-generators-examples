import { t, type UnwrapSchema } from 'elysia'

export const ActionChangemessagevisibilityModel = {
  GET_ChangeMessageVisibilityParams: t.Object({
    AccountNumber: t.Integer({ maximum: 9007199254740991 }),
    QueueName: t.String(),
  }),
  GET_ChangeMessageVisibilityQuery: t.Object({
    ReceiptHandle: t.String(),
    VisibilityTimeout: t.Integer({ maximum: 9007199254740991 }),
    Action: t.Literal('ChangeMessageVisibility'),
    Version: t.Literal('2012-11-05'),
  }),
  GET_ChangeMessageVisibilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ChangeMessageVisibilityQuery: t.Object({
    Action: t.Literal('ChangeMessageVisibility'),
    Version: t.Literal('2012-11-05'),
  }),
  POST_ChangeMessageVisibilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionChangemessagevisibilityModel = {
  [k in keyof typeof ActionChangemessagevisibilityModel]: UnwrapSchema<
    (typeof ActionChangemessagevisibilityModel)[k]
  >
}
