import { t, type UnwrapSchema } from 'elysia'
import { DeletableItemSchema } from '../../components/schemas'

export const ActionBatchdeleteattributesModel = {
  GET_BatchDeleteAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    Items: t.Array(t.Intersect([DeletableItemSchema, t.Unknown()])),
    Action: t.Literal('BatchDeleteAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_BatchDeleteAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('BatchDeleteAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionBatchdeleteattributesModel = {
  [k in keyof typeof ActionBatchdeleteattributesModel]: UnwrapSchema<
    (typeof ActionBatchdeleteattributesModel)[k]
  >
}
