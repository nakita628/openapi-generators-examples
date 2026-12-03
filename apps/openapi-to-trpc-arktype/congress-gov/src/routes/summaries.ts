import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SummariesSchema } from '../components'

const t = initTRPC.create()

export const summariesRouter = t.router({
  getSummaries: t.procedure
    .input(
      type({
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'sort?': 'string',
      }),
    )
    .output(SummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSummariesCongress: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'sort?': 'string',
      }),
    )
    .output(SummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSummariesCongressBillType: t.procedure
    .input(
      type({
        congress:
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        billType: "'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'",
        'format?': "'xml' | 'json'",
        'offset?': 'number.integer',
        'limit?': 'number.integer',
        'fromDateTime?': 'string',
        'toDateTime?': 'string',
        'sort?': 'string',
      }),
    )
    .output(SummariesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
