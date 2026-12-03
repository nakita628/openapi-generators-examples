import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionGetAttributesRouter = t.router({
  getActionGetAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetAttributes'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2009-04-15'",
        Signature: 'string',
        DomainName: 'string',
        ItemName: 'string',
        'AttributeNames?': type(type(StringSchema).and('unknown')).array(),
        'ConsistentRead?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionGetAttributes: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetAttributes'",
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
