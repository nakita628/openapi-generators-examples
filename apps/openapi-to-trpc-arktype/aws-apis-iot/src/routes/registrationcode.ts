import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteRegistrationCodeResponseSchema,
  GetRegistrationCodeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const registrationcodeRouter = t.router({
  getRegistrationcode: t.procedure.output(GetRegistrationCodeResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteRegistrationcode: t.procedure.output(DeleteRegistrationCodeResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
