import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ConnectedDevicesResponseSchema, DeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchantsMerchantAccountConnectedDevices: t.procedure
    .input(type({ merchantAccount: 'string', 'store?': 'string' }))
    .output(ConnectedDevicesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdAsync: t.procedure
    .input(type({ merchantAccount: 'string', deviceId: 'string', body: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantAccountDevicesDeviceIdStatus: t.procedure
    .input(type({ merchantAccount: 'string', deviceId: 'string' }))
    .output(DeviceStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdSync: t.procedure
    .input(type({ merchantAccount: 'string', deviceId: 'string', body: 'string' }))
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
