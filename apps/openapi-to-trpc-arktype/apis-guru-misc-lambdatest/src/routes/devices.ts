import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OsDevicesSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(type({ 'os?': 'string' }))
    .output(OsDevicesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
