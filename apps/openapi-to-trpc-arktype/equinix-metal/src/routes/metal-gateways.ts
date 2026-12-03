import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BgpDynamicNeighborListSchema,
  BgpDynamicNeighborSchema,
  FindMetalGatewayById200ResponseSchema,
  IPAssignmentListSchema,
  IPAssignmentSchema,
} from '../components'

const t = initTRPC.create()

export const metalGatewaysRouter = t.router({
  getMetalGatewaysId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FindMetalGatewayById200ResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMetalGatewaysId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(FindMetalGatewayById200ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(BgpDynamicNeighborListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdBgpDynamicNeighbors: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        bgp_neighbor_range: type('string').describe(
          'Network range of the dynamic BGP neighbor in CIDR format',
        ),
        bgp_neighbor_asn: type('number.integer').describe('The ASN of the dynamic BGP neighbor'),
        'tags?': 'string[]',
      }),
    )
    .output(BgpDynamicNeighborSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMetalGatewaysIdIps: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(IPAssignmentListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetalGatewaysIdIps: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        address: type('string').describe(
          "An IP address (or IP Address range) contained within one of the project's IP Reservations",
        ),
        next_hop: type('string.ip.v4').describe(
          "An IP address contained within the Metal Gateways' IP Reservation range.",
        ),
        'customdata?': type('unknown').describe('Optional User-defined JSON object value.'),
        'tags?': type('string[]').describe(
          'Optional list of User-defined tags. Can be used by users to provide additional details or context regarding the purpose or usage of this resource.',
        ),
      }),
    )
    .output(IPAssignmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
