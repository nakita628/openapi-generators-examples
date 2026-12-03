import { t, type UnwrapSchema } from 'elysia'

export const ActionGetattributesModel = {
  GET_GetAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    ItemName: t.String(),
    AttributeNames: t.Optional(t.Array(t.String())),
    ConsistentRead: t.Optional(t.Boolean()),
    Action: t.Literal('GetAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_GetAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('GetAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionGetattributesModel = {
  [k in keyof typeof ActionGetattributesModel]: UnwrapSchema<(typeof ActionGetattributesModel)[k]>
}
