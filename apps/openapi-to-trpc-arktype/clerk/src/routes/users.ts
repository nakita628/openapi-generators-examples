import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommerceCreditBalanceResponseSchema,
  CommerceCreditLedgerResponseSchema,
  CommerceSubscriptionSchema,
  DeletedObjectSchema,
  EmailAddressSchema,
  OAuthAccessTokenSchema,
  OrganizationInvitationsWithPublicOrganizationDataSchema,
  OrganizationMembershipsSchema,
  PasswordHasherSchema,
  PhoneNumberSchema,
  TotalCountSchema,
  TrustedDeviceSchema,
  UserCursorPageSchema,
  UserSchema,
} from '../components'

const t = initTRPC.create()

export const usersRouter = t.router({
  putUsersUserIdEmailAddress: t.procedure
    .input(
      type({
        user_id: 'string',
        email_address: type('string').describe(
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
        ),
        'identification_status?': type("'verified' | 'reserved' | 'unverified'").describe(
          'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
        ),
      }),
    )
    .output(EmailAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdPhoneNumber: t.procedure
    .input(
      type({
        user_id: 'string',
        phone_number: type('string').describe(
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
        ),
        'identification_status?': type("'verified' | 'reserved' | 'unverified'").describe(
          'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
        ),
      }),
    )
    .output(PhoneNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsers: t.procedure
    .input(
      type({
        'email_address?': 'string[]',
        'phone_number?': 'string[]',
        'external_id?': 'string[]',
        'username?': 'string[]',
        'web3_wallet?': 'string[]',
        'user_id?': 'string[]',
        'organization_id?': 'string[]',
        'query?': 'string',
        'email_address_query?': 'string',
        'phone_number_query?': 'string',
        'username_query?': 'string',
        'name_query?': 'string',
        'banned?': 'boolean',
        'last_active_at_before?': 'number.integer',
        'last_active_at_after?': 'number.integer',
        'last_active_at_since?': 'number.integer',
        'created_at_before?': 'number.integer',
        'created_at_after?': 'number.integer',
        'last_sign_in_at_before?': 'number.integer',
        'last_sign_in_at_after?': 'number.integer',
        'provider?': 'string',
        'provider_user_id?': 'string[]',
        'metadata?': type('string[]').and(type('unknown[] <= 10')),
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'starting_after?': 'string',
        'pagination?': "'offset' | 'cursor'",
        'ending_before?': 'string',
        'remaining_count?': "'100' | '1000' | '10000' | 'exact'",
        'order_by?': 'string',
      }),
    )
    .output(type(type(UserSchema).array()).or(UserCursorPageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
    .input(
      type({
        'external_id?': type('string | null').describe(
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
        ),
        'first_name?': type('string | null').describe('The first name to assign to the user'),
        'last_name?': type('string | null').describe('The last name to assign to the user'),
        'locale?': type('string | null').describe(
          'The locale to assign to the user (e.g., "en-US", "fr-FR")',
        ),
        'timezone?': type('string | null').describe(
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
        ),
        'email_address?': type('string[]').describe(
          "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
        ),
        'email_address_identification_status?': type("'verified' | 'reserved'")
          .array()
          .describe(
            'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          ),
        'phone_number?': type('string[]').describe(
          "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
        ),
        'phone_number_identification_status?': type("'verified' | 'reserved'")
          .array()
          .describe(
            'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          ),
        'web3_wallet?': type('string[]').describe(
          "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
        ),
        'username?': type('string | null').describe(
          'The username to give to the user.\nIt must be unique across your instance.',
        ),
        'password?': type('string | null').describe(
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
        ),
        'password_digest?': type('string | null').describe(
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
        ),
        'password_hasher?': PasswordHasherSchema,
        'skip_password_checks?': type('boolean | null').describe(
          'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
        ),
        'skip_password_requirement?': type('boolean | null').describe(
          "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
        ),
        'skip_restriction_checks?': type('boolean | null').describe(
          "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
        ),
        'totp_secret?': type('string | null').describe(
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
        ),
        'backup_codes?': type('string[]').describe(
          'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        ),
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the user, that is only visible to your Backend API',
        ),
        'unsafe_metadata?': type('unknown').describe(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
        'delete_self_enabled?': type('boolean | null').describe(
          'If enabled, user can delete themselves via FAPI.\n',
        ),
        'legal_accepted_at?': type('string | null').describe(
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'skip_legal_checks?': type('boolean | null').describe(
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
        ),
        'skip_user_requirement?': type('boolean | null').describe(
          'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
        ),
        'create_organization_enabled?': type('boolean | null').describe(
          'If enabled, user can create organizations via FAPI.\n',
        ),
        'create_organizations_limit?': type('number.integer | null').describe(
          'The maximum number of organizations the user can create. 0 means unlimited.\n',
        ),
        'created_at?': type('string | null').describe(
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'bypass_client_trust?': type('boolean | null').describe(
          'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        ),
        'banned?': type('boolean | null').describe(
          'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
        ),
        'locked?': type('boolean | null').describe(
          'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
        ),
        '+': 'reject',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersCount: t.procedure
    .input(
      type({
        'email_address?': 'string[]',
        'phone_number?': 'string[]',
        'external_id?': 'string[]',
        'username?': 'string[]',
        'web3_wallet?': 'string[]',
        'user_id?': 'string[]',
        'organization_id?': 'string[]',
        'query?': 'string',
        'email_address_query?': 'string',
        'phone_number_query?': 'string',
        'username_query?': 'string',
        'name_query?': 'string',
        'banned?': 'boolean',
        'last_active_at_before?': 'number.integer',
        'last_active_at_after?': 'number.integer',
        'last_active_at_since?': 'number.integer',
        'created_at_before?': 'number.integer',
        'created_at_after?': 'number.integer',
        'last_sign_in_at_before?': 'number.integer',
        'last_sign_in_at_after?': 'number.integer',
        'provider?': 'string',
        'provider_user_id?': 'string[]',
      }),
    )
    .output(TotalCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserId: t.procedure
    .input(type({ user_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserId: t.procedure
    .input(
      type({
        user_id: 'string',
        'external_id?': type('string | null').describe(
          'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
        ),
        'first_name?': type('string | null').describe('The first name to assign to the user'),
        'last_name?': type('string | null').describe('The last name to assign to the user'),
        'locale?': type('string | null').describe(
          'The locale to assign to the user (e.g., "en-US", "fr-FR")',
        ),
        'timezone?': type('string | null').describe(
          'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
        ),
        'primary_email_address_id?': type('string | null').describe(
          'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
        ),
        'notify_primary_email_address_changed?': type('boolean | null').describe(
          'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
        ),
        'primary_phone_number_id?': type('string | null').describe(
          'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
        ),
        'primary_web3_wallet_id?': type('string | null').describe(
          'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
        ),
        'username?': type('string | null').describe(
          'The username to give to the user.\nIt must be unique across your instance.',
        ),
        'profile_image_id?': type('string | null').describe(
          "The ID of the image to set as the user's profile image",
        ),
        'password?': type('string | null').describe(
          'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
        ),
        'password_digest?': type('string').describe(
          'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
        ),
        'password_hasher?': PasswordHasherSchema,
        'skip_password_checks?': type('boolean | null').describe(
          "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
        ),
        'sign_out_of_other_sessions?': type('boolean | null').describe(
          'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
        ),
        'reset_device_trust?': type('boolean | null').describe(
          "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
        ),
        'reset_client_trust?': type('boolean | null').describe(
          'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
        ),
        'totp_secret?': type('string | null').describe(
          'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
        ),
        'backup_codes?': type('string[]').describe(
          'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        ),
        'public_metadata?': type('unknown | null').describe(
          'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        'private_metadata?': type('unknown | null').describe(
          'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        'unsafe_metadata?': type('unknown | null').describe(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
        ),
        'delete_self_enabled?': type('boolean | null').describe(
          'If true, the user can delete themselves with the Frontend API.',
        ),
        'create_organization_enabled?': type('boolean | null').describe(
          'If true, the user can create organizations with the Frontend API.',
        ),
        'legal_accepted_at?': type('string | null').describe(
          'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'skip_legal_checks?': type('boolean | null').describe(
          'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
        ),
        'create_organizations_limit?': type('number.integer | null').describe(
          'The maximum number of organizations the user can create. 0 means unlimited.',
        ),
        'created_at?': type('string | null').describe(
          'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
        ),
        'bypass_client_trust?': type('boolean | null').describe(
          'When set to `true`, the user will bypass Device Trust checks during sign-in.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdBan: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdUnban: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersBan: t.procedure
    .input(
      type({
        user_ids: type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe('Array of user IDs to ban'),
      }),
    )
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUnban: t.procedure
    .input(
      type({
        user_ids: type('string[]')
          .and(type('1 <= unknown[] <= 50'))
          .describe('Array of user IDs to unban'),
      }),
    )
    .output(type(UserSchema).array())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdLock: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdUnlock: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdMerge: t.procedure
    .input(
      type({
        user_id: 'string',
        from_user_id: type('string').describe(
          'The ID of the user to merge into the user in the path. This user is deleted.',
        ),
        'dry_run?': type('boolean').describe('Return the merged user without changing anything.'),
      }),
    )
    .output(type({ user: UserSchema, deleted_user: UserSchema, '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdProfileImage: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdProfileImage: t.procedure
    .input(type({ user_id: 'string' }))
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersUserIdMetadata: t.procedure
    .input(
      type({
        user_id: 'string',
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
        ),
        'unsafe_metadata?': type('unknown').describe(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchUsersUserIdMetadata: t.procedure
    .input(
      type({
        user_id: 'string',
        'public_metadata?': type('unknown').describe(
          'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
        ),
        'private_metadata?': type('unknown').describe(
          'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
        ),
        'unsafe_metadata?': type('unknown').describe(
          'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdBillingSubscription: t.procedure
    .input(type({ user_id: 'string' }))
    .output(CommerceSubscriptionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdBillingCredits: t.procedure
    .input(type({ user_id: 'string' }))
    .output(CommerceCreditBalanceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdBillingCredits: t.procedure
    .input(
      type({
        user_id: 'string',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The credit amount in cents. Must be greater than zero.'),
        action: type("'increase' | 'decrease'").describe(
          'Whether to increase or decrease the credit balance.',
        ),
        'currency?': type('string').describe(
          'The currency code (e.g. "USD"). Defaults to USD if not provided.',
        ),
        idempotency_key: type('string').describe(
          'A unique key to ensure the adjustment is applied only once. Repeated requests with the same key return the original ledger entry.',
        ),
        'note?': type('string').describe('An optional note to attach to the ledger entry.'),
      }),
    )
    .output(CommerceCreditLedgerResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOauthAccessTokensProvider: t.procedure
    .input(
      type({
        user_id: 'string',
        provider: 'string',
        'paginated?': 'boolean',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OAuthAccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrganizationMemberships: t.procedure
    .input(
      type({
        user_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
      }),
    )
    .output(OrganizationMembershipsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdOrganizationInvitations: t.procedure
    .input(
      type({
        user_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 500',
        'offset?': 'number.integer >= 0',
        'status?': "'pending' | 'accepted' | 'revoked' | 'expired'",
      }),
    )
    .output(OrganizationInvitationsWithPublicOrganizationDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdRemovePassword: t.procedure
    .input(
      type({
        user_id: 'string',
        'sign_out_of_other_sessions?': type('boolean').describe(
          "Set to `true` to revoke all of the user's active sessions after removing the password.",
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdVerifyPassword: t.procedure
    .input(
      type({
        user_id: 'string',
        password: type('string').describe('The user password to verify'),
        'honor_lockout?': type('boolean').describe(
          "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        ),
      }),
    )
    .output(type({ 'verified?': 'boolean', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersUserIdVerifyTotp: t.procedure
    .input(
      type({
        user_id: 'string',
        code: type('string').describe('The TOTP or backup code to verify'),
        'honor_lockout?': type('boolean').describe(
          "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
        ),
      }),
    )
    .output(type({ 'verified?': 'boolean', 'code_type?': "'totp' | 'backup_code'", '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdMfa: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'user_id?': 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdBackupCode: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'user_id?': 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdPasskeysPasskeyIdentificationId: t.procedure
    .input(type({ user_id: 'string', passkey_identification_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersUserIdTrustedDevices: t.procedure
    .input(type({ user_id: 'string' }))
    .output(
      type({
        data: type(TrustedDeviceSchema).array(),
        total_count: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Total number of trusted devices'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTrustedDevicesTrustedDeviceId: t.procedure
    .input(type({ user_id: 'string', trusted_device_id: 'string' }))
    .output(TrustedDeviceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdWeb3WalletsWeb3WalletIdentificationId: t.procedure
    .input(type({ user_id: 'string', web3_wallet_identification_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdTotp: t.procedure
    .input(type({ user_id: 'string' }))
    .output(type({ 'user_id?': 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersUserIdExternalAccountsExternalAccountId: t.procedure
    .input(type({ user_id: 'string', external_account_id: 'string' }))
    .output(DeletedObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
