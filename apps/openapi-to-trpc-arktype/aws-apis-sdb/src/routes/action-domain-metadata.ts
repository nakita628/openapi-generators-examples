import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionDomainMetadataRouter = t.router({
  getActionDomainMetadata: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'DomainMetadata'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDomainMetadata: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'DomainMetadata'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
