import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BgDescriptionSchema,
  BgIdSchema,
  BillingGroupEditableSchema,
  DateFilterSchema,
  NameSchema,
} from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroupsBgId: t.procedure.input(type({ bg_id: BgIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBillingGroupsBgId: t.procedure
    .input(type({ bg_id: BgIdSchema, 'description?': BgDescriptionSchema, 'name?': NameSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroups: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'offset?': 'number.integer',
        'include?': 'string[]',
        'date_created?': DateFilterSchema,
        'date_modified?': DateFilterSchema,
        'sort_by?': type(
          type({ 'date_created?': "'asc' | 'desc'", 'date_modified?': "'asc' | 'desc'" }),
        ).and('unknown | unknown'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure.input(BillingGroupEditableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
