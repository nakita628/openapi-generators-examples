import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PoolCollectionSchema, PoolSchema } from '../components'

const t = initTRPC.create()

export const poolsRouter = t.router({
  getPools: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0', 'order_by?': 'string' }),
    )
    .output(PoolCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPools: t.procedure
    .input(PoolSchema)
    .output(PoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPoolsPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(PoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePoolsPoolName: t.procedure.input(type({ pool_name: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchPoolsPoolName: t.procedure
    .input(
      type({
        pool_name: 'string',
        'update_mask?': 'string[]',
        'description?': type('string | null').describe(
          'The description of the pool.\n\n*New in version 2.3.0*\n',
        ),
        'name?': type('string').describe('The name of pool.'),
        'occupied_slots?': type('number.integer').describe(
          'The number of slots used by running/queued tasks at the moment.',
        ),
        'open_slots?': type('number.integer').describe('The number of free slots at the moment.'),
        'queued_slots?': type('number.integer').describe(
          'The number of slots used by queued tasks at the moment.',
        ),
        'slots?': type('number.integer').describe(
          'The maximum number of slots that can be assigned to tasks. One job may occupy one or more slots.\n',
        ),
        'used_slots?': type('number.integer').describe(
          'The number of slots used by running tasks at the moment.',
        ),
      }),
    )
    .output(PoolSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
