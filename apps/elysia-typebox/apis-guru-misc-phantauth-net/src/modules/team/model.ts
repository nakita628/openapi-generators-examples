import { t, type UnwrapSchema } from 'elysia'

export const TeamModel = {
  getTeamByTeamnameParams: t.Object({ teamname: t.String() }),
  getTeamByTeamnameResponse200: t.Object({
    '@id': t.Optional(t.String({ description: "URL of the Teams's JSON representation." })),
    logo: t.Optional(
      t.String({
        description:
          'The URL of the team logo, which can be customized by the gravatar associated with the email address in the `logo_email` property.',
      }),
    ),
    logo_email: t.Optional(
      t.String({
        description:
          'The email address of the team, either generated or provided in the `sub` property. The team logo can be customized by the use of the gravater associated with this email address.',
      }),
    ),
    members: t.Optional(
      t.Array(t.Unknown(), { description: 'The user objects that generate a team member.' }),
    ),
    name: t.Optional(t.String({ description: 'The displayed team name.' })),
    profile: t.Optional(t.String({ description: 'The URL of the Team profile.' })),
    sub: t.String({
      description:
        'The name or email address of a given team. The team properties and team members are generated from this name. If you provide an email address, you can customize the team logo by the use of the gravatar associated with the email address.',
    }),
  }),
} as const

export type TeamModel = { [k in keyof typeof TeamModel]: UnwrapSchema<(typeof TeamModel)[k]> }
