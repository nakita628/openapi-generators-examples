import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EndpointDeletePositionsIDSchema,
  EndpointPatchPositionsIDSchema,
  EndpointPostPositionsSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  postPositions: t.procedure.output(EndpointPostPositionsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deletePositionsID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointDeletePositionsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsID: t.procedure
    .input(
      type({
        ID: 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      }),
    )
    .output(EndpointPatchPositionsIDSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
