import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListSuiteRunsResponseSchema } from '../components'

const t = initTRPC.create()

export const suiteRunsRouter = t.router({
  getSuiteRuns: t.procedure
    .input(
      type({
        'suiteDefinitionId?': type('string')
          .narrow((data, ctx) => [...data].length >= 12 || ctx.mustBe('at least 12 characters'))
          .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
        'suiteDefinitionVersion?': type('string')
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 50',
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      }),
    )
    .output(ListSuiteRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
