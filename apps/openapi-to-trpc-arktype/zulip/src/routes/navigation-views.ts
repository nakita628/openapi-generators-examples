import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JsonSuccessBaseSchema, JsonSuccessSchema, NavigationViewSchema } from '../components'

const t = initTRPC.create()

export const navigationViewsRouter = t.router({
  getNavigationViews: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({
          'result?': 'unknown',
          'msg?': 'unknown',
          'navigation_views?': type(NavigationViewSchema)
            .array()
            .describe("An array of dictionaries containing the user's navigation views.\n"),
          '+': 'reject',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNavigationViews: t.procedure
    .output(
      type(JsonSuccessBaseSchema).and(
        type({ 'result?': 'unknown', 'msg?': 'unknown', '+': 'reject' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNavigationViewsFragment: t.procedure
    .input(type({ fragment: 'string' }))
    .output(JsonSuccessSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNavigationViewsFragment: t.procedure
    .input(type({ fragment: 'string' }))
    .output(
      type(JsonSuccessBaseSchema).and(
        type({ 'result?': 'unknown', 'msg?': 'unknown', '+': 'reject' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
