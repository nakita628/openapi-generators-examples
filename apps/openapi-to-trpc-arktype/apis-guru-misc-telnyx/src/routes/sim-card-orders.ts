import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PaginationMetaSchema, SIMCardOrderSchema, SimCardOrderCreateSchema } from '../components'

const t = initTRPC.create()

export const simCardOrdersRouter = t.router({
  getSimCardOrders: t.procedure
    .input(
      type({
        'filter[created_at]?': 'string',
        'filter[updated_at]?': 'string',
        'filter[quantity]?': 'number.integer',
        'filter[cost.amount]?': 'string',
        'filter[cost.currency]?': 'string',
        'filter[address.id]?': 'string',
        'filter[address.street_address]?': 'string',
        'filter[address.extended_address]?': 'string',
        'filter[address.locality]?': 'string',
        'filter[address.administrative_area]?': 'string',
        'filter[address.country_code]?': 'string',
        'filter[address.postal_code]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(SIMCardOrderSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSimCardOrders: t.procedure
    .input(SimCardOrderCreateSchema)
    .output(type({ 'data?': SIMCardOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSimCardOrdersId: t.procedure
    .input(type({ id: 'string.uuid' }))
    .output(type({ 'data?': SIMCardOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
