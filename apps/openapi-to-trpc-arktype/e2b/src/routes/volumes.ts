import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { NewVolumeSchema, VolumeAndTokenSchema, VolumeSchema } from '../components'

const t = initTRPC.create()

export const volumesRouter = t.router({
  getVolumes: t.procedure.output(type(VolumeSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postVolumes: t.procedure
    .input(NewVolumeSchema)
    .output(VolumeAndTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVolumesVolumeID: t.procedure
    .input(type({ volumeID: 'string' }))
    .output(VolumeAndTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVolumesVolumeID: t.procedure.input(type({ volumeID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
