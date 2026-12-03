import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserSchema,
  PasswordHasherSchema,
  AdjustCreditBalanceRequestSchema,
  ClerkErrorsResponse,
  AuthenticationInvalidResponse,
  UnprocessableEntityResponse,
  ResourceNotFoundResponse,
  EmailAddressResponse,
  AuthorizationInvalidResponse,
  ConflictResponse,
  DeletedObjectResponse,
  PhoneNumberResponse,
  PaymentRequiredResponse,
  UserListOrCursorPageResponse,
  FeatureNotEnabledResponse,
  UserResponse,
  UserCountResponse,
  UserListResponse,
  CommerceSubscriptionResponse,
  CommerceCreditBalanceResponse,
  CommerceCreditLedgerResponse,
  OAuthAccessTokenResponse,
  OrganizationMembershipsResponse,
  OrganizationInvitationsWithPublicOrganizationDataResponse,
  TrustedDeviceListResponse,
  TrustedDeviceResponse,
} from '../components'

export const usersHandler = new Hono()
  .put(
    '/users/:user_id/email_address',
    describeRoute({
      operationId: 'ReplaceUserEmailAddress',
      tags: ['Email Addresses'],
      summary: "Replace a user's email address",
      description:
        "Replaces all of the user's email addresses with a single primary email address.\nBy default the new email address is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the address is\nneither usable for sign-in nor locked. Any existing email addresses are deleted.\nIf an existing email address is linked to a connected account, the request is rejected; remove\nthe connected account first.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified email address cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing email addresses leaves them unable to\nauthenticate — and unable to verify the new address, since that requires signing in. Recovery\nthen requires another admin API call.",
      responses: {
        '200': EmailAddressResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            email_address: Schema.String.annotate({
              description:
                'The new email address. Must adhere to the RFC 5322 specification for email address format.',
            }),
            identification_status: Schema.Literals(['verified', 'reserved', 'unverified'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('verified')))
              .annotate({
                description:
                  'Controls the status of the replacement email address. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified email\naddress cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this address.\nPrefer `reserved` unless you specifically need the address left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
              }),
            notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  "If set to `true`, the user's previous primary email address is notified that the\nprimary email address has changed. No notification is sent when the replacement\nis the user's current primary email address. By default, no notification is sent.",
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'email_address',
                'identification_status',
                'notify_primary_email_address_changed',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/phone_number',
    describeRoute({
      operationId: 'ReplaceUserPhoneNumber',
      tags: ['Phone Numbers'],
      summary: "Replace a user's phone number",
      description:
        "Replaces all of the user's phone numbers with a single primary phone number.\nBy default the new phone number is created verified, with the admin verification strategy.\nWhen `identification_status` is `reserved` it is created reserved instead: unverified but usable\nfor sign-in and locked so no other user can claim it. When it is `unverified` the phone number is\nneither usable for sign-in nor locked. The new phone number is never reserved for\nsecond factor. Any existing phone numbers are deleted; replacing a phone number that is reserved\nfor second factor disables the user's MFA.\n\n**Warning:** `identification_status: unverified` can lock the user out of their account. An\nunverified phone number cannot be used to sign in, so if the user has no other verified or\nreserved identifier, deleting their existing phone numbers leaves them unable to authenticate —\nand unable to verify the new number, since that requires signing in. Recovery then requires\nanother admin API call.",
      responses: {
        '200': PhoneNumberResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            phone_number: Schema.String.annotate({
              description:
                'The new phone number. Must adhere to the E.164 standard for phone number format.',
            }),
            identification_status: Schema.Literals(['verified', 'reserved', 'unverified'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('verified')))
              .annotate({
                description:
                  'Controls the status of the replacement phone number. Defaults to `verified`. Set to\n`reserved` to create it reserved (unverified but usable for sign-in and locked so no\nother user can claim it), or to `unverified` to create it neither usable for sign-in\nnor locked.\n\n**Warning:** `unverified` can lock the user out of their account. An unverified phone\nnumber cannot be used to sign in, so if the user has no other verified or reserved\nidentifier, they will be unable to authenticate and unable to verify this number.\nPrefer `reserved` unless you specifically need the number left unclaimed — for\nexample so that another user can also hold it until one of them verifies it.',
              }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['phone_number', 'identification_status'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users',
    describeRoute({
      operationId: 'GetUserList',
      summary: 'List all users',
      description:
        'Returns a list of all users.\nThe users are returned sorted by creation date, with the newest users appearing first.\n\nTo walk more than a few pages, paginate with `starting_after` rather than `offset`.\nA cursor page costs the same no matter how far into the list it sits, while a large `offset`\nhas to walk and discard every row before it, so it gets progressively slower and eventually\ntimes out. Cursor pagination requires the `created_at` ordering, which is the default.',
      tags: ['Users'],
      responses: {
        '200': UserListOrCursorPageResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': FeatureNotEnabledResponse,
        '422': UnprocessableEntityResponse,
        '503': ClerkErrorsResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          phone_number: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          external_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          username: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          web3_wallet: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          organization_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          email_address_query: Schema.optionalKey(Schema.String),
          phone_number_query: Schema.optionalKey(Schema.String),
          username_query: Schema.optionalKey(Schema.String),
          name_query: Schema.optionalKey(Schema.String),
          banned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          last_active_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_active_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_active_at_since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_sign_in_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_sign_in_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          provider: Schema.optionalKey(Schema.String),
          provider_user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(10))),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          starting_after: Schema.optionalKey(Schema.String),
          pagination: Schema.optionalKey(Schema.Literals(['offset', 'cursor'])),
          ending_before: Schema.optionalKey(Schema.String),
          remaining_count: Schema.optionalKey(Schema.Literals(['100', '1000', '10000', 'exact'])),
          order_by: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('-created_at')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    describeRoute({
      operationId: 'CreateUser',
      summary: 'Create a new user',
      description:
        'Creates a new user. Your user management settings determine how you should setup your user model.\n\nBy default, any email address and phone number created using this method is marked as verified. Use the `email_address_identification_status` and `phone_number_identification_status` arrays to instead create some or all of them as reserved (unverified but usable for sign-in and locked so no other user can claim them).\n\nNote: If you are performing a migration, check out our guide on [zero downtime migrations](https://clerk.com/docs/deployments/migrate-overview).\n\nThe following rate limit rules apply to this endpoint: 1000 requests per 10 seconds for production instances and 100 requests per 10 seconds for development instances',
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '402': PaymentRequiredResponse,
        '403': AuthenticationInvalidResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            external_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
              }),
            ),
            first_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The first name to assign to the user',
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The last name to assign to the user',
              }),
            ),
            locale: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
              }),
            ),
            email_address: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Email addresses to add to the user.\nMust be unique across your instance.\nThe first email address will be set as the user's primary email address.\nCreated verified by default; see `email_address_identification_status` to create them reserved.",
              }),
            ),
            email_address_identification_status: Schema.optionalKey(
              Schema.Array(Schema.Literals(['verified', 'reserved'])).annotate({
                description:
                  'Controls the status each email address is created with. Runs parallel to\n`email_address`: when provided, it must contain exactly one item per email\naddress, applied by position. When omitted or empty, every email address is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nemail address reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
              }),
            ),
            phone_number: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Phone numbers to add to the user.\nMust be unique across your instance.\nThe first phone number will be set as the user's primary phone number.\nCreated verified by default; see `phone_number_identification_status` to create them reserved.",
              }),
            ),
            phone_number_identification_status: Schema.optionalKey(
              Schema.Array(Schema.Literals(['verified', 'reserved'])).annotate({
                description:
                  'Controls the status each phone number is created with. Runs parallel to\n`phone_number`: when provided, it must contain exactly one item per phone\nnumber, applied by position. When omitted or empty, every phone number is\ncreated `verified`. Set an item to `reserved` to create the corresponding\nphone number reserved instead (unverified but usable for sign-in and locked\nso no other user can claim it).',
              }),
            ),
            web3_wallet: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  "Web3 wallets to add to the user.\nMust be unique across your instance.\nThe first wallet will be set as the user's primary wallet.",
              }),
            ),
            username: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The username to give to the user.\nIt must be unique across your instance.',
              }),
            ),
            password: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
              }),
            ),
            password_digest: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
              }),
            ),
            password_hasher: Schema.optionalKey(PasswordHasherSchema),
            skip_password_checks: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true` all password checks are skipped.\nIt is recommended to use this method only when migrating plaintext passwords to Clerk.\nUpon migration the user base should be prompted to pick stronger password.',
              }),
            ),
            skip_password_requirement: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "When set to `true`, `password` is not required anymore when creating the user and can be omitted.\nThis is useful when you are trying to create a user that doesn't have a password, in an instance that is using passwords.\nPlease note that you cannot use this flag if password is the only way for a user to sign into your instance.",
              }),
            ),
            skip_restriction_checks: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "When set to `true`, the instance's restrictions are not applied to this user.\nThose settings are the allowlist, the blocklist, blocked disposable email domains and blocked email subaddresses, and they normally reject a matching identifier here just as they do at sign-up.\nUse this when your backend is creating a user it already trusts, such as during a migration or from an admin tool.",
              }),
            ),
            totp_secret: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'In case TOTP is configured on the instance, you can provide the secret to enable it on the newly created user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
              }),
            ),
            backup_codes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'If Backup Codes are configured on the instance, you can provide them to enable it on the newly created user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
              }),
            ),
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that is visible to both your Frontend and Backend APIs',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: 'Metadata saved on the user, that is only visible to your Backend API',
              }),
            ),
            unsafe_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
              }),
            ),
            delete_self_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'If enabled, user can delete themselves via FAPI.\n',
              }),
            ),
            legal_accepted_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
            ),
            skip_legal_checks: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
              }),
            ),
            skip_user_requirement: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true`, identification types are not enforced.\nAt least one identification type must be enabled and provided on your instance (email, phone, web3 wallet, or username).\nUsers created without required identification types cannot use those authentication strategies\nIt is not recommended to use this flag unless you need to allow Clerk UI components to prompt for required fields while BAPI creates users with minimal data, or for migration a user to Clerk.',
              }),
            ),
            create_organization_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'If enabled, user can create organizations via FAPI.\n',
              }),
            ),
            create_organizations_limit: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The maximum number of organizations the user can create. 0 means unlimited.\n',
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
            ),
            bypass_client_trust: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true`, the user will bypass Device Trust checks during sign-in.',
              }),
            ),
            banned: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true`, the user is created already banned and cannot sign in.\nRequires the same plan support as the ban user endpoint.',
              }),
            ),
            locked: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true`, the user is created already locked.\nRequires the user lockout feature to be enabled on the instance.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'external_id',
                'first_name',
                'last_name',
                'locale',
                'timezone',
                'email_address',
                'email_address_identification_status',
                'phone_number',
                'phone_number_identification_status',
                'web3_wallet',
                'username',
                'password',
                'password_digest',
                'password_hasher',
                'skip_password_checks',
                'skip_password_requirement',
                'skip_restriction_checks',
                'totp_secret',
                'backup_codes',
                'public_metadata',
                'private_metadata',
                'unsafe_metadata',
                'delete_self_enabled',
                'legal_accepted_at',
                'skip_legal_checks',
                'skip_user_requirement',
                'create_organization_enabled',
                'create_organizations_limit',
                'created_at',
                'bypass_client_trust',
                'banned',
                'locked',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/count',
    describeRoute({
      operationId: 'GetUsersCount',
      summary: 'Count users',
      description: 'Returns a total count of all users that match the given filtering criteria.',
      tags: ['Users'],
      responses: { '200': UserCountResponse, '422': UnprocessableEntityResponse },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email_address: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          phone_number: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          external_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          username: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          web3_wallet: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          organization_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          query: Schema.optionalKey(Schema.String),
          email_address_query: Schema.optionalKey(Schema.String),
          phone_number_query: Schema.optionalKey(Schema.String),
          username_query: Schema.optionalKey(Schema.String),
          name_query: Schema.optionalKey(Schema.String),
          banned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          last_active_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_active_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_active_at_since: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          created_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_sign_in_at_before: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          last_sign_in_at_after: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          provider: Schema.optionalKey(Schema.String),
          provider_user_id: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id',
    describeRoute({
      operationId: 'GetUser',
      summary: 'Retrieve a user',
      description: 'Retrieve the details of a user',
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id',
    describeRoute({
      operationId: 'DeleteUser',
      summary: 'Delete a user',
      description: 'Delete the specified user',
      tags: ['Users'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id',
    describeRoute({
      operationId: 'UpdateUser',
      summary: 'Update a user',
      description:
        "Update a user's attributes.\n\nYou can set the user's primary contact identifiers (email address and phone numbers) by updating the `primary_email_address_id` and `primary_phone_number_id` attributes respectively.\nBoth IDs should correspond to verified identifications that belong to the user.\n\nYou can remove a user's username by setting the username attribute to null or the blank string \"\".\nThis is a destructive action; the identification will be deleted forever.\nUsernames can be removed only if they are optional in your instance settings and there's at least one other identifier which can be used for authentication.\n\nThis endpoint allows changing a user's password. When passing the `password` parameter directly you have two further options.\nYou can ignore the password policy checks for your instance by setting the `skip_password_checks` parameter to `true`.\nYou can also choose to sign the user out of all their active sessions on any device once the password is updated. Just set `sign_out_of_other_sessions` to `true`.",
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            external_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the user as used in your external systems or your previous authentication solution.\nMust be unique across your instance.',
              }),
            ),
            first_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The first name to assign to the user',
              }),
            ),
            last_name: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The last name to assign to the user',
              }),
            ),
            locale: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The locale to assign to the user (e.g., "en-US", "fr-FR")',
              }),
            ),
            timezone: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The IANA timezone to assign to the user (e.g., "America/New_York", "Europe/Paris"). Set to null to clear it and allow automatic capture on a later trusted sign-in.',
              }),
            ),
            primary_email_address_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the email address to set as primary.\nIt must be verified, and present on the current user.',
              }),
            ),
            notify_primary_email_address_changed: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  'If set to `true`, the user will be notified that their primary email address has changed.\nBy default, no notification is sent.',
              }),
            primary_phone_number_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the phone number to set as primary.\nIt must be verified, and present on the current user.',
              }),
            ),
            primary_web3_wallet_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The ID of the web3 wallets to set as primary.\nIt must be verified, and present on the current user.',
              }),
            ),
            username: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The username to give to the user.\nIt must be unique across your instance.',
              }),
            ),
            profile_image_id: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: "The ID of the image to set as the user's profile image",
              }),
            ),
            password: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The plaintext password to give the user.\nMust be at least 8 characters long, and cannot be in any list of hacked passwords.',
              }),
            ),
            password_digest: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'In case you already have the password digests and not the passwords, you can use them for the newly created user via this property.\nThe digests should be generated with one of the supported algorithms.\nThe hashing algorithm can be specified using the `password_hasher` property.',
              }),
            ),
            password_hasher: Schema.optionalKey(PasswordHasherSchema),
            skip_password_checks: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "Set it to `true` if you're updating the user's password and want to skip any password policy settings check. This parameter can only be used when providing a `password`.",
              }),
            ),
            sign_out_of_other_sessions: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Set to `true` to sign out the user from all their active sessions once their password is updated. This parameter can only be used when providing a `password`.',
              }),
            ),
            reset_device_trust: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  "When set to `true`, also forgets all of the user's devices.\nThe user's next sign-in on any device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nThis parameter can only be used when providing a `password` or `password_digest` and setting `sign_out_of_other_sessions` to `true`. Otherwise, a 422 is returned and the user is not updated.",
              }),
            ),
            reset_client_trust: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Use `reset_device_trust` instead. The devices are forgotten when either parameter is `true`.',
                jsonSchemaDeprecated: true,
              }),
            ),
            totp_secret: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'In case TOTP is configured on the instance, you can provide the secret to enable it on the specific user without the need to reset it.\nPlease note that currently the supported options are:\n* Period: 30 seconds\n* Code length: 6 digits\n* Algorithm: SHA1',
              }),
            ),
            backup_codes: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description:
                  'If Backup Codes are configured on the instance, you can provide them to enable it on the specific user without the need to reset them.\nYou must provide the backup codes in plain format or the corresponding bcrypt digest.',
              }),
            ),
            public_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the user, that is visible to both your Frontend and Backend APIs.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                jsonSchemaDeprecated: true,
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the user, that is only visible to your Backend API.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                jsonSchemaDeprecated: true,
              }),
            ),
            unsafe_metadata: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description:
                  'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.\nDeprecated: As of API version 2026-05-12, this field is rejected on `PATCH /v1/users/{user_id}`. Use `PATCH /v1/users/{user_id}/metadata` to merge updates into existing metadata, or `PUT /v1/users/{user_id}/metadata` to replace a metadata field entirely.',
                jsonSchemaDeprecated: true,
              }),
            ),
            delete_self_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'If true, the user can delete themselves with the Frontend API.',
              }),
            ),
            create_organization_enabled: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description: 'If true, the user can create organizations with the Frontend API.',
              }),
            ),
            legal_accepted_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A custom timestamp denoting _when_ the user accepted legal requirements, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
            ),
            skip_legal_checks: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true` all legal checks are skipped.\nIt is not recommended to skip legal checks unless you are migrating a user to Clerk.',
              }),
            ),
            create_organizations_limit: Schema.optionalKey(
              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                description:
                  'The maximum number of organizations the user can create. 0 means unlimited.',
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'A custom date/time denoting _when_ the user signed up to the application, specified in RFC3339 format (e.g. `2012-10-20T07:15:20.902Z`).',
              }),
            ),
            bypass_client_trust: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'When set to `true`, the user will bypass Device Trust checks during sign-in.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'external_id',
                'first_name',
                'last_name',
                'locale',
                'timezone',
                'primary_email_address_id',
                'notify_primary_email_address_changed',
                'primary_phone_number_id',
                'primary_web3_wallet_id',
                'username',
                'profile_image_id',
                'password',
                'password_digest',
                'password_hasher',
                'skip_password_checks',
                'sign_out_of_other_sessions',
                'reset_device_trust',
                'reset_client_trust',
                'totp_secret',
                'backup_codes',
                'public_metadata',
                'private_metadata',
                'unsafe_metadata',
                'delete_self_enabled',
                'create_organization_enabled',
                'legal_accepted_at',
                'skip_legal_checks',
                'create_organizations_limit',
                'created_at',
                'bypass_client_trust',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/ban',
    describeRoute({
      operationId: 'BanUser',
      summary: 'Ban a user',
      description:
        'Marks the given user as banned, which means that all their sessions and OAuth grants are revoked and they are not allowed to sign in again. Revoked OAuth grants are not restored if the user is unbanned.',
      tags: ['Users'],
      responses: { '200': UserResponse, '402': PaymentRequiredResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/unban',
    describeRoute({
      operationId: 'UnbanUser',
      summary: 'Unban a user',
      description: 'Removes the ban mark from the given user.',
      tags: ['Users'],
      responses: { '200': UserResponse, '402': PaymentRequiredResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/ban',
    describeRoute({
      operationId: 'UsersBan',
      summary: 'Ban multiple users',
      description:
        'Marks multiple users as banned, which means that all their sessions are revoked and they are not allowed to sign in again.',
      tags: ['Users'],
      responses: {
        '200': UserListResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Array of user IDs to ban' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/unban',
    describeRoute({
      operationId: 'UsersUnban',
      summary: 'Unban multiple users',
      description: 'Removes the ban mark from multiple users.',
      tags: ['Users'],
      responses: {
        '200': UserListResponse,
        '400': ClerkErrorsResponse,
        '402': PaymentRequiredResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_ids: Schema.Array(Schema.String)
            .check(Schema.isMinLength(1), Schema.isMaxLength(50))
            .annotate({ description: 'Array of user IDs to unban' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/lock',
    describeRoute({
      operationId: 'LockUser',
      summary: 'Lock a user',
      description:
        "Marks the given user as locked, which means they are not allowed to sign in again until the lock expires.\nLock duration can be configured in the instance's restrictions settings.",
      tags: ['Users'],
      responses: { '200': UserResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/unlock',
    describeRoute({
      operationId: 'UnlockUser',
      summary: 'Unlock a user',
      description: 'Removes the lock from the given user.',
      tags: ['Users'],
      responses: { '200': UserResponse, '403': AuthorizationInvalidResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/merge',
    describeRoute({
      operationId: 'MergeUser',
      summary: 'Merge another user into this user',
      description:
        "Moves the identifications, connected accounts, passkeys, TOTP, backup codes, organization\nmemberships, membership requests, suggestions and metadata of the user in `from_user_id` onto the\nuser in the path, then deletes the `from_user_id` user.\nWhere both users have a value, the user in the path keeps its own. First and last name, profile\nimage, `external_id`, and the password are taken from the `from_user_id` user only where the user in\nthe path has none, so if it has no password, the `from_user_id` user's password signs in to it\nafterwards. When both users have the same\nidentifier, the verified copy is kept. The `from_user_id` user's sessions are revoked.\nWith `dry_run`, the merge is computed and returned but nothing is changed.\n\nA merge cannot be undone. The response's `deleted_user` is the `from_user_id` user as it was before\nthe merge, so store it if you may need it. It does not include passwords, TOTP secrets, backup codes,\npasskeys or connected-account tokens, which cannot be restored. Use `dry_run` to preview a merge.\n\nThe merge sends a `user.merged` webhook alongside `user.updated` and `user.deleted`. Webhooks are not\ndelivered in order, so `user.updated` (the user now owning the `from_user_id` user's emails) can arrive\nbefore `user.deleted`; handle `user.merged` by moving the `from_user_id` user's data to the user rather\nthan relying on that order. Moved organization memberships keep their ID, so their\n`organizationMembership.updated` webhook carries the same membership ID with a different user.\n\nSome users cannot be merged. The request then fails with a 409 `user_merge_not_allowed` error whose\n`meta.reasons` lists every reason that applies:\n- `user_banned`, `from_user_banned`: either user is banned.\n- `user_directory_managed`, `from_user_directory_managed`: either user is linked to a SCIM directory.\n- `from_user_enterprise_account`: the `from_user_id` user has a SAML or enterprise SSO account.\n- `from_user_billing_payer`: the `from_user_id` user is a billing payer.\n- `from_user_student_pack`: the `from_user_id` user has claimed a student pack.\n- `too_many_resources`: the users have too many identifications and organization memberships, requests\n  and suggestions combined to merge in one request. This reason is returned on its own.\n- `same_user`: `from_user_id` is the user in the path.",
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ user: UserSchema, deleted_user: UserSchema }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['user', 'deleted_user'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            from_user_id: Schema.String.annotate({
              description:
                'The ID of the user to merge into the user in the path. This user is deleted.',
            }),
            dry_run: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({ description: 'Return the merged user without changing anything.' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['from_user_id', 'dry_run'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/profile_image',
    describeRoute({
      operationId: 'SetUserProfileImage',
      summary: 'Set user profile image',
      description: "Update a user's profile image",
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': ClerkErrorsResponse,
        '404': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/profile_image',
    describeRoute({
      operationId: 'DeleteUserProfileImage',
      summary: 'Delete user profile image',
      description: "Delete a user's profile image",
      tags: ['Users'],
      responses: { '200': UserResponse, '404': ClerkErrorsResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/:user_id/metadata',
    describeRoute({
      operationId: 'ReplaceUserMetadata',
      summary: "Replace a user's metadata",
      description:
        "Replace a user's metadata attributes with the provided values.\n\nUnlike `PATCH /v1/users/{user_id}/metadata` (merge semantics), this endpoint\nreplaces the supplied metadata fields entirely — the prior contents of each\nsupplied field are discarded. Fields omitted from the request body are\nleft unchanged.\n\nPrefer the `PATCH` endpoint for partial updates. Use `PUT` only when you\nexplicitly intend to overwrite a metadata field wholesale.",
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that is visible to both your frontend and backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user that is only visible to your backend.\nThe existing value will be replaced entirely with the new object.',
              }),
            ),
            unsafe_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe existing value will be replaced entirely with the new object.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['public_metadata', 'private_metadata', 'unsafe_metadata'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:user_id/metadata',
    describeRoute({
      operationId: 'UpdateUserMetadata',
      summary: "Merge and update a user's metadata",
      description:
        "Update a user's metadata attributes by merging existing values with the provided parameters.\n\nThis endpoint behaves differently than the *Update a user* endpoint.\nMetadata values will not be replaced entirely.\nInstead, a deep merge will be performed.\nDeep means that any nested JSON objects will be merged as well.\n\nYou can remove metadata keys at any level by setting their value to `null`.",
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            public_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that is visible to both your frontend and backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            private_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user that is only visible to your backend.\nThe new object will be merged with the existing value.',
              }),
            ),
            unsafe_metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Metadata saved on the user, that can be updated from both the Frontend and Backend APIs.\nThe new object will be merged with the existing value.\n\nNote: Since this data can be modified from the frontend, it is not guaranteed to be safe.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['public_metadata', 'private_metadata', 'unsafe_metadata'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/subscription',
    describeRoute({
      operationId: 'GetUserBillingSubscription',
      summary: "Retrieve a user's billing subscription",
      description:
        'Retrieves the billing subscription for the specified user.\nThis includes subscription details, active plans, billing information, and payment status.\nThe subscription contains subscription items which represent the individual plans the user is subscribed to.',
      tags: ['Users', 'Billing'],
      responses: {
        '200': CommerceSubscriptionResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/billing/credits',
    describeRoute({
      operationId: 'GetUserBillingCreditBalance',
      summary: "Retrieve a user's credit balance",
      description:
        'Retrieves the current credit balance for the specified user.\nCredits can be applied during checkout to reduce the charge or automatically applied to upcoming recurring charges',
      tags: ['Users', 'Billing'],
      responses: {
        '200': CommerceCreditBalanceResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/billing/credits',
    describeRoute({
      operationId: 'AdjustUserBillingCreditBalance',
      summary: "Adjust a user's credit balance",
      description:
        'Increases or decreases the credit balance for the specified user.\nEach adjustment is recorded as a ledger entry. The idempotency_key parameter\nensures that duplicate requests are safely handled.',
      tags: ['Users', 'Billing'],
      responses: {
        '200': CommerceCreditLedgerResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '409': ClerkErrorsResponse,
        '422': UnprocessableEntityResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AdjustCreditBalanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/oauth_access_tokens/:provider',
    describeRoute({
      operationId: 'GetOAuthAccessToken',
      summary: 'Retrieve the OAuth access token of a user',
      description:
        'Fetch the corresponding OAuth access token for a user that has previously authenticated with a particular OAuth provider.\nFor OAuth 2.0, if the access token has expired and we have a corresponding refresh token, the access token will be refreshed transparently the new one will be returned.\nIf another request is still refreshing the token, this endpoint may return HTTP 409 with the `resource_locked` error code. Retry the request after a short delay.',
      tags: ['Users'],
      responses: {
        '200': OAuthAccessTokenResponse,
        '400': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '409': ConflictResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String, provider: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          paginated: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_memberships',
    describeRoute({
      operationId: 'UsersGetOrganizationMemberships',
      summary: 'Retrieve all memberships for a user',
      description: "Retrieve a paginated list of the user's organization memberships",
      tags: ['Users'],
      responses: { '200': OrganizationMembershipsResponse, '403': ClerkErrorsResponse },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/organization_invitations',
    describeRoute({
      operationId: 'UsersGetOrganizationInvitations',
      summary: 'Retrieve all invitations for a user',
      description: "Retrieve a paginated list of the user's organization invitations",
      tags: ['Users'],
      responses: {
        '200': OrganizationInvitationsWithPublicOrganizationDataResponse,
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'accepted', 'revoked', 'expired']),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/remove_password',
    describeRoute({
      operationId: 'RemoveUserPassword',
      summary: "Remove a user's password",
      description:
        "Removes the password credential from the given user. This is a privileged operation and does not require the user's current password. Password removal is allowed even when the user has no other sign-in method configured.\n\nIf the user does not have a password, the user is returned unchanged and no password-deletion or user-update event is emitted. By default, existing sessions remain active. Set `sign_out_of_other_sessions` to `true` to revoke sessions active when the request is processed.",
      tags: ['Users'],
      responses: {
        '200': UserResponse,
        '400': ClerkErrorsResponse,
        '401': AuthenticationInvalidResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            sign_out_of_other_sessions: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "Set to `true` to revoke all of the user's active sessions after removing the password.",
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['sign_out_of_other_sessions'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_password',
    describeRoute({
      operationId: 'VerifyPassword',
      summary: 'Verify the password of a user',
      description:
        "Check that the user's password matches the supplied input.\nUseful for custom auth flows and re-verification.",
      tags: ['Users'],
      responses: {
        '200': {
          description: 'The provided password was correct.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ verified: Schema.optionalKey(Schema.Boolean) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['verified'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'The user does not have a password set.' },
        '403': { description: 'The user is locked. Returned only when `honor_lockout` is `true`.' },
        '404': { description: 'The user does not exist.' },
        '422': { description: 'The provided password was incorrect.' },
        '429': {
          description:
            'Another password check for the user is in progress. Nothing was counted and the check can be retried.',
        },
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            password: Schema.String.annotate({ description: 'The user password to verify' }),
            honor_lockout: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When `true`, a wrong password counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the password is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['password', 'honor_lockout'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/verify_totp',
    describeRoute({
      operationId: 'VerifyTOTP',
      summary: 'Verify a TOTP or backup code for a user',
      description:
        'Verify that the provided TOTP or backup code is valid for the user.\nVerifying a backup code will result it in being consumed (i.e. it will\nbecome invalid).\nUseful for custom auth flows and re-verification.',
      tags: ['Users'],
      responses: {
        '200': {
          description: 'The provided TOTP or backup code was correct.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      verified: Schema.optionalKey(Schema.Boolean),
                      code_type: Schema.optionalKey(Schema.Literals(['totp', 'backup_code'])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['verified', 'code_type'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'The user does not have TOTP configured for their account.' },
        '403': { description: 'The user is locked. Returned only when `honor_lockout` is `true`.' },
        '404': { description: 'The user does not exist.' },
        '422': { description: 'The provided TOTP or backup code was incorrect.' },
        '429': {
          description:
            'Another code check for the user is in progress. Nothing was counted and the check can be retried.',
        },
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({ description: 'The TOTP or backup code to verify' }),
            honor_lockout: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When `true`, a wrong code counts toward the user's lockout, and a locked user is rejected with a `user_locked` error before the code is checked.\nHas no effect on instances with user lockout disabled.\nTo enforce lockout across a password check and a sign-in token, set this parameter on both requests.",
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['code', 'honor_lockout'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/mfa',
    describeRoute({
      operationId: 'DisableMFA',
      summary: "Disable a user's MFA methods",
      description:
        "Disable all of a user's MFA methods (e.g. OTP sent via SMS, TOTP on their authenticator app) at once.",
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['user_id'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/backup_code',
    describeRoute({
      operationId: 'DeleteBackupCode',
      summary: "Disable all user's Backup codes",
      description: "Disable all of a user's backup codes.",
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['user_id'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/passkeys/:passkey_identification_id',
    describeRoute({
      operationId: 'UserPasskeyDelete',
      summary: 'Delete a user passkey',
      description:
        'Delete the passkey identification for a given user. The user is notified through email or SMS unless the passkey registration was never completed.',
      tags: ['Users'],
      responses: {
        '200': DeletedObjectResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, passkey_identification_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/trusted_devices',
    describeRoute({
      deprecated: true,
      operationId: 'ListUserTrustedDevices',
      summary: "List a user's trusted devices",
      description: 'Returns the active trusted devices enrolled by the user.',
      tags: ['Users'],
      responses: {
        '200': TrustedDeviceListResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/trusted_devices/:trusted_device_id',
    describeRoute({
      deprecated: true,
      operationId: 'RevokeUserTrustedDevice',
      summary: "Revoke a user's trusted device",
      description: 'Revokes an active trusted device enrolled by the user.',
      tags: ['Users'],
      responses: {
        '200': TrustedDeviceResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, trusted_device_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/web3_wallets/:web3_wallet_identification_id',
    describeRoute({
      operationId: 'UserWeb3WalletDelete',
      summary: 'Delete a user web3 wallet',
      description: 'Delete the web3 wallet identification for a given user.',
      tags: ['Users'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '403': AuthorizationInvalidResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, web3_wallet_identification_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/totp',
    describeRoute({
      operationId: 'DeleteTOTP',
      summary: "Delete all the user's TOTPs",
      description: "Deletes all of the user's TOTPs.",
      tags: ['Users'],
      responses: {
        '200': {
          description: 'Successful operation.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ user_id: Schema.optionalKey(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['user_id'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:user_id/external_accounts/:external_account_id',
    describeRoute({
      operationId: 'DeleteExternalAccount',
      summary: 'Delete External Account',
      description: 'Delete an external account by ID.',
      tags: ['Users'],
      responses: {
        '200': DeletedObjectResponse,
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '404': ResourceNotFoundResponse,
        '500': ClerkErrorsResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_id: Schema.String, external_account_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
