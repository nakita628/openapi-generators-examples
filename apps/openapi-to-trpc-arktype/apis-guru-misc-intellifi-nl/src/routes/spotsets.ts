import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ResponseDefaultResourceSchema, SpotSetCreateSchema, SpotSetSchema } from '../components'

const t = initTRPC.create()

export const spotsetsRouter = t.router({
  getSpotsets: t.procedure.output(SpotSetSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSpotsets: t.procedure
    .input(SpotSetCreateSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpotsetsId: t.procedure
    .input(type({ id: 'string' }))
    .output(SpotSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpotsetsId: t.procedure
    .input(
      type({
        id: 'string',
        'delete?': type('boolean').describe(
          'Request to delete a set. Remove request needs to be synchronized to the device, so it may take some time before the resource is being removed.',
        ),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
