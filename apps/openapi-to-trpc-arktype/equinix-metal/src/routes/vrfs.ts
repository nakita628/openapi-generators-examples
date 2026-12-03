import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  VrfIpReservationListSchema,
  VrfIpReservationSchema,
  VrfRouteListSchema,
  VrfRouteSchema,
  VrfSchema,
} from '../components'

const t = initTRPC.create()

export const vrfsRouter = t.router({
  getVrfsId: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VrfSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVrfsId: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        'bgp_dynamic_neighbors_enabled?': type('boolean').describe(
          'Toggle to enable the dynamic bgp neighbors feature on the VRF',
        ),
        'bgp_dynamic_neighbors_export_route_map?': type('boolean').describe(
          'Toggle to export the VRF route-map to the dynamic bgp neighbors',
        ),
        'bgp_dynamic_neighbors_bfd_enabled?': type('boolean').describe(
          'Toggle BFD on dynamic bgp neighbors sessions',
        ),
        'description?': 'string',
        'ip_ranges?': type('string[]').describe(
          'A list of CIDR network addresses. Like ["10.0.0.0/16", "2001:d78::/56"]. IPv4 blocks must be between /8 and /29 in size. IPv6 blocks must be between /56 and /64. A VRF\\\'s IP ranges must be defined in order to create VRF IP Reservations, which can then be used for Metal Gateways or Virtual Circuits. Adding a new CIDR address to the list will result in the creation of a new IP Range for this VRF. Removal of an existing CIDR address from the list will result in the deletion of an existing IP Range for this VRF. Deleting an IP Range will result in the deletion of any VRF IP Reservations contained within the IP Range, as well as the VRF IP Reservation\\\'s associated Metal Gateways or Virtual Circuits. If you do not wish to add or remove IP Ranges, either include the full existing list of IP Ranges in the update request, or do not specify the `ip_ranges` field in the update request. Specifying a value of `[]` will remove all existing IP Ranges from the VRF.',
        ),
        'local_asn?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          "The new `local_asn` value for the VRF. This field cannot be updated when there are active Interconnection Virtual Circuits associated to the VRF, or if any of the VLANs of the VRF's metal gateway has been assigned on an instance.",
        ),
        'name?': 'string',
        'tags?': 'string[]',
      }),
    )
    .output(VrfSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVrfsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVrfsIdIps: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VrfIpReservationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrfsVrfIdIpsId: t.procedure
    .input(
      type({
        vrf_id: 'string.uuid',
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
      }),
    )
    .output(VrfIpReservationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrfsIdRoutes: t.procedure
    .input(type({ id: 'string.uuid', 'include?': 'string[]', 'exclude?': 'string[]' }))
    .output(VrfRouteListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVrfsIdRoutes: t.procedure
    .input(
      type({
        id: 'string.uuid',
        'include?': 'string[]',
        'exclude?': 'string[]',
        prefix: type('string').describe(
          'The IPv4 prefix for the route, in CIDR-style notation. For a static default route, this will always be "0.0.0.0/0"',
        ),
        next_hop: type('string.ip.v4').describe(
          'The IPv4 address within the VRF of the host that will handle this route',
        ),
        'tags?': 'string[]',
      }),
    )
    .output(VrfRouteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
