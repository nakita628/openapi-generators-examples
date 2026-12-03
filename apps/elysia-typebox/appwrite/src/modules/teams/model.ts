import { t, type UnwrapSchema } from 'elysia'

export const TeamsModel = {
  teamsListQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  teamsCreateBody: t.Object({
    teamId: t.String({
      description:
        "Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    name: t.String({ description: 'Team name. Max length: 128 chars.' }),
    roles: t.Optional(
      t.Array(t.String(), {
        description:
          'Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
      }),
    ),
  }),
  teamsGetParams: t.Object({ teamId: t.String() }),
  teamsUpdateNameParams: t.Object({ teamId: t.String() }),
  teamsUpdateNameBody: t.Object({
    name: t.String({ description: 'New team name. Max length: 128 chars.' }),
  }),
  teamsDeleteParams: t.Object({ teamId: t.String() }),
  teamsListMembershipsParams: t.Object({ teamId: t.String() }),
  teamsListMembershipsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  teamsCreateMembershipParams: t.Object({ teamId: t.String() }),
  teamsCreateMembershipBody: t.Object({
    email: t.Optional(t.String({ description: 'Email of the new team member.' })),
    userId: t.Optional(t.String({ description: 'ID of the user to be added to a team.' })),
    phone: t.Optional(
      t.String({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    roles: t.Array(t.String(), {
      description:
        'Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.',
    }),
    url: t.Optional(
      t.String({
        description:
          'URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.',
      }),
    ),
    name: t.Optional(
      t.String({ description: 'Name of the new team member. Max length: 128 chars.' }),
    ),
  }),
  teamsGetMembershipParams: t.Object({ teamId: t.String(), membershipId: t.String() }),
  teamsDeleteMembershipParams: t.Object({ teamId: t.String(), membershipId: t.String() }),
  teamsUpdateMembershipParams: t.Object({ teamId: t.String(), membershipId: t.String() }),
  teamsUpdateMembershipBody: t.Object({
    roles: t.Array(t.String(), {
      description:
        "An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 32 characters long.",
    }),
  }),
  teamsUpdateMembershipStatusParams: t.Object({ teamId: t.String(), membershipId: t.String() }),
  teamsUpdateMembershipStatusBody: t.Object({
    userId: t.String({ description: 'User ID.' }),
    secret: t.String({ description: 'Secret key.' }),
  }),
  teamsGetPrefsParams: t.Object({ teamId: t.String() }),
  teamsUpdatePrefsParams: t.Object({ teamId: t.String() }),
  teamsUpdatePrefsBody: t.Object({
    prefs: t.Object({}, { description: 'Prefs key-value JSON object.' }),
  }),
} as const

export type TeamsModel = { [k in keyof typeof TeamsModel]: UnwrapSchema<(typeof TeamsModel)[k]> }
