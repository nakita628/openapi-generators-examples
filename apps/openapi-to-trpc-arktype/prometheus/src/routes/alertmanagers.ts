import { initTRPC, TRPCError } from '@trpc/server'
import { AlertmanagersOutputBodySchema } from '../components'

const t = initTRPC.create()

export const alertmanagersRouter = t.router({
  getAlertmanagers: t.procedure.output(AlertmanagersOutputBodySchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
