import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateSubnetCidrReservationRouter = t.router({
  getActionCreateSubnetCidrReservation: t.procedure
    .input(
      type({
        SubnetId: 'string',
        Cidr: 'string',
        ReservationType: "'prefix' | 'explicit'",
        'Description?': 'string',
        'DryRun?': 'boolean',
        'TagSpecification?': type(type(TagSpecificationSchema).and('unknown')).array(),
        Action: "'CreateSubnetCidrReservation'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateSubnetCidrReservation: t.procedure
    .input(type({ Action: "'CreateSubnetCidrReservation'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
