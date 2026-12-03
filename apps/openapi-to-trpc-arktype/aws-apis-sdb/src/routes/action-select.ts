import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionSelectRouter = t.router({
  getActionSelect: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        SelectExpression: 'string',
        'NextToken?': 'string',
        'ConsistentRead?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionSelect: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'Select'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        'NextToken?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
