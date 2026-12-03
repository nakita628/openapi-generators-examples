import { t, type UnwrapSchema } from 'elysia'
import { ReplaceableItemSchema } from '../../components/schemas'

export const ActionBatchputattributesModel = {
  GET_BatchPutAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    Items: t.Array(t.Intersect([ReplaceableItemSchema, t.Unknown()])),
    Action: t.Literal('BatchPutAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_BatchPutAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('BatchPutAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionBatchputattributesModel = {
  [k in keyof typeof ActionBatchputattributesModel]: UnwrapSchema<
    (typeof ActionBatchputattributesModel)[k]
  >
}
