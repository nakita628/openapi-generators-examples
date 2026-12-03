import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BillingGroupSchema, NewBillingGroupSchema, PaginationMetaSchema } from '../components'

const t = initTRPC.create()

export const billingGroupsRouter = t.router({
  getBillingGroups: t.procedure
    .input(
      type({
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(BillingGroupSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBillingGroups: t.procedure
    .input(NewBillingGroupSchema)
    .output(type({ 'data?': BillingGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillingGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': BillingGroupSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBillingGroupsId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': BillingGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchBillingGroupsId: t.procedure
    .input(
      type({ id: 'string.uuid', 'name?': type('string').describe('A name for the billing group') }),
    )
    .output(type({ 'data?': BillingGroupSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
