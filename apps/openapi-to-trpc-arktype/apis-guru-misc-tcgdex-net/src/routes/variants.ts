import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CardResumeSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariants: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVariantsVariant: t.procedure
    .input(type({ variant: 'string' }))
    .output(type(CardResumeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
