import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConferenceSchema } from '../components'

const t = initTRPC.create()

export const conferencesRouter = t.router({
  getConferences: t.procedure.output(type(ConferenceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
