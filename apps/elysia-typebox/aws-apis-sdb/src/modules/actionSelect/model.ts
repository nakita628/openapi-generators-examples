import { t, type UnwrapSchema } from 'elysia'

export const ActionSelectModel = {
  GET_SelectQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    SelectExpression: t.String(),
    NextToken: t.Optional(t.String()),
    ConsistentRead: t.Optional(t.Boolean()),
    Action: t.Literal('Select'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_SelectQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('Select'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionSelectModel = {
  [k in keyof typeof ActionSelectModel]: UnwrapSchema<(typeof ActionSelectModel)[k]>
}
