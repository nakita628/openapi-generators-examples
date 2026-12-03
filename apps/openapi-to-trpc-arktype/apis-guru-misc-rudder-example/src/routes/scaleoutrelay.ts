import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const scaleoutrelayRouter = t.router({
  postScaleoutrelayDemoteNodeId: t.procedure
    .input(type({ nodeId: 'string' }))
    .output(
      type({
        action: type("'demoteToNode'").describe('The id of the action'),
        data: type('string').describe('Success or error message'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaleoutrelayPromoteNodeId: t.procedure
    .input(type({ nodeId: 'string' }))
    .output(
      type({
        action: type("'promoteToRelay'").describe('The id of the action'),
        data: type('string').describe('Success or error message'),
        result: type("'success' | 'error'").describe('Result of the request'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
