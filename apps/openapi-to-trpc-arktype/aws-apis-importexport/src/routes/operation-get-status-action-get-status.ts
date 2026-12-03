import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const OperationGetStatusActionGetStatusRouter = t.router({
  getOperationGetStatusActionGetStatus: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetStatus'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        JobId: type('string').describe('A unique identifier which refers to a particular job.'),
        'APIVersion?': type('string').describe('Specifies the version of the client tool.'),
        Operation: "'GetStatus'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOperationGetStatusActionGetStatus: t.procedure
    .input(
      type({
        AWSAccessKeyId: 'string',
        Action: "'GetStatus'",
        SignatureMethod: 'string',
        SignatureVersion: 'string',
        Timestamp: 'string',
        Version: "'2010-06-01'",
        Signature: 'string',
        Operation: "'GetStatus'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
