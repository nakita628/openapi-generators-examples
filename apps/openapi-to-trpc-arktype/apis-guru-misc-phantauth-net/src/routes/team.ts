import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const teamRouter = t.router({
  getTeamTeamname: t.procedure
    .input(type({ teamname: 'string' }))
    .output(
      type({
        '@id?': type('string').describe("URL of the Teams's JSON representation."),
        'logo?': type('string').describe(
          'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
        ),
        'logo_email?': type('string').describe(
          'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
        ),
        'members?': type('unknown[]').describe('The user objects that generate a team member.'),
        'name?': type('string').describe('The displayed team name.'),
        'profile?': type('string').describe('The URL of the Team profile.'),
        sub: type('string').describe(
          'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
