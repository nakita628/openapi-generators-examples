import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateOrderTaskRequestSchema,
  OrderTaskCollectionSchema,
  OrderTaskSchema,
} from '../components'

const t = initTRPC.create()

export const orderTaskRouter = t.router({
  getOrderTask: t.procedure
    .input(
      type({
        'date_range?': 'string',
        'feed_type?': 'string',
        'limit?': 'string',
        'look_back_days?': 'string',
        'offset?': 'string',
        'schedule_id?': 'string',
      }),
    )
    .output(OrderTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrderTask: t.procedure
    .input(CreateOrderTaskRequestSchema.describe('description not needed'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrderTaskTaskId: t.procedure
    .input(type({ task_id: 'string' }))
    .output(OrderTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
