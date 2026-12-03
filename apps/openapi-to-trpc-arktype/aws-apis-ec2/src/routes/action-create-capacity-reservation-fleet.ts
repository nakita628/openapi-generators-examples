import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ReservationFleetInstanceSpecificationSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateCapacityReservationFleetRouter = t.router({
  getActionCreateCapacityReservationFleet: t.procedure
    .input(
      type({
        'AllocationStrategy?': 'string',
        'ClientToken?': 'string',
        InstanceTypeSpecification: type(ReservationFleetInstanceSpecificationSchema).array(),
        'Tenancy?': "'default'",
        TotalTargetCapacity: 'number.integer',
        'EndDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'InstanceMatchCriteria?': "'open'",
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'CreateCapacityReservationFleet'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateCapacityReservationFleet: t.procedure
    .input(type({ Action: "'CreateCapacityReservationFleet'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
