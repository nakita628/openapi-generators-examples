import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const lmRouter = t.router({
  getLmFamily: t.procedure
    .input(type({ 'id?': 'string' }))
    .output(
      type({
        'definition?': 'string',
        'description?': 'string',
        'hypernyms?': 'number[][]',
        'permId?': 'string',
        'requestId?': 'string',
        'wikidata?': 'string',
        'wordnet30?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
