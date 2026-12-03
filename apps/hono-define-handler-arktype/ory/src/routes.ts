import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NullTime2Schema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type NullTime2 = typeof NullTime2Schema.infer

export const IdentityCredentialsLookupSecretCodeSchema = type({
  'code?': type('string').describe('A recovery code'),
  'used_at?': NullTime2Schema,
}).describe('Recovery codes can be used once and are invalidated after use.')

export type IdentityCredentialsLookupSecretCode =
  typeof IdentityCredentialsLookupSecretCodeSchema.infer

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = type({
  'codes?': type(IdentityCredentialsLookupSecretCodeSchema)
    .array()
    .describe('Codes is a list of "lookup secret" codes configured for the user.'),
}).describe('Create Identity and Import Lookup Secret Credentials Configuration')

export type AdminIdentityImportCredentialsLookupSecretConfig =
  typeof AdminIdentityImportCredentialsLookupSecretConfigSchema.infer

export const AdminIdentityImportCredentialsLookupSecretSchema = type({
  'config?': AdminIdentityImportCredentialsLookupSecretConfigSchema,
}).describe('Create Identity and Import Lookup Secret Credentials')

export type AdminIdentityImportCredentialsLookupSecret =
  typeof AdminIdentityImportCredentialsLookupSecretSchema.infer

export const AuthenticatorTransportSchema = type('string').describe(
  "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
)

export type AuthenticatorTransport = typeof AuthenticatorTransportSchema.infer

export const CodeChannelSchema = type('string')

export type CodeChannel = typeof CodeChannelSchema.infer

export const DefaultErrorSchema = type('unknown').describe(
  'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
)

export type DefaultError = typeof DefaultErrorSchema.infer

export const EnumeratedSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type Enumerated = typeof EnumeratedSchema.infer

export const DeviceAuthnAndroidRootOfTrustSchema = type({
  'device_locked?': 'boolean',
  'verified_boot_hash?': 'number.integer[]',
  'verified_boot_key?': 'number.integer[]',
  'verified_boot_state?': EnumeratedSchema,
})

export type DeviceAuthnAndroidRootOfTrust = typeof DeviceAuthnAndroidRootOfTrustSchema.infer

export const DeviceAuthnAndroidAuthorizationListSchema = type({
  'active_date_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'algorithm?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'application_id?': 'number.integer[]',
  'attestation_application_id?': 'number.integer[]',
  'attestation_id_brand?': 'number.integer[]',
  'attestation_id_device?': 'number.integer[]',
  'attestation_id_imei?': 'number.integer[]',
  'attestation_id_manufacturer?': 'number.integer[]',
  'attestation_id_meid?': 'number.integer[]',
  'attestation_id_model?': 'number.integer[]',
  'attestation_id_product?': 'number.integer[]',
  'attestation_id_serial?': 'number.integer[]',
  'auth_timeout?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'boot_patch_level?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'creation_date_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'digest?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'ec_curve?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'key_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'origin?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'origination_expire_date_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'os_patch_level?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'os_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'purpose?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'root_of_trust?': DeviceAuthnAndroidRootOfTrustSchema,
  'usage_expire_date_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'user_auth_type?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'vendor_patch_level?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
}).describe('Schema: https://source.android.com/docs/security/features/keystore/attestation#schema')

export type DeviceAuthnAndroidAuthorizationList =
  typeof DeviceAuthnAndroidAuthorizationListSchema.infer

export const DeviceAuthnAndroidKeyDescriptionSchema = type({
  'attestation_security_level?': EnumeratedSchema,
  'attestation_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'keymaster_security_level?': EnumeratedSchema,
  'keymaster_version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'software_enforced?': DeviceAuthnAndroidAuthorizationListSchema,
  'tee_enforced?': DeviceAuthnAndroidAuthorizationListSchema,
}).describe('Schema: https://source.android.com/docs/security/features/keystore/attestation#schema')

export type DeviceAuthnAndroidKeyDescription = typeof DeviceAuthnAndroidKeyDescriptionSchema.infer

export const DeviceAuthnIOSAttStmtSchema = type({
  'x5c?': type('number.integer[][]').describe(
    'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
  ),
}).describe(
  'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
)

export type DeviceAuthnIOSAttStmt = typeof DeviceAuthnIOSAttStmtSchema.infer

export const DeviceAuthnIOSAttestationSchema = type({
  'att_stmt?': DeviceAuthnIOSAttStmtSchema,
  'auth_data?': 'number.integer[]',
  'fmt?': 'string',
}).describe(
  'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
)

export type DeviceAuthnIOSAttestation = typeof DeviceAuthnIOSAttestationSchema.infer

export const DeviceAuthnAttestationSchema = type({
  'android?': DeviceAuthnAndroidKeyDescriptionSchema,
  'ios?': DeviceAuthnIOSAttestationSchema,
}).describe("Exactly one of `android` or `ios` is set, matching the key's device_type.")

export type DeviceAuthnAttestation = typeof DeviceAuthnAttestationSchema.infer

export const DeviceTypeSchema = type("'Android' | 'iOS'").describe(
  '"Android" and "iOS" use different attestation and signature encodings.',
)

export type DeviceType = typeof DeviceTypeSchema.infer

export const PINConfigSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the pin_secret was first issued.'),
  'failed_attempts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow((data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'))
    .describe(
      'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
    ),
  'pin_secret?': type('string').describe(
    'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
  ),
  'rotated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the pin_secret was last rotated. Omitted if the secret was never\nrotated.'),
}).describe(
  'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
)

export type PINConfig = typeof PINConfigSchema.infer

export const KeyStateSchema = type("'initial' | 'confirmed' | 'locked'").describe(
  'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
)

export type KeyState = typeof KeyStateSchema.infer

export const UserVerificationSchema = type("'pin' | 'platform' | 'none'").describe(
  '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
)

export type UserVerification = typeof UserVerificationSchema.infer

export const DeviceAuthnKeySchema = type({
  'attestation?': DeviceAuthnAttestationSchema,
  'client_key_id?': type('string').describe(
    "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the key was enrolled. Only used for troubleshooting and UI.'),
  'device_name?': type('string').describe(
    'A human-readable name for the device, helping the user tell this key\napart from others.',
  ),
  'device_type?': DeviceTypeSchema,
  'pin?': PINConfigSchema,
  'public_key?': type('string').describe(
    "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
  ),
  'relaxed_attestation_expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
  ),
  'state?': KeyStateSchema,
  'user_verification?': UserVerificationSchema,
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
    ),
}).describe(
  "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
)

export type DeviceAuthnKey = typeof DeviceAuthnKeySchema.infer

export const DurationSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
  .describe(
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  )

export type Duration = typeof DurationSchema.infer

export const IDSchema = type('bigint | number.integer')
  .or(/^-?\d+$/)
  .pipe((data) => BigInt(data))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export type ID = typeof IDSchema.infer

export const JSONRawMessageSchema = type({})

export type JSONRawMessage = typeof JSONRawMessageSchema.infer

export const NullBoolSchema = type('boolean | null')

export type NullBool = typeof NullBoolSchema.infer

export const NullIntSchema = type('number.integer | null')

export type NullInt = typeof NullIntSchema.infer

export const NullStringSchema = type('string | null')

export type NullString = typeof NullStringSchema.infer

export const NullTimeSchema = type(
  type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).or('null')

export type NullTime = typeof NullTimeSchema.infer

export const NullUUIDSchema = type('string | null')

export type NullUUID = typeof NullUUIDSchema.infer

export const OAuth2ClientSchema = type({
  'access_token_strategy?': type('string').describe(
    'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
  ),
  'allowed_cors_origins?': 'string[]',
  'audience?': 'string[]',
  'authorization_code_grant_access_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'authorization_code_grant_id_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'authorization_code_grant_refresh_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'backchannel_logout_session_required?': type('boolean').describe(
    'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
  ),
  'backchannel_logout_uri?': type('string').describe(
    'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
  ),
  'client_credentials_grant_access_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'client_id?': type('string').describe(
    'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
  ),
  'client_name?': type('string').describe(
    'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
  ),
  'client_secret?': type('string').describe(
    'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
  ),
  'client_secret_expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
    ),
  'client_uri?': type('string').describe(
    'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
  ),
  'contacts?': 'string[]',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
  ),
  'frontchannel_logout_session_required?': type('boolean').describe(
    'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
  ),
  'frontchannel_logout_uri?': type('string').describe(
    'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
  ),
  'grant_types?': 'string[]',
  'implicit_grant_access_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'implicit_grant_id_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'jwks?': type('unknown').describe(
    "OAuth 2.0 Client JSON Web Key Set  Client's JSON Web Key Set [JWK] document, passed by value. The semantics of the jwks parameter are the same as the jwks_uri parameter, other than that the JWK Set is passed by value, rather than by reference. This parameter is intended only to be used by Clients that, for some reason, are unable to use the jwks_uri parameter, for instance, by native applications that might not have a location to host the contents of the JWK Set. If a Client can use jwks_uri, it MUST NOT use jwks. One significant downside of jwks is that it does not enable key rotation (which jwks_uri does, as described in Section 10 of OpenID Connect Core 1.0 [OpenID.Core]). The jwks_uri and jwks parameters MUST NOT be used together.",
  ),
  'jwks_uri?': type('string').describe(
    "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
  ),
  'jwt_bearer_grant_access_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'logo_uri?': type('string').describe(
    "OAuth 2.0 Client Logo URI  A URL string referencing the client's logo.",
  ),
  'metadata?': 'unknown',
  'owner?': type('string').describe(
    'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
  ),
  'policy_uri?': type('string').describe(
    'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
  ),
  'post_logout_redirect_uris?': 'string[]',
  'redirect_uris?': 'string[]',
  'refresh_token_grant_access_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'refresh_token_grant_id_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'refresh_token_grant_refresh_token_lifespan?': type('string').describe(
    'Specify a time duration in milliseconds, seconds, minutes, hours.',
  ),
  'registration_access_token?': type('string').describe(
    'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
  ),
  'registration_client_uri?': type('string').describe(
    'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
  ),
  'request_object_signing_alg?': type('string').describe(
    'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
  ),
  'request_uris?': 'string[]',
  'response_types?': 'string[]',
  'scope?': type('string').describe(
    'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
  ),
  'sector_identifier_uri?': type('string').describe(
    'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
  ),
  'skip_consent?': type('boolean').describe(
    'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
  ),
  'skip_logout_consent?': type('boolean').describe(
    'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
  ),
  'subject_type?': type('string').describe(
    'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
  ),
  'token_endpoint_auth_method?': type('string').describe(
    'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
  ),
  'token_endpoint_auth_signing_alg?': type('string').describe(
    'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
  ),
  'tos_uri?': type('string').describe(
    'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
  ),
  'userinfo_signed_response_alg?': type('string').describe(
    'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
  ),
})

export type OAuth2Client = typeof OAuth2ClientSchema.infer

export const OAuth2ConsentRequestOpenIDConnectContextSchema = type({
  'acr_values?': type('string[]').describe(
    'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
  ),
  'display?': type('string').describe(
    'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
  ),
  'id_token_hint_claims?': type({ '[string]': 'unknown' }).describe(
    "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
  ),
  'login_hint?': type('string').describe(
    'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
  ),
  'ui_locales?': type('string[]').describe(
    'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
  ),
}).describe(
  'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
)

export type OAuth2ConsentRequestOpenIDConnectContext =
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema.infer

export const OAuth2LoginChallengeParamsSchema = type({})

export type OAuth2LoginChallengeParams = typeof OAuth2LoginChallengeParamsSchema.infer

export const OAuth2LoginRequestSchema = type({
  'challenge?': type('string').describe(
    'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
  ),
  'client?': OAuth2ClientSchema,
  'oidc_context?': OAuth2ConsentRequestOpenIDConnectContextSchema,
  'request_url?': type('string').describe(
    'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
  ),
  'requested_access_token_audience?': 'string[]',
  'requested_scope?': 'string[]',
  'session_id?': type('string').describe(
    'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
  ),
  'skip?': type('boolean').describe(
    'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
  ),
  'subject?': type('string').describe(
    'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
  ),
}).describe('OAuth2LoginRequest struct for OAuth2LoginRequest')

export type OAuth2LoginRequest = typeof OAuth2LoginRequestSchema.infer

export const ProviderSchema = type({
  'client_id?': type('string').describe("The RP's client identifier, issued by the IdP."),
  'config_url?': type('string').describe('A full path of the IdP config file.'),
  'domain_hint?': type('string').describe(
    'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
  ),
  'fields?': type('string[]').describe(
    'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
  ),
  'login_hint?': type('string').describe(
    'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
  ),
  'nonce?': type('string').describe(
    'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
  ),
  'parameters?': type({ '[string]': 'string' }).describe(
    'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
  ),
})

export type Provider = typeof ProviderSchema.infer

export const TimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Time = typeof TimeSchema.infer

export const UUIDSchema = type('string')

export type UUID = typeof UUIDSchema.infer

export const UpdateFedcmFlowBodySchema = type({
  csrf_token: type('string').describe('CSRFToken is the anti-CSRF token.'),
  'nonce?': type('string').describe(
    'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
  ),
  token: type('string').describe('Token contains the result of `navigator.credentials.get`.'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks.'),
})

export type UpdateFedcmFlowBody = typeof UpdateFedcmFlowBodySchema.infer

export const AuthenticatorAssuranceLevelSchema = type("'aal0' | 'aal1' | 'aal2' | 'aal3'").describe(
  'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
)

export type AuthenticatorAssuranceLevel = typeof AuthenticatorAssuranceLevelSchema.infer

export const IdentityPatchResponseSchema = type({
  'action?': type("'create' | 'error'").describe(
    'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
  ),
  'error?': DefaultErrorSchema,
  'identity?': type('string.uuid').describe('The identity ID payload of this patch'),
  'patch_id?': type('string.uuid').describe(
    'The ID of this patch response, if an ID was specified in the patch.',
  ),
}).describe('Response for a single identity patch')

export type IdentityPatchResponse = typeof IdentityPatchResponseSchema.infer

export const BatchPatchIdentitiesResponseSchema = type({
  'identities?': type(IdentityPatchResponseSchema)
    .array()
    .describe('The patch responses for the individual identities.'),
}).describe('Patch identities response')

export type BatchPatchIdentitiesResponse = typeof BatchPatchIdentitiesResponseSchema.infer

export const ConsistencyRequestParametersSchema = type({
  'consistency?': type("'' | 'strong' | 'eventual'").describe(
    'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
  ),
}).describe('Control API consistency guarantees')

export type ConsistencyRequestParameters = typeof ConsistencyRequestParametersSchema.infer

export const ContinueWithVerificationUiFlowSchema = type({
  id: type('string.uuid').describe('The ID of the verification flow'),
  'url?': type('string').describe(
    "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
  ),
  verifiable_address: type('string').describe('The address that should be verified in this flow'),
})

export type ContinueWithVerificationUiFlow = typeof ContinueWithVerificationUiFlowSchema.infer

export const ContinueWithVerificationUiSchema = type({
  action: type("'show_verification_ui'").describe(
    'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
  ),
  flow: ContinueWithVerificationUiFlowSchema,
}).describe('Indicates, that the UI flow could be continued by showing a verification ui')

export type ContinueWithVerificationUi = typeof ContinueWithVerificationUiSchema.infer

export const ContinueWithSetOrySessionTokenSchema = type({
  action: type("'set_ory_session_token'").describe(
    'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
  ),
  ory_session_token: type('string').describe('Token is the token of the session'),
}).describe(
  'Indicates that a session was issued, and the application should use this token for authenticated requests',
)

export type ContinueWithSetOrySessionToken = typeof ContinueWithSetOrySessionTokenSchema.infer

export const ContinueWithSettingsUiFlowSchema = type({
  id: type('string.uuid').describe('The ID of the settings flow'),
  'url?': type('string').describe(
    "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
  ),
})

export type ContinueWithSettingsUiFlow = typeof ContinueWithSettingsUiFlowSchema.infer

export const ContinueWithSettingsUiSchema = type({
  action: type("'show_settings_ui'").describe(
    'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
  ),
  flow: ContinueWithSettingsUiFlowSchema,
}).describe('Indicates, that the UI flow could be continued by showing a settings ui')

export type ContinueWithSettingsUi = typeof ContinueWithSettingsUiSchema.infer

export const ContinueWithRecoveryUiFlowSchema = type({
  id: type('string.uuid').describe('The ID of the recovery flow'),
  'url?': type('string').describe(
    "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
  ),
})

export type ContinueWithRecoveryUiFlow = typeof ContinueWithRecoveryUiFlowSchema.infer

export const ContinueWithRecoveryUiSchema = type({
  action: type("'show_recovery_ui'").describe(
    'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
  ),
  flow: ContinueWithRecoveryUiFlowSchema,
}).describe('Indicates, that the UI flow could be continued by showing a recovery ui')

export type ContinueWithRecoveryUi = typeof ContinueWithRecoveryUiSchema.infer

export const ContinueWithRedirectBrowserToSchema = type({
  action: type("'redirect_browser_to'").describe(
    'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
  ),
  redirect_browser_to: type('string').describe('The URL to redirect the browser to'),
}).describe('Indicates, that the UI flow could be continued by showing a recovery ui')

export type ContinueWithRedirectBrowserTo = typeof ContinueWithRedirectBrowserToSchema.infer

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = type({
  ciphertext: type('string').describe(
    'The base64-encoded HPKE ciphertext of the sealed pin_secret.',
  ),
  enc: type('string').describe(
    'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
  ),
}).describe(
  'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
)

export type ContinueWithDeviceAuthnPinEntryUiData =
  typeof ContinueWithDeviceAuthnPinEntryUiDataSchema.infer

export const ContinueWithDeviceAuthnPinEntryUiSchema = type({
  action: type("'show_pin_entry_ui'").describe(
    'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
  ),
  data: ContinueWithDeviceAuthnPinEntryUiDataSchema.describe(
    "The one-time HPKE-sealed pin_secret material the device opens to bind the user's PIN after a PIN-protected DeviceAuthn enrollment or secret rotation.",
  ),
}).describe(
  "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
)

export type ContinueWithDeviceAuthnPinEntryUi = typeof ContinueWithDeviceAuthnPinEntryUiSchema.infer

export const ContinueWithSchema = type(
  type(
    type(
      type(
        type(type(ContinueWithVerificationUiSchema).and({ action: "'show_verification_ui'" })).or(
          type(ContinueWithSetOrySessionTokenSchema).and({ action: "'set_ory_session_token'" }),
        ),
      ).or(type(ContinueWithSettingsUiSchema).and({ action: "'show_settings_ui'" })),
    ).or(type(ContinueWithRecoveryUiSchema).and({ action: "'show_recovery_ui'" })),
  ).or(type(ContinueWithRedirectBrowserToSchema).and({ action: "'redirect_browser_to'" })),
).or(type(ContinueWithDeviceAuthnPinEntryUiSchema).and({ action: "'show_pin_entry_ui'" }))

export type ContinueWith = typeof ContinueWithSchema.infer

export const CourierMessageStatusSchema = type(
  "'queued' | 'sent' | 'processing' | 'abandoned'",
).describe("A Message's Status")

export type CourierMessageStatus = typeof CourierMessageStatusSchema.infer

export const CourierMessageTypeSchema = type("'email' | 'phone'").describe(
  'It can either be `email` or `phone`',
)

export type CourierMessageType = typeof CourierMessageTypeSchema.infer

export const CreateFedcmFlowResponseSchema = type({
  'csrf_token?': 'string',
  'providers?': type(ProviderSchema).array(),
}).describe('Contains a list of all available FedCM providers.')

export type CreateFedcmFlowResponse = typeof CreateFedcmFlowResponseSchema.infer

export const IdentityWithCredentialsOidcConfigProviderSchema = type({
  'organization?': NullUUIDSchema,
  provider: type('string').describe(
    'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
  ),
  subject: type('string').describe(
    'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
  ),
  'use_auto_link?': type('boolean').describe(
    'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
  ),
}).describe('Create Identity and Import Social Sign In Credentials Configuration')

export type IdentityWithCredentialsOidcConfigProvider =
  typeof IdentityWithCredentialsOidcConfigProviderSchema.infer

export const IdentityWithCredentialsOidcConfigSchema = type({
  'providers?': type(IdentityWithCredentialsOidcConfigProviderSchema)
    .array()
    .describe('A list of OpenID Connect Providers'),
})

export type IdentityWithCredentialsOidcConfig = typeof IdentityWithCredentialsOidcConfigSchema.infer

export const IdentityWithCredentialsOidcSchema = type({
  'config?': IdentityWithCredentialsOidcConfigSchema,
}).describe('Create Identity and Import Social Sign In Credentials')

export type IdentityWithCredentialsOidc = typeof IdentityWithCredentialsOidcSchema.infer

export const IdentityCredentialsWebAuthnAttestationSchema = type({
  'authenticator_data?': 'number.integer[]',
  'client_dataJSON?': 'number.integer[]',
  'client_data_hash?': 'number.integer[]',
  'object?': 'number.integer[]',
  'public_key_algorithm?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type IdentityCredentialsWebAuthnAttestation =
  typeof IdentityCredentialsWebAuthnAttestationSchema.infer

export const IdentityCredentialsWebAuthnAuthenticatorSchema = type({
  'aaguid?': 'number.integer[]',
  'clone_warning?': 'boolean',
  'sign_count?': 'number.integer >= 0 & number.integer <= 4294967295',
})

export type IdentityCredentialsWebAuthnAuthenticator =
  typeof IdentityCredentialsWebAuthnAuthenticatorSchema.infer

export const IdentityCredentialsWebAuthnFlagsSchema = type({
  'backup_eligible?': 'boolean',
  'backup_state?': 'boolean',
  'user_present?': 'boolean',
  'user_verified?': 'boolean',
})

export type IdentityCredentialsWebAuthnFlags = typeof IdentityCredentialsWebAuthnFlagsSchema.infer

export const IdentityCredentialsWebAuthnSchema = type({
  'added_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'attestation?': IdentityCredentialsWebAuthnAttestationSchema,
  'attestation_type?': 'string',
  'authenticator?': IdentityCredentialsWebAuthnAuthenticatorSchema,
  'display_name?': 'string',
  'flags?': IdentityCredentialsWebAuthnFlagsSchema,
  'id?': 'number.integer[]',
  'is_passwordless?': 'boolean',
  'public_key?': 'number.integer[]',
  'transport?': type(AuthenticatorTransportSchema).array(),
})

export type IdentityCredentialsWebAuthn = typeof IdentityCredentialsWebAuthnSchema.infer

export const IdentityCredentialsWebAuthnListSchema = type(IdentityCredentialsWebAuthnSchema).array()

export type IdentityCredentialsWebAuthnList = typeof IdentityCredentialsWebAuthnListSchema.infer

export const IdentityWithCredentialsPasskeyConfigSchema = type({
  'credentials?': IdentityCredentialsWebAuthnListSchema,
  'user_handle?': type('number.integer[]').describe(
    'UserHandle is the user handle of the webauthn credential.',
  ),
}).describe('Create Identity and Import Passkey Credentials Configuration')

export type IdentityWithCredentialsPasskeyConfig =
  typeof IdentityWithCredentialsPasskeyConfigSchema.infer

export const IdentityWithCredentialsPasskeySchema = type({
  'config?': IdentityWithCredentialsPasskeyConfigSchema,
}).describe('Create Identity and Import Passkey Credentials')

export type IdentityWithCredentialsPasskey = typeof IdentityWithCredentialsPasskeySchema.infer

export const IdentityWithCredentialsPasswordConfigSchema = type({
  'hashed_password?': type('string').describe(
    'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
  ),
  'password?': type('string').describe('The password in plain text if no hash is available.'),
  'use_password_migration_hook?': type('boolean').describe(
    'If set to true, the password will be migrated using the password migration hook.',
  ),
}).describe('Create Identity and Import Password Credentials Configuration')

export type IdentityWithCredentialsPasswordConfig =
  typeof IdentityWithCredentialsPasswordConfigSchema.infer

export const IdentityWithCredentialsPasswordSchema = type({
  'config?': IdentityWithCredentialsPasswordConfigSchema,
}).describe('Create Identity and Import Password Credentials')

export type IdentityWithCredentialsPassword = typeof IdentityWithCredentialsPasswordSchema.infer

export const IdentityWithCredentialsSamlConfigProviderSchema = type({
  'organization?': NullUUIDSchema,
  provider: type('string').describe('The SAML provider to link the subject to.'),
  subject: type('string').describe(
    'The unique subject of the SAML connection. This value must be immutable at the source.',
  ),
}).describe('Payload of specific SAML provider')

export type IdentityWithCredentialsSamlConfigProvider =
  typeof IdentityWithCredentialsSamlConfigProviderSchema.infer

export const IdentityWithCredentialsSamlConfigSchema = type({
  'providers?': type(IdentityWithCredentialsSamlConfigProviderSchema)
    .array()
    .describe('A list of SAML Providers'),
}).describe('Payload of SAML providers')

export type IdentityWithCredentialsSamlConfig = typeof IdentityWithCredentialsSamlConfigSchema.infer

export const IdentityWithCredentialsSamlSchema = type({
  'config?': IdentityWithCredentialsSamlConfigSchema,
}).describe('Payload to import SAML credentials')

export type IdentityWithCredentialsSaml = typeof IdentityWithCredentialsSamlSchema.infer

export const IdentityWithCredentialsTotpConfigSchema = type({
  'totp_url?': type('string').describe(
    'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
  ),
}).describe('Create Identity and Import TOTP 2FA Credentials Configuration')

export type IdentityWithCredentialsTotpConfig = typeof IdentityWithCredentialsTotpConfigSchema.infer

export const IdentityWithCredentialsTotpSchema = type({
  'config?': IdentityWithCredentialsTotpConfigSchema,
}).describe('Create Identity and Import TOTP 2FA Credentials')

export type IdentityWithCredentialsTotp = typeof IdentityWithCredentialsTotpSchema.infer

export const IdentityWithCredentialsWebAuthnConfigSchema = type({
  'credentials?': IdentityCredentialsWebAuthnListSchema,
  'user_handle?': type('number.integer[]').describe(
    'UserHandle is the user handle of the webauthn credential.',
  ),
}).describe('Create Identity and Import WebAuthn Credentials Configuration')

export type IdentityWithCredentialsWebAuthnConfig =
  typeof IdentityWithCredentialsWebAuthnConfigSchema.infer

export const IdentityWithCredentialsWebAuthnSchema = type({
  'config?': IdentityWithCredentialsWebAuthnConfigSchema,
}).describe('Create Identity and Import WebAuthn Credentials')

export type IdentityWithCredentialsWebAuthn = typeof IdentityWithCredentialsWebAuthnSchema.infer

export const IdentityWithCredentialsSchema = type({
  'lookup_secret?': AdminIdentityImportCredentialsLookupSecretSchema,
  'oidc?': IdentityWithCredentialsOidcSchema,
  'passkey?': IdentityWithCredentialsPasskeySchema,
  'password?': IdentityWithCredentialsPasswordSchema,
  'saml?': IdentityWithCredentialsSamlSchema,
  'totp?': IdentityWithCredentialsTotpSchema,
  'webauthn?': IdentityWithCredentialsWebAuthnSchema,
}).describe('Create Identity and Import Credentials')

export type IdentityWithCredentials = typeof IdentityWithCredentialsSchema.infer

export const RecoveryIdentityAddressSchema = type({
  'break_glass_for_organization?': NullUUIDSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'id?': 'string.uuid',
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
  value: 'string',
  via: 'string',
})

export type RecoveryIdentityAddress = typeof RecoveryIdentityAddressSchema.infer

export const IdentityVerifiableAddressStatusSchema = type('string').describe(
  'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
)

export type IdentityVerifiableAddressStatus = typeof IdentityVerifiableAddressStatusSchema.infer

export const VerifiableIdentityAddressSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this entry was created'),
  'id?': type('string.uuid').describe('The ID'),
  status: IdentityVerifiableAddressStatusSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When this entry was last updated'),
  value: type('string').describe('The address value\n\nexample foo@user.com'),
  verified: type('boolean').describe('Indicates if the address has already been verified'),
  'verified_at?': NullTime2Schema,
  via: type("'email' | 'sms'").describe('The delivery method'),
}).describe("VerifiableAddress is an identity's verifiable address")

export type VerifiableIdentityAddress = typeof VerifiableIdentityAddressSchema.infer

export const CreateIdentityBodySchema = type({
  'credentials?': IdentityWithCredentialsSchema,
  'external_id?': type('string').describe(
    'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
  ),
  'metadata_admin?': type('unknown').describe(
    'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
  ),
  'metadata_public?': type('unknown').describe(
    'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
  ),
  'organization_id?': NullUUIDSchema,
  'recovery_addresses?': type(RecoveryIdentityAddressSchema)
    .array()
    .describe(
      'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
    ),
  'region?': type(
    "'eu-central' | 'asia-northeast' | 'us-east' | 'us-west' | 'eu' | 'asia' | 'us' | 'global'",
  ).describe(
    'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
  ),
  schema_id: type('string').describe(
    "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
  ),
  'state?': type("'active' | 'inactive'").describe(
    "State is the identity's state.\nactive StateActive\ninactive StateInactive",
  ),
  traits: type({}).describe(
    "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
  ),
  'verifiable_addresses?': type(VerifiableIdentityAddressSchema)
    .array()
    .describe(
      'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
    ),
}).describe('Create Identity Body')

export type CreateIdentityBody = typeof CreateIdentityBodySchema.infer

export const SelfServiceFlowTypeSchema = type('string').describe(
  'The flow type can either be `api` or `browser`.',
)

export type SelfServiceFlowType = typeof SelfServiceFlowTypeSchema.infer

export const CreateRecoveryCodeForIdentityBodySchema = type({
  'expires_in?': type('string')
    .and(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
    .describe(
      'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
    ),
  'flow_type?': SelfServiceFlowTypeSchema,
  identity_id: type('string.uuid').describe(
    "Identity to Recover\n\nThe identity's ID you wish to recover.",
  ),
}).describe('Create Recovery Code for Identity Request Body')

export type CreateRecoveryCodeForIdentityBody = typeof CreateRecoveryCodeForIdentityBodySchema.infer

export const CreateRecoveryLinkForIdentityBodySchema = type({
  'expires_in?': type('string')
    .and(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
    .describe(
      'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
    ),
  identity_id: type('string.uuid').describe(
    "Identity to Recover\n\nThe identity's ID you wish to recover.",
  ),
}).describe('Create Recovery Link for Identity Request Body')

export type CreateRecoveryLinkForIdentityBody = typeof CreateRecoveryLinkForIdentityBodySchema.infer

export const CreateTestLoginFlowBodySchema = type({
  provider_id: type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe(
      'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
    ),
})

export type CreateTestLoginFlowBody = typeof CreateTestLoginFlowBodySchema.infer

export const DeleteMySessionsCountSchema = type({
  'count?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of sessions that were revoked.'),
}).describe('Deleted Session Count')

export type DeleteMySessionsCount = typeof DeleteMySessionsCountSchema.infer

export const GenericErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The status code'),
  'debug?': type('string').describe(
    'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
  ),
  'details?': type({ '+': 'reject' }).describe('Further error details'),
  'id?': type('string').describe(
    'The error ID\n\nUseful when trying to identify various errors in application logic.',
  ),
  message: type('string').describe("Error message\n\nThe error's message."),
  'reason?': type('string').describe('A human-readable reason for the error'),
  'request?': type('string').describe(
    'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
  ),
  'status?': type('string').describe('The status description'),
})

export type GenericError = typeof GenericErrorSchema.infer

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = type({
  'error?': GenericErrorSchema,
  'redirect_browser_to?': type('string').describe('Points to where to redirect the user to next.'),
})

export type ErrorAuthenticatorAssuranceLevelNotSatisfied =
  typeof ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema.infer

export const ErrorGenericSchema = type({ error: GenericErrorSchema }).describe(
  'The standard Ory JSON API error format.',
)

export type ErrorGeneric = typeof ErrorGenericSchema.infer

export const ErrorBrowserLocationChangeRequiredSchema = type({
  'error?': ErrorGenericSchema,
  'redirect_browser_to?': type('string').describe('Points to where to redirect the user to next.'),
})

export type ErrorBrowserLocationChangeRequired =
  typeof ErrorBrowserLocationChangeRequiredSchema.infer

export const ErrorFlowReplacedSchema = type({
  'error?': GenericErrorSchema,
  'use_flow_id?': type('string.uuid').describe(
    'The flow ID that should be used for the new flow as it contains the correct messages.',
  ),
}).describe('Is sent when a flow is replaced by a different flow of the same class')

export type ErrorFlowReplaced = typeof ErrorFlowReplacedSchema.infer

export const FlowErrorSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'error?': type({}),
  id: type('string.uuid').describe('ID of the error container.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
})

export type FlowError = typeof FlowErrorSchema.infer

export const HealthNotReadyStatusSchema = type({
  'errors?': type({ '[string]': 'string' }).describe(
    'Errors contains a list of errors that caused the not ready status.',
  ),
})

export type HealthNotReadyStatus = typeof HealthNotReadyStatusSchema.infer

export const HealthStatusSchema = type({
  'status?': type('string').describe('Status always contains "ok".'),
})

export type HealthStatus = typeof HealthStatusSchema.infer

export const IdentityCredentialsSchema = type({
  'config?': JSONRawMessageSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'identifiers?': type('string[]').describe(
    'Identifiers represent a list of unique identifiers this credential type matches.',
  ),
  'type?': type(
    "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
  ).describe(
    'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
  'version?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Version refers to the version of the credential. Useful when changing the config schema.',
    ),
}).describe('Credentials represents a specific credential type')

export type IdentityCredentials = typeof IdentityCredentialsSchema.infer

export const NullJsonRawMessageSchema = type('unknown | null').describe(
  'NullJSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger and is NULLable-',
)

export type NullJsonRawMessage = typeof NullJsonRawMessageSchema.infer

export const IdentityTraitsSchema = type('unknown').describe(
  "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
)

export type IdentityTraits = typeof IdentityTraitsSchema.infer

export const IdentitySchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'credentials?': type({ '[string]': IdentityCredentialsSchema }).describe(
    'Credentials represents all credentials that can be used for authenticating this identity.',
  ),
  'external_id?': type('string').describe(
    'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
  ),
  id: type('string.uuid').describe(
    "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
  ),
  'metadata_admin?': NullJsonRawMessageSchema,
  'metadata_public?': NullJsonRawMessageSchema,
  'organization_id?': NullUUIDSchema,
  'recovery_addresses?': type(RecoveryIdentityAddressSchema)
    .array()
    .describe(
      'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
    ),
  'region?': type(
    "'eu-central' | 'asia-northeast' | 'us-east' | 'us-west' | 'eu' | 'asia' | 'us' | 'global'",
  ).describe(
    'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
  ),
  schema_id: type('string').describe(
    "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
  ),
  schema_url: type('string').describe(
    "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
  ),
  'state?': type("'active' | 'inactive'").describe(
    "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
  ),
  'state_changed_at?': NullTime2Schema,
  traits: IdentityTraitsSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
  'verifiable_addresses?': type(VerifiableIdentityAddressSchema)
    .array()
    .describe('VerifiableAddresses contains all the addresses that can be verified by the user.'),
}).describe(
  'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
)

export type Identity = typeof IdentitySchema.infer

export const IdentityCredentialsCodeAddressSchema = type({
  'address?': type('string').describe('The address for this code'),
  'channel?': CodeChannelSchema,
})

export type IdentityCredentialsCodeAddress = typeof IdentityCredentialsCodeAddressSchema.infer

export const IdentityCredentialsCodeSchema = type({
  'addresses?': type(IdentityCredentialsCodeAddressSchema).array(),
}).describe('CredentialsCode represents a one time login/registration code')

export type IdentityCredentialsCode = typeof IdentityCredentialsCodeSchema.infer

export const IdentityCredentialsOidcProviderSchema = type({
  'initial_access_token?': 'string',
  'initial_id_token?': 'string',
  'initial_refresh_token?': 'string',
  'organization?': 'string',
  'provider?': 'string',
  'subject?': 'string',
  'use_auto_link?': 'boolean',
})

export type IdentityCredentialsOidcProvider = typeof IdentityCredentialsOidcProviderSchema.infer

export const IdentityCredentialsOidcSchema = type({
  'providers?': type(IdentityCredentialsOidcProviderSchema).array(),
})

export type IdentityCredentialsOidc = typeof IdentityCredentialsOidcSchema.infer

export const IdentityCredentialsPasswordSchema = type({
  'hashed_password?': type('string').describe(
    'HashedPassword is a hash-representation of the password.',
  ),
  'use_password_migration_hook?': type('boolean').describe(
    'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
  ),
})

export type IdentityCredentialsPassword = typeof IdentityCredentialsPasswordSchema.infer

export const IdentityPatchSchema = type({
  'create?': CreateIdentityBodySchema,
  'patch_id?': type('string.uuid').describe(
    'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
  ),
}).describe('Payload for patching an identity')

export type IdentityPatch = typeof IdentityPatchSchema.infer

export const IdentitySchemaSchema = type({}).describe('Raw JSON Schema')

export type IdentitySchema = typeof IdentitySchemaSchema.infer

export const IdentitySchemaContainerSchema = type({
  id: type('string').describe('The ID of the Identity JSON Schema'),
  schema: type({}).describe('The actual Identity JSON Schema'),
}).describe('An Identity JSON Schema Container')

export type IdentitySchemaContainer = typeof IdentitySchemaContainerSchema.infer

export const IdentitySchemasSchema = type(IdentitySchemaContainerSchema)
  .array()
  .describe('List of Identity JSON Schemas')

export type IdentitySchemas = typeof IdentitySchemasSchema.infer

export const JsonPatchSchema = type({
  'from?': type('string').describe(
    'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
  op: type('string').describe(
    'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
  ),
  path: type('string').describe(
    'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
  'value?': type('unknown').describe(
    'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
  ),
}).describe('A JSONPatch document as defined by RFC 6902')

export type JsonPatch = typeof JsonPatchSchema.infer

export const JsonPatchDocumentSchema = type(JsonPatchSchema)
  .array()
  .describe('A JSONPatchDocument request')

export type JsonPatchDocument = typeof JsonPatchDocumentSchema.infer

export const LoginFlowTestStepErrorSchema = type({
  'message?': type('string').describe('Human-readable message describing the failure.'),
  'reason?': type('string').describe(
    'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
  ),
  'step?': type('string').describe(
    'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
  ),
}).describe(
  'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
)

export type LoginFlowTestStepError = typeof LoginFlowTestStepErrorSchema.infer

export const LoginFlowTestSchemaValidationErrorSchema = type({
  'message?': type('string').describe('Human-readable description of the validation failure.'),
  'path?': type('string').describe('JSON pointer to the field that failed validation.'),
}).describe(
  'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
)

export type LoginFlowTestSchemaValidationError =
  typeof LoginFlowTestSchemaValidationErrorSchema.infer

export const LoginFlowTestDebugPayloadSchema = type({
  'error?': LoginFlowTestStepErrorSchema,
  'id_token_claims?': type({ '[string]': 'unknown' }).describe(
    'Claims extracted from the ID token.',
  ),
  'jsonnet_input?': type({ '[string]': 'unknown' }).describe(
    'Input JSON that was fed into the Jsonnet mapper.',
  ),
  'jsonnet_mapper_url?': type('string').describe(
    'URL of the Jsonnet mapper that was executed on the claims.',
  ),
  'jsonnet_output?': type({ '[string]': 'unknown' }).describe(
    'Output JSON returned by the Jsonnet mapper.',
  ),
  'jsonnet_stderr?': type('string').describe(
    'Anything the Jsonnet mapper wrote to standard error.',
  ),
  'schema_validation_errors?': type(LoginFlowTestSchemaValidationErrorSchema)
    .array()
    .describe('Identity-schema validation errors produced from the mapped traits.'),
  'userinfo?': type({ '[string]': 'unknown' }).describe(
    "Claims returned from the provider's userinfo endpoint, if any.",
  ),
}).describe(
  'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
)

export type LoginFlowTestDebugPayload = typeof LoginFlowTestDebugPayloadSchema.infer

export const LoginFlowTestContextSchema = type({
  'debug_payload?': LoginFlowTestDebugPayloadSchema,
  provider_id: type('string').describe('The ID of the OIDC provider this test flow targets.'),
}).describe(
  "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
)

export type LoginFlowTestContext = typeof LoginFlowTestContextSchema.infer

export const UiTextSchema = type({
  'context?': type({}).describe("The message's context. Useful when customizing messages."),
  id: IDSchema,
  text: type('string').describe('The message text. Written in american english.'),
  type: type("'info' | 'error' | 'success'").describe(
    'The message type.\ninfo Info\nerror Error\nsuccess Success',
  ),
})

export type UiText = typeof UiTextSchema.infer

export const UiTextsSchema = type(UiTextSchema).array()

export type UiTexts = typeof UiTextsSchema.infer

export const UiNodeInputAttributesOptionSchema = type({
  value: type('unknown').describe(
    'The value that will be submitted when this option is picked.\nIt is serialized verbatim from the JSON schema `enum` entry, so it is\nalways a scalar JSON value (string, number, or boolean).',
  ),
}).describe(
  'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
)

export type UiNodeInputAttributesOption = typeof UiNodeInputAttributesOptionSchema.infer

export const UiNodeInputAttributesSchema = type({
  'autocomplete?': type(
    "'email' | 'tel' | 'url' | 'current-password' | 'new-password' | 'one-time-code' | 'username' | 'username webauthn'",
  ).describe(
    'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
  ),
  disabled: type('boolean').describe("Sets the input's disabled field to true or false."),
  'label?': UiTextSchema,
  'maxlength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("MaxLength may contain the input's maximum length."),
  name: type('string').describe("The input's element name."),
  node_type: type("'input'").describe(
    'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
  'onclick?': type('string').describe(
    'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
  ),
  'onclickTrigger?': type(
    "'oryWebAuthnRegistration' | 'oryWebAuthnLogin' | 'oryPasskeyLogin' | 'oryPasskeyLoginAutocompleteInit' | 'oryPasskeyRegistration' | 'oryPasskeySettingsRegistration'",
  ).describe(
    'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
  ),
  'onload?': type('string').describe(
    'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
  ),
  'onloadTrigger?': type(
    "'oryWebAuthnRegistration' | 'oryWebAuthnLogin' | 'oryPasskeyLogin' | 'oryPasskeyLoginAutocompleteInit' | 'oryPasskeyRegistration' | 'oryPasskeySettingsRegistration'",
  ).describe(
    'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
  ),
  'options?': type(UiNodeInputAttributesOptionSchema)
    .array()
    .describe(
      'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
    ),
  'pattern?': type('string').describe("The input's pattern."),
  'required?': type('boolean').describe('Mark this input field as required.'),
  type: type(
    "'text' | 'password' | 'number' | 'checkbox' | 'hidden' | 'email' | 'tel' | 'submit' | 'button' | 'datetime-local' | 'date' | 'url'",
  ).describe(
    "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
  ),
  'value?': type('unknown | null').describe("The input's value."),
}).describe('InputAttributes represents the attributes of an input node')

export type UiNodeInputAttributes = typeof UiNodeInputAttributesSchema.infer

export const UiNodeTextAttributesSchema = type({
  id: type('string').describe('A unique identifier'),
  node_type: type("'text'").describe(
    'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
  text: UiTextSchema,
})

export type UiNodeTextAttributes = typeof UiNodeTextAttributesSchema.infer

export const UiNodeImageAttributesSchema = type({
  height: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Height of the image'),
  id: type('string').describe('A unique identifier'),
  node_type: type("'img'").describe(
    'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
  src: type('string').describe("The image's source URL.\n\nformat: uri"),
  width: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Width of the image'),
})

export type UiNodeImageAttributes = typeof UiNodeImageAttributesSchema.infer

export const UiNodeAnchorAttributesSchema = type({
  href: type('string').describe("The link's href (destination) URL.\n\nformat: uri"),
  id: type('string').describe('A unique identifier'),
  node_type: type("'a'").describe(
    'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
  title: UiTextSchema,
})

export type UiNodeAnchorAttributes = typeof UiNodeAnchorAttributesSchema.infer

export const UiNodeScriptAttributesSchema = type({
  async: type('boolean').describe('The script async type'),
  crossorigin: type('string').describe('The script cross origin policy'),
  id: type('string').describe('A unique identifier'),
  integrity: type('string').describe("The script's integrity hash"),
  node_type: type("'script'").describe(
    'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
  nonce: type('string').describe(
    'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
  ),
  referrerpolicy: type('string').describe('The script referrer policy'),
  src: type('string').describe('The script source'),
  type: type('string').describe('The script MIME type'),
})

export type UiNodeScriptAttributes = typeof UiNodeScriptAttributesSchema.infer

export const UiNodeDivisionAttributesSchema = type({
  'class?': type('string').describe('A classname that should be rendered into the DOM.'),
  'data?': type({ '[string]': 'string' }).describe(
    'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
  ),
  id: type('string').describe('A unique identifier'),
  node_type: type("'div'").describe(
    'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  ),
}).describe(
  'Division sections are used for interactive widgets that require a hook in the DOM / view.',
)

export type UiNodeDivisionAttributes = typeof UiNodeDivisionAttributesSchema.infer

export const UiNodeAttributesSchema = type(
  type(
    type(
      type(
        type(type(UiNodeInputAttributesSchema).and({ node_type: "'input'" })).or(
          type(UiNodeTextAttributesSchema).and({ node_type: "'text'" }),
        ),
      ).or(type(UiNodeImageAttributesSchema).and({ node_type: "'img'" })),
    ).or(type(UiNodeAnchorAttributesSchema).and({ node_type: "'a'" })),
  ).or(type(UiNodeScriptAttributesSchema).and({ node_type: "'script'" })),
).or(type(UiNodeDivisionAttributesSchema).and({ node_type: "'div'" }))

export type UiNodeAttributes = typeof UiNodeAttributesSchema.infer

export const UiNodeMetaSchema = type({ 'label?': UiTextSchema }).describe(
  'This might include a label and other information that can optionally\nbe used to render UIs.',
)

export type UiNodeMeta = typeof UiNodeMetaSchema.infer

export const UiNodeSchema = type({
  attributes: UiNodeAttributesSchema,
  group: type(
    "'default' | 'password' | 'oidc' | 'profile' | 'link' | 'code' | 'totp' | 'lookup_secret' | 'webauthn' | 'passkey' | 'identifier_first' | 'captcha' | 'saml' | 'deviceauthn'",
  ).describe(
    'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
  ),
  messages: UiTextsSchema,
  meta: UiNodeMetaSchema,
  type: type("'text' | 'input' | 'img' | 'a' | 'script' | 'div'").describe(
    "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
  ),
}).describe(
  'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
)

export type UiNode = typeof UiNodeSchema.infer

export const UiNodesSchema = type(UiNodeSchema).array()

export type UiNodes = typeof UiNodesSchema.infer

export const UiContainerSchema = type({
  action: type('string').describe(
    'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
  ),
  'messages?': UiTextsSchema,
  method: type('string').describe('Method is the form method (e.g. POST)'),
  nodes: UiNodesSchema,
}).describe(
  'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
)

export type UiContainer = typeof UiContainerSchema.infer

export const LoginFlowSchema = type({
  'active?': type(
    "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
  ).describe(
    'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
  ),
  id: type('string.uuid').describe(
    "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
  ),
  'identity_schema?': type('string').describe(
    'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
  ),
  issued_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('IssuedAt is the time (UTC) when the flow started.'),
  'oauth2_login_challenge?': type('string').describe(
    'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
  ),
  'oauth2_login_request?': OAuth2LoginRequestSchema,
  'organization_id?': NullUUIDSchema,
  'refresh?': type('boolean').describe(
    'Refresh stores whether this login flow should enforce re-authentication.',
  ),
  request_url: type('string').describe(
    "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  ),
  'requested_aal?': AuthenticatorAssuranceLevelSchema,
  'return_to?': type('string').describe('ReturnTo contains the requested return_to URL.'),
  'session_token_exchange_code?': type('string').describe(
    'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
  ),
  state: type('unknown').describe(
    'State represents the state of this request:\n\nchoose_method: ask the user to choose a method to sign in with\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the login challenge was passed.',
  ),
  'test_context?': LoginFlowTestContextSchema,
  'transient_payload?': type({}).describe(
    'TransientPayload is used to pass data from the login to hooks and email templates',
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
}).describe(
  'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
)

export type LoginFlow = typeof LoginFlowSchema.infer

export const LoginFlowStateSchema = type(
  "'choose_method' | 'sent_email' | 'passed_challenge'",
).describe(
  'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
)

export type LoginFlowState = typeof LoginFlowStateSchema.infer

export const LogoutFlowSchema = type({
  logout_token: type('string').describe('LogoutToken can be used to perform logout using AJAX.'),
  logout_url: type('string').describe(
    'LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri',
  ),
}).describe('Logout Flow')

export type LogoutFlow = typeof LogoutFlowSchema.infer

export const ManageSessionsBodySchema = type({
  action: type("'disable' | 'delete'").describe(
    'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
  ),
  'identities?': type('string[]').describe(
    'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
  ),
  'sessions?': type('string[]').describe(
    'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
  ),
}).describe(
  'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
)

export type ManageSessionsBody = typeof ManageSessionsBodySchema.infer

export const ManageSessionsResponseSchema = type({
  'more?': type('boolean').describe(
    'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
  ),
  'processed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
    ),
}).describe(
  'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
)

export type ManageSessionsResponse = typeof ManageSessionsResponseSchema.infer

export const MessageDispatchSchema = type({
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'error?': JSONRawMessageSchema,
  id: type('string.uuid').describe('The ID of this message dispatch'),
  message_id: type('string.uuid').describe('The ID of the message being dispatched'),
  status: type("'failed' | 'success'").describe(
    'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
}).describe(
  'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
)

export type MessageDispatch = typeof MessageDispatchSchema.infer

export const MessageSchema = type({
  body: 'string',
  'channel?': 'string',
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('CreatedAt is a helper struct field for gobuffalo.pop.'),
  'dispatches?': type(MessageDispatchSchema)
    .array()
    .describe(
      'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
    ),
  id: 'string.uuid',
  recipient: 'string',
  send_count: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  status: CourierMessageStatusSchema,
  subject: 'string',
  template_type: type(
    "'recovery_invalid' | 'recovery_valid' | 'recovery_code_invalid' | 'recovery_code_valid' | 'verification_invalid' | 'verification_valid' | 'verification_code_invalid' | 'verification_code_valid' | 'stub' | 'login_code_valid' | 'registration_code_valid' | 'verifiable_address_changed' | 'authenticator_key_added'",
  ).describe(
    '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
  ),
  type: CourierMessageTypeSchema,
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('UpdatedAt is a helper struct field for gobuffalo.pop.'),
})

export type Message = typeof MessageSchema.infer

export const NeedsPrivilegedSessionErrorSchema = type({
  'error?': GenericErrorSchema,
  redirect_browser_to: type('string').describe('Points to where to redirect the user to next.'),
})

export type NeedsPrivilegedSessionError = typeof NeedsPrivilegedSessionErrorSchema.infer

export const NullInt64Schema = type('number.integer | null')

export type NullInt64 = typeof NullInt64Schema.infer

export const PatchIdentitiesBodySchema = type({
  'identities?': type(IdentityPatchSchema)
    .array()
    .describe('Identities holds the list of patches to apply\n\nrequired'),
}).describe('Patch Identities Body')

export type PatchIdentitiesBody = typeof PatchIdentitiesBodySchema.infer

export const PerformNativeLogoutBodySchema = type({
  session_token: type('string').describe('The Session Token\n\nInvalidate this session token.'),
}).describe('Perform Native Logout Request Body')

export type PerformNativeLogoutBody = typeof PerformNativeLogoutBodySchema.infer

export const RecoveryCodeForIdentitySchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
  ),
  recovery_code: type('string').describe(
    'RecoveryCode is the code that can be used to recover the account',
  ),
  recovery_link: type('string').describe(
    'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
  ),
}).describe('Used when an administrator creates a recovery code for an identity.')

export type RecoveryCodeForIdentity = typeof RecoveryCodeForIdentitySchema.infer

export const RecoveryFlowSchema = type({
  'active?': type('string').describe(
    'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
  ),
  'continue_with?': type(ContinueWithSchema)
    .array()
    .describe('Contains possible actions that could follow this flow'),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
  ),
  id: type('string.uuid').describe(
    "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
  ),
  issued_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('IssuedAt is the time (UTC) when the request occurred.'),
  request_url: type('string').describe(
    "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  ),
  'return_to?': type('string').describe('ReturnTo contains the requested return_to URL.'),
  state: type('unknown').describe(
    'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. recover account via email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the recovery challenge was passed.',
  ),
  'transient_payload?': type({}).describe(
    'TransientPayload is used to pass data from the recovery flow to hooks and email templates',
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).describe(
  'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
)

export type RecoveryFlow = typeof RecoveryFlowSchema.infer

export const RecoveryFlowStateSchema = type(
  "'choose_method' | 'sent_email' | 'passed_challenge'",
).describe(
  'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
)

export type RecoveryFlowState = typeof RecoveryFlowStateSchema.infer

export const RecoveryLinkForIdentitySchema = type({
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Recovery Link Expires At\n\nThe timestamp when the recovery link expires.'),
  recovery_link: type('string').describe(
    'Recovery Link\n\nThis link can be used to recover the account.',
  ),
}).describe('Used when an administrator creates a recovery link for an identity.')

export type RecoveryLinkForIdentity = typeof RecoveryLinkForIdentitySchema.infer

export const RegistrationFlowSchema = type({
  'active?': type(
    "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
  ).describe(
    'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
  ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
  ),
  id: type('string.uuid').describe(
    "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
  ),
  'identity_schema?': type('string').describe(
    'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
  ),
  issued_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('IssuedAt is the time (UTC) when the flow occurred.'),
  'oauth2_login_challenge?': type('string').describe(
    'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
  ),
  'oauth2_login_request?': OAuth2LoginRequestSchema,
  'organization_id?': NullUUIDSchema,
  request_url: type('string').describe(
    "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  ),
  'return_to?': type('string').describe('ReturnTo contains the requested return_to URL.'),
  'session_token_exchange_code?': type('string').describe(
    'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
  ),
  state: type('unknown').describe(
    'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. registration with email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the registration challenge was passed.',
  ),
  'transient_payload?': type({}).describe(
    'TransientPayload is used to pass data from the registration to a webhook',
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
})

export type RegistrationFlow = typeof RegistrationFlowSchema.infer

export const RegistrationFlowStateSchema = type(
  "'choose_method' | 'sent_email' | 'passed_challenge'",
).describe(
  'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
)

export type RegistrationFlowState = typeof RegistrationFlowStateSchema.infer

export const SelfServiceFlowExpiredErrorSchema = type({
  'error?': GenericErrorSchema,
  'expired_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the flow has expired'),
  'since?': DurationSchema,
  'use_flow_id?': type('string.uuid').describe(
    'The flow ID that should be used for the new flow as it contains the correct messages.',
  ),
}).describe('Is sent when a flow is expired')

export type SelfServiceFlowExpiredError = typeof SelfServiceFlowExpiredErrorSchema.infer

export const SessionAuthenticationMethodSchema = type({
  'aal?': AuthenticatorAssuranceLevelSchema,
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the authentication challenge was completed.'),
  'method?': type(
    "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
  ).describe(
    'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
  ),
  'organization?': type('string').describe('The Organization id used for authentication'),
  'provider?': type('string').describe('OIDC or SAML provider id used for authentication'),
  'upstream_acr?': type('string').describe(
    'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
  ),
  'upstream_amr?': type('string[]').describe(
    'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
  ),
}).describe('A singular authenticator used during authentication / login.')

export type SessionAuthenticationMethod = typeof SessionAuthenticationMethodSchema.infer

export const SessionAuthenticationMethodsSchema = type(SessionAuthenticationMethodSchema)
  .array()
  .describe('A list of authenticators which were used to authenticate the session.')

export type SessionAuthenticationMethods = typeof SessionAuthenticationMethodsSchema.infer

export const SessionDeviceSchema = type({
  id: type('string.uuid').describe('Device record ID'),
  'ip_address?': type('string').describe('IPAddress of the client'),
  'location?': type('string').describe('Geo Location corresponding to the IP Address'),
  'user_agent?': type('string').describe('UserAgent of the client'),
}).describe('Device corresponding to a Session')

export type SessionDevice = typeof SessionDeviceSchema.infer

export const SessionSchema = type({
  'active?': type('boolean').describe('Active state. If false the session is no longer active.'),
  'authenticated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
  ),
  'authentication_methods?': SessionAuthenticationMethodsSchema,
  'authenticator_assurance_level?': AuthenticatorAssuranceLevelSchema,
  'devices?': type(SessionDeviceSchema)
    .array()
    .describe('Devices has history of all endpoints where the session was used'),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The Session Expiry\n\nWhen this session expires at.'),
  id: type('string.uuid').describe('Session ID'),
  'identity?': IdentitySchema,
  'issued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
  ),
  'tokenized?': type('string').describe(
    'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
  ),
}).describe('A Session')

export type Session = typeof SessionSchema.infer

export const SettingsFlowSchema = type({
  'active?': type('string').describe(
    'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
  ),
  'continue_with?': type(ContinueWithSchema)
    .array()
    .describe(
      "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
    ),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
  ),
  id: type('string.uuid').describe(
    "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
  ),
  identity: IdentitySchema,
  issued_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('IssuedAt is the time (UTC) when the flow occurred.'),
  'organization_id?': NullUUIDSchema,
  request_url: type('string').describe(
    "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  ),
  'return_to?': type('string').describe('ReturnTo contains the requested return_to URL.'),
  state: type('unknown').describe(
    'State represents the state of this flow. It knows two states:\n\nshow_form: No user data has been collected, or it is invalid, and thus the form should be shown.\nsuccess: Indicates that the settings flow has been updated successfully with the provided data.\nDone will stay true when repeatedly checking. If set to true, done will revert back to false only\nwhen a flow with invalid (e.g. "please use a valid phone number") data was sent.',
  ),
  'transient_payload?': type({}).describe(
    'TransientPayload is used to pass data from the settings flow to hooks and email templates',
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).describe(
  'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
)

export type SettingsFlow = typeof SettingsFlowSchema.infer

export const SettingsFlowStateSchema = type("'show_form' | 'success'").describe(
  'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
)

export type SettingsFlowState = typeof SettingsFlowStateSchema.infer

export const SuccessfulCodeExchangeResponseSchema = type({
  session: SessionSchema,
  'session_token?': type('string').describe(
    'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
  ),
}).describe('The Response for Registration Flows via API')

export type SuccessfulCodeExchangeResponse = typeof SuccessfulCodeExchangeResponseSchema.infer

export const SuccessfulNativeLoginSchema = type({
  'continue_with?': type(ContinueWithSchema)
    .array()
    .describe(
      "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
    ),
  session: SessionSchema,
  'session_token?': type('string').describe(
    'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
  ),
}).describe('The Response for Login Flows via API')

export type SuccessfulNativeLogin = typeof SuccessfulNativeLoginSchema.infer

export const SuccessfulNativeRegistrationSchema = type({
  'continue_with?': type(ContinueWithSchema)
    .array()
    .describe(
      "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
    ),
  identity: IdentitySchema,
  'session?': SessionSchema,
  'session_token?': type('string').describe(
    'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
  ),
}).describe('The Response for Registration Flows via API')

export type SuccessfulNativeRegistration = typeof SuccessfulNativeRegistrationSchema.infer

export const TokenPaginationSchema = type({
  'page_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
    .describe(
      'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  'page_token?': type('string').describe(
    'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
  ),
})

export type TokenPagination = typeof TokenPaginationSchema.infer

export const TokenPaginationHeadersSchema = type({
  'link?': type('string').describe(
    'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
  ),
  'x-total-count?': type('string').describe('The total number of clients.\n\nin: header'),
})

export type TokenPaginationHeaders = typeof TokenPaginationHeadersSchema.infer

export const UnexpectedErrorSchema = type('string')

export type UnexpectedError = typeof UnexpectedErrorSchema.infer

export const UpdateIdentityBodySchema = type({
  'credentials?': IdentityWithCredentialsSchema,
  'external_id?': type('string').describe(
    'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
  ),
  'metadata_admin?': type('unknown').describe(
    'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
  ),
  'metadata_public?': type('unknown').describe(
    'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
  ),
  'region?': type(
    "'eu-central' | 'asia-northeast' | 'us-east' | 'us-west' | 'eu' | 'asia' | 'us' | 'global'",
  ).describe(
    'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
  ),
  schema_id: type('string').describe(
    "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
  ),
  state: type("'active' | 'inactive'").describe(
    "State is the identity's state.\nactive StateActive\ninactive StateInactive",
  ),
  traits: type({}).describe(
    "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
  ),
}).describe('Update Identity Body')

export type UpdateIdentityBody = typeof UpdateIdentityBodySchema.infer

export const UpdateLoginFlowWithPasswordMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  identifier: type('string').describe(
    'Identifier is the email or username of the user trying to log in.',
  ),
  method: type('string').describe(
    'Method should be set to "password" when logging in using the identifier and password strategy.',
  ),
  password: type('string').describe("The user's password."),
  'password_identifier?': type('string').describe(
    'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Login Flow with Password Method')

export type UpdateLoginFlowWithPasswordMethod = typeof UpdateLoginFlowWithPasswordMethodSchema.infer

export const UpdateLoginFlowWithOidcMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  'id_token?': type('string').describe(
    "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
  ),
  'id_token_nonce?': type('string').describe(
    'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
  ),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
  ),
  provider: type('string').describe('The provider to register with'),
  'traits?': type({}).describe(
    'The identity traits. This is a placeholder for the registration flow.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'upstream_parameters?': type({}).describe(
    'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
  ),
}).describe('Update Login Flow with OpenID Connect Method')

export type UpdateLoginFlowWithOidcMethod = typeof UpdateLoginFlowWithOidcMethodSchema.infer

export const UpdateLoginFlowWithSamlMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `saml` when using the saml method.',
  ),
  provider: type('string').describe('The provider to register with'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update login flow using SAML')

export type UpdateLoginFlowWithSamlMethod = typeof UpdateLoginFlowWithSamlMethodSchema.infer

export const UpdateLoginFlowWithTotpMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  method: type('string').describe(
    'Method should be set to "totp" when logging in using the TOTP strategy.',
  ),
  totp_code: type('string').describe('The TOTP code.'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Login Flow with TOTP Method')

export type UpdateLoginFlowWithTotpMethod = typeof UpdateLoginFlowWithTotpMethodSchema.infer

export const UpdateLoginFlowWithWebAuthnMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  identifier: type('string').describe(
    'Identifier is the email or username of the user trying to log in.',
  ),
  method: type('string').describe(
    'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'webauthn_login?': type('string').describe(
    'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
  ),
}).describe('Update Login Flow with WebAuthn Method')

export type UpdateLoginFlowWithWebAuthnMethod = typeof UpdateLoginFlowWithWebAuthnMethodSchema.infer

export const UpdateLoginFlowWithLookupSecretMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  lookup_secret: type('string').describe('The lookup secret.'),
  method: type('string').describe(
    'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
  ),
}).describe('Update Login Flow with Lookup Secret Method')

export type UpdateLoginFlowWithLookupSecretMethod =
  typeof UpdateLoginFlowWithLookupSecretMethodSchema.infer

export const UpdateLoginFlowWithCodeMethodSchema = type({
  'address?': type('string').describe(
    'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
  ),
  'code?': type('string').describe('Code is the 6 digits code sent to the user'),
  csrf_token: type('string').describe('CSRFToken is the anti-CSRF token'),
  'identifier?': type('string').describe(
    'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
  ),
  method: type('string').describe(
    'Method should be set to "code" when logging in using the code strategy.',
  ),
  'resend?': type('string').describe('Resend is set when the user wants to resend the code'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Login flow using the code method')

export type UpdateLoginFlowWithCodeMethod = typeof UpdateLoginFlowWithCodeMethodSchema.infer

export const UpdateLoginFlowWithPasskeyMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  method: type('string').describe(
    'Method should be set to "passkey" when logging in using the Passkey strategy.',
  ),
  'passkey_login?': type('string').describe(
    'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
  ),
}).describe('Update Login Flow with Passkey Method')

export type UpdateLoginFlowWithPasskeyMethod = typeof UpdateLoginFlowWithPasskeyMethodSchema.infer

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  identifier: type('string').describe(
    'Identifier is the email or username of the user trying to log in.',
  ),
  method: type('string').describe(
    'Method should be set to "password" when logging in using the identifier and password strategy.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Login Flow with Multi-Step Method')

export type UpdateLoginFlowWithIdentifierFirstMethod =
  typeof UpdateLoginFlowWithIdentifierFirstMethodSchema.infer

export const UpdateLoginFlowBodySchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(type(UpdateLoginFlowWithPasswordMethodSchema).and({ method: "'password'" })).or(
                type(UpdateLoginFlowWithOidcMethodSchema).and({ method: "'oidc'" }),
              ),
            ).or(type(UpdateLoginFlowWithSamlMethodSchema).and({ method: "'saml'" })),
          ).or(type(UpdateLoginFlowWithTotpMethodSchema).and({ method: "'totp'" })),
        ).or(type(UpdateLoginFlowWithWebAuthnMethodSchema).and({ method: "'webauthn'" })),
      ).or(type(UpdateLoginFlowWithLookupSecretMethodSchema).and({ method: "'lookup_secret'" })),
    ).or(type(UpdateLoginFlowWithCodeMethodSchema).and({ method: "'code'" })),
  ).or(type(UpdateLoginFlowWithPasskeyMethodSchema).and({ method: "'passkey'" })),
).or(type(UpdateLoginFlowWithIdentifierFirstMethodSchema).and({ method: "'identifier_first'" }))

export type UpdateLoginFlowBody = typeof UpdateLoginFlowBodySchema.infer

export const UpdateRecoveryFlowWithLinkMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  email: type('string').describe(
    'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
  ),
  method: type("'link' | 'code'").describe(
    'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Recovery Flow with Link Method')

export type UpdateRecoveryFlowWithLinkMethod = typeof UpdateRecoveryFlowWithLinkMethodSchema.infer

export const UpdateRecoveryFlowWithCodeMethodSchema = type({
  'code?': type('string').describe(
    'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
  ),
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  'email?': type('string').describe(
    'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
  ),
  method: type("'link' | 'code'").describe(
    'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
  ),
  'recovery_address?': type('string').describe(
    'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
  ),
  'recovery_confirm_address?': type('string').describe(
    'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
  ),
  'recovery_select_address?': type('string').describe(
    "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
  ),
  'screen?': type('string').describe(
    'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Recovery Flow with Code Method')

export type UpdateRecoveryFlowWithCodeMethod = typeof UpdateRecoveryFlowWithCodeMethodSchema.infer

export const UpdateRecoveryFlowBodySchema = type(
  type(UpdateRecoveryFlowWithLinkMethodSchema).and({ method: "'link'" }),
)
  .or(type(UpdateRecoveryFlowWithCodeMethodSchema).and({ method: "'code'" }))
  .describe('Update Recovery Flow Request Body')

export type UpdateRecoveryFlowBody = typeof UpdateRecoveryFlowBodySchema.infer

export const UpdateRegistrationFlowWithPasswordMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `password` when using the password method.',
  ),
  password: type('string').describe('Password to sign the user up with'),
  traits: type({}).describe("The identity's traits"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Registration Flow with Password Method')

export type UpdateRegistrationFlowWithPasswordMethod =
  typeof UpdateRegistrationFlowWithPasswordMethodSchema.infer

export const UpdateRegistrationFlowWithOidcMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  'id_token?': type('string').describe(
    "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
  ),
  'id_token_nonce?': type('string').describe(
    'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
  ),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
  ),
  provider: type('string').describe('The provider to register with'),
  'traits?': type({}).describe('The identity traits'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'upstream_parameters?': type({}).describe(
    'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
  ),
}).describe('Update Registration Flow with OpenID Connect Method')

export type UpdateRegistrationFlowWithOidcMethod =
  typeof UpdateRegistrationFlowWithOidcMethodSchema.infer

export const UpdateRegistrationFlowWithSamlMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `saml` when using the saml method.',
  ),
  provider: type('string').describe('The provider to register with'),
  'traits?': type({}).describe('The identity traits'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update registration flow using SAML')

export type UpdateRegistrationFlowWithSamlMethod =
  typeof UpdateRegistrationFlowWithSamlMethodSchema.infer

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
  ),
  traits: type({}).describe("The identity's traits"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'webauthn_register?': type('string').describe(
    'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
  ),
  'webauthn_register_displayname?': type('string').describe(
    'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
  ),
}).describe('Update Registration Flow with WebAuthn Method')

export type UpdateRegistrationFlowWithWebAuthnMethod =
  typeof UpdateRegistrationFlowWithWebAuthnMethodSchema.infer

export const UpdateRegistrationFlowWithCodeMethodSchema = type({
  'code?': type('string').describe('The OTP Code sent to the user'),
  'csrf_token?': type('string').describe('The CSRF Token'),
  method: type('string').describe(
    'Method to use\n\nThis field must be set to `code` when using the code method.',
  ),
  'resend?': type('string').describe('Resend restarts the flow with a new code'),
  traits: type({}).describe("The identity's traits"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Registration Flow with Code Method')

export type UpdateRegistrationFlowWithCodeMethod =
  typeof UpdateRegistrationFlowWithCodeMethodSchema.infer

export const UpdateRegistrationFlowWithPasskeyMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
  ),
  'passkey_register?': type('string').describe(
    'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
  ),
  traits: type({}).describe("The identity's traits"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Registration Flow with Passkey Method')

export type UpdateRegistrationFlowWithPasskeyMethod =
  typeof UpdateRegistrationFlowWithPasskeyMethodSchema.infer

export const UpdateRegistrationFlowWithProfileMethodSchema = type({
  'csrf_token?': type('string').describe(
    'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
  ),
  method: type('string').describe(
    'Method\n\nShould be set to profile when trying to update a profile.',
  ),
  'screen?': type("'credential-selection' | 'previous'").describe(
    'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
  ),
  traits: type({}).describe("Traits\n\nThe identity's traits."),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Registration Flow with Profile Method')

export type UpdateRegistrationFlowWithProfileMethod =
  typeof UpdateRegistrationFlowWithProfileMethodSchema.infer

export const UpdateRegistrationFlowBodySchema = type(
  type(
    type(
      type(
        type(
          type(
            type(UpdateRegistrationFlowWithPasswordMethodSchema).and({ method: "'password'" }),
          ).or(type(UpdateRegistrationFlowWithOidcMethodSchema).and({ method: "'oidc'" })),
        ).or(type(UpdateRegistrationFlowWithSamlMethodSchema).and({ method: "'saml'" })),
      ).or(type(UpdateRegistrationFlowWithWebAuthnMethodSchema).and({ method: "'webauthn'" })),
    ).or(type(UpdateRegistrationFlowWithCodeMethodSchema).and({ method: "'code'" })),
  ).or(type(UpdateRegistrationFlowWithPasskeyMethodSchema).and({ method: "'passkey'" })),
)
  .or(type(UpdateRegistrationFlowWithProfileMethodSchema).and({ method: "'profile'" }))
  .describe('Update Registration Request Body')

export type UpdateRegistrationFlowBody = typeof UpdateRegistrationFlowBodySchema.infer

export const UpdateSettingsFlowWithPasswordMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to password when trying to update a password.',
  ),
  password: type('string').describe('Password is the updated password'),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Settings Flow with Password Method')

export type UpdateSettingsFlowWithPasswordMethod =
  typeof UpdateSettingsFlowWithPasswordMethodSchema.infer

export const UpdateSettingsFlowWithProfileMethodSchema = type({
  'csrf_token?': type('string').describe(
    'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
  ),
  method: type('string').describe(
    'Method\n\nShould be set to profile when trying to update a profile.',
  ),
  traits: type({}).describe("Traits\n\nThe identity's traits."),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Settings Flow with Profile Method')

export type UpdateSettingsFlowWithProfileMethod =
  typeof UpdateSettingsFlowWithProfileMethodSchema.infer

export const UpdateSettingsFlowWithOidcMethodSchema = type({
  'flow?': type('string').describe("Flow ID is the flow's ID.\n\nin: query"),
  'link?': type('string').describe(
    'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
  ),
  method: type('string').describe(
    'Method\n\nShould be set to profile when trying to update a profile.',
  ),
  'traits?': type({}).describe("The identity's traits\n\nin: body"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'unlink?': type('string').describe(
    'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
  ),
  'upstream_parameters?': type({}).describe(
    'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
  ),
}).describe('Update Settings Flow with OpenID Connect Method')

export type UpdateSettingsFlowWithOidcMethod = typeof UpdateSettingsFlowWithOidcMethodSchema.infer

export const UpdateSettingsFlowWithSamlMethodSchema = type({
  'csrf_token?': type('string').describe('The CSRF Token'),
  'flow?': type('string').describe("Flow ID is the flow's ID.\n\nin: query"),
  'link?': type('string').describe(
    'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
  ),
  method: type('string').describe(
    'Method\n\nShould be set to saml when trying to update a profile.',
  ),
  'traits?': type({}).describe("The identity's traits\n\nin: body"),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'unlink?': type('string').describe(
    'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
  ),
}).describe('Update settings flow using SAML')

export type UpdateSettingsFlowWithSamlMethod = typeof UpdateSettingsFlowWithSamlMethodSchema.infer

export const UpdateSettingsFlowWithTotpMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
  ),
  'totp_code?': type('string').describe('ValidationTOTP must contain a valid TOTP based on the'),
  'totp_unlink?': type('boolean').describe(
    'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Settings Flow with TOTP Method')

export type UpdateSettingsFlowWithTotpMethod = typeof UpdateSettingsFlowWithTotpMethodSchema.infer

export const UpdateSettingsFlowWithWebAuthnMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
  'webauthn_register?': type('string').describe(
    'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
  ),
  'webauthn_register_displayname?': type('string').describe(
    'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
  ),
  'webauthn_remove?': type('string').describe(
    'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
  ),
}).describe('Update Settings Flow with WebAuthn Method')

export type UpdateSettingsFlowWithWebAuthnMethod =
  typeof UpdateSettingsFlowWithWebAuthnMethodSchema.infer

export const UpdateSettingsFlowWithLookupMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  'lookup_secret_confirm?': type('boolean').describe(
    'If set to true will save the regenerated lookup secrets',
  ),
  'lookup_secret_disable?': type('boolean').describe('Disables this method if true.'),
  'lookup_secret_regenerate?': type('boolean').describe(
    'If set to true will regenerate the lookup secrets',
  ),
  'lookup_secret_reveal?': type('boolean').describe(
    'If set to true will reveal the lookup secrets',
  ),
  method: type('string').describe(
    'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Settings Flow with Lookup Method')

export type UpdateSettingsFlowWithLookupMethod =
  typeof UpdateSettingsFlowWithLookupMethodSchema.infer

export const UpdateSettingsFlowWithPasskeyMethodSchema = type({
  'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
  method: type('string').describe(
    'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
  ),
  'passkey_remove?': type('string').describe(
    'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
  ),
  'passkey_settings_register?': type('string').describe(
    'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
  ),
}).describe('Update Settings Flow with Passkey Method')

export type UpdateSettingsFlowWithPasskeyMethod =
  typeof UpdateSettingsFlowWithPasskeyMethodSchema.infer

export const UpdateSettingsFlowBodySchema = type(
  type(
    type(
      type(
        type(
          type(
            type(type(UpdateSettingsFlowWithPasswordMethodSchema).and({ method: "'password'" })).or(
              type(UpdateSettingsFlowWithProfileMethodSchema).and({ method: "'profile'" }),
            ),
          ).or(type(UpdateSettingsFlowWithOidcMethodSchema).and({ method: "'oidc'" })),
        ).or(type(UpdateSettingsFlowWithSamlMethodSchema).and({ method: "'saml'" })),
      ).or(type(UpdateSettingsFlowWithTotpMethodSchema).and({ method: "'totp'" })),
    ).or(type(UpdateSettingsFlowWithWebAuthnMethodSchema).and({ method: "'webauthn'" })),
  ).or(type(UpdateSettingsFlowWithLookupMethodSchema).and({ method: "'lookup_secret'" })),
)
  .or(type(UpdateSettingsFlowWithPasskeyMethodSchema).and({ method: "'passkey'" }))
  .describe('Update Settings Flow Request Body')

export type UpdateSettingsFlowBody = typeof UpdateSettingsFlowBodySchema.infer

export const UpdateVerificationFlowWithLinkMethodSchema = type({
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  email: type('string').describe(
    'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
  ),
  method: type("'link' | 'code'").describe(
    'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
}).describe('Update Verification Flow with Link Method')

export type UpdateVerificationFlowWithLinkMethod =
  typeof UpdateVerificationFlowWithLinkMethodSchema.infer

export const UpdateVerificationFlowWithCodeMethodSchema = type({
  'code?': type('string').describe(
    'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
  ),
  'csrf_token?': type('string').describe(
    'Sending the anti-csrf token is only required for browser login flows.',
  ),
  'email?': type('string').describe(
    'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
  ),
  method: type("'link' | 'code'").describe(
    'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
  ),
  'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
})

export type UpdateVerificationFlowWithCodeMethod =
  typeof UpdateVerificationFlowWithCodeMethodSchema.infer

export const UpdateVerificationFlowBodySchema = type(
  type(UpdateVerificationFlowWithLinkMethodSchema).and({ method: "'link'" }),
)
  .or(type(UpdateVerificationFlowWithCodeMethodSchema).and({ method: "'code'" }))
  .describe('Update Verification Flow Request Body')

export type UpdateVerificationFlowBody = typeof UpdateVerificationFlowBodySchema.infer

export const VerificationFlowSchema = type({
  'active?': type('string').describe(
    'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
  ),
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
  ),
  id: type('string.uuid').describe(
    "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
  ),
  'issued_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('IssuedAt is the time (UTC) when the request occurred.'),
  'request_url?': type('string').describe(
    "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  ),
  'return_to?': type('string').describe('ReturnTo contains the requested return_to URL.'),
  state: type('unknown').describe(
    'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. verify your email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the verification challenge was passed.',
  ),
  'transient_payload?': type({}).describe(
    'TransientPayload is used to pass data from the verification flow to hooks and email templates',
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).describe(
  'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
)

export type VerificationFlow = typeof VerificationFlowSchema.infer

export const VerificationFlowStateSchema = type(
  "'choose_method' | 'sent_email' | 'passed_challenge'",
).describe(
  'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
)

export type VerificationFlowState = typeof VerificationFlowStateSchema.infer

export const VersionSchema = type({
  'version?': type('string').describe("Version is the service's version."),
})

export type Version = typeof VersionSchema.infer

export const WebAuthnJavaScriptSchema = type('string')

export type WebAuthnJavaScript = typeof WebAuthnJavaScriptSchema.infer

export const OryAccessTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}
export const IdentitySchemasResponse = {
  content: { 'application/json': { schema: IdentitySchemasSchema } },
  description: 'List Identity JSON Schemas Response',
}
export const ListCourierMessagesResponse = {
  content: { 'application/json': { schema: type(MessageSchema).array() } },
  description: 'Paginated Courier Message List Response',
}
export const ListIdentitiesResponse = {
  content: { 'application/json': { schema: type(IdentitySchema).array() } },
  description: 'Paginated Identity List Response',
}
export const ListIdentitySessionsResponse = {
  content: { 'application/json': { schema: type(SessionSchema).array() } },
  description: 'List Identity Sessions Response',
}
export const ListMySessionsResponse = {
  content: { 'application/json': { schema: type(SessionSchema).array() } },
  description: 'List My Session Response',
}
export const ListSessionsResponse = {
  content: { 'application/json': { schema: type(SessionSchema).array() } },
  description:
    'Session List Response\n\nThe response given when listing sessions in an administrative context.',
}

export const getWellKnownChangePasswordHandler = defineHandler({})

export const getWellKnownOryWebauthnJsHandler = defineHandler({
  response: { '~standard': WebAuthnJavaScriptSchema['~standard'] },
})

export const getAdminCourierMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page_token?': 'string',
      'status?': CourierMessageStatusSchema,
      'recipient?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MessageSchema).array()['~standard'] },
})

export const getAdminCourierMessagesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MessageSchema['~standard'] },
})

export const getAdminIdentitiesHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': 'string',
      'consistency?': "'' | 'strong' | 'eventual'",
      'ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'credentials_identifier?': 'string',
      'preview_credentials_identifier_similar?': 'string',
      'include_credential?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'organization_id?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(IdentitySchema).array()['~standard'] },
})

export const postAdminIdentitiesHandler = defineHandler({
  json: { '~standard': CreateIdentityBodySchema['~standard'] },
  response: { '~standard': IdentitySchema['~standard'] },
})

export const patchAdminIdentitiesHandler = defineHandler({
  json: { '~standard': PatchIdentitiesBodySchema['~standard'] },
  response: { '~standard': BatchPatchIdentitiesResponseSchema['~standard'] },
})

export const getAdminIdentitiesByExternalExternalIDHandler = defineHandler({
  param: { '~standard': type({ externalID: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_credential?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': IdentitySchema['~standard'] },
})

export const getAdminIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'include_credential?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': IdentitySchema['~standard'] },
})

export const putAdminIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': UpdateIdentityBodySchema['~standard'] },
  response: { '~standard': IdentitySchema['~standard'] },
})

export const deleteAdminIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchAdminIdentitiesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': JsonPatchDocumentSchema['~standard'] },
  response: { '~standard': IdentitySchema['~standard'] },
})

export const deleteAdminIdentitiesIdCredentialsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      type: "'password' | 'oidc' | 'totp' | 'lookup_secret' | 'webauthn' | 'code' | 'passkey' | 'profile' | 'saml' | 'deviceauthn' | 'identifier_first' | 'link_recovery' | 'code_recovery'",
    })['~standard'],
  },
  query: { '~standard': type({ 'identifier?': 'string' })['~standard'] },
})

export const getAdminIdentitiesIdSessionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SessionSchema).array()['~standard'] },
})

export const deleteAdminIdentitiesIdSessionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postAdminRecoveryCodeHandler = defineHandler({
  json: { '~standard': CreateRecoveryCodeForIdentityBodySchema['~standard'] },
  response: { '~standard': RecoveryCodeForIdentitySchema['~standard'] },
})

export const postAdminRecoveryLinkHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string' })['~standard'] },
  json: { '~standard': CreateRecoveryLinkForIdentityBodySchema['~standard'] },
  response: { '~standard': RecoveryLinkForIdentitySchema['~standard'] },
})

export const getAdminSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page_token?': 'string',
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'identity' | 'devices'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(SessionSchema).array()['~standard'] },
})

export const postAdminSessionsHandler = defineHandler({
  json: { '~standard': ManageSessionsBodySchema['~standard'] },
  response: { '~standard': ManageSessionsResponseSchema['~standard'] },
})

export const getAdminSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'expand?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'identity' | 'devices'").array(),
      ),
    })['~standard'],
  },
  response: { '~standard': SessionSchema['~standard'] },
})

export const deleteAdminSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const patchAdminSessionsIdExtendHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SessionSchema['~standard'] },
})

export const postAdminTestLoginFlowsHandler = defineHandler({
  json: { '~standard': CreateTestLoginFlowBodySchema['~standard'] },
  response: { '~standard': LoginFlowSchema['~standard'] },
})

export const getHealthAliveHandler = defineHandler({
  response: { '~standard': type({ status: type('string').describe('Always "ok".') })['~standard'] },
})

export const getHealthReadyHandler = defineHandler({
  response: { '~standard': type({ status: type('string').describe('Always "ok".') })['~standard'] },
})

export const getSchemasHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': 'string',
    })['~standard'],
  },
  response: { '~standard': IdentitySchemasSchema['~standard'] },
})

export const getSchemasIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': IdentitySchemaSchema['~standard'] },
})

export const getSelfServiceErrorsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': FlowErrorSchema['~standard'] },
})

export const getSelfServiceFedCmParametersHandler = defineHandler({
  response: { '~standard': CreateFedcmFlowResponseSchema['~standard'] },
})

export const postSelfServiceFedCmTokenHandler = defineHandler({
  form: { '~standard': UpdateFedcmFlowBodySchema['~standard'] },
  json: { '~standard': UpdateFedcmFlowBodySchema['~standard'] },
  response: { '~standard': SuccessfulNativeLoginSchema['~standard'] },
})

export const postSelfServiceLoginHandler = defineHandler({
  query: { '~standard': type({ flow: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  form: { '~standard': UpdateLoginFlowBodySchema['~standard'] },
  json: { '~standard': UpdateLoginFlowBodySchema['~standard'] },
  response: { '~standard': SuccessfulNativeLoginSchema['~standard'] },
})

export const getSelfServiceLoginApiHandler = defineHandler({
  query: {
    '~standard': type({
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'aal?': 'string',
      'return_session_token_exchange_code?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'return_to?': 'string',
      'organization?': 'string',
      'via?': 'string',
      'identity_schema?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-session-token?': 'string' })['~standard'] },
  response: { '~standard': LoginFlowSchema['~standard'] },
})

export const getSelfServiceLoginBrowserHandler = defineHandler({
  query: {
    '~standard': type({
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'aal?': 'string',
      'return_to?': 'string',
      'login_challenge?': 'string',
      'organization?': 'string',
      'via?': 'string',
      'identity_schema?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': LoginFlowSchema['~standard'] },
})

export const getSelfServiceLoginFlowsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': LoginFlowSchema['~standard'] },
})

export const deleteSelfServiceLoginTestHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
})

export const getSelfServiceLogoutHandler = defineHandler({
  query: { '~standard': type({ 'token?': 'string', 'return_to?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
})

export const deleteSelfServiceLogoutApiHandler = defineHandler({
  json: { '~standard': PerformNativeLogoutBodySchema['~standard'] },
})

export const getSelfServiceLogoutBrowserHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': LogoutFlowSchema['~standard'] },
})

export const postSelfServiceRecoveryHandler = defineHandler({
  query: { '~standard': type({ flow: 'string', 'token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  form: { '~standard': UpdateRecoveryFlowBodySchema['~standard'] },
  json: { '~standard': UpdateRecoveryFlowBodySchema['~standard'] },
  response: { '~standard': RecoveryFlowSchema['~standard'] },
})

export const getSelfServiceRecoveryApiHandler = defineHandler({
  response: { '~standard': RecoveryFlowSchema['~standard'] },
})

export const getSelfServiceRecoveryBrowserHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string', 'skip_settings?': 'string' })['~standard'] },
  response: { '~standard': RecoveryFlowSchema['~standard'] },
})

export const getSelfServiceRecoveryFlowsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': RecoveryFlowSchema['~standard'] },
})

export const postSelfServiceRegistrationHandler = defineHandler({
  query: { '~standard': type({ flow: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  form: { '~standard': UpdateRegistrationFlowBodySchema['~standard'] },
  json: { '~standard': UpdateRegistrationFlowBodySchema['~standard'] },
  response: { '~standard': SuccessfulNativeRegistrationSchema['~standard'] },
})

export const getSelfServiceRegistrationApiHandler = defineHandler({
  query: {
    '~standard': type({
      'return_session_token_exchange_code?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'return_to?': 'string',
      'organization?': 'string',
      'identity_schema?': 'string',
    })['~standard'],
  },
  response: { '~standard': RegistrationFlowSchema['~standard'] },
})

export const getSelfServiceRegistrationBrowserHandler = defineHandler({
  query: {
    '~standard': type({
      'return_to?': 'string',
      'login_challenge?': 'string',
      'after_verification_return_to?': 'string',
      'organization?': 'string',
      'identity_schema?': 'string',
    })['~standard'],
  },
  response: { '~standard': RegistrationFlowSchema['~standard'] },
})

export const getSelfServiceRegistrationFlowsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': RegistrationFlowSchema['~standard'] },
})

export const postSelfServiceSettingsHandler = defineHandler({
  query: { '~standard': type({ flow: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  form: {
    '~standard': type('unknown')
      .pipe((data, ctx) => {
        for (const branch of [
          type(UpdateSettingsFlowWithPasswordMethodSchema).and({ method: "'password'" }),
          type(UpdateSettingsFlowWithProfileMethodSchema).and({ method: "'profile'" }),
          type(UpdateSettingsFlowWithOidcMethodSchema).and({ method: "'oidc'" }),
          type(UpdateSettingsFlowWithSamlMethodSchema).and({ method: "'saml'" }),
          type({
            'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
            method: type('string').describe(
              'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
            ),
            'totp_code?': type('string').describe(
              'ValidationTOTP must contain a valid TOTP based on the',
            ),
            'totp_unlink?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe(
                'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
              ),
            'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
          }).describe('Update Settings Flow with TOTP Method'),
          type(UpdateSettingsFlowWithWebAuthnMethodSchema).and({ method: "'webauthn'" }),
          type({
            'csrf_token?': type('string').describe('CSRFToken is the anti-CSRF token'),
            'lookup_secret_confirm?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('If set to true will save the regenerated lookup secrets'),
            'lookup_secret_disable?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('Disables this method if true.'),
            'lookup_secret_regenerate?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('If set to true will regenerate the lookup secrets'),
            'lookup_secret_reveal?': type(
              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
            )
              .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
              .describe('If set to true will reveal the lookup secrets'),
            method: type('string').describe(
              'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
            ),
            'transient_payload?': type({}).describe('Transient data to pass along to any webhooks'),
          }).describe('Update Settings Flow with Lookup Method'),
          type(UpdateSettingsFlowWithPasskeyMethodSchema).and({ method: "'passkey'" }),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      })
      .describe('Update Settings Flow Request Body')['~standard'],
  },
  json: { '~standard': UpdateSettingsFlowBodySchema['~standard'] },
  response: { '~standard': SettingsFlowSchema['~standard'] },
})

export const getSelfServiceSettingsApiHandler = defineHandler({
  query: { '~standard': type({ 'organization?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string' })['~standard'] },
  response: { '~standard': SettingsFlowSchema['~standard'] },
})

export const getSelfServiceSettingsBrowserHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string', 'organization?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': SettingsFlowSchema['~standard'] },
})

export const getSelfServiceSettingsFlowsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  response: { '~standard': SettingsFlowSchema['~standard'] },
})

export const postSelfServiceVerificationHandler = defineHandler({
  query: { '~standard': type({ flow: 'string', 'token?': 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  form: { '~standard': UpdateVerificationFlowBodySchema['~standard'] },
  json: { '~standard': UpdateVerificationFlowBodySchema['~standard'] },
  response: { '~standard': VerificationFlowSchema['~standard'] },
})

export const getSelfServiceVerificationApiHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string' })['~standard'] },
  response: { '~standard': VerificationFlowSchema['~standard'] },
})

export const getSelfServiceVerificationBrowserHandler = defineHandler({
  query: { '~standard': type({ 'return_to?': 'string' })['~standard'] },
  response: { '~standard': VerificationFlowSchema['~standard'] },
})

export const getSelfServiceVerificationFlowsHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'cookie?': 'string' })['~standard'] },
  response: { '~standard': VerificationFlowSchema['~standard'] },
})

export const getSessionsHandler = defineHandler({
  query: {
    '~standard': type({
      'per_page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page_size?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 500n || ctx.mustBe('at most 500')),
      'page_token?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  response: { '~standard': type(SessionSchema).array()['~standard'] },
})

export const deleteSessionsHandler = defineHandler({
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  response: { '~standard': DeleteMySessionsCountSchema['~standard'] },
})

export const getSessionsTokenExchangeHandler = defineHandler({
  query: { '~standard': type({ init_code: 'string', return_to_code: 'string' })['~standard'] },
  response: { '~standard': SuccessfulNativeLoginSchema['~standard'] },
})

export const getSessionsWhoamiHandler = defineHandler({
  query: { '~standard': type({ 'tokenize_as?': 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
  response: { '~standard': SessionSchema['~standard'] },
})

export const deleteSessionsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-session-token?': 'string', 'cookie?': 'string' })['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: {
    '~standard': type({ version: type('string').describe('The version of Ory Kratos.') })[
      '~standard'
    ],
  },
})
