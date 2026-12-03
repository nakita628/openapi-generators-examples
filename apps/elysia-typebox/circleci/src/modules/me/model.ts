import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  getCurrentUserResponse200: t.Object(
    {
      avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
      id: t.String({ format: 'uuid', description: 'The unique ID of the user.' }),
      login: t.String({
        title: 'Login',
        description: 'The login information for the user on the VCS.',
      }),
      name: t.String({ description: 'The name of the user.' }),
    },
    { title: 'User' },
  ),
  getCurrentUserResponsedefault: t.Object({ message: t.Optional(t.String()) }),
  getCollaborationsResponse200: t.Array(
    t.Object(
      {
        id: t.String({ format: 'uuid', description: 'The UUID of the organization' }),
        'vcs-type': t.String({ description: 'The VCS provider' }),
        name: t.String({ description: 'The name of the organization' }),
        avatar_url: t.String({ description: "URL to the user's avatar on the VCS" }),
        slug: t.String({ description: 'The slug of the organization' }),
      },
      { title: 'Collaboration' },
    ),
  ),
  getCollaborationsResponsedefault: t.Object({ message: t.Optional(t.String()) }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
