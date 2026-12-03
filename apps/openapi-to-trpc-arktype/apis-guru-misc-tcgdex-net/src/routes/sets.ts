import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardSchema, SetResumeSchema, SetSchema } from '../components'

const t = initTRPC.create()

export const setsRouter = t.router({
  getSets: t.procedure.output(type(SetResumeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSetsSet: t.procedure
    .input(type({ set: 'string' }))
    .output(SetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSetsSetCardLocalId: t.procedure
    .input(type({ set: 'string', cardLocalId: 'string' }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
