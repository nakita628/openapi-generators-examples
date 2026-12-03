import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const shakespeareRouter = t.router({
  getShakespeareGenerateInsult: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateLoremIpsum: t.procedure
    .input(type({ 'type?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareGenerateName: t.procedure
    .input(type({ 'variation?': 'string', 'limit?': 'number.integer' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShakespeareQuote: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getShakespeareTranslate: t.procedure.input(type({ text: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
