import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServicePlanSchema, ServicePlansCollectionSchema } from '../components'

const t = initTRPC.create()

export const servicePlansRouter = t.router({
  getServicePlans: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': type({}),
        'sort_by?': type({}),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServicePlansId: t.procedure
    .input(type({ id: type('string').and(/^\d+$/) }))
    .output(ServicePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
