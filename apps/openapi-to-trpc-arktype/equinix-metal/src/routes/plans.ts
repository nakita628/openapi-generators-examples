import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FindOrganizationDevicesCategoriesParameterInnerSchema,
  FindPlansTypeParameterSchema,
  PlanListSchema,
} from '../components'

const t = initTRPC.create()

export const plansRouter = t.router({
  getPlans: t.procedure
    .input(
      type({
        'categories?': type(FindOrganizationDevicesCategoriesParameterInnerSchema).array(),
        'type?': FindPlansTypeParameterSchema,
        'slug?': 'string',
        'include?': 'string[]',
        'exclude?': 'string[]',
      }),
    )
    .output(PlanListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
