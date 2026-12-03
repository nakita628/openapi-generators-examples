import { initTRPC, TRPCError } from '@trpc/server'
import { GetAccountSettingsOutputSchema } from '../components'

const t = initTRPC.create()

export const getAccountSettingsRouter = t.router({
  postGetAccountSettings: t.procedure.output(GetAccountSettingsOutputSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
