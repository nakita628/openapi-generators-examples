import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SentenceSchema } from '../components'

const t = initTRPC.create()

export const sentencesRouter = t.router({
  getSentences: t.procedure
    .input(type({ 'limit?': 'number.integer <= 100' }))
    .output(type({ 'data?': type(SentenceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSentencesId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'data?': SentenceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
