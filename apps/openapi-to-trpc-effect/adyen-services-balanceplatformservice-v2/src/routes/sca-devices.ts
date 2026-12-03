import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BeginScaDeviceRegistrationRequestSchema,
  BeginScaDeviceRegistrationResponseSchema,
  FinishScaDeviceRegistrationResponseSchema,
  ScaEntitySchema,
  SubmitScaAssociationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const scaDevicesRouter = t.router({
  postScaDevices: t.procedure
    .input(Schema.toStandardSchemaV1(BeginScaDeviceRegistrationRequestSchema))
    .output(Schema.toStandardSchemaV1(BeginScaDeviceRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScaDevicesDeviceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
          sdkOutput: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 0, {
              expected: 'a string of at least 0 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 20000, {
              expected: 'a string of at most 20000 characters',
            }),
          ).annotate({
            description:
              "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FinishScaDeviceRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaDevicesDeviceIdScaAssociations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 30, {
              expected: 'a string of 30 characters',
            }),
          ),
          entities: Schema.Array(ScaEntitySchema)
            .check(Schema.isMinLength(0), Schema.isMaxLength(5))
            .annotate({ description: 'The list of entities to be associated.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubmitScaAssociationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
