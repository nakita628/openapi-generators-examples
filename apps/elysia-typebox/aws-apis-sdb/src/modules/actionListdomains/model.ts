import { t, type UnwrapSchema } from 'elysia'

export const ActionListdomainsModel = {
  GET_ListDomainsQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    MaxNumberOfDomains: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListDomains'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_ListDomainsQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    MaxNumberOfDomains: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('ListDomains'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionListdomainsModel = {
  [k in keyof typeof ActionListdomainsModel]: UnwrapSchema<(typeof ActionListdomainsModel)[k]>
}
