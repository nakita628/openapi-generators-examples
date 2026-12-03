import { t, type UnwrapSchema } from 'elysia'
import {
  PasswordHasherSchema,
  TrustedDeviceSchema,
  UserSchema,
  UserCursorPageSchema,
} from '../../components/schemas'

export const UsersModel = {
  ReplaceUserEmailAddressParams: t.Object({ user_id: t.String() }),
  ReplaceUserEmailAddressBody: t.Object(
    {
      email_address: t.String({
        description:
          'The new email address. Must adhere to the RFC 5322 specification for email address format.',
      }),
      identification_status: t.Optional(
        t.UnionEnum(['verified', 'reserved', 'unverified'], {
          description:
            'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          default: 'verified',
        }),
      ),
      notify_primary_email_address_changed: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
            default: false,
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  ReplaceUserPhoneNumberParams: t.Object({ user_id: t.String() }),
  ReplaceUserPhoneNumberBody: t.Object(
    {
      phone_number: t.String({
        description:
          'The new phone number. Must adhere to the E.164 standard for phone number format.',
      }),
      identification_status: t.Optional(
        t.UnionEnum(['verified', 'reserved', 'unverified'], {
          description:
            'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          default: 'verified',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  GetUserListQuery: t.Object({
    email_address: t.Optional(t.Array(t.String())),
    phone_number: t.Optional(t.Array(t.String())),
    external_id: t.Optional(t.Array(t.String())),
    username: t.Optional(t.Array(t.String())),
    web3_wallet: t.Optional(t.Array(t.String())),
    user_id: t.Optional(t.Array(t.String())),
    organization_id: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    email_address_query: t.Optional(t.String()),
    phone_number_query: t.Optional(t.String()),
    username_query: t.Optional(t.String()),
    name_query: t.Optional(t.String()),
    banned: t.Optional(t.Boolean()),
    last_active_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_active_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_active_at_since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_sign_in_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_sign_in_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.String()),
    provider_user_id: t.Optional(t.Array(t.String())),
    metadata: t.Optional(t.Array(t.String(), { maxItems: 10 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    starting_after: t.Optional(t.String()),
    pagination: t.Optional(t.UnionEnum(['offset', 'cursor'], { default: undefined })),
    ending_before: t.Optional(t.String()),
    remaining_count: t.Optional(
      t.UnionEnum(['100', '1000', '10000', 'exact'], { default: undefined }),
    ),
    order_by: t.Optional(t.String({ default: '-created_at' })),
  }),
  GetUserListResponse200: t.Union([t.Array(UserSchema), UserCursorPageSchema]),
  CreateUserBody: t.Object(
    {
      external_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          }),
          t.Null(),
        ]),
      ),
      first_name: t.Optional(
        t.Union([t.String({ description: 'The first name to assign to the user' }), t.Null()]),
      ),
      last_name: t.Optional(
        t.Union([t.String({ description: 'The last name to assign to the user' }), t.Null()]),
      ),
      locale: t.Optional(
        t.Union([
          t.String({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' }),
          t.Null(),
        ]),
      ),
      timezone: t.Optional(
        t.Union([
          t.String({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          }),
          t.Null(),
        ]),
      ),
      email_address: t.Optional(
        t.Array(t.String(), {
          description:
            "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
        }),
      ),
      email_address_identification_status: t.Optional(
        t.Array(t.UnionEnum(['verified', 'reserved'], { default: undefined }), {
          description:
            'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
        }),
      ),
      phone_number: t.Optional(
        t.Array(t.String(), {
          description:
            "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
        }),
      ),
      phone_number_identification_status: t.Optional(
        t.Array(t.UnionEnum(['verified', 'reserved'], { default: undefined }), {
          description:
            'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
        }),
      ),
      web3_wallet: t.Optional(
        t.Array(t.String(), {
          description:
            "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
        }),
      ),
      username: t.Optional(
        t.Union([
          t.String({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          }),
          t.Null(),
        ]),
      ),
      password: t.Optional(
        t.Union([
          t.String({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          }),
          t.Null(),
        ]),
      ),
      password_digest: t.Optional(
        t.Union([
          t.String({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          }),
          t.Null(),
        ]),
      ),
      password_hasher: t.Optional(PasswordHasherSchema),
      skip_password_checks: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
          }),
          t.Null(),
        ]),
      ),
      skip_password_requirement: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
          }),
          t.Null(),
        ]),
      ),
      skip_restriction_checks: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
          }),
          t.Null(),
        ]),
      ),
      totp_secret: t.Optional(
        t.Union([
          t.String({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          }),
          t.Null(),
        ]),
      ),
      backup_codes: t.Optional(
        t.Array(t.String(), {
          description:
            'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        }),
      ),
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          { description: 'Metadata saved on the user, that is only visible to your Backend API' },
        ),
      ),
      unsafe_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          },
        ),
      ),
      delete_self_enabled: t.Optional(
        t.Union([
          t.Boolean({ description: 'If enabled, user can delete themselves via FAPI.\n' }),
          t.Null(),
        ]),
      ),
      legal_accepted_at: t.Optional(
        t.Union([
          t.String({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
          t.Null(),
        ]),
      ),
      skip_legal_checks: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          }),
          t.Null(),
        ]),
      ),
      skip_user_requirement: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
          }),
          t.Null(),
        ]),
      ),
      create_organization_enabled: t.Optional(
        t.Union([
          t.Boolean({ description: 'If enabled, user can create organizations via FAPI.\n' }),
          t.Null(),
        ]),
      ),
      create_organizations_limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.\n',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Union([
          t.String({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
          t.Null(),
        ]),
      ),
      bypass_client_trust: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          }),
          t.Null(),
        ]),
      ),
      banned: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
          }),
          t.Null(),
        ]),
      ),
      locked: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  GetUsersCountQuery: t.Object({
    email_address: t.Optional(t.Array(t.String())),
    phone_number: t.Optional(t.Array(t.String())),
    external_id: t.Optional(t.Array(t.String())),
    username: t.Optional(t.Array(t.String())),
    web3_wallet: t.Optional(t.Array(t.String())),
    user_id: t.Optional(t.Array(t.String())),
    organization_id: t.Optional(t.Array(t.String())),
    query: t.Optional(t.String()),
    email_address_query: t.Optional(t.String()),
    phone_number_query: t.Optional(t.String()),
    username_query: t.Optional(t.String()),
    name_query: t.Optional(t.String()),
    banned: t.Optional(t.Boolean()),
    last_active_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_active_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_active_at_since: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_sign_in_at_before: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_sign_in_at_after: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.String()),
    provider_user_id: t.Optional(t.Array(t.String())),
  }),
  GetUserParams: t.Object({ user_id: t.String() }),
  DeleteUserParams: t.Object({ user_id: t.String() }),
  UpdateUserParams: t.Object({ user_id: t.String() }),
  UpdateUserBody: t.Object(
    {
      external_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          }),
          t.Null(),
        ]),
      ),
      first_name: t.Optional(
        t.Union([t.String({ description: 'The first name to assign to the user' }), t.Null()]),
      ),
      last_name: t.Optional(
        t.Union([t.String({ description: 'The last name to assign to the user' }), t.Null()]),
      ),
      locale: t.Optional(
        t.Union([
          t.String({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' }),
          t.Null(),
        ]),
      ),
      timezone: t.Optional(
        t.Union([
          t.String({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          }),
          t.Null(),
        ]),
      ),
      primary_email_address_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
          }),
          t.Null(),
        ]),
      ),
      notify_primary_email_address_changed: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
            default: false,
          }),
          t.Null(),
        ]),
      ),
      primary_phone_number_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
          }),
          t.Null(),
        ]),
      ),
      primary_web3_wallet_id: t.Optional(
        t.Union([
          t.String({
            description:
              'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
          }),
          t.Null(),
        ]),
      ),
      username: t.Optional(
        t.Union([
          t.String({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          }),
          t.Null(),
        ]),
      ),
      profile_image_id: t.Optional(
        t.Union([
          t.String({ description: "The ID of the image to set as the user's profile image" }),
          t.Null(),
        ]),
      ),
      password: t.Optional(
        t.Union([
          t.String({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          }),
          t.Null(),
        ]),
      ),
      password_digest: t.Optional(
        t.String({
          description:
            'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
        }),
      ),
      password_hasher: t.Optional(PasswordHasherSchema),
      skip_password_checks: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
          }),
          t.Null(),
        ]),
      ),
      sign_out_of_other_sessions: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
          }),
          t.Null(),
        ]),
      ),
      reset_device_trust: t.Optional(
        t.Union([
          t.Boolean({
            description:
              "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
          }),
          t.Null(),
        ]),
      ),
      reset_client_trust: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
            deprecated: true,
          }),
          t.Null(),
        ]),
      ),
      totp_secret: t.Optional(
        t.Union([
          t.String({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          }),
          t.Null(),
        ]),
      ),
      backup_codes: t.Optional(
        t.Array(t.String(), {
          description:
            'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
        }),
      ),
      public_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
              deprecated: true,
            },
          ),
          t.Null(),
        ]),
      ),
      private_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
              deprecated: true,
            },
          ),
          t.Null(),
        ]),
      ),
      unsafe_metadata: t.Optional(
        t.Union([
          t.Object(
            {},
            {
              description:
                'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
              deprecated: true,
            },
          ),
          t.Null(),
        ]),
      ),
      delete_self_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description: 'If true, the user can delete themselves with the Frontend API.',
          }),
          t.Null(),
        ]),
      ),
      create_organization_enabled: t.Optional(
        t.Union([
          t.Boolean({
            description: 'If true, the user can create organizations with the Frontend API.',
          }),
          t.Null(),
        ]),
      ),
      legal_accepted_at: t.Optional(
        t.Union([
          t.String({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
          t.Null(),
        ]),
      ),
      skip_legal_checks: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          }),
          t.Null(),
        ]),
      ),
      create_organizations_limit: t.Optional(
        t.Union([
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.',
          }),
          t.Null(),
        ]),
      ),
      created_at: t.Optional(
        t.Union([
          t.String({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          }),
          t.Null(),
        ]),
      ),
      bypass_client_trust: t.Optional(
        t.Union([
          t.Boolean({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          }),
          t.Null(),
        ]),
      ),
    },
    { additionalProperties: false },
  ),
  BanUserParams: t.Object({ user_id: t.String() }),
  UnbanUserParams: t.Object({ user_id: t.String() }),
  UsersBanBody: t.Object({
    user_ids: t.Array(t.String(), {
      minItems: 1,
      maxItems: 50,
      description: 'Array of user IDs to ban',
    }),
  }),
  UsersBanResponse200: t.Array(UserSchema),
  UsersUnbanBody: t.Object({
    user_ids: t.Array(t.String(), {
      minItems: 1,
      maxItems: 50,
      description: 'Array of user IDs to unban',
    }),
  }),
  UsersUnbanResponse200: t.Array(UserSchema),
  LockUserParams: t.Object({ user_id: t.String() }),
  UnlockUserParams: t.Object({ user_id: t.String() }),
  MergeUserParams: t.Object({ user_id: t.String() }),
  MergeUserBody: t.Object(
    {
      from_user_id: t.String({
        description: 'The ID of the user to merge into the user in the path. This user is deleted.',
      }),
      dry_run: t.Optional(
        t.Boolean({
          description: 'Return the merged user without changing anything.',
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  MergeUserResponse200: t.Object(
    { user: UserSchema, deleted_user: UserSchema },
    { additionalProperties: false },
  ),
  SetUserProfileImageParams: t.Object({ user_id: t.String() }),
  SetUserProfileImageBody: t.Form({ file: t.Optional(t.File()) }),
  DeleteUserProfileImageParams: t.Object({ user_id: t.String() }),
  ReplaceUserMetadataParams: t.Object({ user_id: t.String() }),
  ReplaceUserMetadataBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          },
        ),
      ),
      unsafe_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  UpdateUserMetadataParams: t.Object({ user_id: t.String() }),
  UpdateUserMetadataBody: t.Object(
    {
      public_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
      private_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
          },
        ),
      ),
      unsafe_metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          },
        ),
      ),
    },
    { additionalProperties: false },
  ),
  GetUserBillingSubscriptionParams: t.Object({ user_id: t.String() }),
  GetUserBillingCreditBalanceParams: t.Object({ user_id: t.String() }),
  AdjustUserBillingCreditBalanceParams: t.Object({ user_id: t.String() }),
  GetOAuthAccessTokenParams: t.Object({ user_id: t.String(), provider: t.String() }),
  GetOAuthAccessTokenQuery: t.Object({
    paginated: t.Optional(t.Boolean()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  UsersGetOrganizationMembershipsParams: t.Object({ user_id: t.String() }),
  UsersGetOrganizationMembershipsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  UsersGetOrganizationInvitationsParams: t.Object({ user_id: t.String() }),
  UsersGetOrganizationInvitationsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 10 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    status: t.Optional(
      t.UnionEnum(['pending', 'accepted', 'revoked', 'expired'], { default: undefined }),
    ),
  }),
  RemoveUserPasswordParams: t.Object({ user_id: t.String() }),
  RemoveUserPasswordBody: t.Object(
    {
      sign_out_of_other_sessions: t.Optional(
        t.Boolean({
          description:
            "Set to `true` to revoke all of the user's active sessions after removing the password.",
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  VerifyPasswordParams: t.Object({ user_id: t.String() }),
  VerifyPasswordBody: t.Object(
    {
      password: t.String({ description: 'The user password to verify' }),
      honor_lockout: t.Optional(
        t.Boolean({
          description:
            "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  VerifyPasswordResponse200: t.Object(
    { verified: t.Optional(t.Boolean()) },
    { additionalProperties: false },
  ),
  VerifyTOTPParams: t.Object({ user_id: t.String() }),
  VerifyTOTPBody: t.Object(
    {
      code: t.String({ description: 'The TOTP or backup code to verify' }),
      honor_lockout: t.Optional(
        t.Boolean({
          description:
            "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          default: false,
        }),
      ),
    },
    { additionalProperties: false },
  ),
  VerifyTOTPResponse200: t.Object(
    {
      verified: t.Optional(t.Boolean()),
      code_type: t.Optional(t.UnionEnum(['totp', 'backup_code'], { default: undefined })),
    },
    { additionalProperties: false },
  ),
  DisableMFAParams: t.Object({ user_id: t.String() }),
  DisableMFAResponse200: t.Object(
    { user_id: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  DeleteBackupCodeParams: t.Object({ user_id: t.String() }),
  DeleteBackupCodeResponse200: t.Object(
    { user_id: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  UserPasskeyDeleteParams: t.Object({ user_id: t.String(), passkey_identification_id: t.String() }),
  ListUserTrustedDevicesParams: t.Object({ user_id: t.String() }),
  ListUserTrustedDevicesResponse200: t.Object({
    data: t.Array(TrustedDeviceSchema),
    total_count: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Total number of trusted devices',
    }),
  }),
  RevokeUserTrustedDeviceParams: t.Object({ user_id: t.String(), trusted_device_id: t.String() }),
  UserWeb3WalletDeleteParams: t.Object({
    user_id: t.String(),
    web3_wallet_identification_id: t.String(),
  }),
  DeleteTOTPParams: t.Object({ user_id: t.String() }),
  DeleteTOTPResponse200: t.Object(
    { user_id: t.Optional(t.String()) },
    { additionalProperties: false },
  ),
  DeleteExternalAccountParams: t.Object({ user_id: t.String(), external_account_id: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
