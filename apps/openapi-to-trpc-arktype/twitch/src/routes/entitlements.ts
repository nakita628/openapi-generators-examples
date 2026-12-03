import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetDropsEntitlementsResponseSchema,
  UpdateDropsEntitlementsBodySchema,
  UpdateDropsEntitlementsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const entitlementsRouter = t.router({
  getEntitlementsDrops: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'user_id?': 'string',
        'game_id?': 'string',
        'fulfillment_status?': "'CLAIMED' | 'FULFILLED'",
        'after?': 'string',
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(GetDropsEntitlementsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchEntitlementsDrops: t.procedure
    .input(UpdateDropsEntitlementsBodySchema)
    .output(UpdateDropsEntitlementsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
