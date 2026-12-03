import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateFromMasterAccountResponseSchema,
  GetMasterAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const masterRouter = t.router({
  postMasterDisassociate: t.procedure
    .output(DisassociateFromMasterAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMaster: t.procedure.output(GetMasterAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
