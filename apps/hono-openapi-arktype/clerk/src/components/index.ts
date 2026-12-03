import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const JWKSEd25519PublicKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'OKP'",
  crv: "'Ed25519'",
  x: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.ed25519.PublicKey' })

export type JWKSEd25519PublicKey = typeof JWKSEd25519PublicKeySchema.infer

export const JWKSEcdsaPublicKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'EC'",
  crv: 'string',
  x: 'string',
  y: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.ecdsa.PublicKey' })

export type JWKSEcdsaPublicKey = typeof JWKSEcdsaPublicKeySchema.infer

export const JWKSRsaPublicKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'RSA'",
  n: 'string',
  e: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.rsa.PublicKey' })

export type JWKSRsaPublicKey = typeof JWKSRsaPublicKeySchema.infer

export const JWKSEd25519PrivateKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'OKP'",
  crv: "'Ed25519'",
  x: 'string',
  d: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.ed25519.PrivateKey' })

export type JWKSEd25519PrivateKey = typeof JWKSEd25519PrivateKeySchema.infer

export const JWKSEcdsaPrivateKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'EC'",
  crv: 'string',
  x: 'string',
  y: 'string',
  d: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.ecdsa.PrivateKey' })

export type JWKSEcdsaPrivateKey = typeof JWKSEcdsaPrivateKeySchema.infer

export const JWKSRsaPrivateKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'RSA'",
  n: 'string',
  e: 'string',
  d: 'string',
  p: 'string',
  q: 'string',
  'dp?': 'string',
  'dq?': 'string',
  'qi?': 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
  crv: 'unknown',
}).configure({ ref: 'JWKS.rsa.PrivateKey' })

export type JWKSRsaPrivateKey = typeof JWKSRsaPrivateKeySchema.infer

export const JWKSSymmetricKeySchema = type({
  kid: 'string',
  alg: 'string',
  use: 'string',
  kty: "'oct'",
  k: 'string',
  'x5c?': 'string[]',
  'x5t?': 'string',
  'x5t#S256?': 'string',
  'x5u?': 'string',
}).configure({ ref: 'JWKS.symmetric.Key' })

export type JWKSSymmetricKey = typeof JWKSSymmetricKeySchema.infer

export const JWKSSchema = type({
  'keys?': type(
    type(
      type(
        type(
          type(
            type(type(JWKSEd25519PublicKeySchema).or(JWKSEcdsaPublicKeySchema)).or(
              JWKSRsaPublicKeySchema,
            ),
          ).or(JWKSEd25519PrivateKeySchema),
        ).or(JWKSEcdsaPrivateKeySchema),
      ).or(JWKSRsaPrivateKeySchema),
    ).or(JWKSSymmetricKeySchema),
  ).array(),
  '+': 'reject',
}).configure({ ref: 'JWKS' })

export type JWKS = typeof JWKSSchema.infer

export const SessionActivityResponseSchema = type(
  type({
    object: 'string',
    id: 'string',
    'device_type?': 'string',
    is_mobile: 'boolean',
    'browser_name?': 'string',
    'browser_version?': 'string',
    'ip_address?': 'string',
    'city?': 'string',
    'country?': 'string',
  }),
)
  .or('null')
  .configure({ ref: 'SessionActivityResponse' })

export type SessionActivityResponse = typeof SessionActivityResponseSchema.infer

export const SessionTaskSchema = type({ key: 'string' }).configure({ ref: 'SessionTask' })

export type SessionTask = typeof SessionTaskSchema.infer

export const SessionSchema = type({
  object: type("'session'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: 'string',
  user_id: 'string',
  client_id: 'string',
  'actor?': type(type({})).or('null'),
  status:
    "'active' | 'revoked' | 'ended' | 'expired' | 'removed' | 'abandoned' | 'replaced' | 'pending'",
  'last_active_organization_id?': 'string | null',
  last_active_at: 'number.integer',
  'latest_activity?': SessionActivityResponseSchema,
  expire_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds of expiration.\n'),
  abandon_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds of abandonment.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  'tasks?': type(type(SessionTaskSchema).array()).or('null'),
  '+': 'reject',
}).configure({ ref: 'Session' })

export type Session = typeof SessionSchema.infer

export const ClientSchema = type({
  object: type("'client'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: type('string').describe('String representing the identifier of the session.\n'),
  'revoked_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp in milliseconds when this client was revoked.'),
  session_ids: 'string[]',
  sessions: type(SessionSchema).array(),
  sign_in_id: 'string | null',
  sign_up_id: 'string | null',
  last_active_session_id: type('string | null').describe('Last active session_id.\n'),
  last_authentication_strategy: type('string | null').describe(
    'The authentication strategy that was last used to authenticate the user on this client.\n',
  ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  '+': 'reject',
}).configure({ ref: 'Client' })

export type Client = typeof ClientSchema.infer

export const ClerkErrorSchema = type({
  message: 'string',
  long_message: 'string',
  code: 'string',
  'meta?': 'unknown',
}).configure({ ref: 'ClerkError' })

export type ClerkError = typeof ClerkErrorSchema.infer

export const ClerkErrorsSchema = type({
  errors: type(ClerkErrorSchema).array(),
  'meta?': 'unknown',
  'clerk_trace_id?': 'string',
}).configure({ ref: 'ClerkErrors' })

export type ClerkErrors = typeof ClerkErrorsSchema.infer

export const Session2Schema = type({
  object: type("'session'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: 'string',
  user_id: 'string',
  client_id: 'string',
  'actor?': type(type({})).or('null'),
  status: "'active' | 'revoked' | 'ended' | 'expired' | 'removed' | 'abandoned' | 'replaced'",
  'last_active_organization_id?': 'string | null',
  last_active_at: 'number.integer',
  'latest_activity?': SessionActivityResponseSchema,
  expire_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds of expiration.\n'),
  abandon_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds of abandonment.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  '+': 'reject',
}).configure({ ref: 'Session-2' })

export type Session2 = typeof Session2Schema.infer

export const Client2Schema = type({
  object: type("'client'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: type('string').describe('String representing the identifier of the session.\n'),
  'revoked_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp in milliseconds when this client was revoked.'),
  session_ids: 'string[]',
  sessions: type(Session2Schema).array(),
  sign_in_id: 'string | null',
  sign_up_id: 'string | null',
  last_active_session_id: type('string | null').describe('Last active session_id.\n'),
  last_authentication_strategy: type('string | null').describe(
    'The authentication strategy that was last used to authenticate the user on this client.\n',
  ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  '+': 'reject',
}).configure({ ref: 'Client-2' })

export type Client2 = typeof Client2Schema.infer

export const VerificationOtpSchema = type({
  'object?': "'verification_otp'",
  status: "'unverified' | 'verified' | 'failed' | 'expired'",
  strategy: "'phone_code' | 'email_code' | 'reset_password_email_code'",
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'channel?': type('string | null').describe(
    'The delivery channel of the code (phone codes only).',
  ),
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_otp' })

export type VerificationOtp = typeof VerificationOtpSchema.infer

export const VerificationAdminSchema = type({
  'object?': "'verification_admin'",
  status: "'verified'",
  strategy: "'admin'",
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_admin' })

export type VerificationAdmin = typeof VerificationAdminSchema.infer

export const VerificationFromOauthSchema = type({
  'object?': "'verification_from_oauth'",
  status: "'unverified' | 'verified'",
  strategy: type('string').and(/^from_oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
  'error?': type(ClerkErrorSchema).or('null'),
  expire_at: 'number.integer | null',
  attempts: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_from_oauth' })

export type VerificationFromOauth = typeof VerificationFromOauthSchema.infer

export const VerificationTicketSchema = type({
  'object?': "'verification_ticket'",
  status: "'unverified' | 'verified' | 'expired'",
  strategy: "'ticket'",
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_ticket' })

export type VerificationTicket = typeof VerificationTicketSchema.infer

export const VerificationSamlSchema = type({
  'object?': "'verification_saml'",
  status: "'unverified' | 'verified' | 'failed' | 'expired' | 'transferable'",
  strategy: "'saml'",
  'external_verification_redirect_url?': 'string | null',
  'error?': type(ClerkErrorSchema).or('null'),
  'expire_at?': 'number.integer | null',
  attempts: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_saml' })

export type VerificationSaml = typeof VerificationSamlSchema.infer

export const VerificationEmailLinkSchema = type({
  'object?': "'verification_email_link'",
  status: "'unverified' | 'verified' | 'failed' | 'expired'",
  strategy: "'email_link'",
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_email_link' })

export type VerificationEmailLink = typeof VerificationEmailLinkSchema.infer

export const VerificationScimSchema = type({
  'object?': "'verification_scim'",
  status: "'verified'",
  strategy: "'scim'",
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  '+': 'reject',
}).configure({ ref: 'verification_scim' })

export type VerificationScim = typeof VerificationScimSchema.infer

export const IdentificationLinkSchema = type({
  type: type('string').and(/^oauth_[a-z]+$/),
  id: 'string',
  '+': 'reject',
}).configure({ ref: 'IdentificationLink' })

export type IdentificationLink = typeof IdentificationLinkSchema.infer

export const EmailAddressSchema = type({
  'id?': 'string',
  object: type("'email_address'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  email_address: 'string',
  reserved: 'boolean',
  verification: type(
    type(
      type(
        type(
          type(
            type(
              type(type(VerificationOtpSchema).and({ object: "'verification_otp'" })).or(
                type(VerificationAdminSchema).and({ object: "'verification_admin'" }),
              ),
            ).or(type(VerificationFromOauthSchema).and({ object: "'verification_from_oauth'" })),
          ).or(type(VerificationTicketSchema).and({ object: "'verification_ticket'" })),
        ).or(type(VerificationSamlSchema).and({ object: "'verification_saml'" })),
      ).or(type(VerificationEmailLinkSchema).and({ object: "'verification_email_link'" })),
    ).or(type(VerificationScimSchema).and({ object: "'verification_scim'" })),
  ).or('null'),
  linked_to: type(IdentificationLinkSchema).array(),
  'matches_sso_connection?': type('boolean').describe(
    'Indicates whether this email address domain matches an active enterprise connection.\n',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  '+': 'reject',
}).configure({ ref: 'EmailAddress' })

export type EmailAddress = typeof EmailAddressSchema.infer

export const DeletedObjectSchema = type({
  object: 'string',
  'id?': 'string',
  'slug?': 'string',
  deleted: 'boolean',
  'external_id?': 'string',
  '+': 'reject',
}).configure({ ref: 'DeletedObject' })

export type DeletedObject = typeof DeletedObjectSchema.infer

export const PhoneNumberSchema = type({
  'id?': 'string',
  object: type("'phone_number'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  phone_number: 'string',
  'reserved_for_second_factor?': 'boolean',
  'default_second_factor?': 'boolean',
  reserved: 'boolean',
  verification: type(
    type(type(VerificationOtpSchema).and({ object: "'verification_otp'" })).or(
      type(VerificationAdminSchema).and({ object: "'verification_admin'" }),
    ),
  ).or('null'),
  linked_to: type(IdentificationLinkSchema).array(),
  'backup_codes?': 'string[] | null',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  '+': 'reject',
}).configure({ ref: 'PhoneNumber' })

export type PhoneNumber = typeof PhoneNumberSchema.infer

export const TokenSchema = type({
  object: type("'token'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  jwt: type('string').describe('String representing the encoded JSON Web Token (JWT) value.\n'),
  '+': 'reject',
}).configure({ ref: 'Token' })

export type Token = typeof TokenSchema.infer

export const CookiesSchema = type({
  object: type("'cookies'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  cookies: type('string[]').describe('Array of cookie directives.'),
  '+': 'reject',
}).configure({ ref: 'Cookies' })

export type Cookies = typeof CookiesSchema.infer

export const SessionRefreshSchema = type(TokenSchema)
  .or(CookiesSchema)
  .configure({ ref: 'SessionRefresh' })

export type SessionRefresh = typeof SessionRefreshSchema.infer

export const ReverificationSchema = type({
  object: type("'reverification'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: 'string',
  session_id: 'string',
  user_id: 'string',
  level: type("'first_factor' | 'second_factor' | 'multi_factor'").describe(
    'The level used for the reverification',
  ),
  status: "'needs_first_factor' | 'needs_second_factor' | 'complete'",
  first_factor_verified_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (ms) of the first factor verification, or null if not verified.\n'),
  second_factor_verified_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (ms) of the second factor verification, or null if not verified.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
})
  .describe(
    'A reverification scoped to a session. Returned so a resource server can validate a reverification id received from its client.\n',
  )
  .configure({ ref: 'Reverification' })

export type Reverification = typeof ReverificationSchema.infer

export const TemplateSchema = type({
  'id?': 'string',
  'object?': type("'template'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  'instance_id?': type('string | null').describe(
    'The ID of the instance to which the template belongs',
  ),
  'resource_type?': type('string').describe(
    'whether this is a system (default) or user overridden) template',
  ),
  'template_type?': type('string').describe('whether this is an email or SMS template'),
  'name?': type('string').describe('user-friendly name of the template'),
  'slug?': type('string').describe('machine-friendly name of the template'),
  'position?': type('number.integer').describe('position with the listing of templates'),
  'can_revert?': type('boolean').describe(
    'whether this template can be reverted to the corresponding system default',
  ),
  'can_delete?': type('boolean').describe('whether this template can be deleted'),
  'can_edit_body?': type('boolean').describe('whether the body of this template can be edited'),
  'can_toggle?': type('boolean').describe(
    'whether this template can be enabled or disabled, true only for notification SMS templates',
  ),
  'subject?': type('string | null').describe('email subject'),
  'markup?': type('string').describe('the editor markup used to generate the body of the template'),
  'body?': type('string').describe('the template body before variable interpolation'),
  'available_variables?': type('string[]').describe(
    'list of variables that are available for use in the template body',
  ),
  'required_variables?': type('string[]').describe(
    'list of variables that must be contained in the template body',
  ),
  'from_email_name?': 'string',
  'reply_to_email_name?': 'string',
  'delivered_by_clerk?': 'boolean',
  'enabled?': 'boolean',
  'flagged_as_suspicious?': 'boolean',
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  '+': 'reject',
}).configure({ ref: 'Template' })

export type Template = typeof TemplateSchema.infer

export const VerificationWeb3Schema = type({
  'object?': "'verification_web3'",
  status: "'unverified' | 'verified' | 'failed' | 'expired'",
  strategy:
    "'web3_metamask_signature' | 'web3_base_signature' | 'web3_coinbase_wallet_signature' | 'web3_okx_wallet_signature' | 'web3_solana_signature'",
  'nonce?': 'string | null',
  'message?': 'string | null',
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_web3' })

export type VerificationWeb3 = typeof VerificationWeb3Schema.infer

export const Web3WalletSchema = type({
  'id?': 'string',
  object: type("'web3_wallet'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  web3_wallet: 'string',
  verification: type(
    type(type(VerificationWeb3Schema).and({ object: "'verification_web3'" })).or(
      type(VerificationAdminSchema).and({ object: "'verification_admin'" }),
    ),
  ).or('null'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  '+': 'reject',
}).configure({ ref: 'Web3Wallet' })

export type Web3Wallet = typeof Web3WalletSchema.infer

export const VerificationPasskeySchema = type({
  'object?': "'verification_passkey'",
  status: "'verified'",
  strategy: "'passkey'",
  'nonce?': "'nonce'",
  'message?': 'string | null',
  attempts: 'number.integer | null',
  expire_at: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_passkey' })

export type VerificationPasskey = typeof VerificationPasskeySchema.infer

export const PasskeySchema = type({
  'id?': 'string',
  object: type("'passkey'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  name: 'string',
  last_used_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of when the passkey was last used.\n'),
  verification: type(type(VerificationPasskeySchema).and({ object: "'verification_passkey'" })).or(
    'null',
  ),
  '+': 'reject',
}).configure({ ref: 'Passkey' })

export type Passkey = typeof PasskeySchema.infer

export const VerificationOauthSchema = type({
  'object?': "'verification_oauth'",
  status: "'unverified' | 'verified' | 'failed' | 'expired' | 'transferable'",
  strategy: type('string').and(/^oauth_(?:(?:token_)|(?:custom_))?[a-z]+$/),
  'external_verification_redirect_url?': 'string',
  'error?': type(ClerkErrorSchema).or('null'),
  expire_at: 'number.integer',
  attempts: 'number.integer | null',
  'verified_at_client?': 'string | null',
  '+': 'reject',
}).configure({ ref: 'verification_oauth' })

export type VerificationOauth = typeof VerificationOauthSchema.infer

export const VerificationGoogleOneTapSchema = type({
  'object?': "'verification_google_one_tap'",
  status: "'unverified' | 'verified'",
  strategy: "'google_one_tap'",
  expire_at: 'number.integer | null',
  attempts: 'number.integer | null',
  'verified_at_client?': 'string | null',
  'error?': type(ClerkErrorSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'verification_google_one_tap' })

export type VerificationGoogleOneTap = typeof VerificationGoogleOneTapSchema.infer

export const ExternalAccountWithVerificationSchema = type({
  object: type("'external_account' | 'facebook_account' | 'google_account'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: 'string',
  provider: 'string',
  identification_id: 'string',
  provider_user_id: type('string').describe(
    "The unique ID of the user in the external provider's system",
  ),
  approved_scopes: 'string',
  email_address: 'string',
  'email_address_verified?': type('boolean | null').describe(
    'Whether the email was verified by the OAuth provider at creation time. null = unknown (pre-migration data or custom OAuth providers), true = provider confirmed email was verified, false = provider confirmed email was NOT verified\n',
  ),
  first_name: 'string',
  last_name: 'string',
  'avatar_url?': type('string').describe('Please use `image_url` instead'),
  'image_url?': 'string | null',
  'username?': 'string | null',
  'phone_number?': 'string | null',
  public_metadata: 'unknown',
  'label?': 'string | null',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  verification: type(
    type(type(VerificationOauthSchema).and({ object: "'verification_oauth'" })).or(
      type(VerificationGoogleOneTapSchema).and({ object: "'verification_google_one_tap'" }),
    ),
  ).or('null'),
  '+': 'delete',
}).configure({ ref: 'ExternalAccountWithVerification' })

export type ExternalAccountWithVerification = typeof ExternalAccountWithVerificationSchema.infer

export const SAMLAccountConnectionSchema = type('unknown | unknown').configure({
  ref: 'SAMLAccountConnection',
})

export type SAMLAccountConnection = typeof SAMLAccountConnectionSchema.infer

export const SAMLAccountSchema = type({
  id: 'string',
  object: type("'saml_account'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  provider: 'string',
  active: 'boolean',
  email_address: 'string',
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'provider_user_id?': 'string | null',
  'last_authenticated_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of last authentication.\n'),
  'public_metadata?': 'unknown',
  verification: type(
    type(type(VerificationSamlSchema).and({ object: "'verification_saml'" })).or(
      type(VerificationTicketSchema).and({ object: "'verification_ticket'" }),
    ),
  ).or('null'),
  'saml_connection?': type(SAMLAccountConnectionSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'SAMLAccount' })

export type SAMLAccount = typeof SAMLAccountSchema.infer

export const EnterpriseAccountConnectionSchema = type('unknown | unknown').configure({
  ref: 'EnterpriseAccountConnection',
})

export type EnterpriseAccountConnection = typeof EnterpriseAccountConnectionSchema.infer

export const EnterpriseAccountSchema = type({
  id: 'string',
  object: type("'enterprise_account'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  'protocol?': type("'oauth' | 'saml'").describe('The authentication protocol used to sign in.\n'),
  provider: 'string',
  active: 'boolean',
  email_address: 'string',
  'first_name?': 'string | null',
  'last_name?': 'string | null',
  'provider_user_id?': type('string | null').describe(
    "The unique ID of the user in the external provider's system",
  ),
  'enterprise_connection_id?': 'string | null',
  'public_metadata?': 'unknown',
  verification: type(
    type(
      type(type(VerificationTicketSchema).and({ object: "'verification_ticket'" })).or(
        type(VerificationSamlSchema).and({ object: "'verification_saml'" }),
      ),
    ).or(type(VerificationOauthSchema).and({ object: "'verification_oauth'" })),
  ).or('null'),
  'enterprise_connection?': type(EnterpriseAccountConnectionSchema).or('null'),
  'last_authenticated_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of last authentication.\n'),
  '+': 'reject',
}).configure({ ref: 'EnterpriseAccount' })

export type EnterpriseAccount = typeof EnterpriseAccountSchema.infer

export const OrganizationSchema = type({
  object: "'organization'",
  id: 'string',
  name: 'string',
  slug: 'string',
  'image_url?': 'string',
  has_image: 'boolean',
  'members_count?': 'number.integer',
  'missing_member_with_elevated_permissions?': 'boolean',
  'pending_invitations_count?': 'number.integer',
  max_allowed_memberships: 'number.integer',
  admin_delete_enabled: 'boolean',
  'self_serve_sso_enabled?': type('boolean').describe(
    'Whether this organization can configure self-serve enterprise SSO.\n',
  ),
  'self_serve_directory_sync_enabled?': type('boolean').describe(
    'Whether this organization can configure self-serve Directory Sync (SCIM).\n',
  ),
  public_metadata: 'unknown',
  'private_metadata?': 'unknown',
  'created_by?': 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  'last_active_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last activity.\n'),
  'role_set_key?': type('string | null').describe(
    'The key of the [role set](https://clerk.com/docs/guides/organizations/control-access/role-sets) assigned to this organization.\n',
  ),
}).configure({ ref: 'Organization' })

export type Organization = typeof OrganizationSchema.infer

export const OrganizationMembershipPublicUserDataSchema = type({
  user_id: 'string',
  first_name: 'string | null',
  last_name: 'string | null',
  profile_image_url: 'string | null',
  image_url: 'string',
  has_image: 'boolean',
  'identifier?': 'string | null',
  'username?': 'string | null',
  'banned?': 'boolean',
  'deprovisioned?': 'boolean',
  '+': 'reject',
})
  .describe('An organization membership with public user data populated')
  .configure({ ref: 'OrganizationMembershipPublicUserData' })

export type OrganizationMembershipPublicUserData =
  typeof OrganizationMembershipPublicUserDataSchema.infer

export const OrganizationMembershipSchema = type({
  id: 'string',
  object: type("'organization_membership'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  role: 'string',
  'role_name?': 'string',
  permissions: 'string[]',
  public_metadata: type('unknown').describe(
    'Metadata saved on the organization membership, accessible from both Frontend and Backend APIs',
  ),
  'private_metadata?': type('unknown').describe(
    'Metadata saved on the organization membership, accessible only from the Backend API',
  ),
  organization: OrganizationSchema,
  'public_user_data?': OrganizationMembershipPublicUserDataSchema,
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.'),
})
  .describe("A user's membership in an organization")
  .configure({ ref: 'OrganizationMembership' })

export type OrganizationMembership = typeof OrganizationMembershipSchema.infer

export const SCIMUserMetadataSchema = type({
  id: type('string').describe("The user's resource ID in this directory."),
  directory_name: 'string',
  provider: 'string',
  enterprise_connection_id: 'string | null',
  'groups?': type(type({ id: 'string', display_name: 'string', '+': 'reject' }))
    .array()
    .describe('Omitted when groups were not loaded; an empty array means no group memberships.'),
  directory_id: type('string').describe('The ID of the directory the user is provisioned from.\n'),
  directory_enabled: type('boolean').describe('Whether the directory is currently enabled.\n'),
  external_id: type('string | null').describe(
    "The user's external ID as reported by the directory, if any.\n",
  ),
  '+': 'reject',
})
  .describe(
    "Metadata describing a user's linkage to a directory. Included in user responses when directory data is requested, and in directory-triggered user webhooks. Its absence does not necessarily mean the user is not managed by a directory.\n",
  )
  .configure({ ref: 'SCIMUserMetadata' })

export type SCIMUserMetadata = typeof SCIMUserMetadataSchema.infer

export const UserSchema = type({
  id: 'string',
  object: type("'user'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  external_id: 'string | null',
  primary_email_address_id: 'string | null',
  primary_phone_number_id: 'string | null',
  primary_web3_wallet_id: 'string | null',
  username: 'string | null',
  first_name: 'string | null',
  last_name: 'string | null',
  'locale?': 'string | null',
  'timezone?': 'string | null',
  'profile_image_url?': 'string',
  'image_url?': 'string',
  has_image: 'boolean',
  public_metadata: 'unknown',
  'private_metadata?': 'unknown | null',
  'unsafe_metadata?': 'unknown',
  email_addresses: type(EmailAddressSchema).array(),
  phone_numbers: type(PhoneNumberSchema).array(),
  web3_wallets: type(Web3WalletSchema).array(),
  passkeys: type(PasskeySchema).array(),
  password_enabled: 'boolean',
  two_factor_enabled: 'boolean',
  totp_enabled: 'boolean',
  backup_code_enabled: 'boolean',
  mfa_enabled_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Unix timestamp of when MFA was last enabled for this user. It should be noted that this field is not nullified if MFA is disabled.\n',
    ),
  mfa_disabled_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Unix timestamp of when MFA was last disabled for this user. It should be noted that this field is not nullified if MFA is enabled again.\n',
    ),
  'password_last_updated_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe("Unix timestamp of when the user's password was last updated.\n"),
  external_accounts: type(ExternalAccountWithVerificationSchema).array(),
  saml_accounts: type(SAMLAccountSchema).array(),
  enterprise_accounts: type(EnterpriseAccountSchema).array(),
  'organization_memberships?': type(OrganizationMembershipSchema).array(),
  last_sign_in_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of last sign-in.\n'),
  banned: type('boolean').describe('Flag to denote whether user is banned or not.\n'),
  locked: type('boolean').describe(
    'Flag to denote whether user is currently locked, i.e. restricted from signing in or not.\n',
  ),
  'deprovisioned?': type('boolean').describe(
    'Flag to denote whether user has been deprovisioned and is restricted from signing in.\n',
  ),
  lockout_expires_in_seconds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The number of seconds remaining until the lockout period expires for a locked user. A null value for a locked user indicates that lockout never expires.\n',
    ),
  verification_attempts_remaining: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'The number of verification attempts remaining until the user is locked. Null if account lockout is not enabled. Note: if a user is locked explicitly via the Backend API, they may still have verification attempts remaining.\n',
    ),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  delete_self_enabled: type('boolean').describe(
    'If enabled, user can delete themselves via FAPI.\n',
  ),
  create_organization_enabled: type('boolean').describe(
    'If enabled, user can create organizations via FAPI.\n',
  ),
  'create_organizations_limit?': type('number.integer | null').describe(
    'The maximum number of organizations the user can create. 0 means unlimited.\n',
  ),
  last_active_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of the latest session activity, with day precision.\n'),
  legal_accepted_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of when the user accepted the legal requirements.\n'),
  'bypass_client_trust?': type('boolean').describe(
    'When set to `true`, the user will bypass Device Trust checks during sign-in.',
  ),
  'directories?': type(SCIMUserMetadataSchema)
    .array()
    .describe(
      'All loaded directory links. Omitted when links were not loaded; an empty array means the user has no directory links.\n',
    ),
  'directory?': SCIMUserMetadataSchema.describe(
    'The most recently updated directory link. Use directories for all links.',
  ),
  'scim?': type(SCIMUserMetadataSchema)
    .or('null')
    .describe('Alias of directory. Use directories for all links.'),
  '+': 'reject',
}).configure({ ref: 'User' })

export type User = typeof UserSchema.infer

export const UserCursorPageSchema = type({
  data: type(UserSchema).array(),
  cursor: type({
    starting_after: type('string | null').describe(
      'Cursor to fetch the next page of results. Pass it back as `starting_after` on the next request. Null on the last page.',
    ),
    ending_before: type('string | null').describe(
      'Cursor to fetch the previous page of results. Pass it back as `ending_before` on the next request. Null on the first page.',
    ),
    has_next_page: type('boolean').describe(
      'Whether more results can be fetched using the `starting_after` cursor.',
    ),
    'remaining_count_exact?': type('number.integer').describe(
      'The number of users from the start of this page onward, this page included. Present when `remaining_count` was `exact`, or was a number and there are fewer users than it.',
    ),
    'remaining_count_at_least?': type('number.integer').describe(
      'A lower bound on the number of users from the start of this page onward, this page included. Present when `remaining_count` was a number and the count stopped at it.',
    ),
  }).describe('Cursor information for pagination.'),
})
  .describe('A page of users from `GET /v1/users` with `pagination=cursor`.')
  .configure({ ref: 'UserCursorPage' })

export type UserCursorPage = typeof UserCursorPageSchema.infer

export const PasswordHasherSchema = type('string')
  .describe(
    'The hashing algorithm that was used to generate the password digest.\n\nThe algorithms we support at the moment are [`bcrypt`](https://en.wikipedia.org/wiki/Bcrypt), [`bcrypt_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/), [`md5`](https://en.wikipedia.org/wiki/MD5), `pbkdf2_sha1`, `pbkdf2_sha256`, [`pbkdf2_sha256_django`](https://docs.djangoproject.com/en/4.0/topics/auth/passwords/),\n`pbkdf2_sha512`, [`phpass`](https://www.openwall.com/phpass/), `md5_phpass`, [`scrypt_firebase`](https://firebaseopensource.com/projects/firebase/scrypt/),\n[`scrypt_werkzeug`](https://werkzeug.palletsprojects.com/en/3.0.x/utils/#werkzeug.security.generate_password_hash), [`sha256`](https://en.wikipedia.org/wiki/SHA-2),\n[`ldap_ssha`](https://www.openldap.org/faq/data/cache/347.html), the [`argon2`](https://argon2.online/) variants: `argon2i` and `argon2id`, `sha512_symfony`, the SHA-512 variant of the [Symfony](https://symfony.com/doc/current/security/passwords.html) legacy hasher,\nand `pbkdf2_sha512_hex`, a variant of `pbkdf2_sha512` that accepts hex-encoded salt and hash.\n\nEach of the supported hashers expects the incoming digest to be in a particular format. See the [Clerk docs](https://clerk.com/docs/references/backend/user/create-user) for more information.',
  )
  .configure({ ref: 'PasswordHasher' })

export type PasswordHasher = typeof PasswordHasherSchema.infer

export const TotalCountSchema = type({
  object: type("'total_count'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  '+': 'reject',
}).configure({ ref: 'TotalCount' })

export type TotalCount = typeof TotalCountSchema.infer

export const CommerceMoneyResponseSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount in cents.'),
  amount_formatted: type('string').describe('The formatted amount as a string (e.g., "$49.99").'),
  currency: type('string').describe('The currency code (e.g., "USD").'),
  currency_symbol: type('string').describe('The currency symbol (e.g., "$").'),
  '+': 'reject',
}).configure({ ref: 'CommerceMoneyResponse' })

export type CommerceMoneyResponse = typeof CommerceMoneyResponseSchema.infer

export const CommerceSubscriptionCreditResponseSchema = type({
  'amount?': type(CommerceMoneyResponseSchema).or('null').describe('Credit amount.'),
  'cycle_remaining_percent?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Percentage of the billing cycle remaining.'),
  '+': 'reject',
}).configure({ ref: 'CommerceSubscriptionCreditResponse' })

export type CommerceSubscriptionCreditResponse =
  typeof CommerceSubscriptionCreditResponseSchema.infer

export const FeatureResponseSchema = type({
  object: type("'feature'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the feature.'),
  name: type('string').describe('The name of the feature.'),
  description: type('string').describe('The description of the feature.'),
  slug: type('string').describe('The URL-friendly slug for the feature.'),
  avatar_url: type('string').describe("The URL of the feature's avatar image."),
  '+': 'reject',
}).configure({ ref: 'FeatureResponse' })

export type FeatureResponse = typeof FeatureResponseSchema.infer

export const CommercePlanSchema = type({
  object: type("'commerce_plan'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the commerce plan.'),
  name: type('string').describe('The name of the commerce plan.'),
  fee: type(CommerceMoneyResponseSchema).or('null'),
  annual_monthly_fee: type(CommerceMoneyResponseSchema).or('null'),
  annual_fee: type(CommerceMoneyResponseSchema).or('null'),
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount in cents for the plan.'),
  amount_formatted: type('string').describe('The formatted amount as a string (e.g., "$49.99").'),
  annual_monthly_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The monthly amount in cents when billed annually.'),
  annual_monthly_amount_formatted: type('string').describe(
    'The formatted annual monthly amount as a string.',
  ),
  annual_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total annual amount in cents.'),
  annual_amount_formatted: type('string').describe('The formatted annual amount as a string.'),
  currency_symbol: type('string').describe('The currency symbol (e.g., "$").'),
  currency: type('string').describe('The currency code (e.g., "USD").'),
  description: type('string').describe('The description of the commerce plan.'),
  product_id: type('string').describe('The ID of the product this plan belongs to.'),
  is_default: type('boolean').describe('Whether this is the default plan.'),
  is_recurring: type('boolean').describe('Whether this is a recurring plan.'),
  publicly_visible: type('boolean').describe('Whether this plan is publicly visible.'),
  has_base_fee: type('boolean').describe('Whether this plan has a base fee.'),
  payer_type: type('string[]').describe('The types of payers that can use this plan.'),
  for_payer_type: type('string').describe('The payer type this plan is designed for.'),
  slug: type('string').describe('The URL-friendly slug for the plan.'),
  avatar_url: type('string').describe("The URL of the plan's avatar image."),
  'period?': type('string').describe('The billing period for the plan.'),
  'interval?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The billing interval.'),
  features: type(FeatureResponseSchema).array().describe('The features included in this plan.'),
  'free_trial_enabled?': type('boolean').describe('Whether free trial is enabled for this plan.'),
  'free_trial_days?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Number of free trial days for this plan.'),
  '+': 'reject',
}).configure({ ref: 'CommercePlan' })

export type CommercePlan = typeof CommercePlanSchema.infer

export const CommercePaymentSourceResponseSchema = type({
  object: type("'commerce_source'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the payment source.'),
  payer_id: type('string').describe('Unique identifier for the payer.'),
  payment_method: type("'card' | 'apple_pay' | 'google_pay'").describe('The payment method type.'),
  'is_default?': type('boolean | null').describe(
    'Whether this is the default payment source for the payer.',
  ),
  gateway: type('string').describe('The payment gateway.'),
  gateway_external_id: type('string').describe('External ID in the payment gateway.'),
  'gateway_external_account_id?': type('string | null').describe(
    'External account ID in the payment gateway.',
  ),
  last4: type('string').describe('Last 4 digits of the card (for card payment sources).'),
  status: type("'active' | 'disconnected'").describe('Status of the payment source.'),
  wallet_type: type('string').describe('Type of wallet (if applicable).'),
  card_type: type('string').describe('Type of card (if applicable).'),
  'expiry_year?': type('number.integer').describe(
    'Card expiration year (for card payment sources).',
  ),
  'expiry_month?': type('number.integer').describe(
    'Card expiration month (for card payment sources).',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the payment source was created.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the payment source was last updated.'),
  'is_removable?': type('boolean | null').describe('Whether this payment source can be removed.'),
  '+': 'reject',
}).configure({ ref: 'CommercePaymentSourceResponse' })

export type CommercePaymentSourceResponse = typeof CommercePaymentSourceResponseSchema.infer

export const CommercePerUnitTotalTierSchema = type({
  'quantity?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Units billed in this tier; null means unlimited.'),
  fee_per_block: CommerceMoneyResponseSchema.describe('Price charged per block in this tier.'),
  total: CommerceMoneyResponseSchema.describe('Total charge for this tier.'),
  '+': 'reject',
}).configure({ ref: 'CommercePerUnitTotalTier' })

export type CommercePerUnitTotalTier = typeof CommercePerUnitTotalTierSchema.infer

export const CommercePerUnitTotalSchema = type({
  name: type('string').describe('Name of the billable unit (for example, `seats`).'),
  block_size: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of units included in each pricing block.'),
  tiers: type(CommercePerUnitTotalTierSchema)
    .array()
    .describe('Computed totals for each pricing tier.'),
  '+': 'reject',
}).configure({ ref: 'CommercePerUnitTotal' })

export type CommercePerUnitTotal = typeof CommercePerUnitTotalSchema.infer

export const CommerceProrationCreditDetailResponseSchema = type({
  amount: CommerceMoneyResponseSchema,
  cycle_days_remaining: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cycle_days_total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cycle_remaining_percent: 'number',
  '+': 'reject',
}).configure({ ref: 'CommerceProrationCreditDetailResponse' })

export type CommerceProrationCreditDetailResponse =
  typeof CommerceProrationCreditDetailResponseSchema.infer

export const CommercePayerCreditResponseSchema = type({
  remaining_balance: CommerceMoneyResponseSchema,
  applied_amount: CommerceMoneyResponseSchema,
  '+': 'reject',
}).configure({ ref: 'CommercePayerCreditResponse' })

export type CommercePayerCreditResponse = typeof CommercePayerCreditResponseSchema.infer

export const CommerceCreditsResponseSchema = type({
  proration: type(CommerceProrationCreditDetailResponseSchema).or('null'),
  payer: type(CommercePayerCreditResponseSchema).or('null'),
  total: CommerceMoneyResponseSchema,
  '+': 'reject',
}).configure({ ref: 'CommerceCreditsResponse' })

export type CommerceCreditsResponse = typeof CommerceCreditsResponseSchema.infer

export const CommerceProrationDiscountResponseSchema = type({
  amount: CommerceMoneyResponseSchema,
  cycle_days_passed: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cycle_days_total: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  cycle_passed_percent: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38),
  '+': 'reject',
}).configure({ ref: 'CommerceProrationDiscountResponse' })

export type CommerceProrationDiscountResponse = typeof CommerceProrationDiscountResponseSchema.infer

export const CommerceDiscountsResponseSchema = type({
  proration: type(CommerceProrationDiscountResponseSchema).or('null'),
  total: CommerceMoneyResponseSchema,
  '+': 'reject',
}).configure({ ref: 'CommerceDiscountsResponse' })

export type CommerceDiscountsResponse = typeof CommerceDiscountsResponseSchema.infer

export const CommerceTotalsResponseSchema = type({
  subtotal: CommerceMoneyResponseSchema,
  base_fee: CommerceMoneyResponseSchema,
  tax_total: CommerceMoneyResponseSchema,
  grand_total: CommerceMoneyResponseSchema,
  'per_unit_totals?': type(CommercePerUnitTotalSchema).array(),
  'credits?': type(CommerceCreditsResponseSchema).or('null'),
  'discounts?': type(CommerceDiscountsResponseSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'CommerceTotalsResponse' })

export type CommerceTotalsResponse = typeof CommerceTotalsResponseSchema.infer

export const CommerceSubscriptionItemNextPaymentResponseSchema = type({
  'amount?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe(
      'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
    ),
  'date?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) for the next payment date.'),
  'per_unit_totals?': type(CommercePerUnitTotalSchema)
    .array()
    .describe('Per-unit total breakdown (for example, seats) for the next payment.'),
  'totals?': type(CommerceTotalsResponseSchema)
    .or('null')
    .describe(
      'Breakdown of the recurring amount that will be billed at renewal (base fee + per-unit charges). Tax and credits are not previewed.',
    ),
  '+': 'reject',
}).configure({ ref: 'CommerceSubscriptionItemNextPaymentResponse' })

export type CommerceSubscriptionItemNextPaymentResponse =
  typeof CommerceSubscriptionItemNextPaymentResponseSchema.infer

export const CommercePayerResponseSchema = type({
  object: type("'commerce_payer'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the payer.'),
  instance_id: type('string').describe('Unique identifier for the Clerk instance.'),
  'user_id?': type('string').describe('User ID for user-type payers.'),
  first_name: type('string').describe('First name of the payer.'),
  last_name: type('string').describe('Last name of the payer.'),
  email: type('string').describe('Email address of the payer.'),
  'organization_id?': type('string').describe('Organization ID for org-type payers.'),
  'organization_name?': type('string').describe('Organization name for org-type payers.'),
  image_url: type('string').describe("URL of the payer's image/avatar."),
  'credits_balance?': CommerceMoneyResponseSchema.describe(
    'Current credits balance for the payer.',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the payer was created.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the payer was last updated.'),
  '+': 'reject',
}).configure({ ref: 'CommercePayerResponse' })

export type CommercePayerResponse = typeof CommercePayerResponseSchema.infer

export const CommerceSubscriptionItemSchema = type({
  object: type("'commerce_subscription_item'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the subscription item.'),
  instance_id: type('string').describe('Unique identifier for the Clerk instance.'),
  status: type(
    "'active' | 'ended' | 'past_due' | 'upcoming' | 'incomplete' | 'abandoned'",
  ).describe('Current status of the subscription item.'),
  'credit?': type(CommerceSubscriptionCreditResponseSchema)
    .or('null')
    .describe('Credit information (only available in PaymentAttempt events).'),
  plan_id: type('string').describe('Unique identifier for the associated plan.'),
  'price_id?': type('string').describe('Unique identifier for the associated price'),
  plan: type(CommercePlanSchema).or('null').describe('The associated commerce plan.'),
  plan_period: type("'month' | 'annual'").describe('The billing period for this subscription.'),
  payment_source_id: type('string').describe('Unique identifier for the payment source.'),
  'payment_source?': type(CommercePaymentSourceResponseSchema)
    .or('null')
    .describe('The payment source associated with this subscription.'),
  'lifetime_paid?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe('Total amount paid over the lifetime of this subscription.'),
  'amount?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe('Current amount for this subscription.'),
  'next_invoice?': type(CommerceSubscriptionItemNextPaymentResponseSchema)
    .or('null')
    .describe('Information about the next invoice.'),
  'next_payment?': type(CommerceSubscriptionItemNextPaymentResponseSchema)
    .or('null')
    .describe('Information about the next payment.'),
  payer_id: type('string').describe('Unique identifier for the payer.'),
  'payer?': type(CommercePayerResponseSchema)
    .or('null')
    .describe('The payer associated with this subscription.'),
  is_free_trial: type('boolean').describe(
    'Whether this subscription is currently on a free trial.',
  ),
  'period_start?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) when the current period started.'),
  'period_end?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) when the current period ends.'),
  proration_date: type('string').describe('Date used for proration calculations.'),
  'canceled_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) when the subscription was canceled.'),
  'past_due_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) when the subscription became past due.'),
  'ended_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (in milliseconds) when the subscription ended.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the subscription was created.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the subscription was last updated.'),
  '+': 'reject',
}).configure({ ref: 'CommerceSubscriptionItem' })

export type CommerceSubscriptionItem = typeof CommerceSubscriptionItemSchema.infer

export const CommerceSubscriptionNextPaymentSchema = type({
  time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) of the next payment.'),
  date: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) of the next payment date.'),
  amount: CommerceMoneyResponseSchema.describe(
    'Base plan fee for the next payment. Does not include per-unit (e.g. seat) charges; see `totals.grand_total` for the full amount.',
  ),
  'per_unit_totals?': type(CommercePerUnitTotalSchema)
    .array()
    .describe('Per-unit total breakdown (for example, seats) for the next payment.'),
  'totals?': type(CommerceTotalsResponseSchema)
    .or('null')
    .describe(
      'Breakdown of the recurring amount that will be billed at renewal for the earliest upcoming item (base fee + per-unit charges). Tax and credits are not previewed.',
    ),
  '+': 'reject',
}).configure({ ref: 'CommerceSubscriptionNextPayment' })

export type CommerceSubscriptionNextPayment = typeof CommerceSubscriptionNextPaymentSchema.infer

export const CommerceSubscriptionSchema = type({
  object: type("'commerce_subscription'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the commerce subscription.'),
  instance_id: type('string').describe('The ID of the instance this subscription belongs to.'),
  status: type(
    "'active' | 'past_due' | 'canceled' | 'ended' | 'abandoned' | 'incomplete'",
  ).describe('The current status of the subscription.'),
  payer_id: type('string').describe('The ID of the payer for this subscription.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) of creation.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) of last update.'),
  'active_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (milliseconds) when the subscription became active.'),
  'past_due_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (milliseconds) when the subscription became past due.'),
  subscription_items: type(CommerceSubscriptionItemSchema)
    .array()
    .describe('Array of subscription items in this subscription.'),
  'next_payment?': type(CommerceSubscriptionNextPaymentSchema)
    .or('null')
    .describe('Information about the next scheduled payment.'),
  'eligible_for_free_trial?': type('boolean | null').describe(
    'Whether the payer is eligible for a free trial.',
  ),
  '+': 'reject',
}).configure({ ref: 'CommerceSubscription' })

export type CommerceSubscription = typeof CommerceSubscriptionSchema.infer

export const CommerceCreditBalanceResponseSchema = type({
  object: type('string').describe(
    'String representing the object\'s type. Always "commerce_credit_balance".',
  ),
  balance: type(CommerceMoneyResponseSchema)
    .or('null')
    .describe('The current credit balance. Null when the payer has never had credits.'),
  '+': 'reject',
}).configure({ ref: 'CommerceCreditBalanceResponse' })

export type CommerceCreditBalanceResponse = typeof CommerceCreditBalanceResponseSchema.infer

export const AdjustCreditBalanceRequestSchema = type({
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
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
  '+': 'reject',
}).configure({ ref: 'AdjustCreditBalanceRequest' })

export type AdjustCreditBalanceRequest = typeof AdjustCreditBalanceRequestSchema.infer

export const CommerceCreditLedgerResponseSchema = type({
  object: type('string').describe(
    'String representing the object\'s type. Always "commerce_credit_ledger".',
  ),
  id: type('string').describe('Unique identifier for the ledger entry.'),
  payer_id: type('string').describe('The ID of the payer whose balance was adjusted.'),
  amount: CommerceMoneyResponseSchema.describe(
    'The credit amount with formatting. Positive for increases, negative for decreases.',
  ),
  source_type: type('string').describe(
    'The type of source that originated the adjustment (e.g. "grant").',
  ),
  source_id: type('string').describe('The ID of the source that originated the adjustment.'),
  'note?': type('string | null').describe('An optional note attached to the ledger entry.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the ledger entry was created.'),
  '+': 'reject',
}).configure({ ref: 'CommerceCreditLedgerResponse' })

export type CommerceCreditLedgerResponse = typeof CommerceCreditLedgerResponseSchema.infer

export const OAuthAccessTokenSchema = type(
  type({
    object: "'oauth_access_token'",
    external_account_id: type('string').describe('External account ID'),
    provider_user_id: type('string').describe(
      "The unique ID of the user in the external provider's system",
    ),
    token: type('string').describe('The access token'),
    expires_at: type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('Unix timestamp of the access token expiration.'),
    provider: type('string').describe('The ID of the provider'),
    public_metadata: 'unknown',
    label: 'string | null',
    'scopes?': type('string[]').describe(
      'The list of scopes that the token is valid for. Only present for OAuth 2.0 tokens.',
    ),
    'id_token?': type('string').describe(
      'The ID token retrieved from the OIDC provider. Only present for OIDC-compliant OAuth 2.0 providers when available.',
    ),
    'token_secret?': type('string').describe(
      'The token secret. Only present for OAuth 1.0 tokens.',
    ),
    '+': 'reject',
  }),
)
  .array()
  .configure({ ref: 'OAuthAccessToken' })

export type OAuthAccessToken = typeof OAuthAccessTokenSchema.infer

export const OrganizationMembershipsSchema = type({
  data: type(OrganizationMembershipSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of organization memberships\n'),
  '+': 'reject',
}).configure({ ref: 'OrganizationMemberships' })

export type OrganizationMemberships = typeof OrganizationMembershipsSchema.infer

export const OrganizationInvitationPublicUserDataSchema = type(
  type({
    user_id: 'string',
    first_name: 'string | null',
    last_name: 'string | null',
    image_url: 'string',
    has_image: 'boolean',
    identifier: 'string',
    '+': 'reject',
  }),
)
  .or('null')
  .describe("An organization inviter's public user data")
  .configure({ ref: 'OrganizationInvitationPublicUserData' })

export type OrganizationInvitationPublicUserData =
  typeof OrganizationInvitationPublicUserDataSchema.infer

export const OrganizationInvitationPublicOrganizationDataSchema = type({
  id: 'string',
  name: 'string',
  slug: 'string',
  'image_url?': 'string',
  has_image: 'boolean',
  '+': 'reject',
}).configure({ ref: 'OrganizationInvitationPublicOrganizationData' })

export type OrganizationInvitationPublicOrganizationData =
  typeof OrganizationInvitationPublicOrganizationDataSchema.infer

export const OrganizationInvitationWithPublicOrganizationDataSchema = type(
  type({
    'object?': type("'organization_invitation'").describe(
      "String representing the object's type. Objects of the same type share the same value.\n",
    ),
    'id?': 'string',
    'email_address?': 'string',
    'role?': 'string',
    'role_name?': 'string',
    'organization_id?': 'string',
    'inviter_id?': 'string | null',
    'public_inviter_data?': OrganizationInvitationPublicUserDataSchema,
    'status?': 'string',
    'public_metadata?': 'unknown',
    'private_metadata?': 'unknown',
    'url?': 'string | null',
    'expires_at?': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    )
      .or('null')
      .describe('Unix timestamp of expiration.'),
    'created_at?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of creation.'),
    'updated_at?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of last update.'),
  }),
)
  .and(type({ 'public_organization_data?': OrganizationInvitationPublicOrganizationDataSchema }))
  .describe('An organization invitation with public organization data populated')
  .configure({ ref: 'OrganizationInvitationWithPublicOrganizationData' })

export type OrganizationInvitationWithPublicOrganizationData =
  typeof OrganizationInvitationWithPublicOrganizationDataSchema.infer

export const OrganizationInvitationsWithPublicOrganizationDataSchema = type({
  data: type(OrganizationInvitationWithPublicOrganizationDataSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of organization invitations\n'),
  '+': 'reject',
}).configure({ ref: 'OrganizationInvitationsWithPublicOrganizationData' })

export type OrganizationInvitationsWithPublicOrganizationData =
  typeof OrganizationInvitationsWithPublicOrganizationDataSchema.infer

export const TrustedDeviceSchema = type({
  object: type("'trusted_device'").describe("String representing the object's type."),
  id: 'string',
  platform: "'ios' | 'android'",
  app_identifier: 'string',
  'name?': 'string | null',
  algorithm: "'ES256'",
  status: "'active' | 'revoked'",
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation in milliseconds.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the last update in milliseconds.'),
  'last_used_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of the last use in milliseconds.'),
  'revoked_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of revocation in milliseconds.'),
  '+': 'reject',
}).configure({ ref: 'TrustedDevice' })

export type TrustedDevice = typeof TrustedDeviceSchema.infer

export const InvitationSchema = type({
  object: "'invitation'",
  id: 'string',
  email_address: 'string.email',
  public_metadata: 'unknown',
  'revoked?': 'boolean',
  status: "'pending' | 'accepted' | 'revoked' | 'expired'",
  'url?': 'string',
  'expires_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of expiration.\n'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'Invitation' })

export type Invitation = typeof InvitationSchema.infer

export const AllowlistIdentifierSchema = type({
  'object?': type("'allowlist_identifier'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  'id?': 'string',
  'invitation_id?': 'string',
  'identifier?': type('string').describe('An email address or a phone number.\n'),
  'identifier_type?': "'email_address' | 'phone_number' | 'web3_wallet'",
  'instance_id?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'AllowlistIdentifier' })

export type AllowlistIdentifier = typeof AllowlistIdentifierSchema.infer

export const BlocklistIdentifierSchema = type({
  'object?': type("'blocklist_identifier'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  'id?': 'string',
  'identifier?': type('string').describe(
    'An email address, email domain, phone number or web3 wallet.\n',
  ),
  'identifier_type?': "'email_address' | 'phone_number' | 'web3_wallet'",
  'instance_id?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation\n'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'BlocklistIdentifier' })

export type BlocklistIdentifier = typeof BlocklistIdentifierSchema.infer

export const BlocklistIdentifiersSchema = type({
  data: type(BlocklistIdentifierSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of blocklist identifiers\n'),
  '+': 'reject',
}).configure({ ref: 'BlocklistIdentifiers' })

export type BlocklistIdentifiers = typeof BlocklistIdentifiersSchema.infer

export const ActorTokenSchema = type({
  object: "'actor_token'",
  id: 'string',
  status: "'pending' | 'accepted' | 'revoked'",
  user_id: 'string',
  actor: type({}),
  'token?': 'string',
  'url?': 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'ActorToken' })

export type ActorToken = typeof ActorTokenSchema.infer

export const CNameTargetSchema = type({
  host: 'string',
  value: 'string',
  required: type('boolean').describe(
    'Denotes whether this CNAME target is required to be set in order for the domain to be considered deployed.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'CNameTarget' })

export type CNameTarget = typeof CNameTargetSchema.infer

export const DNSTargetSchema = type({
  host: 'string',
  value: 'string',
  record_type: "'CNAME' | 'TXT'",
  'automation_disposition?':
    "'already_satisfied' | 'safe_to_create' | 'manual_resolution_required'",
  required: type('boolean').describe(
    'Denotes whether this DNS target is required to be set in order for the domain to be considered deployed.\n',
  ),
  '+': 'reject',
}).configure({ ref: 'DNSTarget' })

export type DNSTarget = typeof DNSTargetSchema.infer

export const DomainSchema = type({
  object: "'domain'",
  id: 'string',
  name: 'string',
  is_satellite: 'boolean',
  frontend_api_url: 'string',
  'accounts_portal_url?': type('string | null').describe('Null for satellite domains.\n'),
  'proxy_url?': 'string | null',
  development_origin: 'string',
  'cname_targets?': type(type(CNameTargetSchema).array())
    .or('null')
    .describe('Legacy CNAME-only DNS targets. Prefer `dns_targets` when present.'),
  'dns_targets?': type(type(DNSTargetSchema).array())
    .or('null')
    .describe(
      'The complete typed DNS contract. Consumers should use this field instead of merging it with `cname_targets`.\n',
    ),
}).configure({ ref: 'Domain' })

export type Domain = typeof DomainSchema.infer

export const DomainsSchema = type({
  data: type(DomainSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of domains\n'),
  '+': 'reject',
}).configure({ ref: 'Domains' })

export type Domains = typeof DomainsSchema.infer

export const InstanceSchema = type({
  object: type("'instance'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: 'string',
  environment_type: 'string',
  allowed_origins: 'string[] | null',
  allowed_subdomains: type('string[]').describe(
    "Subdomains of the instance's own domains that may originate requests, when the subdomain allowlist is enabled. Production instances only; always empty on a development instance.",
  ),
  subdomain_allowlist_enabled: type('boolean').describe(
    "Whether requests from subdomains of the instance's own domains are restricted to `allowed_subdomains`. When false, every subdomain of the instance's domain is accepted. Production instances only; always false on a development instance.",
  ),
  workspace_id: type('string | null').describe(
    "The ID of the Clerk workspace that owns the instance's application. It is null when the application has no owner.",
  ),
  max_allowed_users: type('number.integer | null').describe(
    "The maximum number of users the instance can hold. Creating a user fails with a `user_quota_exceeded` error once the instance's total user count, as returned by `GET /v1/users/count` without filters, reaches this value. It is null when the instance has no user limit.",
  ),
}).configure({ ref: 'Instance' })

export type Instance = typeof InstanceSchema.infer

export const InstanceRestrictionsSchema = type({
  object: type("'instance_restrictions'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  allowlist: 'boolean',
  blocklist: 'boolean',
  allowlist_blocklist_disabled_on_sign_in: 'boolean',
  block_email_subaddresses: 'boolean',
  block_disposable_email_domains: 'boolean',
}).configure({ ref: 'InstanceRestrictions' })

export type InstanceRestrictions = typeof InstanceRestrictionsSchema.infer

export const InstanceProtectSchema = type({
  object: "'instance_protect'",
  rules_enabled: type('boolean').describe(
    'Whether Protect rules are enforced on this instance. False does not mean the instance is outside Protect — by default it is still evaluated in shadow, where rules are scored and recorded but never block.',
  ),
  specter_enabled: type('boolean').describe(
    'Whether Device Intelligence is enabled. Managed automatically or by Clerk support.',
  ),
  checks_bypassed: type('boolean').describe(
    'Whether the instance has opted out of the Protect prerequisite checks, asserting its setup already meets the requirements.',
  ),
  checks_verified: type('boolean').describe(
    "Whether the Protect system has verified the instance's prerequisite checks. Protect rules are gated on checks being verified, bypassed or exempt.",
  ),
  checks_exempt: type('boolean').describe(
    'Whether the instance was created into Protect and so was never subject to the prerequisite checks at all.',
  ),
}).configure({ ref: 'InstanceProtect' })

export type InstanceProtect = typeof InstanceProtectSchema.infer

export const InstanceCommunicationSchema = type({
  object: "'instance_communication'",
  blocked_country_codes: type('string[]').describe(
    "ISO 3166-1 alpha-2 country codes that are blocked for SMS delivery on this instance. Codes that aren't recognized are silently dropped.",
  ),
})
  .describe('Per-instance SMS communication settings, including the SMS country blocklist.')
  .configure({ ref: 'InstanceCommunication' })

export type InstanceCommunication = typeof InstanceCommunicationSchema.infer

export const OAuthApplicationSettingsSchema = type({
  object: type("'oauth_application_settings'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  dynamic_oauth_client_registration: type('boolean').describe(
    'Whether dynamic OAuth client registration is enabled for the instance (RFC 7591).',
  ),
  'dynamic_client_allowed_scopes?': type('string[] | null').describe(
    'Administrator-selected scope ceiling for dynamically registered and automatically admitted CIMD clients. Null preserves registered client limits; defaults must be a subset. Fresh user consent is required for expansion.',
  ),
  default_scopes: type(
    type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
  )
    .or('null')
    .describe(
      'Default scopes assigned when a dynamically registered or first-contact CIMD client omits `scope`. Contains built-in keys and custom catalog keys. Null means Clerk-provided defaults. `advertised` does not affect eligibility. An empty input array is stored and returned as null.\n',
    ),
  oauth_jwt_access_tokens: type('boolean').describe(
    'Whether OAuth JWT access tokens are enabled for the instance (disabled indicates opaque access tokens).',
  ),
  aud_claim_enabled: type('boolean').describe(
    'Whether OAuth access tokens can include an aud claim derived from the RFC 8707 resource parameter.',
  ),
  aud_claim_refresh_backfill_enabled: type('boolean').describe(
    'Whether refresh grants without a resource can adopt the requested resource when audience claims are enabled.',
  ),
  pkce_required: type('boolean').describe(
    'Whether all new OAuth authorization-code requests must use PKCE with the S256 challenge method.',
  ),
  revoke_oauth_grants_on_session_end: type('boolean').describe(
    "Whether an OAuth grant ends once the Clerk Session the user approved it from has ended (sign-out, expiry, or revocation). Clerk then refuses the grant's refresh token with invalid_grant and revokes the grant, and refuses its access tokens at the userinfo, introspection, token exchange and access token verification endpoints. A JWT access token that a resource server verifies on its own stays valid until it expires. Grants issued before this was recorded, and grants not approved from a Session, are unaffected. Cannot be enabled for an application on the legacy OAuth 2.0 provider.",
  ),
  client_id_metadata_documents_advertised: type('boolean').describe(
    'Whether the instance advertises support for Client ID Metadata Documents in its OAuth authorization server metadata.',
  ),
  client_id_metadata_documents_only_allow_pre_registered_clients: type('boolean').describe(
    'When true, new unknown CIMD clients are rejected. Previously auto-connected and pre-registered clients remain admitted; deleting a client makes it unknown again.',
  ),
  client_id_metadata_documents_block_implicitly_allowed_clients: type('boolean').describe(
    'When true, recorded implicitly allowed CIMD clients are rejected on future client lookups. Explicitly allowed clients remain accepted. This does not revoke previously issued access tokens.',
  ),
}).configure({ ref: 'OAuthApplicationSettings' })

export type OAuthApplicationSettings = typeof OAuthApplicationSettingsSchema.infer

export const OrganizationSettingsSchema = type({
  object: type("'organization_settings'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  enabled: 'boolean',
  max_allowed_memberships: 'number.integer',
  max_allowed_roles: 'number.integer',
  'max_role_sets_allowed?': 'number.integer',
  max_allowed_domains: 'number.integer',
  'max_allowed_permissions?': type('number.integer').describe(
    'max_allowed_permissions is now a no-op, as permissions are now unlimited',
  ),
  creator_role: type('string').describe(
    'The role key that a user will be assigned after creating an organization.',
  ),
  admin_delete_enabled: type('boolean').describe(
    'The default for whether an admin can delete an organization with the Frontend API.',
  ),
  domains_enabled: 'boolean',
  'slug_disabled?': 'boolean',
  domains_enrollment_modes: type(
    "'manual_invitation' | 'automatic_invitation' | 'automatic_suggestion'",
  ).array(),
  domains_default_role: type('string').describe(
    'The role key that it will be used in order to create an organization invitation or suggestion.',
  ),
  'initial_role_set_key?': type('string | null').describe(
    'The role set key that it will be used to create new organizations.',
  ),
  '+': 'reject',
}).configure({ ref: 'OrganizationSettings' })

export type OrganizationSettings = typeof OrganizationSettingsSchema.infer

export const SvixURLSchema = type({ svix_url: 'string', '+': 'reject' }).configure({
  ref: 'SvixURL',
})

export type SvixURL = typeof SvixURLSchema.infer

export const JWTTemplateSchema = type({
  object: "'jwt_template'",
  id: 'string',
  name: 'string',
  claims: type({}),
  lifetime: 'number.integer',
  allowed_clock_skew: 'number.integer',
  custom_signing_key: 'boolean',
  signing_algorithm: 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'JWTTemplate' })

export type JWTTemplate = typeof JWTTemplateSchema.infer

export const MachineWithoutScopedMachinesSchema = type({
  object: "'machine'",
  id: type('string').describe('Unique identifier for the machine.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('The name of the machine.'),
  instance_id: type('string').describe('The ID of the instance this machine belongs to.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.'),
  'default_token_ttl?': type('number.integer >= 1').describe(
    'The default time-to-live (TTL) in seconds for tokens created by this machine.',
  ),
}).configure({ ref: 'MachineWithoutScopedMachines' })

export type MachineWithoutScopedMachines = typeof MachineWithoutScopedMachinesSchema.infer

export const MachineSchema = type(MachineWithoutScopedMachinesSchema)
  .and(
    type({
      scoped_machines: type(MachineWithoutScopedMachinesSchema)
        .array()
        .describe('Array of machines this machine has access to.'),
    }),
  )
  .configure({ ref: 'Machine' })

export type Machine = typeof MachineSchema.infer

export const MachineScopeSchema = type({
  object: "'machine_scope'",
  from_machine_id: type('string').describe(
    'The ID of the machine that has access to the target machine.',
  ),
  to_machine_id: type('string').describe('The ID of the machine that is being accessed.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.'),
}).configure({ ref: 'MachineScope' })

export type MachineScope = typeof MachineScopeSchema.infer

export const OrganizationsSchema = type({
  data: type(OrganizationSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of organizations\n'),
  '+': 'reject',
}).configure({ ref: 'Organizations' })

export type Organizations = typeof OrganizationsSchema.infer

export const ReassignmentMappingsSchema = type({ '[string]': 'string' })
  .describe('Mappings from source role keys to destination role keys for role reassignment')
  .configure({ ref: 'ReassignmentMappings' })

export type ReassignmentMappings = typeof ReassignmentMappingsSchema.infer

export const OrganizationWithLogoSchema = type(OrganizationSchema)
  .and(type({ 'logo_url?': 'string', image_url: 'string', has_image: 'boolean' }))
  .configure({ ref: 'OrganizationWithLogo' })

export type OrganizationWithLogo = typeof OrganizationWithLogoSchema.infer

export const OrganizationInvitationSchema = type({
  object: type("'organization_invitation'").describe(
    "String representing the object's type. Objects of the same type share the same value.\n",
  ),
  id: 'string',
  email_address: 'string',
  role: 'string',
  role_name: 'string',
  'organization_id?': 'string',
  inviter_id: 'string | null',
  public_inviter_data: OrganizationInvitationPublicUserDataSchema,
  'status?': 'string',
  public_metadata: 'unknown',
  'private_metadata?': 'unknown',
  url: 'string | null',
  expires_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of expiration.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.'),
  '+': 'reject',
})
  .describe('An organization invitation')
  .configure({ ref: 'OrganizationInvitation' })

export type OrganizationInvitation = typeof OrganizationInvitationSchema.infer

export const OrganizationInvitationsSchema = type({
  data: type(OrganizationInvitationSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of organization invitations\n'),
  '+': 'reject',
}).configure({ ref: 'OrganizationInvitations' })

export type OrganizationInvitations = typeof OrganizationInvitationsSchema.infer

export const PermissionSchema = type({
  object: "'permission'",
  id: 'string',
  name: 'string',
  key: 'string',
  description: 'string',
  type: 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
}).configure({ ref: 'Permission' })

export type Permission = typeof PermissionSchema.infer

export const RoleSchema = type({
  object: "'role'",
  id: 'string',
  name: 'string',
  key: 'string',
  description: 'string | null',
  is_creator_eligible: type('boolean').describe(
    'Whether this role is eligible to be an organization creator role',
  ),
  permissions: type(PermissionSchema).array(),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'Role' })

export type Role = typeof RoleSchema.infer

export const RolesSchema = type({
  data: type(RoleSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of roles\n'),
  '+': 'reject',
}).configure({ ref: 'Roles' })

export type Roles = typeof RolesSchema.infer

export const OrganizationDomainVerificationSchema = type({
  status: type('string').describe(
    'Status of the verification. It can be `unverified`, `verified`, `failed`, or `expired`.',
  ),
  strategy: type('string').describe('Name of the strategy used to verify the domain'),
  attempts: type('number.integer | null').describe(
    'How many attempts have been made to verify the domain',
  ),
  expire_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of when the verification will expire'),
  verified_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      'Unix timestamp of when ownership was verified. Only populated on `ownership_verification`; null on `affiliation_verification`.\n',
    ),
})
  .describe('The verification object from an organization domain')
  .configure({ ref: 'OrganizationDomainVerification' })

export type OrganizationDomainVerification = typeof OrganizationDomainVerificationSchema.infer

export const OrganizationDomainSchema = type({
  object: type("'organization_domain'").describe(
    "String representing the object's type. Objects of the same type share the same value. Always `organization_domain`\n",
  ),
  id: type('string').describe('Unique identifier for the organization domain'),
  organization_id: type('string').describe('Unique identifier for the organization'),
  name: type('string').describe('Name of the organization domain'),
  enrollment_mode: type(
    "'manual_invitation' | 'automatic_invitation' | 'automatic_suggestion' | 'enterprise_sso'",
  ).describe('Mode of enrollment for the domain'),
  affiliation_email_address: type('string | null').describe(
    'Affiliation email address for the domain, if available.',
  ),
  affiliation_verification: type(OrganizationDomainVerificationSchema)
    .or('null')
    .describe(
      'Verification details for the user-facing affiliation between the domain and the organization (e.g. affiliation_email_code).\n',
    ),
  ownership_verification: type(OrganizationDomainVerificationSchema)
    .or('null')
    .describe(
      'Verification details for the underlying DNS domain ownership proof (TXT challenge or dashboard override). Null until ownership has been attempted.\n',
    ),
  verification: type(OrganizationDomainVerificationSchema)
    .or('null')
    .describe(
      'Deprecated alias for `affiliation_verification`. Kept for backward compatibility on the current API version; will be removed in the next API version. Prefer `affiliation_verification`.\n',
    ),
  total_pending_invitations: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of pending invitations associated with this domain'),
  total_pending_suggestions: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Total number of pending suggestions associated with this domain'),
  'public_organization_data?': type(OrganizationInvitationPublicOrganizationDataSchema)
    .or('null')
    .describe('Public organization data associated with this domain'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the domain was created'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the last update to the domain'),
})
  .describe('An organization domain')
  .configure({ ref: 'OrganizationDomain' })

export type OrganizationDomain = typeof OrganizationDomainSchema.infer

export const OrganizationDomainsSchema = type({
  data: type(OrganizationDomainSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of organization domains\n'),
  '+': 'reject',
}).configure({ ref: 'OrganizationDomains' })

export type OrganizationDomains = typeof OrganizationDomainsSchema.infer

export const ProxyCheckSchema = type({
  object: "'proxy_check'",
  id: 'string',
  domain_id: 'string',
  last_run_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp of last run.\n'),
  proxy_url: 'string',
  successful: 'boolean',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'ProxyCheck' })

export type ProxyCheck = typeof ProxyCheckSchema.infer

export const RedirectURLSchema = type({
  object: "'redirect_url'",
  id: 'string',
  url: 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'RedirectURL' })

export type RedirectURL = typeof RedirectURLSchema.infer

export const SignInTokenSchema = type({
  object: "'sign_in_token'",
  id: 'string',
  status: "'pending' | 'accepted' | 'revoked'",
  user_id: 'string',
  'token?': 'string',
  'url?': 'string | null',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  '+': 'reject',
}).configure({ ref: 'SignInToken' })

export type SignInToken = typeof SignInTokenSchema.infer

export const SignUpVerificationSchema = type(
  type({
    'next_action?': "'needs_prepare' | 'needs_attempt' | ''",
    'supported_strategies?': 'string[]',
    '+': 'delete',
  }),
)
  .or('null')
  .configure({ ref: 'SignUpVerification' })

export type SignUpVerification = typeof SignUpVerificationSchema.infer

export const SignUpVerificationsSchema = type({
  email_address: SignUpVerificationSchema,
  phone_number: SignUpVerificationSchema,
  web3_wallet: SignUpVerificationSchema,
  external_account: type(type({})).or('null'),
  '+': 'reject',
}).configure({ ref: 'SignUpVerifications' })

export type SignUpVerifications = typeof SignUpVerificationsSchema.infer

export const SignUpSchema = type({
  object: "'sign_up_attempt'",
  id: 'string',
  status: "'missing_requirements' | 'complete' | 'abandoned'",
  required_fields: 'string[]',
  optional_fields: 'string[]',
  missing_fields: 'string[]',
  unverified_fields: 'string[]',
  verifications: SignUpVerificationsSchema,
  username: 'string | null',
  email_address: 'string | null',
  phone_number: 'string | null',
  web3_wallet: 'string | null',
  password_enabled: 'boolean',
  first_name: 'string | null',
  last_name: 'string | null',
  'unsafe_metadata?': 'unknown',
  'public_metadata?': 'unknown',
  custom_action: 'boolean',
  external_id: 'string | null',
  created_session_id: 'string | null',
  created_user_id: 'string | null',
  abandon_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp at which the user abandoned the sign up attempt.\n'),
  legal_accepted_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp at which the user accepted the legal requirements.\n'),
  'timezone?': type('string | null').describe(
    'The IANA timezone associated with the sign-up attempt.',
  ),
  'locale?': type('string | null').describe(
    'The user locale preference for the sign-up specified as a BCP-47 language tag.',
  ),
  'external_account?': type({}),
  '+': 'reject',
}).configure({ ref: 'SignUp' })

export type SignUp = typeof SignUpSchema.infer

export const OAuthApplicationClientIDMetadataDocumentDetailsSchema = type({
  pre_registered: type('boolean').describe(
    "True when the client was pre-registered through the Dashboard or the Backend API. False when Clerk provisioned it on the client's first OAuth flow.\n",
  ),
  status: type("'explicitly_allowed' | 'implicitly_allowed' | 'blocked'").describe(
    'Whether the instance currently admits the client. Pre-registered clients are `explicitly_allowed`. Other clients are `blocked` when the instance blocks implicitly allowed clients, and `implicitly_allowed` otherwise.\n',
  ),
  metadata_status: type("'ok' | 'error' | 'metadata_unavailable'").describe(
    'The outcome of the last metadata document fetch, or `metadata_unavailable` when no fetched document backs the client.\n',
  ),
  metadata_fetched_at: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp in milliseconds of the last successful metadata document fetch.\n'),
  metadata_error: type('string | null').describe(
    'Why the last metadata document fetch failed, when `metadata_status` is `error`.\n',
  ),
})
  .describe(
    'The admission and metadata state of a client identified by a Client ID Metadata Document. Null unless `client_id_metadata_document` is true.\n',
  )
  .configure({ ref: 'OAuthApplicationClientIDMetadataDocumentDetails' })

export type OAuthApplicationClientIDMetadataDocumentDetails =
  typeof OAuthApplicationClientIDMetadataDocumentDetailsSchema.infer

export const OAuthApplicationSchema = type({
  object: "'oauth_application'",
  id: 'string',
  instance_id: 'string',
  name: 'string',
  client_id: 'string',
  client_uri: 'string | null',
  client_image_url: type('string | null').describe(
    "The URL of the application's logo. For a client identified by a Client ID Metadata Document, this is the copy of the document's `logo_uri` that Clerk imports and hosts. Clerk starts the import when the client is registered or first starts an OAuth flow, and this is null until the import finishes.\n",
  ),
  dynamically_registered: 'boolean',
  client_id_metadata_document: type('boolean').describe(
    "True when `client_id` is the HTTPS URL of the client's Client ID Metadata Document (CIMD) rather than an identifier Clerk generated. The metadata document defines the client's redirect URIs. Clerk always makes these clients public, with PKCE and the consent screen required.\n",
  ),
  client_id_metadata_document_details: type(
    OAuthApplicationClientIDMetadataDocumentDetailsSchema,
  ).or('null'),
  consent_screen_enabled: 'boolean',
  pkce_required: 'boolean',
  audience_uri: type('string | null').describe(
    'The active application audience URI, whose registry identity is permanently reserved to this application.',
  ),
  token_exchange_enabled: type('boolean').describe(
    'Whether this confidential application accepts token exchanges from its active audience.',
  ),
  device_authorization_grant_enabled: 'boolean',
  public: 'boolean',
  scopes: type('string').describe(
    'The complete scope ceiling for the OAuth application, as a space-delimited list of built-in and assigned custom scope keys.\n',
  ),
  redirect_uris: 'string[]',
  callback_url: type('string').describe('Deprecated: Use redirect_uris instead.\n'),
  authorize_url: 'string',
  token_fetch_url: 'string',
  user_info_url: 'string',
  discovery_url: 'string',
  token_introspection_url: 'string',
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
}).configure({ ref: 'OAuthApplication' })

export type OAuthApplication = typeof OAuthApplicationSchema.infer

export const OAuthApplicationsSchema = type({
  data: type(OAuthApplicationSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of OAuth applications\n'),
  '+': 'reject',
}).configure({ ref: 'OAuthApplications' })

export type OAuthApplications = typeof OAuthApplicationsSchema.infer

export const OAuthApplicationWithSecretSchema = type(OAuthApplicationSchema)
  .and(type({ 'client_secret?': type('string').describe('Empty if public client.\n') }))
  .configure({ ref: 'OAuthApplicationWithSecret' })

export type OAuthApplicationWithSecret = typeof OAuthApplicationWithSecretSchema.infer

export const SAMLConnectionAttributeMappingSchema = type({
  user_id: 'string',
  email_address: 'string',
  first_name: 'string',
  last_name: 'string',
  '+': 'reject',
}).configure({ ref: 'SAMLConnectionAttributeMapping' })

export type SAMLConnectionAttributeMapping = typeof SAMLConnectionAttributeMappingSchema.infer

export const SAMLConnectionLoginHintSchema = type({
  mode: type("'email_address' | 'custom_attribute' | 'off'").describe(
    'Controls the login_hint sent to the IdP on SSO sign-in',
  ),
  'source?': type('string').describe(
    'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
  ),
  '+': 'reject',
})
  .describe('Configuration for the login_hint sent to the IdP on SSO sign-in')
  .configure({ ref: 'SAMLConnectionLoginHint' })

export type SAMLConnectionLoginHint = typeof SAMLConnectionLoginHintSchema.infer

export const SAMLConnectionSchema = type('unknown | unknown').configure({ ref: 'SAMLConnection' })

export type SAMLConnection = typeof SAMLConnectionSchema.infer

export const SAMLConnectionsSchema = type({
  data: type(SAMLConnectionSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of SAML Connections\n'),
  '+': 'reject',
}).configure({ ref: 'SAMLConnections' })

export type SAMLConnections = typeof SAMLConnectionsSchema.infer

export const EnterpriseConnectionSchema = type({
  object: "'enterprise_connection'",
  id: type('string').describe('The enterprise connection ID'),
  name: type('string').describe('The display name of the connection'),
  provider: 'string',
  'logo_public_url?': 'string | null',
  active: type('boolean').describe('Whether the enterprise connection is active'),
  domains: type('string[]').describe('Domains associated with the enterprise connection'),
  'organization_id?': type('string | null').describe(
    'Organization ID when the connection is linked to an organization',
  ),
  'sync_user_attributes?': type('boolean').describe(
    "Controls whether to update the user's attributes on each sign-in",
  ),
  'disable_additional_identifications?': type('boolean').describe(
    'When true, users cannot add additional identifications when using this connection',
  ),
  'allow_organization_account_linking?': type('boolean').describe(
    'Whether this connection supports account linking via organization membership',
  ),
  'custom_attributes?': type(
    type({
      name: type('string').describe('Display name for the custom attribute'),
      key: type('string').describe(
        "Key used to store the attribute in the user's public/private/unsafe metadata",
      ),
      'sso_path?': type('string').describe(
        'Path to extract the attribute value from SSO claims (SAML assertions or OIDC claims)',
      ),
      'scim_path?': type('string').describe(
        'GJSON path to extract the attribute value from SCIM user resources',
      ),
      'directory_path?': type('string').describe(
        'GJSON path to extract the attribute value from directory sync user resources. Same value as `scim_path`.',
      ),
      'multi_valued?': type('boolean').describe(
        'When true, the attribute supports multiple values; values from the IdP are written to public_metadata as an array. Defaults to false.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe(
      "Custom attributes to map from the IdP to the user's profile via SSO or SCIM provisioning",
    ),
  'saml_connection?': type(
    type({
      'id?': type('string').describe('SAML connection ID'),
      'name?': type('string').describe('SAML connection display name'),
      'idp_entity_id?': type('string | null').describe(
        'IdP entity ID (optional, when connection details are loaded)',
      ),
      'idp_sso_url?': type('string | null').describe(
        'IdP SSO URL (optional, when connection details are loaded)',
      ),
      'idp_certificate?': type('string | null').describe(
        'Primary IdP X.509 signing certificate (optional, when connection details are loaded)',
      ),
      'idp_certificate_issued_at?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe("Unix timestamp (milliseconds) of the primary certificate's X.509 NotBefore"),
      'idp_certificate_expires_at?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      )
        .or('null')
        .describe("Unix timestamp (milliseconds) of the primary certificate's X.509 NotAfter"),
      'idp_certificates?': type(
        type({
          certificate: type('string').describe(
            'The X.509 certificate, base64 DER without PEM armor',
          ),
          issued_at: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Unix timestamp (milliseconds) of the X.509 NotBefore'),
          expires_at: type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Unix timestamp (milliseconds) of the X.509 NotAfter'),
        }),
      )
        .array()
        .describe(
          'Every IdP signing certificate the connection trusts, primary first. A SAML response verifies against any of them.\n',
        ),
      'idp_metadata_url?': type('string | null').describe(
        'IdP metadata URL (optional, when connection details are loaded)',
      ),
      'acs_url?': type('string | null').describe('Assertion Consumer Service URL'),
      'sp_entity_id?': type('string | null').describe('Service Provider entity ID'),
      'sp_metadata_url?': type('string | null').describe('Service Provider metadata URL'),
      'active?': type('boolean').describe('Whether the SAML connection is active'),
      'allow_idp_initiated?': type('boolean').describe('Whether IdP-initiated SSO is allowed'),
      'allow_subdomains?': type('boolean').describe(
        'Whether subdomains are allowed for domain matching',
      ),
      'force_authn?': type('boolean').describe('Whether to force re-authentication'),
      'login_hint?': type({
        mode: type("'email_address' | 'custom_attribute' | 'off'").describe(
          'Controls the login_hint sent to the IdP on SSO sign-in',
        ),
        'source?': type('string').describe(
          'The user public_metadata key whose value is sent as the login_hint when mode is custom_attribute',
        ),
      }).describe('Configuration for the login_hint sent to the IdP on SSO sign-in'),
    }),
  )
    .or('null')
    .describe('Present when the enterprise connection uses SAML'),
  'oauth_config?': type(
    type({
      'id?': type('string').describe('OAuth config ID'),
      'name?': type('string').describe('Custom OIDC provider display name'),
      'provider_key?': type('string').describe(
        'OAuth provider key (e.g. oidc_custom, oidc_ghe_*, oidc_gitlab_ent_*)',
      ),
      'client_id?': type('string | null').describe('OAuth client ID'),
      'discovery_url?': type('string | null').describe('OIDC discovery URL'),
      'auth_url?': type('string | null').describe(
        'OAuth authorization endpoint URL (present when configured or resolved from discovery)',
      ),
      'token_url?': type('string | null').describe(
        'OAuth token endpoint URL (present when configured or resolved from discovery)',
      ),
      'user_info_url?': type('string | null').describe(
        'OIDC userinfo endpoint URL (present when configured or resolved from discovery)',
      ),
      'requires_pkce?': type('boolean').describe('Whether PKCE is required for this OAuth client'),
      'logo_public_url?': type('string | null').describe('Logo URL for the provider'),
      'created_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds when the config was created'),
      'updated_at?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unix timestamp in milliseconds when the config was last updated'),
    }),
  )
    .or('null')
    .describe('Present when the enterprise connection uses OIDC or EASIE'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds when the connection was created'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds when the connection was last updated'),
}).configure({ ref: 'EnterpriseConnection' })

export type EnterpriseConnection = typeof EnterpriseConnectionSchema.infer

export const EnterpriseConnectionsSchema = type({
  data: type(EnterpriseConnectionSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of enterprise connections'),
  '+': 'reject',
}).configure({ ref: 'EnterpriseConnections' })

export type EnterpriseConnections = typeof EnterpriseConnectionsSchema.infer

export const EnterpriseConnectionTestRunSchema = type({
  id: type('string').describe('The test run ID'),
  status: type("'pending' | 'success' | 'failed'").describe('The status of the test run'),
  connection_type: type("'saml' | 'oauth'").describe(
    'The type of enterprise connection the test run was performed against',
  ),
  'parsed_user_info?': type(
    type({
      'email_address?': 'string',
      'first_name?': 'string',
      'last_name?': 'string',
      'user_id?': 'string',
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('The user information parsed from the IdP response'),
  'logs?': type(
    type({
      level: 'string',
      'code?': 'string',
      'short_message?': 'string',
      message: 'string',
      '+': 'reject',
    }),
  )
    .array()
    .describe('Log entries captured during the test run'),
  'saml?': type(
    type({
      'saml_request?': 'string',
      'saml_response?': 'string',
      'relay_state?': 'string',
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('SAML-specific metadata, present for SAML connections'),
  'oauth?': type(
    type({
      'id_token?': 'string',
      'access_token?': 'string',
      'user_info?': 'string',
      '+': 'reject',
    }),
  )
    .or('null')
    .describe('OAuth-specific metadata, present for OIDC connections'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp in milliseconds when the test run was created'),
  '+': 'reject',
}).configure({ ref: 'EnterpriseConnectionTestRun' })

export type EnterpriseConnectionTestRun = typeof EnterpriseConnectionTestRunSchema.infer

export const EnterpriseConnectionTestRunsSchema = type({
  data: type(EnterpriseConnectionTestRunSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of test runs'),
  '+': 'reject',
}).configure({ ref: 'EnterpriseConnectionTestRuns' })

export type EnterpriseConnectionTestRuns = typeof EnterpriseConnectionTestRunsSchema.infer

export const EnterpriseConnectionTestRunResponseSchema = type({
  url: type('string').describe('A short-lived URL that can be used to initiate the test run flow'),
  '+': 'reject',
}).configure({ ref: 'EnterpriseConnectionTestRunResponse' })

export type EnterpriseConnectionTestRunResponse =
  typeof EnterpriseConnectionTestRunResponseSchema.infer

export const TestingTokenSchema = type({
  object: "'testing_token'",
  token: type('string').describe(
    'The actual token. This value is meant to be passed in the `__clerk_testing_token` query parameter with requests to the Frontend API.',
  ),
  expires_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Unix timestamp of the token's expiration time.\n"),
}).configure({ ref: 'TestingToken' })

export type TestingToken = typeof TestingTokenSchema.infer

export const WaitlistEntrySchema = type({
  object: "'waitlist_entry'",
  id: 'string',
  email_address: 'string.email',
  status: "'pending' | 'invited' | 'rejected' | 'completed'",
  'is_locked?': type('boolean').describe(
    'Indicates if the waitlist entry is locked. Locked entries are being processed in a batch action and are unavailable for other actions.\n',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of creation.\n'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last update.\n'),
  'invitation?': type(InvitationSchema).or('null'),
  '+': 'reject',
}).configure({ ref: 'WaitlistEntry' })

export type WaitlistEntry = typeof WaitlistEntrySchema.infer

export const PaginatedCommercePlanResponseSchema = type({
  data: type(CommercePlanSchema).array().describe('Array of commerce plans.'),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of commerce plans.'),
  '+': 'reject',
}).configure({ ref: 'PaginatedCommercePlanResponse' })

export type PaginatedCommercePlanResponse = typeof PaginatedCommercePlanResponseSchema.infer

export const PaginatedCommerceSubscriptionItemResponseSchema = type({
  data: type(CommerceSubscriptionItemSchema)
    .array()
    .describe('Array of commerce subscription items.'),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of commerce subscription items.'),
  '+': 'reject',
}).configure({ ref: 'PaginatedCommerceSubscriptionItemResponse' })

export type PaginatedCommerceSubscriptionItemResponse =
  typeof PaginatedCommerceSubscriptionItemResponseSchema.infer

export const ExtendFreeTrialRequestSchema = type({
  extend_to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'RFC3339 timestamp to extend the free trial to.\nMust be in the future and not more than 365 days from now.',
  ),
  '+': 'reject',
}).configure({ ref: 'ExtendFreeTrialRequest' })

export type ExtendFreeTrialRequest = typeof ExtendFreeTrialRequestSchema.infer

export const PriceTransitionRequestSchema = type({
  from_price_id: type('string').describe('The current price ID of the subscription item.'),
  to_price_id: type('string').describe('The target price ID to transition to.'),
  '+': 'reject',
}).configure({ ref: 'PriceTransitionRequest' })

export type PriceTransitionRequest = typeof PriceTransitionRequestSchema.infer

export const BillingPriceResponseSchema = type({
  object: type("'commerce_price'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the price.'),
  plan_id: type('string').describe('Unique identifier for the associated plan.'),
  instance_id: type('string').describe('Unique identifier for the instance.'),
  currency: type('string').describe('The currency code (e.g., "USD").'),
  currency_symbol: type('string').describe('The currency symbol (e.g., "$").'),
  amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The amount in cents for the price.'),
  annual_monthly_amount: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The monthly amount in cents when billed annually.'),
  fee: type(CommerceMoneyResponseSchema).or('null'),
  annual_monthly_fee: type(CommerceMoneyResponseSchema).or('null'),
  'description?': type('string | null').describe('The description of the price.'),
  is_default: type('boolean').describe('Whether this price is the default price for its plan.'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) of creation.'),
  supported_billing_periods: type("'month' | 'annual' | 'both'").describe(
    'Which billing periods this price supports.',
  ),
  '+': 'reject',
}).configure({ ref: 'BillingPriceResponse' })

export type BillingPriceResponse = typeof BillingPriceResponseSchema.infer

export const CommercePriceTransitionDetailsSchema = type({
  previous_plan: CommercePlanSchema,
  previous_price: BillingPriceResponseSchema,
  effective_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (milliseconds) when the new price takes effect.'),
  effective_mode: type("'immediate' | 'end_of_period'").describe(
    'When the new price takes effect.',
  ),
  'next_billing_date?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp (milliseconds) for the next billing date.'),
  charged_immediately: type('boolean').describe('Whether an immediate charge was made.'),
  'immediate_charge?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe('Amount charged immediately, if any.'),
  previous_subscription_item_status: type("'canceled' | 'ended' | 'abandoned'").describe(
    'The status of the previous subscription item after transition.',
  ),
  previous_subscription_item_id: type('string').describe(
    'The ID of the previous subscription item.',
  ),
  '+': 'reject',
}).configure({ ref: 'CommercePriceTransitionDetails' })

export type CommercePriceTransitionDetails = typeof CommercePriceTransitionDetailsSchema.infer

export const CommercePriceTransitionResponseSchema = type({
  object: type("'commerce_price_transition'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  subscription_item: CommerceSubscriptionItemSchema,
  transition: CommercePriceTransitionDetailsSchema,
  '+': 'reject',
}).configure({ ref: 'CommercePriceTransitionResponse' })

export type CommercePriceTransitionResponse = typeof CommercePriceTransitionResponseSchema.infer

export const ApplyCommerceDiscountRequestSchema = type({
  discount_id: type('string').describe('The ID of the discount to apply to the subscription item.'),
  '+': 'reject',
}).configure({ ref: 'ApplyCommerceDiscountRequest' })

export type ApplyCommerceDiscountRequest = typeof ApplyCommerceDiscountRequestSchema.infer

export const CommerceDiscountRedemptionResponseSchema = type({
  object: type("'commerce_discount_redemption'").describe(
    "String representing the object's type. Objects of the same type share the same value.",
  ),
  id: type('string').describe('Unique identifier for the discount redemption.'),
  subscription_item_id: type('string').describe(
    'Unique identifier for the subscription item the discount was applied to.',
  ),
  discount_id: type('string').describe('Unique identifier for the discount that was applied.'),
  'name?': type('string').describe('The display name of the discount.'),
  source: type("'promotion' | 'manual' | 'promo_code'").describe(
    'How the discount was applied to the subscription item.',
  ),
  'promo_code?': type('string').describe(
    'The promo code used to redeem the discount, when applicable.',
  ),
  'effect?': type("'percentage' | 'fixed_amount'").describe('The snapshotted discount effect.'),
  'percent_off?': type('number | null').describe('Percent off when the effect is percentage.'),
  'amount_off?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe('Fixed amount off when the effect is fixed_amount.'),
  'amount?': type(CommerceMoneyResponseSchema)
    .or('null')
    .describe(
      "How much this discount takes off the subscription item's next renewal charge.\nPresent for either effect when next-payment data is available.",
    ),
  cycles_remaining: type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
  ).describe(
    'Remaining billing cycles the discount applies to. Null means the discount lasts forever.',
  ),
  cycles_applied: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of billing cycles the discount has already been applied to.',
  ),
  'status?': type("'active' | 'exhausted' | 'removed'").describe(
    'Current status of the discount redemption.',
  ),
  redeemed_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp (in milliseconds) when the discount was redeemed.'),
  redeemed_by: type('string | null').describe(
    'Identifier of the actor that redeemed the discount, when available.',
  ),
  '+': 'reject',
}).configure({ ref: 'CommerceDiscountRedemptionResponse' })

export type CommerceDiscountRedemptionResponse =
  typeof CommerceDiscountRedemptionResponseSchema.infer

export const PermissionsSchema = type({
  data: type(PermissionSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of permissions\n'),
  '+': 'reject',
}).configure({ ref: 'Permissions' })

export type Permissions = typeof PermissionsSchema.infer

export const RoleSetItemSchema = type({
  object: "'role_set_item'",
  id: type('string').describe('The unique identifier of the role'),
  name: type('string').describe('The name of the role'),
  key: type('string').describe('The key of the role (e.g., "org:admin", "org:member")'),
  description: type('string | null').describe('Optional description of the role'),
  'members_count?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('The number of members assigned to this role within the role set'),
  'has_members?': type('boolean | null').describe(
    'Whether this role has any members assigned within the role set',
  ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of role creation'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last role update'),
  '+': 'reject',
})
  .describe('A role within a role set')
  .configure({ ref: 'RoleSetItem' })

export type RoleSetItem = typeof RoleSetItemSchema.infer

export const RoleSetMigrationSchema = type({
  object: "'role_set_migration'",
  id: type('string').describe('The unique identifier of the migration'),
  'organization_id?': type('string | null').describe(
    'The organization ID if the migration is scoped to a specific organization',
  ),
  instance_id: type('string').describe('The instance ID this migration belongs to'),
  source_role_set_id: type('string').describe('The ID of the source role set being migrated from'),
  'dest_role_set_id?': type('string | null').describe(
    'The ID of the destination role set being migrated to',
  ),
  trigger_type: type('string').describe(
    'What triggered this migration (e.g., "role_set_deletion", "role_removal")',
  ),
  status: type('string').describe(
    'Current status of the migration (e.g., "enqueued", "in_progress", "completed")',
  ),
  migrated_members: type('number.integer').describe(
    'Number of members that have been migrated so far',
  ),
  'mappings?': type(type({ '[string]': 'string' }))
    .or('null')
    .describe('Role key mappings from source to destination roles'),
  'started_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp when the migration started'),
  'completed_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Unix timestamp when the migration completed'),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of migration creation'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last migration update'),
  '+': 'reject',
})
  .describe('Information about an ongoing role set migration')
  .configure({ ref: 'RoleSetMigration' })

export type RoleSetMigration = typeof RoleSetMigrationSchema.infer

export const RoleSetSchema = type({
  object: "'role_set'",
  id: type('string').describe('The unique identifier of the role set'),
  name: type('string').describe('The name of the role set'),
  key: type('string').describe('A unique key for the role set (e.g., "role_set:default")'),
  description: type('string | null').describe('Optional description of the role set'),
  roles: type(RoleSetItemSchema).array().describe('The list of roles in this role set'),
  'default_role?': type(RoleSetItemSchema)
    .or('null')
    .describe('The default role assigned to new organization members'),
  'creator_role?': type(RoleSetItemSchema)
    .or('null')
    .describe('The role assigned to the creator of an organization'),
  type: type("'initial' | 'custom'").describe('The type of the role set ("initial" or "custom")'),
  'role_set_migration?': type(RoleSetMigrationSchema)
    .or('null')
    .describe(
      'Active migration information, only present when status is "enqueued" or "in_progress"',
    ),
  created_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of role set creation'),
  updated_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of last role set update'),
  '+': 'reject',
})
  .describe('A role set defines a collection of roles that can be assigned to organization members')
  .configure({ ref: 'RoleSet' })

export type RoleSet = typeof RoleSetSchema.infer

export const RoleSetsSchema = type({
  data: type(RoleSetSchema).array(),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of role sets'),
  '+': 'reject',
}).configure({ ref: 'RoleSets' })

export type RoleSets = typeof RoleSetsSchema.infer

export const LogApplicationContextSchema = type({
  'id?': type('string | null').describe('The application ID.'),
  'name?': type('string | null').describe('The application name.'),
})
  .describe('Application context information.')
  .configure({ ref: 'LogApplicationContext' })

export type LogApplicationContext = typeof LogApplicationContextSchema.infer

export const LogDomainContextSchema = type({
  'id?': type('string | null').describe('The domain ID.'),
  'name?': type('string | null').describe('The domain name.'),
})
  .describe('Domain context information.')
  .configure({ ref: 'LogDomainContext' })

export type LogDomainContext = typeof LogDomainContextSchema.infer

export const LogEnvironmentContextSchema = type({
  'type?': type('string | null').describe(
    'The environment type (e.g., "development", "production").',
  ),
  'application?': LogApplicationContextSchema,
  'domain?': LogDomainContextSchema,
  'primary_domain?': LogDomainContextSchema,
})
  .describe('Environment context for the log event.')
  .configure({ ref: 'LogEnvironmentContext' })

export type LogEnvironmentContext = typeof LogEnvironmentContextSchema.infer

export const LogBrowserContextSchema = type({
  'name?': type('string | null').describe('The browser name.'),
  'version?': type('string | null').describe('The browser version.'),
})
  .describe('Browser information.')
  .configure({ ref: 'LogBrowserContext' })

export type LogBrowserContext = typeof LogBrowserContextSchema.infer

export const LogLocationContextSchema = type({
  'city?': type('string | null').describe('The city name.'),
  'country?': type('string | null').describe('The country, as recorded for the event.'),
  'country_code?': type('string').describe(
    'The ISO 3166-1 alpha-2 code of `country`. Omitted when the\ncountry cannot be resolved to a known code.',
  ),
})
  .describe('Geographic location information.')
  .configure({ ref: 'LogLocationContext' })

export type LogLocationContext = typeof LogLocationContextSchema.infer

export const LogDeviceContextSchema = type({
  'ip_address?': type('string | null').describe('The IP address of the client.'),
  'user_agent?': type('string | null').describe('The user agent string of the client.'),
  'browser?': LogBrowserContextSchema,
  'device_type?': type('string | null').describe(
    'The type of device (e.g., "desktop", "mobile", "tablet").',
  ),
  'is_mobile?': type('boolean | null').describe('Whether the device is a mobile device.'),
  'location?': LogLocationContextSchema,
  'clerk_js_version?': type('string | null').describe(
    'The version of Clerk.js used by the client.',
  ),
  'is_native?': type('boolean | null').describe('Whether the client is a native application.'),
})
  .describe('Device information for the log event.')
  .configure({ ref: 'LogDeviceContext' })

export type LogDeviceContext = typeof LogDeviceContextSchema.infer

export const LogContextSchema = type({
  'environment?': LogEnvironmentContextSchema,
  'device?': type(LogDeviceContextSchema).or('null'),
})
  .describe('Context information about the environment and device where the event occurred.')
  .configure({ ref: 'LogContext' })

export type LogContext = typeof LogContextSchema.infer

export const LogSchema = type({
  object: type('string').describe('String representing the object\'s type. Always "log".'),
  id: type('string.uuid').describe('Unique identifier for the log event.'),
  event_time: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp when the event occurred (Unix timestamp in milliseconds).'),
  actor: type('string').describe(
    'The ID of whoever triggered the event. `actor_type` says what kind\nof principal it is: an end user, a Clerk Dashboard user, an\ninstance key, an API key, an integration, or Clerk itself. In an\nimpersonated session, it is the impersonated user and\n`impersonator` holds whoever started the impersonation.',
  ),
  'actor_type?': type('string').describe(
    'The kind of principal the `actor` identifies, classified when the\nevent was recorded: `user` (an end user of your application),\n`dashboard_user` (a member of your Clerk Dashboard workspace),\n`instance_key`, `api_key`, `integration`, or `clerk_system`.',
  ),
  'impersonator?': type(
    type({ 'user_id?': type('string | null').describe('The user ID of the impersonator.') }),
  )
    .or('null')
    .describe('The impersonator that performed the action.'),
  subject: type('string').describe(
    "The ID of the resource the event is about, such as a user or an\norganization. A change to a child record, such as an email address\nor a membership, uses the ID of its parent user or organization.\nEvents that affect several resources use their lowest common\nparent, and side effects use the primary resource's subject. The\ninstance ID is used when nothing more specific applies.\nEvents in the same flow can have different subjects; use\n`group_id` to follow a flow.",
  ),
  type: type('string').describe('The type of the log event.'),
  'client_id?': type('string | null').describe(
    'The client ID of the request. Set on FAPI requests, unset on BAPI requests.',
  ),
  source: type('string | null').describe('The source service that generated the event.'),
  'session_id?': type('string | null').describe(
    'The ID of the session the event occurred in, if any.',
  ),
  trace_id: type('string').describe('Trace ID for distributed tracing (32 hex characters).'),
  span_id: type('string').describe('Span ID for distributed tracing (16 hex characters).'),
  'parent_span_id?': type('string | null').describe('Parent span ID for hierarchical tracing.'),
  event_context: LogContextSchema,
  'group_id?': type('string | null').describe(
    'The ID of the event group (a flow such as a sign-in) the event\nbelongs to, e.g. a sign-in ID. Null for an event outside any group.',
  ),
  'group_type?': type('string | null').describe(
    'The kind of event group the event belongs to, e.g. `sign_in`. Null for an event outside any group.',
  ),
  'group_started_at?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "When the event's group started (Unix timestamp in milliseconds). Null for an event outside any group.",
    ),
  'payload?': type('unknown').describe(
    "Present only when the request selected payload fields via\n`payload_fields`. Partial by construction: contains just the\nrequested fields, keyed by their dot-paths, with fields absent\nfrom this event's payload omitted (an empty object when the\nevent carries none of them). Use the single-event endpoint for\nthe full payload.",
  ),
})
  .describe('A log entry representing a recorded event.')
  .configure({ ref: 'Log' })

export type Log = typeof LogSchema.infer

export const LogGroupSchema = type({
  object: type("'log_group'").describe(
    'String representing the object\'s type. Always "log_group".',
  ),
  group_id: type('string').describe("The group's ID, e.g. a sign-in ID."),
  group_type: type('string').describe('The kind of flow the group collects, e.g. `sign_in`.'),
  started_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'When the flow started (Unix timestamp in milliseconds). The list sorts groups by it.',
    ),
  event_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of events in the group.'),
  'matched_event_count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      "How many of the group's events matched the request's event filters. Present only when event filters were applied.",
    ),
  status: type('string | null').describe(
    'How the flow ended: `completed`, `failed`, or `abandoned` when\nnothing concluded it before its abandon deadline passed (a\nsign-in or sign-up nobody finished). Null while the flow is still\ngoing.',
  ),
  status_label: type('string | null').describe(
    'A display label for `status`. Null when `status` is.',
  ),
  subject: type('string').describe(
    "Who the flow is about: the user ID of the latest event in the\ngroup whose subject is a user, or, when the flow never\nidentified a user, the first event's subject (usually the\ninstance ID). Unlike `first_event.subject`, it names the user\neven when the flow started before the user was known.",
  ),
  first_event: type(LogSchema)
    .or('null')
    .describe(
      "The group's first log, even when event filters left it out of\n`events`, for showing how the flow started (subject, IP,\nlocation).",
    ),
  events: type(LogSchema)
    .array()
    .describe(
      "The group's first events, oldest first. Only events matching the request's event filters when any were applied.",
    ),
  has_more_events: type('boolean').describe(
    'Whether the group has more events than `events` holds. Load them from the group events endpoint.',
  ),
  events_cursor: type('string | null').describe(
    'When `has_more_events` is true, the `starting_after` to pass to the group events endpoint to load the rest. Null otherwise.',
  ),
})
  .describe(
    'An event group in the grouped log list: the events of one flow, such\nas a sign-in, shown as a single item.',
  )
  .configure({ ref: 'LogGroup' })

export type LogGroup = typeof LogGroupSchema.infer

export const LogSchemaFieldSchema = type({
  path: type('string').describe(
    "The field's dot-path (nested fields use dots, e.g.\n`captcha_attempt_payload.provider`) — the exact string\n`payload_filter` and `payload_fields` accept.",
  ),
  type: type("'string' | 'boolean' | 'integer' | 'number'").describe("The field's data type."),
  optional: type('boolean').describe(
    'Whether the field is optional in the payload. Note that even\nnon-optional fields can be absent from a stored event when they\nheld their zero value at record time.',
  ),
  'enum?': type('string[]').describe(
    'The accepted values, present for enum-backed fields (which have\ntype `string`).',
  ),
})
  .describe('One payload field, addressed by dot-path.')
  .configure({ ref: 'LogSchemaField' })

export type LogSchemaField = typeof LogSchemaFieldSchema.infer

export const LogSchemaSchema = type({
  object: type('string').describe('String representing the object\'s type. Always "log_schema".'),
  event_type: type('string').describe(
    'The event type this schema describes: a concrete type\n(`sign_in.completed`) or a trailing-`*` wildcard (`sign_in.*`).\nA bare family name in the request (`sign_in`) is normalized to\nits wildcard form here.',
  ),
  'description?': type('string').describe(
    'Human-readable description of the event type. Present only for\nconcrete types.',
  ),
  'severity?': type('string').describe(
    'Severity of the event type (e.g. `info`, `success`,\n`warning_external`). Present only for concrete types.',
  ),
  'docs_group?': type('string').describe(
    'The documentation group the event type belongs to. Present only\nfor concrete types.',
  ),
  'matched_event_types?': type('string[]').describe(
    'The concrete event types a wildcard expanded to. Present only\nfor wildcard lookups, whose `fields` are the intersection across\nthese types.',
  ),
  fields: type(LogSchemaFieldSchema).array(),
})
  .describe(
    'The payload schema of a log event type: the fields its payload\ncarries, addressed by the dot-paths that `payload_filter` and\n`payload_fields` accept. Field entries use JSON Schema vocabulary\n(`type` is the data type, `enum` the accepted values); the event\ntype identifier lives in `event_type`.',
  )
  .configure({ ref: 'LogSchema' })

export type LogSchema = typeof LogSchemaSchema.infer

export const LogSchemaListSchema = type({
  object: type('string').describe('String representing the object\'s type. Always "list".'),
  data: type(LogSchemaSchema)
    .array()
    .describe(
      'One schema per concrete event type, each the same as the\nresponse to a lookup by that type.',
    ),
  total_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Total number of event type schemas in the list.'),
})
  .describe(
    'The schema of every log event type the instance can see, sorted by\n`event_type`. Not paginated.',
  )
  .configure({ ref: 'LogSchemaList' })

export type LogSchemaList = typeof LogSchemaListSchema.infer

export const LogWithPayloadSchema = type(LogSchema)
  .and(type({ payload: type('unknown').describe('Additional event-specific data.') }))
  .describe(
    'A log entry with the full event payload. Returned by the\nsingle-event endpoint. List responses use Log, whose payload is\nabsent unless specific fields were requested via `payload_fields`.',
  )
  .configure({ ref: 'LogWithPayload' })

export type LogWithPayload = typeof LogWithPayloadSchema.infer

export const PaginatedParamsSchema = resolver(
  type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
    /^(?:true|1|yes|on|y|enabled)$/i.test(data),
  ),
)
export const LimitParameterParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 1 & number.integer <= 500'),
)
export const OffsetParameterParamsSchema = resolver(
  type('string')
    .pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    })
    .to('number.integer >= 0'),
)

export const BearerAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'Secret key, obtained under "API Keys" in the Clerk Dashboard.',
  bearerFormat: 'sk_<environment>_<secret value>',
}

export const WellKnownJWKSResponse = {
  description: 'Get the JSON Web Key Set',
  content: { 'application/json': { schema: resolver(JWKSSchema) } },
}
export const ClientListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(type(ClientSchema).array()) } },
}
export const ClerkErrorsResponse = {
  description: 'Request was not successful',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const AuthenticationInvalidResponse = {
  description: 'Authentication invalid',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const DeprecatedEndpointResponse = {
  description: 'The endpoint is considered deprecated and is pending removal.',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UnprocessableEntityResponse = {
  description: 'Invalid request parameters',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const ClientResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ClientSchema) } },
}
export const ResourceNotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const Client2Response = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(Client2Schema) } },
}
export const EmailAddressResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(EmailAddressSchema) } },
}
export const AuthorizationInvalidResponse = {
  description: 'Authorization invalid',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const DeletedObjectResponse = {
  description: 'Deleted Object',
  content: { 'application/json': { schema: resolver(DeletedObjectSchema) } },
}
export const VerificationResponseResponse = {
  description:
    'The verification. After prepare_verification it is pending (unverified);\nafter attempt_verification its status reflects the attempt outcome.',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'object?': type('string').describe('The type of the verification object.'),
          'id?': type('string').describe(
            'The ID of the verification. Pass this to attempt_verification.',
          ),
          'status?': type('string').describe(
            'The status of the verification (unverified, verified, expired, or failed).',
          ),
          'strategy?': type('string').describe(
            'The verification strategy (email_code or phone_code).',
          ),
          'attempts?': type('number.integer | null').describe(
            'The number of attempts made against this verification.',
          ),
          'expire_at?': type(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          )
            .or('null')
            .describe('Unix timestamp (milliseconds) at which the code expires.'),
          'channel?': type('string | null').describe(
            'The channel the code was sent over (phone numbers only).',
          ),
          '+': 'reject',
        }),
      ),
    },
  },
}
export const PhoneNumberResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PhoneNumberSchema) } },
}
export const SessionListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(type(SessionSchema).array()) } },
}
export const SessionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SessionSchema) } },
}
export const PaymentRequiredResponse = {
  description: 'Payment required',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const SessionRefreshResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SessionRefreshSchema) } },
}
export const ReverificationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ReverificationSchema) } },
}
export const TemplateListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(type(TemplateSchema).array()) } },
}
export const TemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TemplateSchema) } },
}
export const LockedResponse = {
  description: 'Locked',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const TooManyRequestsResponse = {
  description: 'Too many requests',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UserListOrCursorPageResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(type(type(UserSchema).array()).or(UserCursorPageSchema)),
    },
  },
}
export const FeatureNotEnabledResponse = {
  description: 'Feature not enabled',
  content: { 'application/json': { schema: resolver(ClerkErrorsSchema) } },
}
export const UserResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(UserSchema) } },
}
export const UserCountResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TotalCountSchema) } },
}
export const UserListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(type(UserSchema).array()) } },
}
export const CommerceSubscriptionResponse = {
  description: 'A commerce subscription.',
  content: { 'application/json': { schema: resolver(CommerceSubscriptionSchema) } },
}
export const CommerceCreditBalanceResponse = {
  description: "A payer's credit balance.",
  content: { 'application/json': { schema: resolver(CommerceCreditBalanceResponseSchema) } },
}
export const CommerceCreditLedgerResponse = {
  description: 'A credit ledger entry.',
  content: { 'application/json': { schema: resolver(CommerceCreditLedgerResponseSchema) } },
}
export const OAuthAccessTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OAuthAccessTokenSchema) } },
}
export const OrganizationMembershipsResponse = {
  description: 'A list of organization memberships',
  content: { 'application/json': { schema: resolver(OrganizationMembershipsSchema) } },
}
export const OrganizationInvitationsWithPublicOrganizationDataResponse = {
  description: 'A list of organization invitations with public organization data',
  content: {
    'application/json': {
      schema: resolver(OrganizationInvitationsWithPublicOrganizationDataSchema),
    },
  },
}
export const TrustedDeviceListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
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
      ),
    },
  },
}
export const TrustedDeviceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(TrustedDeviceSchema) } },
}
export const InvitationListResponse = {
  description: 'List of invitations',
  content: { 'application/json': { schema: resolver(type(InvitationSchema).array()) } },
}
export const InvitationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InvitationSchema) } },
}
export const InvitationRevokedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        type(InvitationSchema).and(type({ 'revoked?': 'true', 'status?': "'revoked'" })),
      ),
    },
  },
}
export const AllowlistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(type(AllowlistIdentifierSchema).array()) } },
}
export const AllowlistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(AllowlistIdentifierSchema) } },
}
export const BlocklistIdentifierListResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(BlocklistIdentifiersSchema) } },
}
export const BlocklistIdentifierResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(BlocklistIdentifierSchema) } },
}
export const InstanceSettingsResponse = {
  description: 'InstanceSettings Server API',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'object?': type("'instance_settings'").describe(
            "String representing the object's type. Objects of the same type share the same value.",
          ),
          'id?': 'string',
          'restricted_to_allowlist?': 'boolean',
          'from_email_address?': 'string',
          'progressive_sign_up?': 'boolean',
          'enhanced_email_deliverability?': type('boolean').describe(
            "Deprecated. This setting is retired and no longer affects email delivery; all email is sent through the instance's configured email sending domain. The field is preserved for API compatibility only and will be removed in a future version.\n",
          ),
        }),
      ),
    },
  },
}
export const ActorTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(ActorTokenSchema) } },
}
export const DomainsResponse = {
  description: 'A list of domains',
  content: { 'application/json': { schema: resolver(DomainsSchema) } },
}
export const DomainResponse = {
  description: 'A domain',
  content: { 'application/json': { schema: resolver(DomainSchema) } },
}
export const InstanceResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceSchema) } },
}
export const InstanceRestrictionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceRestrictionsSchema) } },
}
export const InstanceProtectResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceProtectSchema) } },
}
export const InstanceCommunicationResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(InstanceCommunicationSchema) } },
}
export const InstanceOAuthApplicationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OAuthApplicationSettingsSchema) } },
}
export const OrganizationSettingsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OrganizationSettingsSchema) } },
}
export const SvixURLResponse = {
  description: 'Response that contains a temporary Svix URL to access management dashboard',
  content: { 'application/json': { schema: resolver(SvixURLSchema) } },
}
export const JWTTemplateListResponse = {
  description: 'List of JWT templates',
  content: { 'application/json': { schema: resolver(type(JWTTemplateSchema).array()) } },
}
export const JWTTemplateResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(JWTTemplateSchema) } },
}
export const MachineListResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        type({
          data: type(MachineSchema).array(),
          total_count: type('number.integer').describe('Total number of machines'),
        }),
      ),
    },
  },
}
export const MachineCreatedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        type(MachineSchema).and(
          type({
            secret_key: type('string').describe(
              'The secret key for the machine, only returned upon creation.',
            ),
          }),
        ),
      ),
    },
  },
}
export const MachineResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(MachineSchema) } },
}
export const MachineDeletedResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        type({
          object: type("'machine'").describe("String representing the object's type."),
          id: type('string').describe('The ID of the deleted machine'),
          deleted: type('true').describe('Whether the machine was successfully deleted'),
        }),
      ),
    },
  },
}
export const MachineSecretKeyResponse = {
  description: 'Success',
  content: {
    'application/json': {
      schema: resolver(
        type({
          object: type("'machine_secret_key'").describe("String representing the object's type."),
          secret: type('string').describe('The secret key for the machine.'),
        }),
      ),
    },
  },
}
export const MachineScopeResponse = {
  description: 'Machine scope created successfully for a machine',
  content: { 'application/json': { schema: resolver(MachineScopeSchema) } },
}
export const MachineScopeDeletedResponse = {
  description: 'Machine scope deleted successfully for a machine',
  content: {
    'application/json': {
      schema: resolver(
        type({
          object: type("'machine_scope'").describe("String representing the object's type."),
          from_machine_id: type('string').describe(
            'The ID of the machine that had access to the target machine',
          ),
          to_machine_id: type('string').describe('The ID of the machine that was being accessed'),
          deleted: type('true').describe('Whether the machine scope was successfully deleted'),
        }),
      ),
    },
  },
}
export const OrganizationsResponse = {
  description: 'A list of organizations',
  content: { 'application/json': { schema: resolver(OrganizationsSchema) } },
}
export const OrganizationResponse = {
  description: 'An organization',
  content: { 'application/json': { schema: resolver(OrganizationSchema) } },
}
export const OrganizationWithLogoResponse = {
  description: 'An organization with a logo URL.',
  content: { 'application/json': { schema: resolver(OrganizationWithLogoSchema) } },
}
export const OrganizationInvitationsResponse = {
  description: 'A list of organization invitations',
  content: { 'application/json': { schema: resolver(OrganizationInvitationsSchema) } },
}
export const OrganizationInvitationResponse = {
  description: 'An organization invitation',
  content: { 'application/json': { schema: resolver(OrganizationInvitationSchema) } },
}
export const RolesResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RolesSchema) } },
}
export const RoleResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSchema) } },
}
export const OrganizationMembershipResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(OrganizationMembershipSchema) } },
}
export const OrganizationDomainsResponse = {
  description: 'A list of organization domains',
  content: { 'application/json': { schema: resolver(OrganizationDomainsSchema) } },
}
export const OrganizationDomainResponse = {
  description: 'An organization domain',
  content: { 'application/json': { schema: resolver(OrganizationDomainSchema) } },
}
export const ProxyCheckResponse = {
  description: "Health check information about a domain's proxy configuration validation attempt.",
  content: { 'application/json': { schema: resolver(ProxyCheckSchema) } },
}
export const RedirectURLListResponse = {
  description: 'List of Redirect URLs',
  content: { 'application/json': { schema: resolver(type(RedirectURLSchema).array()) } },
}
export const RedirectURLResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RedirectURLSchema) } },
}
export const SignInTokenResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SignInTokenSchema) } },
}
export const SignUpResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(SignUpSchema) } },
}
export const OAuthApplicationsResponse = {
  description: 'A list of OAuth applications',
  content: { 'application/json': { schema: resolver(OAuthApplicationsSchema) } },
}
export const OAuthApplicationWithSecretResponse = {
  description: 'An OAuth application with client secret',
  content: { 'application/json': { schema: resolver(OAuthApplicationWithSecretSchema) } },
}
export const OAuthApplicationResponse = {
  description: 'An OAuth application',
  content: { 'application/json': { schema: resolver(OAuthApplicationSchema) } },
}
export const SAMLConnectionsResponse = {
  description: 'A list of SAML Connections',
  content: { 'application/json': { schema: resolver(SAMLConnectionsSchema) } },
}
export const SAMLConnectionResponse = {
  description: 'A SAML Connection',
  content: { 'application/json': { schema: resolver(SAMLConnectionSchema) } },
}
export const EnterpriseConnectionsResponse = {
  description: 'A list of enterprise connections',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionsSchema) } },
}
export const EnterpriseConnectionResponse = {
  description: 'An enterprise connection',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionSchema) } },
}
export const EnterpriseConnectionTestRunsResponse = {
  description: 'A list of enterprise connection test runs',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionTestRunsSchema) } },
}
export const EnterpriseConnectionTestRunResponse = {
  description: 'A URL to initiate an enterprise connection test run',
  content: { 'application/json': { schema: resolver(EnterpriseConnectionTestRunResponseSchema) } },
}
export const TestingTokenResponse = {
  description: 'A Testing Token',
  content: { 'application/json': { schema: resolver(TestingTokenSchema) } },
}
export const WaitlistEntriesResponse = {
  description: 'List of waitlist entries',
  content: {
    'application/json': {
      schema: resolver(
        type({
          data: type(WaitlistEntrySchema).array(),
          total_count: type('number.integer').describe('Total number of waitlist entries'),
        }),
      ),
    },
  },
}
export const WaitlistEntryResponse = {
  description: 'A Waitlist Entry',
  content: { 'application/json': { schema: resolver(WaitlistEntrySchema) } },
}
export const CommercePlanListResponse = {
  description: 'A list of commerce plans.',
  content: { 'application/json': { schema: resolver(PaginatedCommercePlanResponseSchema) } },
}
export const CommerceSubscriptionItemListResponse = {
  description: 'A list of commerce subscription items.',
  content: {
    'application/json': { schema: resolver(PaginatedCommerceSubscriptionItemResponseSchema) },
  },
}
export const CommerceSubscriptionItemResponse = {
  description: 'A commerce subscription item.',
  content: { 'application/json': { schema: resolver(CommerceSubscriptionItemSchema) } },
}
export const CommercePriceTransitionResponse = {
  description: 'A commerce price transition.',
  content: { 'application/json': { schema: resolver(CommercePriceTransitionResponseSchema) } },
}
export const CommerceDiscountRedemptionResponse = {
  description: 'A commerce discount redemption.',
  content: { 'application/json': { schema: resolver(CommerceDiscountRedemptionResponseSchema) } },
}
export const PermissionsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PermissionsSchema) } },
}
export const PermissionResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(PermissionSchema) } },
}
export const RoleSetsResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSetsSchema) } },
}
export const RoleSetResponse = {
  description: 'Success',
  content: { 'application/json': { schema: resolver(RoleSetSchema) } },
}
export const LogListResponse = {
  description: 'A list of log entries with cursor-based pagination.',
  content: {
    'application/json': {
      schema: resolver(
        type({
          data: type(
            type(type(LogSchema).and({ object: "'log'" })).or(
              type(LogGroupSchema).and({ object: "'log_group'" }),
            ),
          )
            .array()
            .describe(
              'The log entries. In the grouped view (the default), each\nitem is either an event group or a log entry outside any\ngroup, told apart by `object`. With `view=flat`, every item\nis a log entry.',
            ),
          'cursor?': type({
            'starting_after?': type('string | null').describe(
              'Cursor to fetch the next page of results.',
            ),
            'ending_before?': type('string | null').describe(
              'Cursor to fetch the previous page of results.',
            ),
            'has_next_page?': type('boolean').describe(
              'Deprecated: use next_page_status instead. If true, more results may be fetched using the starting_after cursor. True when next_page_status is "true", or when it is "unknown" and the page returned data.',
            ),
            'next_page_status?': type("'true' | 'false' | 'unknown'").describe(
              'Pagination status. "true" means more results exist, "false" means no more results, "unknown" means the query was time-windowed and more results may exist beyond the window.',
            ),
            'retention_limit_reached?': type('boolean').describe(
              'When true, next_page_status is "false" because event_time_after was clamped to the plan\'s retention floor. Extending event_time_after further back will not yield additional results.',
            ),
            'retention_days?': type('number.integer').describe(
              "The plan's log retention window, in days. Events older than this are not kept and cannot be returned at any page size.",
            ),
            'retention_floor?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'The oldest timestamp this plan can return, in Unix milliseconds: `retention_days` before the time the request was served. `searched_from` is never earlier than this, whatever `event_time_after` asked for.\n\nCompare your own `event_time_after` against it to tell whether part of the range you asked for is unavailable.',
              ),
            'searched_from?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Lower bound of the time range this page was actually read from, in Unix milliseconds.\n\nA request is not served by scanning the whole range you ask for. The endpoint picks a sub-window of it per request and pages through your range one sub-window at a time, which is why `next_page_status` can be `"unknown"` on a page that looks short. `searched_from` and `searched_to` are that sub-window, so you can tell where in your requested range a page sits without decoding the cursor.\n\nNever earlier than `event_time_after`, or than the plan\'s retention floor when that is later.',
              ),
            'searched_to?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              )
              .describe(
                'Upper bound of the time range this page was actually read from, in Unix milliseconds. See `searched_from`.\n\nOn a first page with no `event_time_before`, this sits a few minutes ahead of the current time on purpose: events can arrive with timestamps marginally ahead of the service clock, and this is the bound the query ran with.',
              ),
          }).describe('Cursor information for pagination.'),
        }),
      ),
    },
  },
}
export const LogSchemaResponse = {
  description: 'The payload schema of a log event type.',
  content: { 'application/json': { schema: resolver(LogSchemaSchema) } },
}
export const LogTypeListResponse = {
  description: 'Every log event type the instance can see, with its payload schema.',
  content: { 'application/json': { schema: resolver(LogSchemaListSchema) } },
}
export const LogReadResponse = {
  description: 'A single log entry with full payload.',
  content: { 'application/json': { schema: resolver(LogWithPayloadSchema) } },
}
