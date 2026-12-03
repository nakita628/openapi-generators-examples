import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const docsRouter = t.router({
  getDocsSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(
      type({
        text: type('string').describe('Model-ready rendering of the results'),
        results: type(
          type({ url: 'string', title: 'string', score: 'number.integer', snippets: 'string[]' }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDocsPage: t.procedure
    .input(type({ url: 'string', 'section?': 'string' }))
    .output(type({ text: 'string', source_url: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
