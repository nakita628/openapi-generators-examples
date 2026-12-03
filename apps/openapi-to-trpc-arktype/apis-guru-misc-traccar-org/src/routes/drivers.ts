import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DriverSchema } from '../components'

const t = initTRPC.create()

export const driversRouter = t.router({
  getDrivers: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(DriverSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDrivers: t.procedure
    .input(DriverSchema)
    .output(DriverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDriversId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attributes?': type({}),
        'name?': 'string',
        'uniqueId?': 'string',
      }),
    )
    .output(DriverSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDriversId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
