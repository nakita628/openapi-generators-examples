import { t, type UnwrapSchema } from 'elysia'

export const ActionDeletedomainModel = {
  GET_DeleteDomainQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    Action: t.Literal('DeleteDomain'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_DeleteDomainQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('DeleteDomain'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionDeletedomainModel = {
  [k in keyof typeof ActionDeletedomainModel]: UnwrapSchema<(typeof ActionDeletedomainModel)[k]>
}
