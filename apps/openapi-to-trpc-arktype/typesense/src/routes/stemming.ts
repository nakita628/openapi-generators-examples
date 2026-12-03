import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StemmingDictionarySchema } from '../components'

const t = initTRPC.create()

export const stemmingRouter = t.router({
  getStemmingDictionaries: t.procedure.output(type({ 'dictionaries?': 'string[]' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStemmingDictionariesDictionaryId: t.procedure
    .input(type({ dictionaryId: 'string' }))
    .output(StemmingDictionarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postStemmingDictionariesImport: t.procedure
    .input(type({ id: 'string', body: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
