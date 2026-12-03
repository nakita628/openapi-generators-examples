import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListControlsResponseSchema } from '../components'

const t = initTRPC.create()

export const controlsControlTypeRouter = t.router({
  getControlsControlType: t.procedure
    .input(
      type({
        controlType: "'Standard' | 'Custom'",
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9+\/=]*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'Max results in the page.',
        ),
      }),
    )
    .output(ListControlsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
