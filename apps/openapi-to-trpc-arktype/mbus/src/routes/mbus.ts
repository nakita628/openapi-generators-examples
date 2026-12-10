import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BaudrateSchema,
  DeviceSchema,
  HatSchema,
  MaxframesSchema,
} from '../components'

const t = initTRPC.create()

export const mbusRouter = t.router({
  getMbusApi: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMbusHat: t.procedure.output(HatSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMbusHatOn: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMbusHatOff: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMbusScanDeviceBaudrate: t.procedure
    .input(type({ device: DeviceSchema, baudrate: BaudrateSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMbusGetDeviceBaudrateAddress: t.procedure
    .input(type({ device: DeviceSchema, baudrate: BaudrateSchema, address: AddressSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMbusGetMultiDeviceBaudrateAddressMaxframes: t.procedure
    .input(
      type({
        device: DeviceSchema,
        baudrate: BaudrateSchema,
        address: AddressSchema,
        maxframes: MaxframesSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
