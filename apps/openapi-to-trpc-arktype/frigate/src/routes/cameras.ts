import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const camerasRouter = t.router({
  deleteCamerasCameraName: t.procedure
    .input(type({ camera_name: 'string', 'delete_exports?': 'boolean' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
