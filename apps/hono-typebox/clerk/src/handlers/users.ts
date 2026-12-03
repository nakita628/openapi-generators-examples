import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PasswordHasherSchema, AdjustCreditBalanceRequestSchema } from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:user_id/email_address',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          email_address: Type.String({
            description:
              'The new email address. Must adhere to the RFC 5322 specification for email address format.',
          }),
          identification_status: Type.Optional(
            Type.Union(
              [Type.Literal('verified'), Type.Literal('reserved'), Type.Literal('unverified')],
              {
                description:
                  'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
                default: 'verified',
              },
            ),
          ),
          notify_primary_email_address_changed: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
                default: false,
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/phone_number',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          phone_number: Type.String({
            description:
              'The new phone number. Must adhere to the E.164 standard for phone number format.',
          }),
          identification_status: Type.Optional(
            Type.Union(
              [Type.Literal('verified'), Type.Literal('reserved'), Type.Literal('unverified')],
              {
                description:
                  'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
                default: 'verified',
              },
            ),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    tbValidator(
      'query',
      Type.Object({
        email_address: Type.Optional(Type.Array(Type.String())),
        phone_number: Type.Optional(Type.Array(Type.String())),
        external_id: Type.Optional(Type.Array(Type.String())),
        username: Type.Optional(Type.Array(Type.String())),
        web3_wallet: Type.Optional(Type.Array(Type.String())),
        user_id: Type.Optional(Type.Array(Type.String())),
        organization_id: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        email_address_query: Type.Optional(Type.String()),
        phone_number_query: Type.Optional(Type.String()),
        username_query: Type.Optional(Type.String()),
        name_query: Type.Optional(Type.String()),
        banned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_active_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_active_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_active_at_since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_sign_in_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_sign_in_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        provider: Type.Optional(Type.String()),
        provider_user_id: Type.Optional(Type.Array(Type.String())),
        metadata: Type.Optional(Type.Array(Type.String(), { maxItems: 10 })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        starting_after: Type.Optional(Type.String()),
        pagination: Type.Optional(Type.Union([Type.Literal('offset'), Type.Literal('cursor')])),
        ending_before: Type.Optional(Type.String()),
        remaining_count: Type.Optional(
          Type.Union([
            Type.Literal('100'),
            Type.Literal('1000'),
            Type.Literal('10000'),
            Type.Literal('exact'),
          ]),
        ),
        order_by: Type.Optional(Type.String({ default: '-created_at' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    tbValidator(
      'json',
      Type.Object(
        {
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
              }),
              Type.Null(),
            ]),
          ),
          first_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The first name to assign to the user' }),
              Type.Null(),
            ]),
          ),
          last_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The last name to assign to the user' }),
              Type.Null(),
            ]),
          ),
          locale: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
              }),
              Type.Null(),
            ]),
          ),
          timezone: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
              }),
              Type.Null(),
            ]),
          ),
          email_address: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
            }),
          ),
          email_address_identification_status: Type.Optional(
            Type.Array(Type.Union([Type.Literal('verified'), Type.Literal('reserved')]), {
              description:
                'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
            }),
          ),
          phone_number: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
            }),
          ),
          phone_number_identification_status: Type.Optional(
            Type.Array(Type.Union([Type.Literal('verified'), Type.Literal('reserved')]), {
              description:
                'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
            }),
          ),
          web3_wallet: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
            }),
          ),
          username: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The username to give to the user.\nIt must be unique across your instance.',
              }),
              Type.Null(),
            ]),
          ),
          password: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
              }),
              Type.Null(),
            ]),
          ),
          password_digest: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
              }),
              Type.Null(),
            ]),
          ),
          password_hasher: Type.Optional(PasswordHasherSchema),
          skip_password_checks: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
              }),
              Type.Null(),
            ]),
          ),
          skip_password_requirement: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
              }),
              Type.Null(),
            ]),
          ),
          skip_restriction_checks: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
              }),
              Type.Null(),
            ]),
          ),
          totp_secret: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
              }),
              Type.Null(),
            ]),
          ),
          backup_codes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
            }),
          ),
          public_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
            }),
          ),
          private_metadata: Type.Optional(
            Type.Any({
              description: 'Metadata saved on the user, that is only visible to your Backend API',
            }),
          ),
          unsafe_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            }),
          ),
          delete_self_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({ description: 'If enabled, user can delete themselves via FAPI.\n' }),
              Type.Null(),
            ]),
          ),
          legal_accepted_at: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
              Type.Null(),
            ]),
          ),
          skip_legal_checks: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
              }),
              Type.Null(),
            ]),
          ),
          skip_user_requirement: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
              }),
              Type.Null(),
            ]),
          ),
          create_organization_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'If enabled, user can create organizations via FAPI.\n',
              }),
              Type.Null(),
            ]),
          ),
          create_organizations_limit: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The maximum number of organizations the user can create. 0 means unlimited.\n',
              }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
              Type.Null(),
            ]),
          ),
          bypass_client_trust: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true`, the user will bypass Device Trust checks during sign-in.',
              }),
              Type.Null(),
            ]),
          ),
          banned: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
              }),
              Type.Null(),
            ]),
          ),
          locked: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/count',
    tbValidator(
      'query',
      Type.Object({
        email_address: Type.Optional(Type.Array(Type.String())),
        phone_number: Type.Optional(Type.Array(Type.String())),
        external_id: Type.Optional(Type.Array(Type.String())),
        username: Type.Optional(Type.Array(Type.String())),
        web3_wallet: Type.Optional(Type.Array(Type.String())),
        user_id: Type.Optional(Type.Array(Type.String())),
        organization_id: Type.Optional(Type.Array(Type.String())),
        query: Type.Optional(Type.String()),
        email_address_query: Type.Optional(Type.String()),
        phone_number_query: Type.Optional(Type.String()),
        username_query: Type.Optional(Type.String()),
        name_query: Type.Optional(Type.String()),
        banned: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        last_active_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_active_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_active_at_since: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        created_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_sign_in_at_before: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        last_sign_in_at_after: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        provider: Type.Optional(Type.String()),
        provider_user_id: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/users/:user_id', tbValidator('param', Type.Object({ user_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          external_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
              }),
              Type.Null(),
            ]),
          ),
          first_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The first name to assign to the user' }),
              Type.Null(),
            ]),
          ),
          last_name: Type.Optional(
            Type.Union([
              Type.String({ description: 'The last name to assign to the user' }),
              Type.Null(),
            ]),
          ),
          locale: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
              }),
              Type.Null(),
            ]),
          ),
          timezone: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
              }),
              Type.Null(),
            ]),
          ),
          primary_email_address_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
              }),
              Type.Null(),
            ]),
          ),
          notify_primary_email_address_changed: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
                default: false,
              }),
              Type.Null(),
            ]),
          ),
          primary_phone_number_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
              }),
              Type.Null(),
            ]),
          ),
          primary_web3_wallet_id: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
              }),
              Type.Null(),
            ]),
          ),
          username: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The username to give to the user.\nIt must be unique across your instance.',
              }),
              Type.Null(),
            ]),
          ),
          profile_image_id: Type.Optional(
            Type.Union([
              Type.String({
                description: "The ID of the image to set as the user's profile image",
              }),
              Type.Null(),
            ]),
          ),
          password: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
              }),
              Type.Null(),
            ]),
          ),
          password_digest: Type.Optional(
            Type.String({
              description:
                'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
            }),
          ),
          password_hasher: Type.Optional(PasswordHasherSchema),
          skip_password_checks: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
              }),
              Type.Null(),
            ]),
          ),
          sign_out_of_other_sessions: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
              }),
              Type.Null(),
            ]),
          ),
          reset_device_trust: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
              }),
              Type.Null(),
            ]),
          ),
          reset_client_trust: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          totp_secret: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
              }),
              Type.Null(),
            ]),
          ),
          backup_codes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
            }),
          ),
          public_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          private_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          unsafe_metadata: Type.Optional(
            Type.Union([
              Type.Any({
                description:
                  'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                deprecated: true,
              }),
              Type.Null(),
            ]),
          ),
          delete_self_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'If true, the user can delete themselves with the Frontend API.',
              }),
              Type.Null(),
            ]),
          ),
          create_organization_enabled: Type.Optional(
            Type.Union([
              Type.Boolean({
                description: 'If true, the user can create organizations with the Frontend API.',
              }),
              Type.Null(),
            ]),
          ),
          legal_accepted_at: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
              Type.Null(),
            ]),
          ),
          skip_legal_checks: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
              }),
              Type.Null(),
            ]),
          ),
          create_organizations_limit: Type.Optional(
            Type.Union([
              Type.Integer({
                description:
                  'The maximum number of organizations the user can create. 0 means unlimited.',
              }),
              Type.Null(),
            ]),
          ),
          created_at: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
              Type.Null(),
            ]),
          ),
          bypass_client_trust: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'When set to `true`, the user will bypass Device Trust checks during sign-in.',
              }),
              Type.Null(),
            ]),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/ban',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/unban',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ban',
    tbValidator(
      'json',
      Type.Object({
        user_ids: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 50,
          description: 'Array of user IDs to ban',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/unban',
    tbValidator(
      'json',
      Type.Object({
        user_ids: Type.Array(Type.String(), {
          minItems: 1,
          maxItems: 50,
          description: 'Array of user IDs to unban',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/lock',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/unlock',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/merge',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          from_user_id: Type.String({
            description:
              'The ID of the user to merge into the user in the path. This user is deleted.',
          }),
          dry_run: Type.Optional(
            Type.Boolean({
              description: 'Return the merged user without changing anything.',
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/profile_image',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/profile_image',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/metadata',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          public_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
            }),
          ),
          private_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
            }),
          ),
          unsafe_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/metadata',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          public_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
            }),
          ),
          private_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
            }),
          ),
          unsafe_metadata: Type.Optional(
            Type.Any({
              description:
                'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/subscription',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/credits',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/billing/credits',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator('json', AdjustCreditBalanceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/oauth_access_tokens/:provider',
    tbValidator('param', Type.Object({ user_id: Type.String(), provider: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        paginated: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_memberships',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_invitations',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 500,
              () => 'must be <= 500',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        status: Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('accepted'),
            Type.Literal('revoked'),
            Type.Literal('expired'),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/remove_password',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          sign_out_of_other_sessions: Type.Optional(
            Type.Boolean({
              description:
                "Set to `true` to revoke all of the user's active sessions after removing the password.",
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_password',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          password: Type.String({ description: 'The user password to verify' }),
          honor_lockout: Type.Optional(
            Type.Boolean({
              description:
                "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_totp',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    tbValidator(
      'json',
      Type.Object(
        {
          code: Type.String({ description: 'The TOTP or backup code to verify' }),
          honor_lockout: Type.Optional(
            Type.Boolean({
              description:
                "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
              default: false,
            }),
          ),
        },
        { additionalProperties: false },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/mfa',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/backup_code',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/passkeys/:passkey_identification_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), passkey_identification_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/trusted_devices',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/trusted_devices/:trusted_device_id',
    tbValidator('param', Type.Object({ user_id: Type.String(), trusted_device_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/web3_wallets/:web3_wallet_identification_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), web3_wallet_identification_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/totp',
    tbValidator('param', Type.Object({ user_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/external_accounts/:external_account_id',
    tbValidator(
      'param',
      Type.Object({ user_id: Type.String(), external_account_id: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
