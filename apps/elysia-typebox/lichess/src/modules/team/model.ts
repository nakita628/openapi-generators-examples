import { t, type UnwrapSchema } from 'elysia'

export const TeamModel = {
  teamIdJoinParams: t.Object({ teamId: t.String({ example: 'coders' }) }),
  teamIdJoinBody: t.Object({
    message: t.Optional(
      t.String({
        minLength: 30,
        maxLength: 2000,
        description: 'Required if team manually reviews admission requests.',
      }),
    ),
    password: t.Optional(t.String({ description: 'Optional password, if the team requires one.' })),
  }),
  teamIdQuitParams: t.Object({ teamId: t.String({ example: 'coders' }) }),
  teamUpdatesQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
  }),
  teamUpdatesByTeamIdParams: t.Object({ teamId: t.String({ example: 'coders' }) }),
  teamUpdatesByTeamIdQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1, default: 1 })),
  }),
  teamIdPmAllParams: t.Object({ teamId: t.String({ example: 'coders' }) }),
  teamIdPmAllBody: t.Object({
    message: t.Optional(t.String({ description: 'The message to send to all your team members.' })),
  }),
} as const

export type TeamModel = { [k in keyof typeof TeamModel]: UnwrapSchema<(typeof TeamModel)[k]> }
