import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateInventoryTaskRequestSchema,
  InventoryTaskCollectionSchema,
  InventoryTaskSchema,
} from '../components'

const t = initTRPC.create()

export const inventoryTaskRouter = t.router({
  getInventoryTask: t.procedure
    .input(
      type({
        'feed_type?': 'string',
        'schedule_id?': 'string',
        'look_back_days?': 'string',
        'date_range?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    )
    .output(InventoryTaskCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postInventoryTask: t.procedure
    .input(
      CreateInventoryTaskRequestSchema.describe(
        'The request payload containing the version, feedType, and optional filterCriteria.',
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getInventoryTaskTaskId: t.procedure
    .input(type({ task_id: 'string' }))
    .output(InventoryTaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
