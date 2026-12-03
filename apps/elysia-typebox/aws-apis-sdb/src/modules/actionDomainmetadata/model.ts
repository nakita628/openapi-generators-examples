import { t, type UnwrapSchema } from 'elysia'

export const ActionDomainmetadataModel = {
  GET_DomainMetadataQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    DomainName: t.String(),
    Action: t.Literal('DomainMetadata'),
    Version: t.Literal('2009-04-15'),
  }),
  POST_DomainMetadataQuery: t.Object({
    AWSAccessKeyId: t.String(),
    SignatureMethod: t.String(),
    SignatureVersion: t.String(),
    Timestamp: t.String(),
    Signature: t.String(),
    Action: t.Literal('DomainMetadata'),
    Version: t.Literal('2009-04-15'),
  }),
} as const

export type ActionDomainmetadataModel = {
  [k in keyof typeof ActionDomainmetadataModel]: UnwrapSchema<(typeof ActionDomainmetadataModel)[k]>
}
