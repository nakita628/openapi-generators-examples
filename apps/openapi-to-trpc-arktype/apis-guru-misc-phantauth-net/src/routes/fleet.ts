import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const fleetRouter = t.router({
  getFleetFleetname: t.procedure
    .input(type({ fleetname: 'string' }))
    .output(
      type({
        '@id?': type('string').describe("URL of the Fleet's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the fleet logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
        ),
        'logo_email?': type('string').describe(
          'The email address of the fleet, either generated or provided in the `sub` property. The fleet logo can be customized by the use of the gravater associated with this email address.',
        ),
        'members?': type('unknown[]').describe('The client objects included in a fleet.'),
        'name?': type('string').describe('The displayed fleet name.'),
        'profile?': type('string').describe('The URL of the Fleet profile.'),
        sub: type('string').describe(
          'The name or email address of a given fleet. The fleet properties and fleet members are generated from this name. If provide an email address, you can customize the fleet logo by the use of the gravatar associated with the email address.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
