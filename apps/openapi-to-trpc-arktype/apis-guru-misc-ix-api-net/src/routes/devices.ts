import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      type({
        'id?': 'string[]',
        'name?': 'string',
        'capability_media_type?': 'string',
        'capability_speed?': 'number.integer',
        'capability_speed__lt?': 'number.integer',
        'capability_speed__lte?': 'number.integer',
        'capability_speed__gt?': 'number.integer',
        'capability_speed__gte?': 'number.integer',
        'facility?': 'string',
        'pop?': 'string',
        'metro_area_network?': 'string',
      }),
    )
    .output(type(DeviceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDevicesId: t.procedure
    .input(type({ id: type('string').describe('') }))
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
