import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { UpdateDevicePolicyConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const updateDevicePolicyConfigurationRouter = t.router({
  postUpdateDevicePolicyConfiguration: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
        'DeviceCaCertificate?': type('string')
          .and(
            /(-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}\u000D?\u000A)*-{5}BEGIN CERTIFICATE-{5}\u000D?\u000A([A-Za-z0-9\/+]{64}\u000D?\u000A)*[A-Za-z0-9\/+]{1,64}={0,2}\u000D?\u000A-{5}END CERTIFICATE-{5}(\u000D?\u000A)?/,
          )
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
          )
          .describe(
            'The certificate chain, including intermediate certificates and the root certificate authority certificate used to issue device certificates.',
          ),
      }),
    )
    .output(UpdateDevicePolicyConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
