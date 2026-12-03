import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CreateVolumeSchema, VolumeDtoSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure
    .input(type({ 'includeDeleted?': 'boolean' }))
    .output(type(VolumeDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVolumes: t.procedure
    .input(CreateVolumeSchema)
    .output(VolumeDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeId: t.procedure
    .input(type({ volumeId: 'string' }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeId: t.procedure.input(type({ volumeId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVolumesByNameName: t.procedure
    .input(type({ name: 'string' }))
    .output(VolumeDtoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
