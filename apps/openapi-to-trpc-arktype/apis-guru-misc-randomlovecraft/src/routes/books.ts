import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BookSchema, SentenceSchema } from '../components'

const t = initTRPC.create()

export const booksRouter = t.router({
  getBooks: t.procedure.output(type({ 'data?': type(BookSchema).array() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBooksIdSentences: t.procedure
    .input(type({ id: 'string', 'limit?': 'number.integer <= 100' }))
    .output(type({ 'data?': type(SentenceSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
