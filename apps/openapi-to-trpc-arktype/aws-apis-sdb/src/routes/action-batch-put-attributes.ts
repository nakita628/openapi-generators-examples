import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReplaceableItemSchema } from '../components'

const t = initTRPC.create()

export const ActionBatchPutAttributesRouter = t.router({
  getActionBatchPutAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchPutAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        Items: type(type(ReplaceableItemSchema).and('unknown')).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionBatchPutAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'BatchPutAttributes'",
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
