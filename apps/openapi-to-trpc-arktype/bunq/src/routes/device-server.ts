import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  DeviceServerSchema,
} from '../components'

const t = initTRPC.create()

export const deviceServerRouter = t.router({
  getDeviceServer: t.procedure.output(type(DeviceServerListingSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeviceServer: t.procedure
    .input(DeviceServerSchema)
    .output(DeviceServerCreateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceServerItemId: t.procedure
    .input(type({ itemId: 'number.integer' }))
    .output(DeviceServerReadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
