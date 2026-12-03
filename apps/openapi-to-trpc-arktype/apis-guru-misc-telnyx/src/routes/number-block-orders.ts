import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNumberBlockOrderRequestSchema,
  NumberBlockOrderSchema,
  PaginationMetaSchema,
} from '../components'

const t = initTRPC.create()

export const numberBlockOrdersRouter = t.router({
  getNumberBlockOrders: t.procedure
    .input(
      type({
        'filter[status]?': 'string',
        'filter[created_at][gt]?': 'string',
        'filter[created_at][lt]?': 'string',
        'filter[phone_numbers.starting_number]?': 'string',
        'page[number]?': 'number.integer >= 1',
        'page[size]?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(type({ 'data?': type(NumberBlockOrderSchema).array(), 'meta?': PaginationMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNumberBlockOrders: t.procedure
    .input(CreateNumberBlockOrderRequestSchema)
    .output(type({ 'data?': NumberBlockOrderSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNumberBlockOrdersNumberBlockOrderId: t.procedure
    .input(type({ number_block_order_id: 'string' }))
    .output(type({ 'data?': NumberBlockOrderSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
