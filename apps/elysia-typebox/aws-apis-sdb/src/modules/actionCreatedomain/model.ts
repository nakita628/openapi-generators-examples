import { t, type UnwrapSchema } from 'elysia'

export const ActionCreatedomainModel = {
  GET_CreateDomainQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    Action: t.Literal('CreateDomain'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_CreateDomainQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('CreateDomain'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionCreatedomainModel = {
  [k in keyof typeof ActionCreatedomainModel]: UnwrapSchema<(typeof ActionCreatedomainModel)[k]>
}
