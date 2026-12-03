import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TestListWidgetResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicApiVersioningTest202609Widgets: t.procedure
    .output(TestListWidgetResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPublicApiVersioningTest202609Widgets: t.procedure
    .input(type('string'))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(type({ widgetId: 'string' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(type({ widgetId: 'string', body: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePublicApiVersioningTest202609WidgetsWidgetId: t.procedure
    .input(type({ widgetId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
