import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ParameterSchema } from '../components'

const t = initTRPC.create()

export const ActionEstimateTemplateCostRouter = t.router({
  getActionEstimateTemplateCost: t.procedure
    .input(
      type({
        'TemplateBody?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'TemplateURL?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'Parameters?': type(ParameterSchema).array(),
        Action: "'EstimateTemplateCost'",
        Version: "'2010-05-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEstimateTemplateCost: t.procedure
    .input(type({ Action: "'EstimateTemplateCost'", Version: "'2010-05-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
