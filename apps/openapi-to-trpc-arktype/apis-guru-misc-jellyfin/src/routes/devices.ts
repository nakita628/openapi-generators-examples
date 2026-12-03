import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

const t = initTRPC.create()

export const DevicesRouter = t.router({
  getDevices: t.procedure
    .input(
      type({
        'supportsSync?': type('boolean | null').describe(
          'Gets or sets a value indicating whether [supports synchronize].',
        ),
        'userId?': type('string.uuid | null').describe('Gets or sets the user identifier.'),
      }),
    )
    .output(DeviceInfoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevices: t.procedure
    .input(type({ id: type('string').describe('Device Id.') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesInfo: t.procedure
    .input(type({ id: type('string').describe('Device Id.') }))
    .output(DeviceInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesOptions: t.procedure
    .input(type({ id: type('string').describe('Device Id.') }))
    .output(DeviceOptionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevicesOptions: t.procedure
    .input(type({ id: type('string').describe('Device Id.'), 'CustomName?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
