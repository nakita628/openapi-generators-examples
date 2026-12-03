import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  users_readParams: t.Object({ user_id: t.String() }),
  users_partial_updateParams: t.Object({ user_id: t.String() }),
  users_partial_updateBody: t.Object(
    {
      attributes: t.Object(
        {
          active: t.Readonly(
            t.Boolean({
              description: 'Whether or not the user is an active user.',
              readOnly: true,
            }),
          ),
          date_registered: t.Readonly(
            t.Date({
              description:
                'The time at which the user registered their account, as an iso8601 formatted timestamp.',
              readOnly: true,
            }),
          ),
          family_name: t.Optional(
            t.String({
              description: 'The family name of the user, used for bibliographic citations.',
              readOnly: false,
            }),
          ),
          full_name: t.String({
            description: 'The full name of the user, used for display on the OSF.',
            readOnly: false,
          }),
          given_name: t.Optional(
            t.String({
              description: 'The given name of the user, used for bibliographic citations.',
              readOnly: false,
            }),
          ),
          locale: t.Optional(
            t.String({ description: "The user's locale, e.g. 'en_US'.", readOnly: false }),
          ),
          middle_names: t.Optional(
            t.String({
              description: 'The middle names of the user, used for bibliographic citations.',
              readOnly: false,
            }),
          ),
          suffix: t.Optional(
            t.String({
              description: 'The suffix of the user, used for bibliographic citations.',
              readOnly: false,
            }),
          ),
          timezone: t.Optional(
            t.String({ description: "The user's timezone, e.g. 'Etc/UTC'.", readOnly: false }),
          ),
        },
        { title: 'Attributes', description: 'The properties of the user entity.', readOnly: false },
      ),
      id: t.Readonly(
        t.String({ description: 'The unique identifier of the user entity.', readOnly: true }),
      ),
      links: t.Readonly(
        t.Object(
          {
            html: t.ReadonlyOptional(
              t.String({
                description: "A link to the user's profile page on the OSF.",
                readOnly: true,
              }),
            ),
            profile_image: t.ReadonlyOptional(
              t.String({ description: "A link to the user's profile image.", readOnly: true }),
            ),
          },
          {
            title: 'Links',
            description: 'URLs to alternative representations of the user entity.',
            readOnly: true,
          },
        ),
      ),
      relationships: t.Readonly(
        t.Object(
          {
            institutions: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of institutions the user is affiliated with.',
                readOnly: true,
              }),
            ),
            nodes: t.ReadonlyOptional(
              t.String({
                description: 'A link to the list of nodes the user is a contributor to.',
                readOnly: true,
              }),
            ),
          },
          {
            title: 'Relationships',
            description:
              'URLs to other entities or entity collections that have a relationship to the user entity.',
            readOnly: true,
          },
        ),
      ),
      type: t.Readonly(
        t.String({
          description: 'The type identifier of the user entity (`users`).',
          readOnly: true,
        }),
      ),
    },
    {
      example: {
        data: {
          attributes: { full_name: 'Casey M. Rollins', middle_names: 'Marie' },
          id: '{user_id}',
          type: 'users',
        },
      },
      title: 'User',
    },
  ),
  users_addons_listParams: t.Object({ user_id: t.String() }),
  users_addons_readParams: t.Object({ user_id: t.String(), provider: t.String() }),
  Users_addon_accounts_listParams: t.Object({ user_id: t.String(), provider: t.String() }),
  Users_addon_accounts_readParams: t.Object({
    user_id: t.String(),
    provider: t.String(),
    account_id: t.String(),
  }),
  users_institutions_listParams: t.Object({ user_id: t.String() }),
  users_nodes_listParams: t.Object({ user_id: t.String() }),
  users_preprints_listParams: t.Object({ user_id: t.String() }),
  users_registrations_listParams: t.Object({ user_id: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
