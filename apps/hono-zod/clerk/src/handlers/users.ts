import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PasswordHasherSchema, AdjustCreditBalanceRequestSchema } from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:user_id/email_address',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        email_address: z
          .string()
          .meta({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
        identification_status: z
          .enum(['verified', 'reserved', 'unverified'])
          .default('verified')
          .meta({
            description:
              'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/phone_number',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        phone_number: z
          .string()
          .meta({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
        identification_status: z
          .enum(['verified', 'reserved', 'unverified'])
          .default('verified')
          .meta({
            description:
              'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        email_address: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        phone_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        external_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        web3_wallet: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organization_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        banned: z.stringbool().exactOptional(),
        last_active_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_active_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_active_at_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_sign_in_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_sign_in_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.string().exactOptional(),
        provider_user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        metadata: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(10),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        starting_after: z.string().exactOptional(),
        pagination: z.enum(['offset', 'cursor']).exactOptional(),
        ending_before: z.string().exactOptional(),
        remaining_count: z.enum(['100', '1000', '10000', 'exact']).exactOptional(),
        order_by: z.string().default('-created_at').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'json',
      z.strictObject({
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'The first name to assign to the user' })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'The last name to assign to the user' })
          .exactOptional(),
        locale: z
          .string()
          .nullable()
          .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          })
          .exactOptional(),
        email_address: z
          .array(z.string())
          .meta({
            description:
              "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
          })
          .exactOptional(),
        email_address_identification_status: z
          .array(z.enum(['verified', 'reserved']))
          .meta({
            description:
              'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          })
          .exactOptional(),
        phone_number: z
          .array(z.string())
          .meta({
            description:
              "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
          })
          .exactOptional(),
        phone_number_identification_status: z
          .array(z.enum(['verified', 'reserved']))
          .meta({
            description:
              'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
          })
          .exactOptional(),
        web3_wallet: z
          .array(z.string())
          .meta({
            description:
              "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
          })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          })
          .exactOptional(),
        password_digest: z
          .string()
          .nullable()
          .meta({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          })
          .exactOptional(),
        password_hasher: PasswordHasherSchema.exactOptional(),
        skip_password_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
          })
          .exactOptional(),
        skip_password_requirement: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
          })
          .exactOptional(),
        skip_restriction_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
          })
          .exactOptional(),
        totp_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          })
          .exactOptional(),
        backup_codes: z
          .array(z.string())
          .meta({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description: 'Metadata saved on the user, that is only visible to your Backend API',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
        delete_self_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If enabled, user can delete themselves via FAPI.\n' })
          .exactOptional(),
        legal_accepted_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        skip_legal_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          })
          .exactOptional(),
        skip_user_requirement: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
          })
          .exactOptional(),
        create_organization_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If enabled, user can create organizations via FAPI.\n' })
          .exactOptional(),
        create_organizations_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.\n',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        bypass_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          })
          .exactOptional(),
        banned: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
          })
          .exactOptional(),
        locked: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/count',
    sValidator(
      'query',
      z.object({
        email_address: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        phone_number: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        external_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        username: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        web3_wallet: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        organization_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        query: z.string().exactOptional(),
        email_address_query: z.string().exactOptional(),
        phone_number_query: z.string().exactOptional(),
        username_query: z.string().exactOptional(),
        name_query: z.string().exactOptional(),
        banned: z.stringbool().exactOptional(),
        last_active_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_active_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_active_at_since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_sign_in_at_before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        last_sign_in_at_after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        provider: z.string().exactOptional(),
        provider_user_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/users/:user_id', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/users/:user_id',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        external_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
          })
          .exactOptional(),
        first_name: z
          .string()
          .nullable()
          .meta({ description: 'The first name to assign to the user' })
          .exactOptional(),
        last_name: z
          .string()
          .nullable()
          .meta({ description: 'The last name to assign to the user' })
          .exactOptional(),
        locale: z
          .string()
          .nullable()
          .meta({ description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")' })
          .exactOptional(),
        timezone: z
          .string()
          .nullable()
          .meta({
            description:
              'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
          })
          .exactOptional(),
        primary_email_address_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        notify_primary_email_address_changed: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
          })
          .exactOptional(),
        primary_phone_number_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        primary_web3_wallet_id: z
          .string()
          .nullable()
          .meta({
            description:
              'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
          })
          .exactOptional(),
        username: z
          .string()
          .nullable()
          .meta({
            description:
              'The username to give to the user.\nIt must be unique across your instance.',
          })
          .exactOptional(),
        profile_image_id: z
          .string()
          .nullable()
          .meta({ description: "The ID of the image to set as the user's profile image" })
          .exactOptional(),
        password: z
          .string()
          .nullable()
          .meta({
            description:
              'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
          })
          .exactOptional(),
        password_digest: z
          .string()
          .meta({
            description:
              'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
          })
          .exactOptional(),
        password_hasher: PasswordHasherSchema.exactOptional(),
        skip_password_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
          })
          .exactOptional(),
        sign_out_of_other_sessions: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
          })
          .exactOptional(),
        reset_device_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
          })
          .exactOptional(),
        reset_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
            deprecated: true,
          })
          .exactOptional(),
        totp_secret: z
          .string()
          .nullable()
          .meta({
            description:
              'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
          })
          .exactOptional(),
        backup_codes: z
          .array(z.string())
          .meta({
            description:
              'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
          })
          .exactOptional(),
        public_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .nullable()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
            deprecated: true,
          })
          .exactOptional(),
        delete_self_enabled: z
          .boolean()
          .nullable()
          .meta({ description: 'If true, the user can delete themselves with the Frontend API.' })
          .exactOptional(),
        create_organization_enabled: z
          .boolean()
          .nullable()
          .meta({
            description: 'If true, the user can create organizations with the Frontend API.',
          })
          .exactOptional(),
        legal_accepted_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        skip_legal_checks: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
          })
          .exactOptional(),
        create_organizations_limit: z
          .int()
          .nullable()
          .meta({
            description:
              'The maximum number of organizations the user can create. 0 means unlimited.',
          })
          .exactOptional(),
        created_at: z
          .string()
          .nullable()
          .meta({
            description:
              'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
          })
          .exactOptional(),
        bypass_client_trust: z
          .boolean()
          .nullable()
          .meta({
            description:
              'When set to `true`, the user will bypass Device Trust checks during sign-in.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:user_id/ban', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/unban', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/ban',
    sValidator(
      'json',
      z.object({
        user_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({ description: 'Array of user IDs to ban' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/unban',
    sValidator(
      'json',
      z.object({
        user_ids: z
          .array(z.string())
          .min(1)
          .max(50)
          .meta({ description: 'Array of user IDs to unban' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users/:user_id/lock', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post('/users/:user_id/unlock', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/users/:user_id/merge',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        from_user_id: z
          .string()
          .meta({
            description:
              'The ID of the user to merge into the user in the path. This user is deleted.',
          }),
        dry_run: z
          .boolean()
          .default(false)
          .meta({ description: 'Return the merged user without changing anything.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/profile_image',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('form', z.object({ file: z.file().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/profile_image',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/metadata',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/metadata',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        public_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        private_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
          })
          .exactOptional(),
        unsafe_metadata: z
          .any()
          .meta({
            description:
              'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/subscription',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/credits',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/billing/credits',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/oauth_access_tokens/:provider',
    sValidator('param', z.object({ user_id: z.string(), provider: z.string() })),
    sValidator(
      'query',
      z.object({
        paginated: z.stringbool().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_memberships',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_invitations',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(500),
          )
          .default(10)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        status: z.enum(['pending', 'accepted', 'revoked', 'expired']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/remove_password',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        sign_out_of_other_sessions: z
          .boolean()
          .default(false)
          .meta({
            description:
              "Set to `true` to revoke all of the user's active sessions after removing the password.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_password',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        password: z.string().meta({ description: 'The user password to verify' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_totp',
    sValidator('param', z.object({ user_id: z.string() })),
    sValidator(
      'json',
      z.strictObject({
        code: z.string().meta({ description: 'The TOTP or backup code to verify' }),
        honor_lockout: z
          .boolean()
          .default(false)
          .meta({
            description:
              "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id/mfa', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:user_id/backup_code',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/passkeys/:passkey_identification_id',
    sValidator('param', z.object({ user_id: z.string(), passkey_identification_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/trusted_devices',
    sValidator('param', z.object({ user_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/trusted_devices/:trusted_device_id',
    sValidator('param', z.object({ user_id: z.string(), trusted_device_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/web3_wallets/:web3_wallet_identification_id',
    sValidator(
      'param',
      z.object({ user_id: z.string(), web3_wallet_identification_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:user_id/totp', sValidator('param', z.object({ user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:user_id/external_accounts/:external_account_id',
    sValidator('param', z.object({ user_id: z.string(), external_account_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
