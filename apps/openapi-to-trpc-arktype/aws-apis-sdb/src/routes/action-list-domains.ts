import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListDomainsRouter = t.router({
  getActionListDomains: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': 'number.integer',
        'NextToken?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListDomains: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'ListDomains'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'MaxNumberOfDomains?': 'string',
        'NextToken?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
