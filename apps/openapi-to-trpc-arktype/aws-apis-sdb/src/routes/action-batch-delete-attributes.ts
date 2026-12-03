import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeletableItemSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchDeleteAttributesRouter = t.router({
  getActionBatchDeleteAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchDeleteAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        Items: type(type(DeletableItemSchema).and('unknown')).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchDeleteAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchDeleteAttributes'",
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
