import { initTRPC, TRPCError } from '@trpc/server'
import {
  DisassociateFromAdministratorAccountResponseSchema,
  GetAdministratorAccountResponseSchema,
} from '../components'

const t = initTRPC.create()

export const administratorRouter = t.router({
  postAdministratorDisassociate: t.procedure
    .output(DisassociateFromAdministratorAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdministrator: t.procedure.output(GetAdministratorAccountResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
