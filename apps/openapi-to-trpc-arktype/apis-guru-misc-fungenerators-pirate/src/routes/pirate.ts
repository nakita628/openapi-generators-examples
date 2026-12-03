import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pirateRouter = t.router({
  getPirateGenerateInsult: t.procedure.input(type({ 'limit?': 'number.integer' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPirateGenerateLoremIpsum: t.procedure
    .input(type({ 'type?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateGenerateName: t.procedure
    .input(type({ 'variation?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPirateTranslate: t.procedure.input(type({ text: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
