import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlansId: t.procedure
    .input(
      type({
        id: 'string',
        'device?': 'string',
        'sub?': 'string',
        'segments?': 'string[]',
        'ff?': type("'all' | 'idp' | 'ldp' | 'hb' | 'rpt' | 'cas' | 'lrl' | 'cd'").array(),
        'lang?': 'string',
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
