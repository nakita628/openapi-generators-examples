import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

const t = initTRPC.create()

export const limitsRouter = t.router({
  getLimits: t.procedure
    .input(
      type({
        'cursor?': type('string').describe('Return the page of entries after this one.'),
        'limit?': type('number.integer >= 0').describe(
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        ),
        'model_id?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The model to retrieve limits for.'),
        'status?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('The status to retrieve limits for.'),
      }),
    )
    .output(LimitListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLimits: t.procedure
    .input(CreateALimitParametersSchema)
    .output(LimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLimitsLimitId: t.procedure
    .input(type({ limit_id: type('string').describe('The identifier of the Limit to retrieve.') }))
    .output(LimitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchLimitsLimitId: t.procedure
    .input(
      type({
        limit_id: type('string').describe('The limit to update.'),
        status: type("'inactive' | 'active'").describe('The status to update the limit with.'),
      }),
    )
    .output(LimitSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
