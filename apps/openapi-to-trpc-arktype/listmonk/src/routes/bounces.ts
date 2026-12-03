import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BounceSchema } from '../components'

const t = initTRPC.create()

export const bouncesRouter = t.router({
  getBounces: t.procedure
    .input(
      type({
        'campaign_id?': 'number.integer',
        'page?': 'number.integer',
        'per_page?': type(type('number.integer').describe('Number of items to return per page')).or(
          type("'all'").describe('Return all results without pagination'),
        ),
        'source?': 'string',
        'order_by?': "'email' | 'campaign_name' | 'source' | 'created_at'",
        'order?': "'asc' | 'desc'",
      }),
    )
    .output(
      type({
        'data?': type({
          'results?': type(BounceSchema).array(),
          'query?': 'string',
          'total?': 'number.integer',
          'per_page?': 'number.integer',
          'page?': 'number.integer',
        }),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBounces: t.procedure
    .input(type({ 'all?': 'boolean', 'id?': 'string' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBouncesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': BounceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBouncesId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(type({ 'data?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
