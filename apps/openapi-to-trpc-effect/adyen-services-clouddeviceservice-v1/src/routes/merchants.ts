import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectedDevicesResponseSchema, DeviceStatusResponseSchema } from '../components'

const t = initTRPC.create()

export const merchantsRouter = t.router({
  getMerchantsMerchantAccountConnectedDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantAccount: Schema.String, store: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectedDevicesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdAsync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantAccount: Schema.String,
          deviceId: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMerchantsMerchantAccountDevicesDeviceIdStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ merchantAccount: Schema.String, deviceId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMerchantsMerchantAccountDevicesDeviceIdSync: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          merchantAccount: Schema.String,
          deviceId: Schema.String,
          body: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
