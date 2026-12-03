import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdentityListSchema,
  JwtSchema,
  LogListSchema,
  MembershipListSchema,
  MfaFactorsSchema,
  MfaRecoveryCodesSchema,
  PreferencesSchema,
  SessionListSchema,
  SessionSchema,
  TargetListSchema,
  TargetSchema,
  TokenSchema,
  UserListSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(UserListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        'email?': type('string').describe('User email.'),
        'phone?': type('string').describe(
          "Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.",
        ),
        'password?': type('string').describe('Plain text user password. Must be at least 8 chars.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersArgon2: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Argon2.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersBcrypt: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Bcrypt.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdentities: t.procedure
    .input(type({ 'queries?': 'string[]', 'search?': 'string' }))
    .output(IdentityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdentitiesIdentityId: t.procedure
    .input(type({ identityId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersMd5: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using MD5.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersPhpass: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or pass the string `ID.unique()`to auto generate it. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using PHPass.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScrypt: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Scrypt.'),
        passwordSalt: type('string').describe('Optional salt used to hash password.'),
        passwordCpu: type('number.integer').describe('Optional CPU cost used to hash password.'),
        passwordMemory: type('number.integer').describe(
          'Optional memory cost used to hash password.',
        ),
        passwordParallel: type('number.integer').describe(
          'Optional parallelization cost used to hash password.',
        ),
        passwordLength: type('number.integer').describe(
          'Optional hash length used to hash password.',
        ),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersScryptModified: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using Scrypt Modified.'),
        passwordSalt: type('string').describe('Salt used to hash password.'),
        passwordSaltSeparator: type('string').describe('Salt separator used to hash password.'),
        passwordSignerKey: type('string').describe('Signer key used to hash password.'),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersSha: t.procedure
    .input(
      type({
        userId: type('string').describe(
          "User ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        email: type('string').describe('User email.'),
        password: type('string').describe('User password hashed using SHA.'),
        'passwordVersion?': type(
          "'sha1' | 'sha224' | 'sha256' | 'sha384' | 'sha512/224' | 'sha512/256' | 'sha512' | 'sha3-224' | 'sha3-256' | 'sha3-384' | 'sha3-512'",
        ).describe(
          "Optional SHA version used to hash password. Allowed values are: 'sha1', 'sha224', 'sha256', 'sha384', 'sha512/224', 'sha512/256', 'sha512', 'sha3-224', 'sha3-256', 'sha3-384', 'sha3-512'",
        ),
        'name?': type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ userId: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchUsersUserIdEmail: t.procedure
    .input(type({ userId: 'string', email: type('string').describe('User email.') }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdJwts: t.procedure
    .input(
      type({
        userId: 'string',
        'sessionId?': type('string').describe(
          "Session ID. Use the string 'recent' to use the most recent session. Defaults to the most recent session.",
        ),
        'duration?': type('number.integer').describe(
          'Time in seconds before JWT expires. Default duration is 900 seconds, and maximum is 3600 seconds.',
        ),
      }),
    )
    .output(JwtSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdLabels: t.procedure
    .input(
      type({
        userId: 'string',
        labels: type('string[]').describe(
          'Array of user labels. Replaces the previous labels. Maximum of 1000 labels are allowed, each up to 36 alphanumeric characters long.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdLogs: t.procedure
    .input(type({ userId: 'string', 'queries?': 'string[]' }))
    .output(LogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMemberships: t.procedure
    .input(type({ userId: 'string', 'queries?': 'string[]', 'search?': 'string' }))
    .output(MembershipListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfa: t.procedure
    .input(type({ userId: 'string', mfa: type('boolean').describe('Enable or disable MFA.') }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdMfaAuthenticatorsType: t.procedure
    .input(type({ userId: 'string', type: "'totp'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaFactors: t.procedure
    .input(type({ userId: 'string' }))
    .output(MfaFactorsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdMfaRecoveryCodes: t.procedure
    .input(type({ userId: 'string' }))
    .output(MfaRecoveryCodesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdMfaRecoveryCodes: t.procedure
    .input(type({ userId: 'string' }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMfaRecoveryCodes: t.procedure
    .input(type({ userId: 'string' }))
    .output(MfaRecoveryCodesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdName: t.procedure
    .input(
      type({
        userId: 'string',
        name: type('string').describe('User name. Max length: 128 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPassword: t.procedure
    .input(
      type({
        userId: 'string',
        password: type('string').describe('New user password. Must be at least 8 chars.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPhone: t.procedure
    .input(type({ userId: 'string', number: type('string').describe('User phone number.') }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdPrefs: t.procedure
    .input(type({ userId: 'string' }))
    .output(PreferencesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdPrefs: t.procedure
    .input(type({ userId: 'string', prefs: type({}).describe('Prefs key-value JSON object.') }))
    .output(PreferencesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdSessions: t.procedure
    .input(type({ userId: 'string' }))
    .output(SessionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdSessions: t.procedure
    .input(type({ userId: 'string' }))
    .output(SessionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdSessions: t.procedure.input(type({ userId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteUsersUserIdSessionsSessionId: t.procedure
    .input(type({ userId: 'string', sessionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdStatus: t.procedure
    .input(
      type({
        userId: 'string',
        status: type('boolean').describe(
          'User Status. To activate the user pass `true` and to block the user pass `false`.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargets: t.procedure
    .input(type({ userId: 'string', 'queries?': 'string[]' }))
    .output(TargetListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTargets: t.procedure
    .input(
      type({
        userId: 'string',
        targetId: type('string').describe(
          "Target ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.",
        ),
        providerType: type("'email' | 'sms' | 'push'").describe(
          'The target provider type. Can be one of the following: `email`, `sms` or `push`.',
        ),
        identifier: type('string').describe('The target identifier (token, email, phone etc.)'),
        'providerId?': type('string').describe(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
        'name?': type('string').describe(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTargetsTargetId: t.procedure
    .input(type({ userId: 'string', targetId: 'string' }))
    .output(TargetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTargetsTargetId: t.procedure
    .input(type({ userId: 'string', targetId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdTargetsTargetId: t.procedure
    .input(
      type({
        userId: 'string',
        targetId: 'string',
        'identifier?': type('string').describe('The target identifier (token, email, phone etc.)'),
        'providerId?': type('string').describe(
          'Provider ID. Message will be sent to this target from the specified provider ID. If no provider ID is set the first setup provider will be used.',
        ),
        'name?': type('string').describe(
          'Target name. Max length: 128 chars. For example: My Awesome App Galaxy S23.',
        ),
      }),
    )
    .output(TargetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdTokens: t.procedure
    .input(
      type({
        userId: 'string',
        'length?': type('number.integer').describe(
          'Token length in characters. The default length is 6 characters',
        ),
        'expire?': type('number.integer').describe(
          'Token expiration period in seconds. The default expiration is 15 minutes.',
        ),
      }),
    )
    .output(TokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerification: t.procedure
    .input(
      type({
        userId: 'string',
        emailVerification: type('boolean').describe('User email verification status.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdVerificationPhone: t.procedure
    .input(
      type({
        userId: 'string',
        phoneVerification: type('boolean').describe('User phone verification status.'),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
