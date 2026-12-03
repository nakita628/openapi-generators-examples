import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GetPositionResponseSchema,
  PositionCoordinateValueSchema,
  UpdatePositionResponseSchema,
} from '../components'

const t = initTRPC.create()

export const positionsRouter = t.router({
  getPositionsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: "'WirelessDevice' | 'WirelessGateway'",
      }),
    )
    .output(GetPositionResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPositionsResourceIdentifierResourceType: t.procedure
    .input(
      type({
        ResourceIdentifier: type('string').and(
          /[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}/,
        ),
        resourceType: "'WirelessDevice' | 'WirelessGateway'",
        Position: type(PositionCoordinateValueSchema)
          .array()
          .describe('The position information of the resource.'),
      }),
    )
    .output(UpdatePositionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
