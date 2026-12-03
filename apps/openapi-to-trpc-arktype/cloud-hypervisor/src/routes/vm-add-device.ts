import { initTRPC, TRPCError } from '@trpc/server'
import { DeviceConfigSchema, PciDeviceInfoSchema } from '../components'

const t = initTRPC.create()

export const vmAddDeviceRouter = t.router({
  putVmAddDevice: t.procedure
    .input(DeviceConfigSchema)
    .output(PciDeviceInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
