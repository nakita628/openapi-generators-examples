import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DeviceSchema } from '../components'

const t = initTRPC.create()

export const devicesRouter = t.router({
  getDevices: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'id?': 'number.integer',
        'uniqueId?': 'string',
      }),
    )
    .output(type(DeviceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDevices: t.procedure
    .input(DeviceSchema)
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDevicesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attributes?': type({}),
        'category?': 'string',
        'contact?': 'string',
        'disabled?': 'boolean',
        'geofenceIds?': 'number.integer[]',
        'groupId?': 'number.integer',
        'lastUpdate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('in IS0 8601 format. eg. `1963-11-22T18:30:00Z`'),
        'model?': 'string',
        'name?': 'string',
        'phone?': 'string',
        'positionId?': 'number.integer',
        'status?': 'string',
        'uniqueId?': 'string',
      }),
    )
    .output(DeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDevicesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putDevicesIdAccumulators: t.procedure
    .input(
      type({
        id: 'number.integer',
        'deviceId?': 'number.integer',
        'hours?': 'number',
        'totalDistance?': type('number').describe('in meters'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
