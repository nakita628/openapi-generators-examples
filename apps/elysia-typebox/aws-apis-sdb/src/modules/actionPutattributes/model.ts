import { t, type UnwrapSchema } from 'elysia'
import { BooleanSchema, ReplaceableAttributeSchema, StringSchema } from '../../components/schemas'

export const ActionPutattributesModel = {
  GET_PutAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    ItemName: t.String(),
    Attributes: t.Array(t.Intersect([ReplaceableAttributeSchema, t.Unknown()])),
    Expected: t.Optional(
      t.ObjectString(
        {
          Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Value: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          Exists: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
        },
        {
          description:
            " Specifies the conditions under which data should be updated. If an update condition is specified for a request, the data will only be updated if the condition is satisfied. For example, if an attribute with a specific name and value exists, or if a specific attribute doesn't exist. ",
        },
      ),
    ),
    Action: t.Literal('PutAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_PutAttributesQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('PutAttributes'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionPutattributesModel = {
  [k in keyof typeof ActionPutattributesModel]: UnwrapSchema<(typeof ActionPutattributesModel)[k]>
}
