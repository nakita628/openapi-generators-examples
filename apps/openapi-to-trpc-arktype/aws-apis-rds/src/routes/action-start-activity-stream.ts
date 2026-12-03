import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionStartActivityStreamRouter = t.router({
  getActionStartActivityStream: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        Mode: "'sync' | 'async'",
        KmsKeyId: 'string',
        'ApplyImmediately?': 'boolean',
        'EngineNativeAuditFieldsIncluded?': 'boolean',
        Action: "'StartActivityStream'",
        Version: "'2014-10-31'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionStartActivityStream: t.procedure
    .input(type({ Action: "'StartActivityStream'", Version: "'2014-10-31'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
