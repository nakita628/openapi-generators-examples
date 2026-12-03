import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListKeywordsForDataSourceResponseSchema } from '../components'

const t = initTRPC.create()

export const dataSourceKeywordsSourceRouter = t.router({
  getDataSourceKeywordsSource: t.procedure
    .input(
      type({
        source: "'AWS_Cloudtrail' | 'AWS_Config' | 'AWS_Security_Hub' | 'AWS_API_Call' | 'MANUAL'",
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(ListKeywordsForDataSourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
