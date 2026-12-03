import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  usersListQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  usersCreateBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.Optional(t.String({ description: 'User email.' })),
    phone: t.Optional(
      t.String({
        description:
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
      }),
    ),
    password: t.Optional(
      t.String({ description: 'Plain text user password. Must be at least 8 chars.' }),
    ),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreateArgon2UserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using Argon2.' }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreateBcryptUserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using Bcrypt.' }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersListIdentitiesQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  usersDeleteIdentityParams: t.Object({ identityId: t.String() }),
  usersCreateMD5UserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using MD5.' }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreatePHPassUserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using PHPass.' }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreateScryptUserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using Scrypt.' }),
    passwordSalt: t.String({ description: 'Optional salt used to hash password.' }),
    passwordCpu: t.Integer({
      maximum: 9007199254740991,
      description: 'Optional CPU cost used to hash password.',
    }),
    passwordMemory: t.Integer({
      maximum: 9007199254740991,
      description: 'Optional memory cost used to hash password.',
    }),
    passwordParallel: t.Integer({
      maximum: 9007199254740991,
      description: 'Optional parallelization cost used to hash password.',
    }),
    passwordLength: t.Integer({
      maximum: 9007199254740991,
      description: 'Optional hash length used to hash password.',
    }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreateScryptModifiedUserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using Scrypt Modified.' }),
    passwordSalt: t.String({ description: 'Salt used to hash password.' }),
    passwordSaltSeparator: t.String({ description: 'Salt separator used to hash password.' }),
    passwordSignerKey: t.String({ description: 'Signer key used to hash password.' }),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersCreateSHAUserBody: t.Object({
    userId: t.String({
      description:
        "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    email: t.String({ description: 'User email.' }),
    password: t.String({ description: 'User password hashed using SHA.' }),
    passwordVersion: t.Optional(
      t.UnionEnum(
        [
          'sha1',
          'sha224',
          'sha256',
          'sha384',
          'sha512/224',
          'sha512/256',
          'sha512',
          'sha3-224',
          'sha3-256',
          'sha3-384',
          'sha3-512',
        ],
        {
          description:
            "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
          default: undefined,
        },
      ),
    ),
    name: t.Optional(t.String({ description: 'User name. Max length: 128 chars.' })),
  }),
  usersGetParams: t.Object({ userId: t.String() }),
  usersDeleteParams: t.Object({ userId: t.String() }),
  usersUpdateEmailParams: t.Object({ userId: t.String() }),
  usersUpdateEmailBody: t.Object({ email: t.String({ description: 'User email.' }) }),
  usersCreateJWTParams: t.Object({ userId: t.String() }),
  usersCreateJWTBody: t.Object({
    sessionId: t.Optional(
      t.String({
        description:
          "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
      }),
    ),
    duration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
      }),
    ),
  }),
  usersUpdateLabelsParams: t.Object({ userId: t.String() }),
  usersUpdateLabelsBody: t.Object({
    labels: t.Array(t.String(), {
      description:
        'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
    }),
  }),
  usersListLogsParams: t.Object({ userId: t.String() }),
  usersListLogsQuery: t.Object({ queries: t.Optional(t.Array(t.String(), { default: [] })) }),
  usersListMembershipsParams: t.Object({ userId: t.String() }),
  usersListMembershipsQuery: t.Object({
    queries: t.Optional(t.Array(t.String(), { default: [] })),
    search: t.Optional(t.String({ default: '' })),
  }),
  usersUpdateMfaParams: t.Object({ userId: t.String() }),
  usersUpdateMfaBody: t.Object({ mfa: t.Boolean({ description: 'Enable or disable MFA.' }) }),
  usersDeleteMfaAuthenticatorParams: t.Object({ userId: t.String(), type: t.Literal('totp') }),
  usersListMfaFactorsParams: t.Object({ userId: t.String() }),
  usersGetMfaRecoveryCodesParams: t.Object({ userId: t.String() }),
  usersUpdateMfaRecoveryCodesParams: t.Object({ userId: t.String() }),
  usersCreateMfaRecoveryCodesParams: t.Object({ userId: t.String() }),
  usersUpdateNameParams: t.Object({ userId: t.String() }),
  usersUpdateNameBody: t.Object({
    name: t.String({ description: 'User name. Max length: 128 chars.' }),
  }),
  usersUpdatePasswordParams: t.Object({ userId: t.String() }),
  usersUpdatePasswordBody: t.Object({
    password: t.String({ description: 'New user password. Must be at least 8 chars.' }),
  }),
  usersUpdatePhoneParams: t.Object({ userId: t.String() }),
  usersUpdatePhoneBody: t.Object({ number: t.String({ description: 'User phone number.' }) }),
  usersGetPrefsParams: t.Object({ userId: t.String() }),
  usersUpdatePrefsParams: t.Object({ userId: t.String() }),
  usersUpdatePrefsBody: t.Object({
    prefs: t.Object({}, { description: 'Prefs key-value JSON object.' }),
  }),
  usersListSessionsParams: t.Object({ userId: t.String() }),
  usersCreateSessionParams: t.Object({ userId: t.String() }),
  usersDeleteSessionsParams: t.Object({ userId: t.String() }),
  usersDeleteSessionParams: t.Object({ userId: t.String(), sessionId: t.String() }),
  usersUpdateStatusParams: t.Object({ userId: t.String() }),
  usersUpdateStatusBody: t.Object({
    status: t.Boolean({
      description:
        'User Status. To activate the user pass `true` and to block the user pass `false`.',
    }),
  }),
  usersListTargetsParams: t.Object({ userId: t.String() }),
  usersListTargetsQuery: t.Object({ queries: t.Optional(t.Array(t.String(), { default: [] })) }),
  usersCreateTargetParams: t.Object({ userId: t.String() }),
  usersCreateTargetBody: t.Object({
    targetId: t.String({
      description:
        "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
    }),
    providerType: t.UnionEnum(['email', 'sms', 'push'], {
      description:
        'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
      default: undefined,
    }),
    identifier: t.String({ description: 'The target identifier (token, email, phone etc.)' }),
    providerId: t.Optional(
      t.String({
        description:
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      }),
    ),
  }),
  usersGetTargetParams: t.Object({ userId: t.String(), targetId: t.String() }),
  usersDeleteTargetParams: t.Object({ userId: t.String(), targetId: t.String() }),
  usersUpdateTargetParams: t.Object({ userId: t.String(), targetId: t.String() }),
  usersUpdateTargetBody: t.Object({
    identifier: t.Optional(
      t.String({ description: 'The target identifier (token, email, phone etc.)' }),
    ),
    providerId: t.Optional(
      t.String({
        description:
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
      }),
    ),
    name: t.Optional(
      t.String({
        description: 'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
      }),
    ),
  }),
  usersCreateTokenParams: t.Object({ userId: t.String() }),
  usersCreateTokenBody: t.Object({
    length: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Token length in characters. The default length is 6 characters',
      }),
    ),
    expire: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Token expiration period in seconds. The default expiration is 15 minutes.',
      }),
    ),
  }),
  usersUpdateEmailVerificationParams: t.Object({ userId: t.String() }),
  usersUpdateEmailVerificationBody: t.Object({
    emailVerification: t.Boolean({ description: 'User email verification status.' }),
  }),
  usersUpdatePhoneVerificationParams: t.Object({ userId: t.String() }),
  usersUpdatePhoneVerificationBody: t.Object({
    phoneVerification: t.Boolean({ description: 'User phone verification status.' }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
