import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BusinessNameSchema } from '../components'

const t = initTRPC.create()

export const businessNamesRouter = t.router({
  getBusinessNames: t.procedure.output(type(BusinessNameSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
