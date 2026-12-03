import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeviceServerCreateSchema,
  DeviceServerListingSchema,
  DeviceServerReadSchema,
  DeviceServerSchema,
} from '../components'

const t = initTRPC.create()

export const deviceServerRouter = t.router({
  getDeviceServer: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(DeviceServerListingSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceServer: t.procedure
    .input(Schema.toStandardSchemaV1(DeviceServerSchema))
    .output(Schema.toStandardSchemaV1(DeviceServerCreateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceServerItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ itemId: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(DeviceServerReadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
