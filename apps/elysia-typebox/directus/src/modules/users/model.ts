import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema, MetadataSchema, UsersSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    aggregate: t.Optional(
      t.ObjectString({
        count: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        countDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sum: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        sumDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avg: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        avgDistinct: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        min: t.Optional(t.Union([t.String(), t.Array(t.String())])),
        max: t.Optional(t.Union([t.String(), t.Array(t.String())])),
      }),
    ),
    groupBy: t.Optional(t.Array(t.String())),
    deep: t.Optional(t.ObjectString({})),
    alias: t.Optional(t.ObjectString({})),
    export: t.Optional(
      t.UnionEnum(['csv', 'csv_utf8', 'json', 'xml', 'yaml'], { default: undefined }),
    ),
    backlink: t.Optional(t.Boolean({ default: true })),
    meta: t.Optional(
      t.Union([
        t.String(),
        t.Array(t.UnionEnum(['total_count', 'filter_count'], { default: undefined })),
      ]),
    ),
  }),
  getUsersResponse200: t.Object({
    data: t.Optional(t.Array(UsersSchema)),
    meta: t.Optional(MetadataSchema),
  }),
  getUsersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getUsersResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createUserResponse200: t.Object({ data: t.Optional(UsersSchema) }),
  createUserResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  createUserResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteUsersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateUsersQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    filter: t.Optional(t.ObjectString({})),
    search: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 9007199254740991 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  }),
  updateUsersBody: t.Object({
    data: t.Optional(UsersSchema),
    keys: t.Optional(t.Array(t.String())),
  }),
  updateUsersResponse200: t.Object({ data: t.Optional(t.Array(UsersSchema)) }),
  updateUsersResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getUserParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  getUserQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getUserResponse200: t.Object({ data: t.Optional(UsersSchema) }),
  getUserResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getUserResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteUserParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  deleteUserResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  deleteUserResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateUserParams: t.Object({ id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }) }),
  updateUserQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  updateUserResponse200: t.Object({ data: t.Optional(t.Object({})) }),
  updateUserResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateUserResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  disableUserTfaParams: t.Object({
    id: t.String({ example: '8cbb43fe-4cdf-4991-8352-c461779cec02' }),
  }),
  disableUserTfaResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  disableUserTfaResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  inviteBody: t.Object({
    email: t.Optional(
      t.String({
        description: 'Email address or array of email addresses of the to-be-invited user(s).',
      }),
    ),
  }),
  inviteResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  inviteResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  acceptInviteBody: t.Object({
    token: t.Optional(t.String({ example: 'eyJh...KmUk', description: 'Accept invite token.' })),
    password: t.Optional(t.String({ example: 'd1r3ctu5', description: 'Password of the user.' })),
  }),
  acceptInviteResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  acceptInviteResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getMeQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getMeResponse200: t.Object({ data: t.Optional(UsersSchema) }),
  getMeResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  getMeResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateMeResponse200: t.Object({ data: t.Optional(UsersSchema) }),
  updateMeResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateMeResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaDisableResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaDisableResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaEnableBody: t.Object({
    secret: t.String({
      example: 'JBSWY3DPEHPK3PXP',
      description: 'The secret from the tfa/generate endpoint.',
    }),
    otp: t.String({
      example: '123456',
      description: "One-time-password from the user's authenticator app.",
    }),
  }),
  meTfaEnableResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaEnableResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaGenerateBody: t.Object({
    password: t.Optional(
      t.String({
        example: 'password',
        description:
          "The user's current password. Required when using the default authentication provider.",
      }),
    ),
  }),
  meTfaGenerateResponse200: t.Object({
    data: t.Optional(
      t.Object({
        secret: t.Optional(
          t.String({
            example: 'JBSWY3DPEHPK3PXP',
            description: 'Base32-encoded TOTP secret to store in the authenticator app.',
          }),
        ),
        otpauth_url: t.Optional(
          t.String({
            example:
              'otpauth://totp/Directus:admin%40example.com?secret=JBSWY3DPEHPK3PXP&issuer=Directus',
            description: 'OTPauth URI for QR code generation.',
          }),
        ),
      }),
    ),
  }),
  meTfaGenerateResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  meTfaGenerateResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateLastUsedPageMeBody: t.Object({
    last_page: t.Optional(t.String({ description: 'Path of the page you used last.' })),
  }),
  updateLastUsedPageMeResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  updateLastUsedPageMeResponse404: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  registerUserBody: t.Object({
    email: t.String({
      format: 'email',
      example: 'user@example.com',
      description: 'Email address of the new user.',
    }),
    password: t.String({ example: 'password', description: 'Password for the new user.' }),
    first_name: t.Optional(
      t.String({ example: 'Jane', description: 'First name of the new user.' }),
    ),
    last_name: t.Optional(t.String({ example: 'Doe', description: 'Last name of the new user.' })),
    verification_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://example.com/verify',
        description: 'Custom URL for the email verification link.',
      }),
    ),
  }),
  registerUserResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  registerUserResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  registerUserResponse429: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  registerUserVerifyEmailQuery: t.Object({ token: t.String() }),
  registerUserVerifyEmailResponse400: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  registerUserVerifyEmailResponse403: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
