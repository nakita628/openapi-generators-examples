import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionTestRenderTemplateRouter = t.router({
  getActionTestRenderTemplate: t.procedure
    .input(
      type({
        TemplateName: 'string',
        TemplateData: type('string').narrow(
          (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
        ),
        Action: "'TestRenderTemplate'",
        Version: "'2010-12-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionTestRenderTemplate: t.procedure
    .input(type({ Action: "'TestRenderTemplate'", Version: "'2010-12-01'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
