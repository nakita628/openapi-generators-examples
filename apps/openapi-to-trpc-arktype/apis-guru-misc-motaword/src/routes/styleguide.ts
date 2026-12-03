import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountStyleGuideUploadRequestSchema, OperationStatusSchema } from '../components'

const t = initTRPC.create()

export const styleguideRouter = t.router({
  getStyleguide: t.procedure.output(type('string')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postStyleguide: t.procedure
    .input(AccountStyleGuideUploadRequestSchema)
    .output(OperationStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
