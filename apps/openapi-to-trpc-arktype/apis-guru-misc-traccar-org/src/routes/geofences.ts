import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GeofenceSchema } from '../components'

const t = initTRPC.create()

export const geofencesRouter = t.router({
  getGeofences: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(GeofenceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGeofences: t.procedure
    .input(GeofenceSchema)
    .output(GeofenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putGeofencesId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'area?': 'string',
        'attributes?': type({}),
        'calendarId?': 'number.integer',
        'description?': 'string',
        'name?': 'string',
      }),
    )
    .output(GeofenceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteGeofencesId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
