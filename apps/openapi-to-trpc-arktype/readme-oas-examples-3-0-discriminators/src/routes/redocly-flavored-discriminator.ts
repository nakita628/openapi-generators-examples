import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseVehicleSchema } from '../components'

const t = initTRPC.create()

export const redoclyFlavoredDiscriminatorRouter = t.router({
  patchRedoclyFlavoredDiscriminator: t.procedure
    .input(
      type({
        'vehicle?': BaseVehicleSchema,
        'some_other_property?': type('string').describe(
          'Some other property that should render alongside the discriminated property',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
