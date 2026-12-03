import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PlanSchema } from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      type({
        'filter?': 'string',
        'sort?': 'string[]',
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'q?': 'string',
      }),
    )
    .output(type(PlanSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPlans: t.procedure
    .input(PlanSchema)
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPlansId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(PlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putPlansId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        body: PlanSchema,
      }),
    )
    .output(PlanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePlansId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
