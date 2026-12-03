import { t, type UnwrapSchema } from 'elysia'

export const TeammatesModel = {
  GETV3TeammatesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 500, default: 500 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  GETV3TeammatesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETV3TeammatesResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          address: t.Optional(t.String({ description: "(optional) Teammate's address" })),
          address2: t.Optional(t.String({ description: "(optional) Teammate's address" })),
          city: t.Optional(t.String({ description: "(optional) Teammate's city" })),
          country: t.Optional(t.String({ description: "(optional) Teammate's country" })),
          email: t.Optional(t.String({ description: "Teammate's email" })),
          first_name: t.Optional(t.String({ description: "Teammate's first name" })),
          is_admin: t.Optional(
            t.Boolean({ description: 'Set to true if teammate has admin privileges' }),
          ),
          last_name: t.Optional(t.String({ description: "Teammate's last name" })),
          phone: t.Optional(t.String({ description: "(optional) Teammate's phone number" })),
          state: t.Optional(t.String({ description: "(optional) Teammate's state" })),
          user_type: t.Optional(
            t.UnionEnum(['admin', 'owner', 'teammate'], {
              description:
                'Indicate the type of user: owner user, teammate admin user, or normal teammate',
              default: undefined,
            }),
          ),
          username: t.Optional(t.String({ description: "Teammate's username" })),
          website: t.Optional(t.String({ description: "(optional) Teammate's website" })),
          zip: t.Optional(t.String({ description: "(optional) Teammate's zip" })),
        }),
      ),
    ),
  }),
  POSTV3TeammatesHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTV3TeammatesBody: t.Object(
    {
      email: t.String({
        pattern: '^.*@.*\\..*',
        minLength: 5,
        maxLength: 255,
        description: "New teammate's email",
      }),
      is_admin: t.Boolean({
        description: 'Set to true if teammate should be an admin user',
        default: false,
      }),
      scopes: t.Array(t.String(), {
        description:
          'Set to specify list of scopes that teammate should have. Should be empty if teammate is an admin.',
      }),
    },
    {
      example: {
        email: 'teammate1@example.com',
        is_admin: false,
        scopes: ['user.profile.read', 'user.profile.update'],
      },
    },
  ),
  POSTV3TeammatesResponse201: t.Object({
    email: t.Optional(t.String({ description: "Teammate's email address" })),
    is_admin: t.Optional(
      t.Boolean({ description: 'Set to true if teammate should have admin privileges' }),
    ),
    scopes: t.Optional(
      t.Array(t.Unknown(), {
        description: 'Initial set of permissions to give to teammate if they accept the invite',
      }),
    ),
    token: t.Optional(t.String({ description: 'Token to identify invite' })),
  }),
  POSTV3TeammatesResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  GETV3TeammatesPendingHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETV3TeammatesPendingResponse200: t.Object({
    result: t.Optional(
      t.Array(
        t.Object({
          email: t.Optional(
            t.String({ description: 'Email address teammate invite will be sent to' }),
          ),
          expiration_date: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'timestamp indicates when invite will expire. Expiration is 7 days after invite creation',
            }),
          ),
          is_admin: t.Optional(
            t.Boolean({
              description:
                'Set to true to indicate teammate should have the same set of permissions as parent user',
            }),
          ),
          scopes: t.Optional(
            t.Array(t.String(), {
              description: 'List of permissions to give teammate if they accept',
            }),
          ),
          token: t.Optional(t.String({ description: 'Invitation token used to identify user' })),
        }),
      ),
    ),
  }),
  DELETEV3TeammatesPendingTokenParams: t.Object({ token: t.String() }),
  DELETEV3TeammatesPendingTokenHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEV3TeammatesPendingTokenResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  POSTV3TeammatesPendingTokenResendParams: t.Object({ token: t.String() }),
  POSTV3TeammatesPendingTokenResendHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  POSTV3TeammatesPendingTokenResendResponse200: t.Object({
    email: t.Optional(t.String({ description: "Teammate's email address" })),
    is_admin: t.Optional(
      t.Boolean({ description: 'Set to true if teammate should have admin privileges' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        description: 'Initial set of permissions to give to teammate if they accept the invite',
      }),
    ),
    token: t.Optional(t.String({ description: 'ID to identify invite' })),
  }),
  POSTV3TeammatesPendingTokenResendResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  GETV3TeammatesUsernameParams: t.Object({ username: t.String() }),
  GETV3TeammatesUsernameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  GETV3TeammatesUsernameResponse200: t.Object({
    address: t.Optional(t.String({ description: "(optional) Teammate's address" })),
    address2: t.Optional(t.String({ description: "(optional) Teammate's address" })),
    city: t.Optional(t.String({ description: "(optional) Teammate's city" })),
    country: t.Optional(t.String({ description: "(optional) Teammate's country" })),
    email: t.Optional(t.String({ description: "Teammate's email" })),
    first_name: t.Optional(t.String({ description: "Teammate's first name" })),
    is_admin: t.Optional(
      t.Boolean({ description: 'Set to true if teammate has admin privileges' }),
    ),
    last_name: t.Optional(t.String({ description: "Teammate's last name" })),
    phone: t.Optional(t.String({ description: "(optional) Teammate's phone number" })),
    scopes: t.Optional(t.Array(t.Unknown(), { description: 'Scopes associated to teammate' })),
    state: t.Optional(t.String({ description: "(optional) Teammate's state" })),
    user_type: t.Optional(
      t.UnionEnum(['admin', 'owner', 'teammate'], {
        description:
          'Indicate the type of user: account owner, teammate admin user, or normal teammate',
        default: undefined,
      }),
    ),
    username: t.Optional(t.String({ description: "Teammate's username" })),
    website: t.Optional(t.String({ description: "(optional) Teammate's website" })),
    zip: t.Optional(t.String({ description: "(optional) Teammate's zip" })),
  }),
  DELETEV3TeammatesUsernameParams: t.Object({ username: t.String() }),
  DELETEV3TeammatesUsernameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  DELETEV3TeammatesUsernameResponse204: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  DELETEV3TeammatesUsernameResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3TeammatesUsernameParams: t.Object({ username: t.String() }),
  PATCHV3TeammatesUsernameHeaders: t.Object({
    'on-behalf-of': t.Optional(
      t.String({
        default:
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      }),
    ),
  }),
  PATCHV3TeammatesUsernameBody: t.Object(
    {
      is_admin: t.Boolean({
        description:
          'Set to True if this teammate should be promoted to an admin user. If True, scopes should be an empty array.',
      }),
      scopes: t.Array(t.String(), {
        description:
          'Provide list of scopes that should be given to teammate. If specifying list of scopes, is_admin should be set to False.',
      }),
    },
    { example: { is_admin: false, scopes: ['user.profile.read', 'user.profile.edit'] } },
  ),
  PATCHV3TeammatesUsernameResponse200: t.Object({
    address: t.Optional(t.String({ description: "(optional) Teammate's address" })),
    address2: t.Optional(t.String({ description: "(optional) Teammate's address" })),
    city: t.Optional(t.String({ description: "(optional) Teammate's city" })),
    country: t.Optional(t.String({ description: "(optional) Teammate's country" })),
    email: t.Optional(t.String({ description: "Teammate's email address" })),
    first_name: t.Optional(t.String({ description: "Teammate's first name" })),
    is_admin: t.Optional(
      t.Boolean({ description: 'Set to true if teammate has admin priveleges' }),
    ),
    last_name: t.Optional(t.String({ description: "Teammate's last name" })),
    phone: t.Optional(t.String({ description: "(optional) Teammate's phone number" })),
    scopes: t.Optional(t.Array(t.String(), { description: 'Scopes given to teammate' })),
    state: t.Optional(t.String({ description: "(optional) Teammate's state" })),
    user_type: t.Optional(
      t.UnionEnum(['admin', 'owner', 'teammate'], {
        description:
          'Indicate the type of user: owner user, teammate admin user, or normal teammate',
        default: undefined,
      }),
    ),
    username: t.Optional(t.String({ description: "Teammate's username" })),
    website: t.Optional(t.String({ description: "(optional) Teammate's website" })),
    zip: t.Optional(t.String({ description: "(optional) Teammate's zip" })),
  }),
  PATCHV3TeammatesUsernameResponse400: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  PATCHV3TeammatesUsernameResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
} as const

export type TeammatesModel = {
  [k in keyof typeof TeammatesModel]: UnwrapSchema<(typeof TeammatesModel)[k]>
}
