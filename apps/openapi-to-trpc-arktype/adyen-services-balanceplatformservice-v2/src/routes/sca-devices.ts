import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
    .input(BeginScaDeviceRegistrationRequestSchema)
    .output(BeginScaDeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteScaDevicesDeviceId: t.procedure
    .input(
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchScaDevicesDeviceId: t.procedure
    .input(
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
        sdkOutput: type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow(
            (data, ctx) => [...data].length <= 20000 || ctx.mustBe('at most 20000 characters'),
          )
          .describe(
            "A base64-encoded block with the data required to register the SCA device. You obtain this information by using Adyen's authentication SDK.",
          ),
      }),
    )
    .output(FinishScaDeviceRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postScaDevicesDeviceIdScaAssociations: t.procedure
    .input(
      type({
        deviceId: type('string').narrow(
          (data, ctx) => [...data].length === 30 || ctx.mustBe('exactly 30 characters'),
        ),
        entities: type(type(ScaEntitySchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The list of entities to be associated.'),
      }),
    )
    .output(SubmitScaAssociationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
