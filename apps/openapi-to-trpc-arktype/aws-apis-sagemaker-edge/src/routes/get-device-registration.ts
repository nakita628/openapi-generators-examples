import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GetDeviceRegistrationResultSchema } from '../components'

const t = initTRPC.create()

export const GetDeviceRegistrationRouter = t.router({
  postGetDeviceRegistration: t.procedure
    .input(
      type({
        DeviceName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The unique name of the device you want to get the registration status from.'),
        DeviceFleetName: type('string')
          .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
          .describe('The name of the fleet that the device belongs to.'),
      }),
    )
    .output(GetDeviceRegistrationResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
