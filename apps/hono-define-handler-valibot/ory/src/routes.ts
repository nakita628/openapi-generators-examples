import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const NullTime2Schema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type NullTime2 = v.InferOutput<typeof NullTime2Schema>

export const IdentityCredentialsLookupSecretCodeSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.string(), v.description('A recovery code')),
      used_at: NullTime2Schema,
    }),
  ),
  v.description('Recovery codes can be used once and are invalidated after use.'),
)

export type IdentityCredentialsLookupSecretCode = v.InferOutput<
  typeof IdentityCredentialsLookupSecretCodeSchema
>

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = v.pipe(
  v.partial(
    v.object({
      codes: v.pipe(
        v.array(IdentityCredentialsLookupSecretCodeSchema),
        v.description('Codes is a list of "lookup secret" codes configured for the user.'),
      ),
    }),
  ),
  v.description('Create Identity and Import Lookup Secret Credentials Configuration'),
)

export type AdminIdentityImportCredentialsLookupSecretConfig = v.InferOutput<
  typeof AdminIdentityImportCredentialsLookupSecretConfigSchema
>

export const AdminIdentityImportCredentialsLookupSecretSchema = v.pipe(
  v.partial(v.object({ config: AdminIdentityImportCredentialsLookupSecretConfigSchema })),
  v.description('Create Identity and Import Lookup Secret Credentials'),
)

export type AdminIdentityImportCredentialsLookupSecret = v.InferOutput<
  typeof AdminIdentityImportCredentialsLookupSecretSchema
>

export const AuthenticatorTransportSchema = v.pipe(
  v.string(),
  v.description(
    "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
  ),
)

export type AuthenticatorTransport = v.InferOutput<typeof AuthenticatorTransportSchema>

export const CodeChannelSchema = v.string()

export type CodeChannel = v.InferOutput<typeof CodeChannelSchema>

export const DefaultErrorSchema = v.pipe(
  v.any(),
  v.description(
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  ),
)

export type DefaultError = v.InferOutput<typeof DefaultErrorSchema>

export const EnumeratedSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type Enumerated = v.InferOutput<typeof EnumeratedSchema>

export const DeviceAuthnAndroidRootOfTrustSchema = v.partial(
  v.object({
    device_locked: v.boolean(),
    verified_boot_hash: v.array(v.pipe(v.number(), v.integer())),
    verified_boot_key: v.array(v.pipe(v.number(), v.integer())),
    verified_boot_state: EnumeratedSchema,
  }),
)

export type DeviceAuthnAndroidRootOfTrust = v.InferOutput<
  typeof DeviceAuthnAndroidRootOfTrustSchema
>

export const DeviceAuthnAndroidAuthorizationListSchema = v.pipe(
  v.partial(
    v.object({
      active_date_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      algorithm: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      application_id: v.array(v.pipe(v.number(), v.integer())),
      attestation_application_id: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_brand: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_device: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_imei: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_manufacturer: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_meid: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_model: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_product: v.array(v.pipe(v.number(), v.integer())),
      attestation_id_serial: v.array(v.pipe(v.number(), v.integer())),
      auth_timeout: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      boot_patch_level: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      creation_date_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      digest: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      ec_curve: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      key_size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      origin: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      origination_expire_date_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      os_patch_level: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      os_version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      purpose: v.array(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      root_of_trust: DeviceAuthnAndroidRootOfTrustSchema,
      usage_expire_date_time: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      user_auth_type: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      vendor_patch_level: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.description(
    'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  ),
)

export type DeviceAuthnAndroidAuthorizationList = v.InferOutput<
  typeof DeviceAuthnAndroidAuthorizationListSchema
>

export const DeviceAuthnAndroidKeyDescriptionSchema = v.pipe(
  v.partial(
    v.object({
      attestation_security_level: EnumeratedSchema,
      attestation_version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      keymaster_security_level: EnumeratedSchema,
      keymaster_version: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      software_enforced: DeviceAuthnAndroidAuthorizationListSchema,
      tee_enforced: DeviceAuthnAndroidAuthorizationListSchema,
    }),
  ),
  v.description(
    'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  ),
)

export type DeviceAuthnAndroidKeyDescription = v.InferOutput<
  typeof DeviceAuthnAndroidKeyDescriptionSchema
>

export const DeviceAuthnIOSAttStmtSchema = v.pipe(
  v.partial(
    v.object({
      x5c: v.pipe(
        v.array(v.array(v.pipe(v.number(), v.integer()))),
        v.description(
          'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
        ),
      ),
    }),
  ),
  v.description(
    'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  ),
)

export type DeviceAuthnIOSAttStmt = v.InferOutput<typeof DeviceAuthnIOSAttStmtSchema>

export const DeviceAuthnIOSAttestationSchema = v.pipe(
  v.partial(
    v.object({
      att_stmt: DeviceAuthnIOSAttStmtSchema,
      auth_data: v.array(v.pipe(v.number(), v.integer())),
      fmt: v.string(),
    }),
  ),
  v.description(
    'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  ),
)

export type DeviceAuthnIOSAttestation = v.InferOutput<typeof DeviceAuthnIOSAttestationSchema>

export const DeviceAuthnAttestationSchema = v.pipe(
  v.partial(
    v.object({
      android: DeviceAuthnAndroidKeyDescriptionSchema,
      ios: DeviceAuthnIOSAttestationSchema,
    }),
  ),
  v.description("Exactly one of `android` or `ios` is set, matching the key's device_type."),
)

export type DeviceAuthnAttestation = v.InferOutput<typeof DeviceAuthnAttestationSchema>

export const DeviceTypeSchema = v.pipe(
  v.picklist(['Android', 'iOS']),
  v.description('"Android" and "iOS" use different attestation and signature encodings.'),
)

export type DeviceType = v.InferOutput<typeof DeviceTypeSchema>

export const PINConfigSchema = v.pipe(
  v.partial(
    v.object({
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the pin_secret was first issued.'),
      ),
      failed_attempts: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(0n),
          v.maxValue(18446744073709551615n),
        ),
        v.description(
          'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
        ),
      ),
      pin_secret: v.pipe(
        v.string(),
        v.description(
          'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
        ),
        v.metadata({ writeOnly: true }),
      ),
      rotated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'When the pin_secret was last rotated. Omitted if the secret was never\nrotated.',
        ),
      ),
    }),
  ),
  v.description(
    'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
  ),
)

export type PINConfig = v.InferOutput<typeof PINConfigSchema>

export const KeyStateSchema = v.pipe(
  v.picklist(['initial', 'confirmed', 'locked']),
  v.description(
    'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
  ),
)

export type KeyState = v.InferOutput<typeof KeyStateSchema>

export const UserVerificationSchema = v.pipe(
  v.picklist(['pin', 'platform', 'none']),
  v.description(
    '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
  ),
)

export type UserVerification = v.InferOutput<typeof UserVerificationSchema>

export const DeviceAuthnKeySchema = v.pipe(
  v.partial(
    v.object({
      attestation: DeviceAuthnAttestationSchema,
      client_key_id: v.pipe(
        v.string(),
        v.description(
          "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
        ),
      ),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the key was enrolled. Only used for troubleshooting and UI.'),
      ),
      device_name: v.pipe(
        v.string(),
        v.description(
          'A human-readable name for the device, helping the user tell this key\napart from others.',
        ),
      ),
      device_type: DeviceTypeSchema,
      pin: PINConfigSchema,
      public_key: v.pipe(
        v.string(),
        v.description(
          "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
        ),
      ),
      relaxed_attestation_expires_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
        ),
      ),
      state: KeyStateSchema,
      user_verification: UserVerificationSchema,
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
        ),
      ),
    }),
  ),
  v.description(
    "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
  ),
)

export type DeviceAuthnKey = v.InferOutput<typeof DeviceAuthnKeySchema>

export const DurationSchema = v.pipe(
  v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  v.description(
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  ),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const IDSchema = v.pipe(
  v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)

export type ID = v.InferOutput<typeof IDSchema>

export const JSONRawMessageSchema = v.object({})

export type JSONRawMessage = v.InferOutput<typeof JSONRawMessageSchema>

export const NullBoolSchema = v.nullable(v.boolean())

export type NullBool = v.InferOutput<typeof NullBoolSchema>

export const NullIntSchema = v.nullable(v.pipe(v.number(), v.integer()))

export type NullInt = v.InferOutput<typeof NullIntSchema>

export const NullStringSchema = v.nullable(v.string())

export type NullString = v.InferOutput<typeof NullStringSchema>

export const NullTimeSchema = v.nullable(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)

export type NullTime = v.InferOutput<typeof NullTimeSchema>

export const NullUUIDSchema = v.nullable(v.string())

export type NullUUID = v.InferOutput<typeof NullUUIDSchema>

export const OAuth2ClientSchema = v.partial(
  v.object({
    access_token_strategy: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
      ),
    ),
    allowed_cors_origins: v.array(v.string()),
    audience: v.array(v.string()),
    authorization_code_grant_access_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    authorization_code_grant_id_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    authorization_code_grant_refresh_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    backchannel_logout_session_required: v.pipe(
      v.boolean(),
      v.description(
        'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
      ),
    ),
    backchannel_logout_uri: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
      ),
    ),
    client_credentials_grant_access_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    client_id: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
      ),
    ),
    client_name: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
      ),
    ),
    client_secret: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
      ),
    ),
    client_secret_expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
      ),
    ),
    client_uri: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
      ),
    ),
    contacts: v.array(v.string()),
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
      ),
    ),
    frontchannel_logout_session_required: v.pipe(
      v.boolean(),
      v.description(
        'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
      ),
    ),
    frontchannel_logout_uri: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
      ),
    ),
    grant_types: v.array(v.string()),
    implicit_grant_access_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    implicit_grant_id_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    jwks: v.pipe(
      v.any(),
      v.description(
        "OAuth 2.0 Client JSON Web Key Set  Client's JSON Web Key Set [JWK] document, passed by value. The semantics of the jwks parameter are the same as the jwks_uri parameter, other than that the JWK Set is passed by value, rather than by reference. This parameter is intended only to be used by Clients that, for some reason, are unable to use the jwks_uri parameter, for instance, by native applications that might not have a location to host the contents of the JWK Set. If a Client can use jwks_uri, it MUST NOT use jwks. One significant downside of jwks is that it does not enable key rotation (which jwks_uri does, as described in Section 10 of OpenID Connect Core 1.0 [OpenID.Core]). The jwks_uri and jwks parameters MUST NOT be used together.",
      ),
    ),
    jwks_uri: v.pipe(
      v.string(),
      v.description(
        "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
      ),
    ),
    jwt_bearer_grant_access_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    logo_uri: v.pipe(
      v.string(),
      v.description("OAuth 2.0 Client Logo URI  A URL string referencing the client's logo."),
    ),
    metadata: v.any(),
    owner: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
      ),
    ),
    policy_uri: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
      ),
    ),
    post_logout_redirect_uris: v.array(v.string()),
    redirect_uris: v.array(v.string()),
    refresh_token_grant_access_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    refresh_token_grant_id_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    refresh_token_grant_refresh_token_lifespan: v.pipe(
      v.string(),
      v.description('Specify a time duration in milliseconds, seconds, minutes, hours.'),
    ),
    registration_access_token: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
      ),
    ),
    registration_client_uri: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
      ),
    ),
    request_object_signing_alg: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
      ),
    ),
    request_uris: v.array(v.string()),
    response_types: v.array(v.string()),
    scope: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
      ),
    ),
    sector_identifier_uri: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
      ),
    ),
    skip_consent: v.pipe(
      v.boolean(),
      v.description(
        'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
      ),
    ),
    skip_logout_consent: v.pipe(
      v.boolean(),
      v.description(
        'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
      ),
    ),
    subject_type: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
      ),
    ),
    token_endpoint_auth_method: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
      ),
    ),
    token_endpoint_auth_signing_alg: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
      ),
    ),
    tos_uri: v.pipe(
      v.string(),
      v.description(
        'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
      ),
    ),
    userinfo_signed_response_alg: v.pipe(
      v.string(),
      v.description(
        'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
      ),
    ),
  }),
)

export type OAuth2Client = v.InferOutput<typeof OAuth2ClientSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = v.pipe(
  v.partial(
    v.object({
      acr_values: v.pipe(
        v.array(v.string()),
        v.description(
          'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
        ),
      ),
      display: v.pipe(
        v.string(),
        v.description(
          'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
        ),
      ),
      id_token_hint_claims: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
        ),
      ),
      login_hint: v.pipe(
        v.string(),
        v.description(
          'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
        ),
      ),
      ui_locales: v.pipe(
        v.array(v.string()),
        v.description(
          'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
        ),
      ),
    }),
  ),
  v.description(
    'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
  ),
)

export type OAuth2ConsentRequestOpenIDConnectContext = v.InferOutput<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2LoginChallengeParamsSchema = v.object({})

export type OAuth2LoginChallengeParams = v.InferOutput<typeof OAuth2LoginChallengeParamsSchema>

export const OAuth2LoginRequestSchema = v.pipe(
  v.partial(
    v.object({
      challenge: v.pipe(
        v.string(),
        v.description(
          'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
        ),
      ),
      client: OAuth2ClientSchema,
      oidc_context: OAuth2ConsentRequestOpenIDConnectContextSchema,
      request_url: v.pipe(
        v.string(),
        v.description(
          'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
        ),
      ),
      requested_access_token_audience: v.array(v.string()),
      requested_scope: v.array(v.string()),
      session_id: v.pipe(
        v.string(),
        v.description(
          'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
        ),
      ),
      skip: v.pipe(
        v.boolean(),
        v.description(
          'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
        ),
      ),
      subject: v.pipe(
        v.string(),
        v.description(
          'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
        ),
      ),
    }),
  ),
  v.description('OAuth2LoginRequest struct for OAuth2LoginRequest'),
)

export type OAuth2LoginRequest = v.InferOutput<typeof OAuth2LoginRequestSchema>

export const ProviderSchema = v.partial(
  v.object({
    client_id: v.pipe(v.string(), v.description("The RP's client identifier, issued by the IdP.")),
    config_url: v.pipe(v.string(), v.description('A full path of the IdP config file.')),
    domain_hint: v.pipe(
      v.string(),
      v.description(
        'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
      ),
    ),
    fields: v.pipe(
      v.array(v.string()),
      v.description(
        'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
      ),
    ),
    login_hint: v.pipe(
      v.string(),
      v.description(
        'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
      ),
    ),
    nonce: v.pipe(
      v.string(),
      v.description(
        'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
      ),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.string()),
      v.description(
        'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
      ),
    ),
  }),
)

export type Provider = v.InferOutput<typeof ProviderSchema>

export const TimeSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const UUIDSchema = v.string()

export type UUID = v.InferOutput<typeof UUIDSchema>

export const UpdateFedcmFlowBodySchema = v.object({
  csrf_token: v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token.')),
  nonce: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
      ),
    ),
  ),
  token: v.pipe(
    v.string(),
    v.description('Token contains the result of `navigator.credentials.get`.'),
  ),
  transient_payload: v.optional(
    v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks.')),
  ),
})

export type UpdateFedcmFlowBody = v.InferOutput<typeof UpdateFedcmFlowBodySchema>

export const AuthenticatorAssuranceLevelSchema = v.pipe(
  v.picklist(['aal0', 'aal1', 'aal2', 'aal3']),
  v.description(
    'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
  ),
)

export type AuthenticatorAssuranceLevel = v.InferOutput<typeof AuthenticatorAssuranceLevelSchema>

export const IdentityPatchResponseSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(
        v.picklist(['create', 'error']),
        v.description(
          'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
        ),
      ),
      error: DefaultErrorSchema,
      identity: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The identity ID payload of this patch'),
      ),
      patch_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID of this patch response, if an ID was specified in the patch.'),
      ),
    }),
  ),
  v.description('Response for a single identity patch'),
)

export type IdentityPatchResponse = v.InferOutput<typeof IdentityPatchResponseSchema>

export const BatchPatchIdentitiesResponseSchema = v.pipe(
  v.partial(
    v.object({
      identities: v.pipe(
        v.array(IdentityPatchResponseSchema),
        v.description('The patch responses for the individual identities.'),
      ),
    }),
  ),
  v.description('Patch identities response'),
)

export type BatchPatchIdentitiesResponse = v.InferOutput<typeof BatchPatchIdentitiesResponseSchema>

export const ConsistencyRequestParametersSchema = v.pipe(
  v.partial(
    v.object({
      consistency: v.pipe(
        v.picklist(['', 'strong', 'eventual']),
        v.description(
          'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
        ),
      ),
    }),
  ),
  v.description('Control API consistency guarantees'),
)

export type ConsistencyRequestParameters = v.InferOutput<typeof ConsistencyRequestParametersSchema>

export const ContinueWithVerificationUiFlowSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the verification flow'),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      ),
    ),
  ),
  verifiable_address: v.pipe(
    v.string(),
    v.description('The address that should be verified in this flow'),
  ),
})

export type ContinueWithVerificationUiFlow = v.InferOutput<
  typeof ContinueWithVerificationUiFlowSchema
>

export const ContinueWithVerificationUiSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('show_verification_ui'),
      v.description(
        'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
      ),
    ),
    flow: ContinueWithVerificationUiFlowSchema,
  }),
  v.description('Indicates, that the UI flow could be continued by showing a verification ui'),
)

export type ContinueWithVerificationUi = v.InferOutput<typeof ContinueWithVerificationUiSchema>

export const ContinueWithSetOrySessionTokenSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('set_ory_session_token'),
      v.description(
        'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
      ),
    ),
    ory_session_token: v.pipe(v.string(), v.description('Token is the token of the session')),
  }),
  v.description(
    'Indicates that a session was issued, and the application should use this token for authenticated requests',
  ),
)

export type ContinueWithSetOrySessionToken = v.InferOutput<
  typeof ContinueWithSetOrySessionTokenSchema
>

export const ContinueWithSettingsUiFlowSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the settings flow'),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      ),
    ),
  ),
})

export type ContinueWithSettingsUiFlow = v.InferOutput<typeof ContinueWithSettingsUiFlowSchema>

export const ContinueWithSettingsUiSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('show_settings_ui'),
      v.description(
        'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
      ),
    ),
    flow: ContinueWithSettingsUiFlowSchema,
  }),
  v.description('Indicates, that the UI flow could be continued by showing a settings ui'),
)

export type ContinueWithSettingsUi = v.InferOutput<typeof ContinueWithSettingsUiSchema>

export const ContinueWithRecoveryUiFlowSchema = v.object({
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('The ID of the recovery flow'),
  ),
  url: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      ),
    ),
  ),
})

export type ContinueWithRecoveryUiFlow = v.InferOutput<typeof ContinueWithRecoveryUiFlowSchema>

export const ContinueWithRecoveryUiSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('show_recovery_ui'),
      v.description(
        'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
      ),
    ),
    flow: ContinueWithRecoveryUiFlowSchema,
  }),
  v.description('Indicates, that the UI flow could be continued by showing a recovery ui'),
)

export type ContinueWithRecoveryUi = v.InferOutput<typeof ContinueWithRecoveryUiSchema>

export const ContinueWithRedirectBrowserToSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('redirect_browser_to'),
      v.description(
        'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
      ),
    ),
    redirect_browser_to: v.pipe(v.string(), v.description('The URL to redirect the browser to')),
  }),
  v.description('Indicates, that the UI flow could be continued by showing a recovery ui'),
)

export type ContinueWithRedirectBrowserTo = v.InferOutput<
  typeof ContinueWithRedirectBrowserToSchema
>

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = v.pipe(
  v.object({
    ciphertext: v.pipe(
      v.string(),
      v.description('The base64-encoded HPKE ciphertext of the sealed pin_secret.'),
    ),
    enc: v.pipe(
      v.string(),
      v.description(
        'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
      ),
    ),
  }),
  v.description(
    'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
  ),
)

export type ContinueWithDeviceAuthnPinEntryUiData = v.InferOutput<
  typeof ContinueWithDeviceAuthnPinEntryUiDataSchema
>

export const ContinueWithDeviceAuthnPinEntryUiSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.literal('show_pin_entry_ui'),
      v.description(
        'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
      ),
    ),
    data: v.pipe(
      ContinueWithDeviceAuthnPinEntryUiDataSchema,
      v.description(
        "The one-time HPKE-sealed pin_secret material the device opens to bind the user's PIN after a PIN-protected DeviceAuthn enrollment or secret rotation.",
      ),
    ),
  }),
  v.description(
    "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
  ),
)

export type ContinueWithDeviceAuthnPinEntryUi = v.InferOutput<
  typeof ContinueWithDeviceAuthnPinEntryUiSchema
>

export const ContinueWithSchema = v.union([
  v.intersect([
    ContinueWithVerificationUiSchema,
    v.object({ action: v.literal('show_verification_ui') }),
  ]),
  v.intersect([
    ContinueWithSetOrySessionTokenSchema,
    v.object({ action: v.literal('set_ory_session_token') }),
  ]),
  v.intersect([ContinueWithSettingsUiSchema, v.object({ action: v.literal('show_settings_ui') })]),
  v.intersect([ContinueWithRecoveryUiSchema, v.object({ action: v.literal('show_recovery_ui') })]),
  v.intersect([
    ContinueWithRedirectBrowserToSchema,
    v.object({ action: v.literal('redirect_browser_to') }),
  ]),
  v.intersect([
    ContinueWithDeviceAuthnPinEntryUiSchema,
    v.object({ action: v.literal('show_pin_entry_ui') }),
  ]),
])

export type ContinueWith = v.InferOutput<typeof ContinueWithSchema>

export const CourierMessageStatusSchema = v.pipe(
  v.picklist(['queued', 'sent', 'processing', 'abandoned']),
  v.description("A Message's Status"),
)

export type CourierMessageStatus = v.InferOutput<typeof CourierMessageStatusSchema>

export const CourierMessageTypeSchema = v.pipe(
  v.picklist(['email', 'phone']),
  v.description('It can either be `email` or `phone`'),
)

export type CourierMessageType = v.InferOutput<typeof CourierMessageTypeSchema>

export const CreateFedcmFlowResponseSchema = v.pipe(
  v.partial(v.object({ csrf_token: v.string(), providers: v.array(ProviderSchema) })),
  v.description('Contains a list of all available FedCM providers.'),
)

export type CreateFedcmFlowResponse = v.InferOutput<typeof CreateFedcmFlowResponseSchema>

export const IdentityWithCredentialsOidcConfigProviderSchema = v.pipe(
  v.object({
    organization: v.optional(NullUUIDSchema),
    provider: v.pipe(
      v.string(),
      v.description(
        'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
      ),
    ),
    subject: v.pipe(
      v.string(),
      v.description(
        'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
      ),
    ),
    use_auto_link: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
        ),
      ),
    ),
  }),
  v.description('Create Identity and Import Social Sign In Credentials Configuration'),
)

export type IdentityWithCredentialsOidcConfigProvider = v.InferOutput<
  typeof IdentityWithCredentialsOidcConfigProviderSchema
>

export const IdentityWithCredentialsOidcConfigSchema = v.partial(
  v.object({
    providers: v.pipe(
      v.array(IdentityWithCredentialsOidcConfigProviderSchema),
      v.description('A list of OpenID Connect Providers'),
    ),
  }),
)

export type IdentityWithCredentialsOidcConfig = v.InferOutput<
  typeof IdentityWithCredentialsOidcConfigSchema
>

export const IdentityWithCredentialsOidcSchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsOidcConfigSchema })),
  v.description('Create Identity and Import Social Sign In Credentials'),
)

export type IdentityWithCredentialsOidc = v.InferOutput<typeof IdentityWithCredentialsOidcSchema>

export const IdentityCredentialsWebAuthnAttestationSchema = v.partial(
  v.object({
    authenticator_data: v.array(v.pipe(v.number(), v.integer())),
    client_dataJSON: v.array(v.pipe(v.number(), v.integer())),
    client_data_hash: v.array(v.pipe(v.number(), v.integer())),
    object: v.array(v.pipe(v.number(), v.integer())),
    public_key_algorithm: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type IdentityCredentialsWebAuthnAttestation = v.InferOutput<
  typeof IdentityCredentialsWebAuthnAttestationSchema
>

export const IdentityCredentialsWebAuthnAuthenticatorSchema = v.partial(
  v.object({
    aaguid: v.array(v.pipe(v.number(), v.integer())),
    clone_warning: v.boolean(),
    sign_count: v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295)),
  }),
)

export type IdentityCredentialsWebAuthnAuthenticator = v.InferOutput<
  typeof IdentityCredentialsWebAuthnAuthenticatorSchema
>

export const IdentityCredentialsWebAuthnFlagsSchema = v.partial(
  v.object({
    backup_eligible: v.boolean(),
    backup_state: v.boolean(),
    user_present: v.boolean(),
    user_verified: v.boolean(),
  }),
)

export type IdentityCredentialsWebAuthnFlags = v.InferOutput<
  typeof IdentityCredentialsWebAuthnFlagsSchema
>

export const IdentityCredentialsWebAuthnSchema = v.partial(
  v.object({
    added_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    attestation: IdentityCredentialsWebAuthnAttestationSchema,
    attestation_type: v.string(),
    authenticator: IdentityCredentialsWebAuthnAuthenticatorSchema,
    display_name: v.string(),
    flags: IdentityCredentialsWebAuthnFlagsSchema,
    id: v.array(v.pipe(v.number(), v.integer())),
    is_passwordless: v.boolean(),
    public_key: v.array(v.pipe(v.number(), v.integer())),
    transport: v.array(AuthenticatorTransportSchema),
  }),
)

export type IdentityCredentialsWebAuthn = v.InferOutput<typeof IdentityCredentialsWebAuthnSchema>

export const IdentityCredentialsWebAuthnListSchema = v.array(IdentityCredentialsWebAuthnSchema)

export type IdentityCredentialsWebAuthnList = v.InferOutput<
  typeof IdentityCredentialsWebAuthnListSchema
>

export const IdentityWithCredentialsPasskeyConfigSchema = v.pipe(
  v.partial(
    v.object({
      credentials: IdentityCredentialsWebAuthnListSchema,
      user_handle: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('UserHandle is the user handle of the webauthn credential.'),
      ),
    }),
  ),
  v.description('Create Identity and Import Passkey Credentials Configuration'),
)

export type IdentityWithCredentialsPasskeyConfig = v.InferOutput<
  typeof IdentityWithCredentialsPasskeyConfigSchema
>

export const IdentityWithCredentialsPasskeySchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsPasskeyConfigSchema })),
  v.description('Create Identity and Import Passkey Credentials'),
)

export type IdentityWithCredentialsPasskey = v.InferOutput<
  typeof IdentityWithCredentialsPasskeySchema
>

export const IdentityWithCredentialsPasswordConfigSchema = v.pipe(
  v.partial(
    v.object({
      hashed_password: v.pipe(
        v.string(),
        v.description(
          'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
        ),
      ),
      password: v.pipe(
        v.string(),
        v.description('The password in plain text if no hash is available.'),
      ),
      use_password_migration_hook: v.pipe(
        v.boolean(),
        v.description(
          'If set to true, the password will be migrated using the password migration hook.',
        ),
      ),
    }),
  ),
  v.description('Create Identity and Import Password Credentials Configuration'),
)

export type IdentityWithCredentialsPasswordConfig = v.InferOutput<
  typeof IdentityWithCredentialsPasswordConfigSchema
>

export const IdentityWithCredentialsPasswordSchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsPasswordConfigSchema })),
  v.description('Create Identity and Import Password Credentials'),
)

export type IdentityWithCredentialsPassword = v.InferOutput<
  typeof IdentityWithCredentialsPasswordSchema
>

export const IdentityWithCredentialsSamlConfigProviderSchema = v.pipe(
  v.object({
    organization: v.optional(NullUUIDSchema),
    provider: v.pipe(v.string(), v.description('The SAML provider to link the subject to.')),
    subject: v.pipe(
      v.string(),
      v.description(
        'The unique subject of the SAML connection. This value must be immutable at the source.',
      ),
    ),
  }),
  v.description('Payload of specific SAML provider'),
)

export type IdentityWithCredentialsSamlConfigProvider = v.InferOutput<
  typeof IdentityWithCredentialsSamlConfigProviderSchema
>

export const IdentityWithCredentialsSamlConfigSchema = v.pipe(
  v.partial(
    v.object({
      providers: v.pipe(
        v.array(IdentityWithCredentialsSamlConfigProviderSchema),
        v.description('A list of SAML Providers'),
      ),
    }),
  ),
  v.description('Payload of SAML providers'),
)

export type IdentityWithCredentialsSamlConfig = v.InferOutput<
  typeof IdentityWithCredentialsSamlConfigSchema
>

export const IdentityWithCredentialsSamlSchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsSamlConfigSchema })),
  v.description('Payload to import SAML credentials'),
)

export type IdentityWithCredentialsSaml = v.InferOutput<typeof IdentityWithCredentialsSamlSchema>

export const IdentityWithCredentialsTotpConfigSchema = v.pipe(
  v.partial(
    v.object({
      totp_url: v.pipe(
        v.string(),
        v.description(
          'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
        ),
      ),
    }),
  ),
  v.description('Create Identity and Import TOTP 2FA Credentials Configuration'),
)

export type IdentityWithCredentialsTotpConfig = v.InferOutput<
  typeof IdentityWithCredentialsTotpConfigSchema
>

export const IdentityWithCredentialsTotpSchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsTotpConfigSchema })),
  v.description('Create Identity and Import TOTP 2FA Credentials'),
)

export type IdentityWithCredentialsTotp = v.InferOutput<typeof IdentityWithCredentialsTotpSchema>

export const IdentityWithCredentialsWebAuthnConfigSchema = v.pipe(
  v.partial(
    v.object({
      credentials: IdentityCredentialsWebAuthnListSchema,
      user_handle: v.pipe(
        v.array(v.pipe(v.number(), v.integer())),
        v.description('UserHandle is the user handle of the webauthn credential.'),
      ),
    }),
  ),
  v.description('Create Identity and Import WebAuthn Credentials Configuration'),
)

export type IdentityWithCredentialsWebAuthnConfig = v.InferOutput<
  typeof IdentityWithCredentialsWebAuthnConfigSchema
>

export const IdentityWithCredentialsWebAuthnSchema = v.pipe(
  v.partial(v.object({ config: IdentityWithCredentialsWebAuthnConfigSchema })),
  v.description('Create Identity and Import WebAuthn Credentials'),
)

export type IdentityWithCredentialsWebAuthn = v.InferOutput<
  typeof IdentityWithCredentialsWebAuthnSchema
>

export const IdentityWithCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      lookup_secret: AdminIdentityImportCredentialsLookupSecretSchema,
      oidc: IdentityWithCredentialsOidcSchema,
      passkey: IdentityWithCredentialsPasskeySchema,
      password: IdentityWithCredentialsPasswordSchema,
      saml: IdentityWithCredentialsSamlSchema,
      totp: IdentityWithCredentialsTotpSchema,
      webauthn: IdentityWithCredentialsWebAuthnSchema,
    }),
  ),
  v.description('Create Identity and Import Credentials'),
)

export type IdentityWithCredentials = v.InferOutput<typeof IdentityWithCredentialsSchema>

export const RecoveryIdentityAddressSchema = v.object({
  break_glass_for_organization: v.optional(NullUUIDSchema),
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
    ),
  ),
  value: v.string(),
  via: v.string(),
})

export type RecoveryIdentityAddress = v.InferOutput<typeof RecoveryIdentityAddressSchema>

export const IdentityVerifiableAddressStatusSchema = v.pipe(
  v.string(),
  v.description(
    'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
  ),
)

export type IdentityVerifiableAddressStatus = v.InferOutput<
  typeof IdentityVerifiableAddressStatusSchema
>

export const VerifiableIdentityAddressSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this entry was created'),
        v.metadata({ examples: ['2014-01-01T23:28:56.782Z'] }),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The ID'),
      ),
    ),
    status: IdentityVerifiableAddressStatusSchema,
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When this entry was last updated'),
        v.metadata({ examples: ['2014-01-01T23:28:56.782Z'] }),
      ),
    ),
    value: v.pipe(v.string(), v.description('The address value\n\nexample foo@user.com')),
    verified: v.pipe(
      v.boolean(),
      v.description('Indicates if the address has already been verified'),
      v.metadata({ examples: [true] }),
    ),
    verified_at: v.optional(NullTime2Schema),
    via: v.pipe(
      v.picklist(['email', 'sms']),
      v.description('The delivery method'),
      v.metadata({ examples: ['email'] }),
    ),
  }),
  v.description("VerifiableAddress is an identity's verifiable address"),
)

export type VerifiableIdentityAddress = v.InferOutput<typeof VerifiableIdentityAddressSchema>

export const CreateIdentityBodySchema = v.pipe(
  v.object({
    credentials: v.optional(IdentityWithCredentialsSchema),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
        ),
      ),
    ),
    metadata_admin: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
        ),
      ),
    ),
    metadata_public: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
        ),
      ),
    ),
    organization_id: v.optional(NullUUIDSchema),
    recovery_addresses: v.optional(
      v.pipe(
        v.array(RecoveryIdentityAddressSchema),
        v.description(
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.picklist([
          'eu-central',
          'asia-northeast',
          'us-east',
          'us-west',
          'eu',
          'asia',
          'us',
          'global',
        ]),
        v.description(
          'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        ),
      ),
    ),
    schema_id: v.pipe(
      v.string(),
      v.description(
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
      ),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description("State is the identity's state.\nactive StateActive\ninactive StateInactive"),
      ),
    ),
    traits: v.pipe(
      v.object({}),
      v.description(
        "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
      ),
    ),
    verifiable_addresses: v.optional(
      v.pipe(
        v.array(VerifiableIdentityAddressSchema),
        v.description(
          'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
        ),
      ),
    ),
  }),
  v.description('Create Identity Body'),
)

export type CreateIdentityBody = v.InferOutput<typeof CreateIdentityBodySchema>

export const SelfServiceFlowTypeSchema = v.pipe(
  v.string(),
  v.description('The flow type can either be `api` or `browser`.'),
)

export type SelfServiceFlowType = v.InferOutput<typeof SelfServiceFlowTypeSchema>

export const CreateRecoveryCodeForIdentityBodySchema = v.pipe(
  v.object({
    expires_in: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)),
        v.description(
          'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
        ),
      ),
    ),
    flow_type: v.optional(SelfServiceFlowTypeSchema),
    identity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Identity to Recover\n\nThe identity's ID you wish to recover."),
    ),
  }),
  v.description('Create Recovery Code for Identity Request Body'),
)

export type CreateRecoveryCodeForIdentityBody = v.InferOutput<
  typeof CreateRecoveryCodeForIdentityBodySchema
>

export const CreateRecoveryLinkForIdentityBodySchema = v.pipe(
  v.object({
    expires_in: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)),
        v.description(
          'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
        ),
      ),
    ),
    identity_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description("Identity to Recover\n\nThe identity's ID you wish to recover."),
    ),
  }),
  v.description('Create Recovery Link for Identity Request Body'),
)

export type CreateRecoveryLinkForIdentityBody = v.InferOutput<
  typeof CreateRecoveryLinkForIdentityBodySchema
>

export const CreateTestLoginFlowBodySchema = v.object({
  provider_id: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(255)),
    v.description(
      'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
    ),
  ),
})

export type CreateTestLoginFlowBody = v.InferOutput<typeof CreateTestLoginFlowBodySchema>

export const DeleteMySessionsCountSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The number of sessions that were revoked.'),
      ),
    }),
  ),
  v.description('Deleted Session Count'),
)

export type DeleteMySessionsCount = v.InferOutput<typeof DeleteMySessionsCountSchema>

export const GenericErrorSchema = v.object({
  code: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The status code'),
      v.metadata({ examples: [404] }),
    ),
  ),
  debug: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      ),
      v.metadata({ examples: ['SQL field "foo" is not a bool.'] }),
    ),
  ),
  details: v.optional(
    v.pipe(v.partial(v.strictObject({})), v.description('Further error details')),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
      ),
    ),
  ),
  message: v.pipe(
    v.string(),
    v.description("Error message\n\nThe error's message."),
    v.metadata({ examples: ['The resource could not be found'] }),
  ),
  reason: v.optional(
    v.pipe(
      v.string(),
      v.description('A human-readable reason for the error'),
      v.metadata({ examples: ['User with ID 1234 does not exist.'] }),
    ),
  ),
  request: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      ),
      v.metadata({ examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'] }),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description('The status description'),
      v.metadata({ examples: ['Not Found'] }),
    ),
  ),
})

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = v.partial(
  v.object({
    error: GenericErrorSchema,
    redirect_browser_to: v.pipe(
      v.string(),
      v.description('Points to where to redirect the user to next.'),
    ),
  }),
)

export type ErrorAuthenticatorAssuranceLevelNotSatisfied = v.InferOutput<
  typeof ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema
>

export const ErrorGenericSchema = v.pipe(
  v.object({ error: GenericErrorSchema }),
  v.description('The standard Ory JSON API error format.'),
)

export type ErrorGeneric = v.InferOutput<typeof ErrorGenericSchema>

export const ErrorBrowserLocationChangeRequiredSchema = v.partial(
  v.object({
    error: ErrorGenericSchema,
    redirect_browser_to: v.pipe(
      v.string(),
      v.description('Points to where to redirect the user to next.'),
    ),
  }),
)

export type ErrorBrowserLocationChangeRequired = v.InferOutput<
  typeof ErrorBrowserLocationChangeRequiredSchema
>

export const ErrorFlowReplacedSchema = v.pipe(
  v.partial(
    v.object({
      error: GenericErrorSchema,
      use_flow_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The flow ID that should be used for the new flow as it contains the correct messages.',
        ),
      ),
    }),
  ),
  v.description('Is sent when a flow is replaced by a different flow of the same class'),
)

export type ErrorFlowReplaced = v.InferOutput<typeof ErrorFlowReplacedSchema>

export const FlowErrorSchema = v.object({
  created_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
    ),
  ),
  error: v.optional(v.object({})),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description('ID of the error container.'),
  ),
  updated_at: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
    ),
  ),
})

export type FlowError = v.InferOutput<typeof FlowErrorSchema>

export const HealthNotReadyStatusSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Errors contains a list of errors that caused the not ready status.'),
    ),
  }),
)

export type HealthNotReadyStatus = v.InferOutput<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = v.partial(
  v.object({ status: v.pipe(v.string(), v.description('Status always contains "ok".')) }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const IdentityCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      config: JSONRawMessageSchema,
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
      ),
      identifiers: v.pipe(
        v.array(v.string()),
        v.description(
          'Identifiers represent a list of unique identifiers this credential type matches.',
        ),
      ),
      type: v.pipe(
        v.picklist([
          'password',
          'oidc',
          'totp',
          'lookup_secret',
          'webauthn',
          'code',
          'passkey',
          'profile',
          'saml',
          'deviceauthn',
          'identifier_first',
          'link_recovery',
          'code_recovery',
        ]),
        v.description(
          'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        ),
      ),
      updated_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
      ),
      version: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Version refers to the version of the credential. Useful when changing the config schema.',
        ),
      ),
    }),
  ),
  v.description('Credentials represents a specific credential type'),
)

export type IdentityCredentials = v.InferOutput<typeof IdentityCredentialsSchema>

export const NullJsonRawMessageSchema = v.pipe(
  v.nullable(v.any()),
  v.description(
    'NullJSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger and is NULLable-',
  ),
)

export type NullJsonRawMessage = v.InferOutput<typeof NullJsonRawMessageSchema>

export const IdentityTraitsSchema = v.pipe(
  v.any(),
  v.description(
    "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
  ),
)

export type IdentityTraits = v.InferOutput<typeof IdentityTraitsSchema>

export const IdentitySchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
      ),
    ),
    credentials: v.optional(
      v.pipe(
        v.record(v.string(), IdentityCredentialsSchema),
        v.description(
          'Credentials represents all credentials that can be used for authenticating this identity.',
        ),
      ),
    ),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
      ),
    ),
    metadata_admin: v.optional(NullJsonRawMessageSchema),
    metadata_public: v.optional(NullJsonRawMessageSchema),
    organization_id: v.optional(NullUUIDSchema),
    recovery_addresses: v.optional(
      v.pipe(
        v.array(RecoveryIdentityAddressSchema),
        v.description(
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.picklist([
          'eu-central',
          'asia-northeast',
          'us-east',
          'us-west',
          'eu',
          'asia',
          'us',
          'global',
        ]),
        v.description(
          'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        ),
      ),
    ),
    schema_id: v.pipe(
      v.string(),
      v.description(
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
      ),
    ),
    schema_url: v.pipe(
      v.string(),
      v.description(
        "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
      ),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description(
          "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
        ),
      ),
    ),
    state_changed_at: v.optional(NullTime2Schema),
    traits: IdentityTraitsSchema,
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
      ),
    ),
    verifiable_addresses: v.optional(
      v.pipe(
        v.array(VerifiableIdentityAddressSchema),
        v.description(
          'VerifiableAddresses contains all the addresses that can be verified by the user.',
        ),
      ),
    ),
  }),
  v.description(
    'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
  ),
)

export type Identity = v.InferOutput<typeof IdentitySchema>

export const IdentityCredentialsCodeAddressSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('The address for this code')),
    channel: CodeChannelSchema,
  }),
)

export type IdentityCredentialsCodeAddress = v.InferOutput<
  typeof IdentityCredentialsCodeAddressSchema
>

export const IdentityCredentialsCodeSchema = v.pipe(
  v.partial(v.object({ addresses: v.array(IdentityCredentialsCodeAddressSchema) })),
  v.description('CredentialsCode represents a one time login/registration code'),
)

export type IdentityCredentialsCode = v.InferOutput<typeof IdentityCredentialsCodeSchema>

export const IdentityCredentialsOidcProviderSchema = v.partial(
  v.object({
    initial_access_token: v.string(),
    initial_id_token: v.string(),
    initial_refresh_token: v.string(),
    organization: v.string(),
    provider: v.string(),
    subject: v.string(),
    use_auto_link: v.boolean(),
  }),
)

export type IdentityCredentialsOidcProvider = v.InferOutput<
  typeof IdentityCredentialsOidcProviderSchema
>

export const IdentityCredentialsOidcSchema = v.partial(
  v.object({ providers: v.array(IdentityCredentialsOidcProviderSchema) }),
)

export type IdentityCredentialsOidc = v.InferOutput<typeof IdentityCredentialsOidcSchema>

export const IdentityCredentialsPasswordSchema = v.partial(
  v.object({
    hashed_password: v.pipe(
      v.string(),
      v.description('HashedPassword is a hash-representation of the password.'),
    ),
    use_password_migration_hook: v.pipe(
      v.boolean(),
      v.description(
        'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
      ),
    ),
  }),
)

export type IdentityCredentialsPassword = v.InferOutput<typeof IdentityCredentialsPasswordSchema>

export const IdentityPatchSchema = v.pipe(
  v.partial(
    v.object({
      create: CreateIdentityBodySchema,
      patch_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
        ),
      ),
    }),
  ),
  v.description('Payload for patching an identity'),
)

export type IdentityPatch = v.InferOutput<typeof IdentityPatchSchema>

export const IdentitySchemaSchema = v.pipe(v.object({}), v.description('Raw JSON Schema'))

export type IdentitySchema = v.InferOutput<typeof IdentitySchemaSchema>

export const IdentitySchemaContainerSchema = v.pipe(
  v.object({
    id: v.pipe(v.string(), v.description('The ID of the Identity JSON Schema')),
    schema: v.pipe(v.object({}), v.description('The actual Identity JSON Schema')),
  }),
  v.description('An Identity JSON Schema Container'),
)

export type IdentitySchemaContainer = v.InferOutput<typeof IdentitySchemaContainerSchema>

export const IdentitySchemasSchema = v.pipe(
  v.array(IdentitySchemaContainerSchema),
  v.description('List of Identity JSON Schemas'),
)

export type IdentitySchemas = v.InferOutput<typeof IdentitySchemasSchema>

export const JsonPatchSchema = v.pipe(
  v.object({
    from: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        ),
        v.metadata({ examples: ['/name'] }),
      ),
    ),
    op: v.pipe(
      v.string(),
      v.description(
        'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
      ),
      v.metadata({ examples: ['replace'] }),
    ),
    path: v.pipe(
      v.string(),
      v.description(
        'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      ),
      v.metadata({ examples: ['/name'] }),
    ),
    value: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        ),
        v.metadata({ examples: ['foobar'] }),
      ),
    ),
  }),
  v.description('A JSONPatch document as defined by RFC 6902'),
)

export type JsonPatch = v.InferOutput<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = v.pipe(
  v.array(JsonPatchSchema),
  v.description('A JSONPatchDocument request'),
)

export type JsonPatchDocument = v.InferOutput<typeof JsonPatchDocumentSchema>

export const LoginFlowTestStepErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.description('Human-readable message describing the failure.')),
      reason: v.pipe(
        v.string(),
        v.description(
          'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
        ),
      ),
      step: v.pipe(
        v.string(),
        v.description(
          'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
        ),
      ),
    }),
  ),
  v.description(
    'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
  ),
)

export type LoginFlowTestStepError = v.InferOutput<typeof LoginFlowTestStepErrorSchema>

export const LoginFlowTestSchemaValidationErrorSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.description('Human-readable description of the validation failure.'),
      ),
      path: v.pipe(v.string(), v.description('JSON pointer to the field that failed validation.')),
    }),
  ),
  v.description(
    'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
  ),
)

export type LoginFlowTestSchemaValidationError = v.InferOutput<
  typeof LoginFlowTestSchemaValidationErrorSchema
>

export const LoginFlowTestDebugPayloadSchema = v.pipe(
  v.partial(
    v.object({
      error: LoginFlowTestStepErrorSchema,
      id_token_claims: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Claims extracted from the ID token.'),
      ),
      jsonnet_input: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Input JSON that was fed into the Jsonnet mapper.'),
      ),
      jsonnet_mapper_url: v.pipe(
        v.string(),
        v.description('URL of the Jsonnet mapper that was executed on the claims.'),
      ),
      jsonnet_output: v.pipe(
        v.record(v.string(), v.any()),
        v.description('Output JSON returned by the Jsonnet mapper.'),
      ),
      jsonnet_stderr: v.pipe(
        v.string(),
        v.description('Anything the Jsonnet mapper wrote to standard error.'),
      ),
      schema_validation_errors: v.pipe(
        v.array(LoginFlowTestSchemaValidationErrorSchema),
        v.description('Identity-schema validation errors produced from the mapped traits.'),
      ),
      userinfo: v.pipe(
        v.record(v.string(), v.any()),
        v.description("Claims returned from the provider's userinfo endpoint, if any."),
      ),
    }),
  ),
  v.description(
    'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
  ),
)

export type LoginFlowTestDebugPayload = v.InferOutput<typeof LoginFlowTestDebugPayloadSchema>

export const LoginFlowTestContextSchema = v.pipe(
  v.object({
    debug_payload: v.optional(LoginFlowTestDebugPayloadSchema),
    provider_id: v.pipe(
      v.string(),
      v.description('The ID of the OIDC provider this test flow targets.'),
    ),
  }),
  v.description(
    "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
  ),
)

export type LoginFlowTestContext = v.InferOutput<typeof LoginFlowTestContextSchema>

export const UiTextSchema = v.object({
  context: v.optional(
    v.pipe(v.object({}), v.description("The message's context. Useful when customizing messages.")),
  ),
  id: IDSchema,
  text: v.pipe(v.string(), v.description('The message text. Written in american english.')),
  type: v.pipe(
    v.picklist(['info', 'error', 'success']),
    v.description('The message type.\ninfo Info\nerror Error\nsuccess Success'),
  ),
})

export type UiText = v.InferOutput<typeof UiTextSchema>

export const UiTextsSchema = v.array(UiTextSchema)

export type UiTexts = v.InferOutput<typeof UiTextsSchema>

export const UiNodeInputAttributesOptionSchema = v.pipe(
  v.object({
    value: v.pipe(
      v.any(),
      v.description(
        'The value that will be submitted when this option is picked.\nIt is serialized verbatim from the JSON schema `enum` entry, so it is\nalways a scalar JSON value (string, number, or boolean).',
      ),
    ),
  }),
  v.description(
    'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
  ),
)

export type UiNodeInputAttributesOption = v.InferOutput<typeof UiNodeInputAttributesOptionSchema>

export const UiNodeInputAttributesSchema = v.pipe(
  v.object({
    autocomplete: v.optional(
      v.pipe(
        v.picklist([
          'email',
          'tel',
          'url',
          'current-password',
          'new-password',
          'one-time-code',
          'username',
          'username webauthn',
        ]),
        v.description(
          'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
        ),
      ),
    ),
    disabled: v.pipe(
      v.boolean(),
      v.description("Sets the input's disabled field to true or false."),
    ),
    label: v.optional(UiTextSchema),
    maxlength: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description("MaxLength may contain the input's maximum length."),
      ),
    ),
    name: v.pipe(v.string(), v.description("The input's element name.")),
    node_type: v.pipe(
      v.literal('input'),
      v.description(
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
      ),
    ),
    onclick: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
        ),
      ),
    ),
    onclickTrigger: v.optional(
      v.pipe(
        v.picklist([
          'oryWebAuthnRegistration',
          'oryWebAuthnLogin',
          'oryPasskeyLogin',
          'oryPasskeyLoginAutocompleteInit',
          'oryPasskeyRegistration',
          'oryPasskeySettingsRegistration',
        ]),
        v.description(
          'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
        ),
      ),
    ),
    onload: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
        ),
      ),
    ),
    onloadTrigger: v.optional(
      v.pipe(
        v.picklist([
          'oryWebAuthnRegistration',
          'oryWebAuthnLogin',
          'oryPasskeyLogin',
          'oryPasskeyLoginAutocompleteInit',
          'oryPasskeyRegistration',
          'oryPasskeySettingsRegistration',
        ]),
        v.description(
          'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
        ),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(UiNodeInputAttributesOptionSchema),
        v.description(
          'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
        ),
      ),
    ),
    pattern: v.optional(v.pipe(v.string(), v.description("The input's pattern."))),
    required: v.optional(v.pipe(v.boolean(), v.description('Mark this input field as required.'))),
    type: v.pipe(
      v.picklist([
        'text',
        'password',
        'number',
        'checkbox',
        'hidden',
        'email',
        'tel',
        'submit',
        'button',
        'datetime-local',
        'date',
        'url',
      ]),
      v.description(
        "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
      ),
    ),
    value: v.optional(v.pipe(v.nullable(v.any()), v.description("The input's value."))),
  }),
  v.description('InputAttributes represents the attributes of an input node'),
)

export type UiNodeInputAttributes = v.InferOutput<typeof UiNodeInputAttributesSchema>

export const UiNodeTextAttributesSchema = v.object({
  id: v.pipe(v.string(), v.description('A unique identifier')),
  node_type: v.pipe(
    v.literal('text'),
    v.description(
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    ),
  ),
  text: UiTextSchema,
})

export type UiNodeTextAttributes = v.InferOutput<typeof UiNodeTextAttributesSchema>

export const UiNodeImageAttributesSchema = v.object({
  height: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Height of the image'),
  ),
  id: v.pipe(v.string(), v.description('A unique identifier')),
  node_type: v.pipe(
    v.literal('img'),
    v.description(
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    ),
  ),
  src: v.pipe(v.string(), v.description("The image's source URL.\n\nformat: uri")),
  width: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Width of the image'),
  ),
})

export type UiNodeImageAttributes = v.InferOutput<typeof UiNodeImageAttributesSchema>

export const UiNodeAnchorAttributesSchema = v.object({
  href: v.pipe(v.string(), v.description("The link's href (destination) URL.\n\nformat: uri")),
  id: v.pipe(v.string(), v.description('A unique identifier')),
  node_type: v.pipe(
    v.literal('a'),
    v.description(
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    ),
  ),
  title: UiTextSchema,
})

export type UiNodeAnchorAttributes = v.InferOutput<typeof UiNodeAnchorAttributesSchema>

export const UiNodeScriptAttributesSchema = v.object({
  async: v.pipe(v.boolean(), v.description('The script async type')),
  crossorigin: v.pipe(v.string(), v.description('The script cross origin policy')),
  id: v.pipe(v.string(), v.description('A unique identifier')),
  integrity: v.pipe(v.string(), v.description("The script's integrity hash")),
  node_type: v.pipe(
    v.literal('script'),
    v.description(
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    ),
  ),
  nonce: v.pipe(
    v.string(),
    v.description(
      'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
    ),
  ),
  referrerpolicy: v.pipe(v.string(), v.description('The script referrer policy')),
  src: v.pipe(v.string(), v.description('The script source')),
  type: v.pipe(v.string(), v.description('The script MIME type')),
})

export type UiNodeScriptAttributes = v.InferOutput<typeof UiNodeScriptAttributesSchema>

export const UiNodeDivisionAttributesSchema = v.pipe(
  v.object({
    class: v.optional(
      v.pipe(v.string(), v.description('A classname that should be rendered into the DOM.')),
    ),
    data: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description(
          'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
        ),
      ),
    ),
    id: v.pipe(v.string(), v.description('A unique identifier')),
    node_type: v.pipe(
      v.literal('div'),
      v.description(
        'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
      ),
    ),
  }),
  v.description(
    'Division sections are used for interactive widgets that require a hook in the DOM / view.',
  ),
)

export type UiNodeDivisionAttributes = v.InferOutput<typeof UiNodeDivisionAttributesSchema>

export const UiNodeAttributesSchema = v.union([
  v.intersect([UiNodeInputAttributesSchema, v.object({ node_type: v.literal('input') })]),
  v.intersect([UiNodeTextAttributesSchema, v.object({ node_type: v.literal('text') })]),
  v.intersect([UiNodeImageAttributesSchema, v.object({ node_type: v.literal('img') })]),
  v.intersect([UiNodeAnchorAttributesSchema, v.object({ node_type: v.literal('a') })]),
  v.intersect([UiNodeScriptAttributesSchema, v.object({ node_type: v.literal('script') })]),
  v.intersect([UiNodeDivisionAttributesSchema, v.object({ node_type: v.literal('div') })]),
])

export type UiNodeAttributes = v.InferOutput<typeof UiNodeAttributesSchema>

export const UiNodeMetaSchema = v.pipe(
  v.partial(v.object({ label: UiTextSchema })),
  v.description(
    'This might include a label and other information that can optionally\nbe used to render UIs.',
  ),
)

export type UiNodeMeta = v.InferOutput<typeof UiNodeMetaSchema>

export const UiNodeSchema = v.pipe(
  v.object({
    attributes: UiNodeAttributesSchema,
    group: v.pipe(
      v.picklist([
        'default',
        'password',
        'oidc',
        'profile',
        'link',
        'code',
        'totp',
        'lookup_secret',
        'webauthn',
        'passkey',
        'identifier_first',
        'captcha',
        'saml',
        'deviceauthn',
      ]),
      v.description(
        'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
      ),
    ),
    messages: UiTextsSchema,
    meta: UiNodeMetaSchema,
    type: v.pipe(
      v.picklist(['text', 'input', 'img', 'a', 'script', 'div']),
      v.description(
        "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
      ),
    ),
  }),
  v.description(
    'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
  ),
)

export type UiNode = v.InferOutput<typeof UiNodeSchema>

export const UiNodesSchema = v.array(UiNodeSchema)

export type UiNodes = v.InferOutput<typeof UiNodesSchema>

export const UiContainerSchema = v.pipe(
  v.object({
    action: v.pipe(
      v.string(),
      v.description(
        'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
      ),
    ),
    messages: v.optional(UiTextsSchema),
    method: v.pipe(v.string(), v.description('Method is the form method (e.g. POST)')),
    nodes: UiNodesSchema,
  }),
  v.description(
    'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
  ),
)

export type UiContainer = v.InferOutput<typeof UiContainerSchema>

export const LoginFlowSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(
        v.picklist([
          'password',
          'oidc',
          'totp',
          'lookup_secret',
          'webauthn',
          'code',
          'passkey',
          'profile',
          'saml',
          'deviceauthn',
          'identifier_first',
          'link_recovery',
          'code_recovery',
        ]),
        v.description(
          'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        ),
      ),
    ),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
      ),
    ),
    identity_schema: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
        ),
      ),
    ),
    issued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('IssuedAt is the time (UTC) when the flow started.'),
    ),
    oauth2_login_challenge: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
        ),
      ),
    ),
    oauth2_login_request: v.optional(OAuth2LoginRequestSchema),
    organization_id: v.optional(NullUUIDSchema),
    refresh: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Refresh stores whether this login flow should enforce re-authentication.'),
      ),
    ),
    request_url: v.pipe(
      v.string(),
      v.description(
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      ),
    ),
    requested_aal: v.optional(AuthenticatorAssuranceLevelSchema),
    return_to: v.optional(
      v.pipe(v.string(), v.description('ReturnTo contains the requested return_to URL.')),
    ),
    session_token_exchange_code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
        ),
      ),
    ),
    state: v.pipe(
      v.any(),
      v.description(
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method to sign in with\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the login challenge was passed.',
      ),
    ),
    test_context: v.optional(LoginFlowTestContextSchema),
    transient_payload: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'TransientPayload is used to pass data from the login to hooks and email templates',
        ),
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
      ),
    ),
  }),
  v.description(
    'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
  ),
)

export type LoginFlow = v.InferOutput<typeof LoginFlowSchema>

export const LoginFlowStateSchema = v.pipe(
  v.picklist(['choose_method', 'sent_email', 'passed_challenge']),
  v.description(
    'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
  ),
)

export type LoginFlowState = v.InferOutput<typeof LoginFlowStateSchema>

export const LogoutFlowSchema = v.pipe(
  v.object({
    logout_token: v.pipe(
      v.string(),
      v.description('LogoutToken can be used to perform logout using AJAX.'),
    ),
    logout_url: v.pipe(
      v.string(),
      v.description('LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri'),
    ),
  }),
  v.description('Logout Flow'),
)

export type LogoutFlow = v.InferOutput<typeof LogoutFlowSchema>

export const ManageSessionsBodySchema = v.pipe(
  v.object({
    action: v.pipe(
      v.picklist(['disable', 'delete']),
      v.description(
        'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
      ),
    ),
    identities: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
        ),
      ),
    ),
    sessions: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
        ),
      ),
    ),
  }),
  v.description(
    'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
  ),
)

export type ManageSessionsBody = v.InferOutput<typeof ManageSessionsBodySchema>

export const ManageSessionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      more: v.pipe(
        v.boolean(),
        v.description(
          'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
        ),
      ),
      processed: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
        ),
      ),
    }),
  ),
  v.description(
    'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
  ),
)

export type ManageSessionsResponse = v.InferOutput<typeof ManageSessionsResponseSchema>

export const MessageDispatchSchema = v.pipe(
  v.object({
    created_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
    ),
    error: v.optional(JSONRawMessageSchema),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of this message dispatch'),
    ),
    message_id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('The ID of the message being dispatched'),
    ),
    status: v.pipe(
      v.picklist(['failed', 'success']),
      v.description(
        'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
    ),
  }),
  v.description(
    'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
  ),
)

export type MessageDispatch = v.InferOutput<typeof MessageDispatchSchema>

export const MessageSchema = v.object({
  body: v.string(),
  channel: v.optional(v.string()),
  created_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('CreatedAt is a helper struct field for gobuffalo.pop.'),
  ),
  dispatches: v.optional(
    v.pipe(
      v.array(MessageDispatchSchema),
      v.description(
        'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
      ),
    ),
  ),
  id: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  recipient: v.string(),
  send_count: v.pipe(
    v.union([v.bigint(), v.pipe(v.number(), v.integer()), v.pipe(v.string(), v.regex(/^-?\d+$/))]),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
  status: CourierMessageStatusSchema,
  subject: v.string(),
  template_type: v.pipe(
    v.picklist([
      'recovery_invalid',
      'recovery_valid',
      'recovery_code_invalid',
      'recovery_code_valid',
      'verification_invalid',
      'verification_valid',
      'verification_code_invalid',
      'verification_code_valid',
      'stub',
      'login_code_valid',
      'registration_code_valid',
      'verifiable_address_changed',
      'authenticator_key_added',
    ]),
    v.description(
      '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
    ),
  ),
  type: CourierMessageTypeSchema,
  updated_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('UpdatedAt is a helper struct field for gobuffalo.pop.'),
  ),
})

export type Message = v.InferOutput<typeof MessageSchema>

export const NeedsPrivilegedSessionErrorSchema = v.object({
  error: v.optional(GenericErrorSchema),
  redirect_browser_to: v.pipe(
    v.string(),
    v.description('Points to where to redirect the user to next.'),
  ),
})

export type NeedsPrivilegedSessionError = v.InferOutput<typeof NeedsPrivilegedSessionErrorSchema>

export const NullInt64Schema = v.nullable(v.pipe(v.number(), v.integer()))

export type NullInt64 = v.InferOutput<typeof NullInt64Schema>

export const PatchIdentitiesBodySchema = v.pipe(
  v.partial(
    v.object({
      identities: v.pipe(
        v.array(IdentityPatchSchema),
        v.description('Identities holds the list of patches to apply\n\nrequired'),
      ),
    }),
  ),
  v.description('Patch Identities Body'),
)

export type PatchIdentitiesBody = v.InferOutput<typeof PatchIdentitiesBodySchema>

export const PerformNativeLogoutBodySchema = v.pipe(
  v.object({
    session_token: v.pipe(
      v.string(),
      v.description('The Session Token\n\nInvalidate this session token.'),
    ),
  }),
  v.description('Perform Native Logout Request Body'),
)

export type PerformNativeLogoutBody = v.InferOutput<typeof PerformNativeLogoutBodySchema>

export const RecoveryCodeForIdentitySchema = v.pipe(
  v.object({
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
        ),
      ),
    ),
    recovery_code: v.pipe(
      v.string(),
      v.description('RecoveryCode is the code that can be used to recover the account'),
    ),
    recovery_link: v.pipe(
      v.string(),
      v.description(
        'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
      ),
    ),
  }),
  v.description('Used when an administrator creates a recovery code for an identity.'),
)

export type RecoveryCodeForIdentity = v.InferOutput<typeof RecoveryCodeForIdentitySchema>

export const RecoveryFlowSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
        ),
      ),
    ),
    continue_with: v.optional(
      v.pipe(
        v.array(ContinueWithSchema),
        v.description('Contains possible actions that could follow this flow'),
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
      ),
    ),
    issued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('IssuedAt is the time (UTC) when the request occurred.'),
    ),
    request_url: v.pipe(
      v.string(),
      v.description(
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      ),
    ),
    return_to: v.optional(
      v.pipe(v.string(), v.description('ReturnTo contains the requested return_to URL.')),
    ),
    state: v.pipe(
      v.any(),
      v.description(
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. recover account via email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the recovery challenge was passed.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'TransientPayload is used to pass data from the recovery flow to hooks and email templates',
        ),
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  }),
  v.description(
    'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
  ),
)

export type RecoveryFlow = v.InferOutput<typeof RecoveryFlowSchema>

export const RecoveryFlowStateSchema = v.pipe(
  v.picklist(['choose_method', 'sent_email', 'passed_challenge']),
  v.description(
    'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
  ),
)

export type RecoveryFlowState = v.InferOutput<typeof RecoveryFlowStateSchema>

export const RecoveryLinkForIdentitySchema = v.pipe(
  v.object({
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Recovery Link Expires At\n\nThe timestamp when the recovery link expires.'),
      ),
    ),
    recovery_link: v.pipe(
      v.string(),
      v.description('Recovery Link\n\nThis link can be used to recover the account.'),
    ),
  }),
  v.description('Used when an administrator creates a recovery link for an identity.'),
)

export type RecoveryLinkForIdentity = v.InferOutput<typeof RecoveryLinkForIdentitySchema>

export const RegistrationFlowSchema = v.object({
  active: v.optional(
    v.pipe(
      v.picklist([
        'password',
        'oidc',
        'totp',
        'lookup_secret',
        'webauthn',
        'code',
        'passkey',
        'profile',
        'saml',
        'deviceauthn',
        'identifier_first',
        'link_recovery',
        'code_recovery',
      ]),
      v.description(
        'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
      ),
    ),
  ),
  expires_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
    ),
  ),
  id: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    v.description(
      "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
    ),
  ),
  identity_schema: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
      ),
    ),
  ),
  issued_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('IssuedAt is the time (UTC) when the flow occurred.'),
  ),
  oauth2_login_challenge: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
      ),
    ),
  ),
  oauth2_login_request: v.optional(OAuth2LoginRequestSchema),
  organization_id: v.optional(NullUUIDSchema),
  request_url: v.pipe(
    v.string(),
    v.description(
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    ),
  ),
  return_to: v.optional(
    v.pipe(v.string(), v.description('ReturnTo contains the requested return_to URL.')),
  ),
  session_token_exchange_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
      ),
    ),
  ),
  state: v.pipe(
    v.any(),
    v.description(
      'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. registration with email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the registration challenge was passed.',
    ),
  ),
  transient_payload: v.optional(
    v.pipe(
      v.object({}),
      v.description('TransientPayload is used to pass data from the registration to a webhook'),
    ),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
})

export type RegistrationFlow = v.InferOutput<typeof RegistrationFlowSchema>

export const RegistrationFlowStateSchema = v.pipe(
  v.picklist(['choose_method', 'sent_email', 'passed_challenge']),
  v.description(
    'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
  ),
)

export type RegistrationFlowState = v.InferOutput<typeof RegistrationFlowStateSchema>

export const SelfServiceFlowExpiredErrorSchema = v.pipe(
  v.partial(
    v.object({
      error: GenericErrorSchema,
      expired_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the flow has expired'),
      ),
      since: DurationSchema,
      use_flow_id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The flow ID that should be used for the new flow as it contains the correct messages.',
        ),
      ),
    }),
  ),
  v.description('Is sent when a flow is expired'),
)

export type SelfServiceFlowExpiredError = v.InferOutput<typeof SelfServiceFlowExpiredErrorSchema>

export const SessionAuthenticationMethodSchema = v.pipe(
  v.partial(
    v.object({
      aal: AuthenticatorAssuranceLevelSchema,
      completed_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the authentication challenge was completed.'),
      ),
      method: v.pipe(
        v.picklist([
          'password',
          'oidc',
          'totp',
          'lookup_secret',
          'webauthn',
          'code',
          'passkey',
          'profile',
          'saml',
          'deviceauthn',
          'identifier_first',
          'link_recovery',
          'code_recovery',
        ]),
        v.description(
          'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        ),
      ),
      organization: v.pipe(
        v.string(),
        v.description('The Organization id used for authentication'),
      ),
      provider: v.pipe(
        v.string(),
        v.description('OIDC or SAML provider id used for authentication'),
      ),
      upstream_acr: v.pipe(
        v.string(),
        v.description(
          'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
        ),
      ),
      upstream_amr: v.pipe(
        v.array(v.string()),
        v.description(
          'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
        ),
      ),
    }),
  ),
  v.description('A singular authenticator used during authentication / login.'),
)

export type SessionAuthenticationMethod = v.InferOutput<typeof SessionAuthenticationMethodSchema>

export const SessionAuthenticationMethodsSchema = v.pipe(
  v.array(SessionAuthenticationMethodSchema),
  v.description('A list of authenticators which were used to authenticate the session.'),
)

export type SessionAuthenticationMethods = v.InferOutput<typeof SessionAuthenticationMethodsSchema>

export const SessionDeviceSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Device record ID'),
    ),
    ip_address: v.optional(v.pipe(v.string(), v.description('IPAddress of the client'))),
    location: v.optional(
      v.pipe(v.string(), v.description('Geo Location corresponding to the IP Address')),
    ),
    user_agent: v.optional(v.pipe(v.string(), v.description('UserAgent of the client'))),
  }),
  v.description('Device corresponding to a Session'),
)

export type SessionDevice = v.InferOutput<typeof SessionDeviceSchema>

export const SessionSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(v.boolean(), v.description('Active state. If false the session is no longer active.')),
    ),
    authenticated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
        ),
      ),
    ),
    authentication_methods: v.optional(SessionAuthenticationMethodsSchema),
    authenticator_assurance_level: v.optional(AuthenticatorAssuranceLevelSchema),
    devices: v.optional(
      v.pipe(
        v.array(SessionDeviceSchema),
        v.description('Devices has history of all endpoints where the session was used'),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The Session Expiry\n\nWhen this session expires at.'),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description('Session ID'),
    ),
    identity: v.optional(IdentitySchema),
    issued_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
        ),
      ),
    ),
    tokenized: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
        ),
      ),
    ),
  }),
  v.description('A Session'),
)

export type Session = v.InferOutput<typeof SessionSchema>

export const SettingsFlowSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
        ),
      ),
    ),
    continue_with: v.optional(
      v.pipe(
        v.array(ContinueWithSchema),
        v.description(
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
        ),
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
      ),
    ),
    identity: IdentitySchema,
    issued_at: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('IssuedAt is the time (UTC) when the flow occurred.'),
    ),
    organization_id: v.optional(NullUUIDSchema),
    request_url: v.pipe(
      v.string(),
      v.description(
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      ),
    ),
    return_to: v.optional(
      v.pipe(v.string(), v.description('ReturnTo contains the requested return_to URL.')),
    ),
    state: v.pipe(
      v.any(),
      v.description(
        'State represents the state of this flow. It knows two states:\n\nshow_form: No user data has been collected, or it is invalid, and thus the form should be shown.\nsuccess: Indicates that the settings flow has been updated successfully with the provided data.\nDone will stay true when repeatedly checking. If set to true, done will revert back to false only\nwhen a flow with invalid (e.g. "please use a valid phone number") data was sent.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'TransientPayload is used to pass data from the settings flow to hooks and email templates',
        ),
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  }),
  v.description(
    'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
  ),
)

export type SettingsFlow = v.InferOutput<typeof SettingsFlowSchema>

export const SettingsFlowStateSchema = v.pipe(
  v.picklist(['show_form', 'success']),
  v.description(
    'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
  ),
)

export type SettingsFlowState = v.InferOutput<typeof SettingsFlowStateSchema>

export const SuccessfulCodeExchangeResponseSchema = v.pipe(
  v.object({
    session: SessionSchema,
    session_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
        ),
      ),
    ),
  }),
  v.description('The Response for Registration Flows via API'),
)

export type SuccessfulCodeExchangeResponse = v.InferOutput<
  typeof SuccessfulCodeExchangeResponseSchema
>

export const SuccessfulNativeLoginSchema = v.pipe(
  v.object({
    continue_with: v.optional(
      v.pipe(
        v.array(ContinueWithSchema),
        v.description(
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
        ),
      ),
    ),
    session: SessionSchema,
    session_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
        ),
      ),
    ),
  }),
  v.description('The Response for Login Flows via API'),
)

export type SuccessfulNativeLogin = v.InferOutput<typeof SuccessfulNativeLoginSchema>

export const SuccessfulNativeRegistrationSchema = v.pipe(
  v.object({
    continue_with: v.optional(
      v.pipe(
        v.array(ContinueWithSchema),
        v.description(
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
        ),
      ),
    ),
    identity: IdentitySchema,
    session: v.optional(SessionSchema),
    session_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
        ),
      ),
    ),
  }),
  v.description('The Response for Registration Flows via API'),
)

export type SuccessfulNativeRegistration = v.InferOutput<typeof SuccessfulNativeRegistrationSchema>

export const TokenPaginationSchema = v.object({
  page_size: v.pipe(
    v.optional(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      250n,
    ),
    v.description(
      'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    ),
  ),
  page_token: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      ),
    ),
  ),
})

export type TokenPagination = v.InferOutput<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = v.partial(
  v.object({
    link: v.pipe(
      v.string(),
      v.description(
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
      ),
    ),
    'x-total-count': v.pipe(
      v.string(),
      v.description('The total number of clients.\n\nin: header'),
    ),
  }),
)

export type TokenPaginationHeaders = v.InferOutput<typeof TokenPaginationHeadersSchema>

export const UnexpectedErrorSchema = v.string()

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const UpdateIdentityBodySchema = v.pipe(
  v.object({
    credentials: v.optional(IdentityWithCredentialsSchema),
    external_id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
        ),
      ),
    ),
    metadata_admin: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
        ),
      ),
    ),
    metadata_public: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
        ),
      ),
    ),
    region: v.optional(
      v.pipe(
        v.picklist([
          'eu-central',
          'asia-northeast',
          'us-east',
          'us-west',
          'eu',
          'asia',
          'us',
          'global',
        ]),
        v.description(
          'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        ),
      ),
    ),
    schema_id: v.pipe(
      v.string(),
      v.description(
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
      ),
    ),
    state: v.pipe(
      v.picklist(['active', 'inactive']),
      v.description("State is the identity's state.\nactive StateActive\ninactive StateInactive"),
    ),
    traits: v.pipe(
      v.object({}),
      v.description(
        "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
      ),
    ),
  }),
  v.description('Update Identity Body'),
)

export type UpdateIdentityBody = v.InferOutput<typeof UpdateIdentityBodySchema>

export const UpdateLoginFlowWithPasswordMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('Identifier is the email or username of the user trying to log in.'),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method should be set to "password" when logging in using the identifier and password strategy.',
      ),
    ),
    password: v.pipe(v.string(), v.description("The user's password.")),
    password_identifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
        ),
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Login Flow with Password Method'),
)

export type UpdateLoginFlowWithPasswordMethod = v.InferOutput<
  typeof UpdateLoginFlowWithPasswordMethodSchema
>

export const UpdateLoginFlowWithOidcMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    id_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
        ),
      ),
    ),
    id_token_nonce: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider to register with')),
    traits: v.optional(
      v.pipe(
        v.object({}),
        v.description('The identity traits. This is a placeholder for the registration flow.'),
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    upstream_parameters: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        ),
      ),
    ),
  }),
  v.description('Update Login Flow with OpenID Connect Method'),
)

export type UpdateLoginFlowWithOidcMethod = v.InferOutput<
  typeof UpdateLoginFlowWithOidcMethodSchema
>

export const UpdateLoginFlowWithSamlMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `saml` when using the saml method.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider to register with')),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update login flow using SAML'),
)

export type UpdateLoginFlowWithSamlMethod = v.InferOutput<
  typeof UpdateLoginFlowWithSamlMethodSchema
>

export const UpdateLoginFlowWithTotpMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method should be set to "totp" when logging in using the TOTP strategy.'),
    ),
    totp_code: v.pipe(v.string(), v.description('The TOTP code.')),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Login Flow with TOTP Method'),
)

export type UpdateLoginFlowWithTotpMethod = v.InferOutput<
  typeof UpdateLoginFlowWithTotpMethodSchema
>

export const UpdateLoginFlowWithWebAuthnMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('Identifier is the email or username of the user trying to log in.'),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    webauthn_login: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
        ),
      ),
    ),
  }),
  v.description('Update Login Flow with WebAuthn Method'),
)

export type UpdateLoginFlowWithWebAuthnMethod = v.InferOutput<
  typeof UpdateLoginFlowWithWebAuthnMethodSchema
>

export const UpdateLoginFlowWithLookupSecretMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    lookup_secret: v.pipe(v.string(), v.description('The lookup secret.')),
    method: v.pipe(
      v.string(),
      v.description(
        'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
      ),
    ),
  }),
  v.description('Update Login Flow with Lookup Secret Method'),
)

export type UpdateLoginFlowWithLookupSecretMethod = v.InferOutput<
  typeof UpdateLoginFlowWithLookupSecretMethodSchema
>

export const UpdateLoginFlowWithCodeMethodSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
        ),
      ),
    ),
    code: v.optional(
      v.pipe(v.string(), v.description('Code is the 6 digits code sent to the user')),
    ),
    csrf_token: v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token')),
    identifier: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method should be set to "code" when logging in using the code strategy.'),
    ),
    resend: v.optional(
      v.pipe(v.string(), v.description('Resend is set when the user wants to resend the code')),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Login flow using the code method'),
)

export type UpdateLoginFlowWithCodeMethod = v.InferOutput<
  typeof UpdateLoginFlowWithCodeMethodSchema
>

export const UpdateLoginFlowWithPasskeyMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method should be set to "passkey" when logging in using the Passkey strategy.',
      ),
    ),
    passkey_login: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
        ),
      ),
    ),
  }),
  v.description('Update Login Flow with Passkey Method'),
)

export type UpdateLoginFlowWithPasskeyMethod = v.InferOutput<
  typeof UpdateLoginFlowWithPasskeyMethodSchema
>

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    identifier: v.pipe(
      v.string(),
      v.description('Identifier is the email or username of the user trying to log in.'),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method should be set to "password" when logging in using the identifier and password strategy.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Login Flow with Multi-Step Method'),
)

export type UpdateLoginFlowWithIdentifierFirstMethod = v.InferOutput<
  typeof UpdateLoginFlowWithIdentifierFirstMethodSchema
>

export const UpdateLoginFlowBodySchema = v.union([
  v.intersect([
    UpdateLoginFlowWithPasswordMethodSchema,
    v.object({ method: v.literal('password') }),
  ]),
  v.intersect([UpdateLoginFlowWithOidcMethodSchema, v.object({ method: v.literal('oidc') })]),
  v.intersect([UpdateLoginFlowWithSamlMethodSchema, v.object({ method: v.literal('saml') })]),
  v.intersect([UpdateLoginFlowWithTotpMethodSchema, v.object({ method: v.literal('totp') })]),
  v.intersect([
    UpdateLoginFlowWithWebAuthnMethodSchema,
    v.object({ method: v.literal('webauthn') }),
  ]),
  v.intersect([
    UpdateLoginFlowWithLookupSecretMethodSchema,
    v.object({ method: v.literal('lookup_secret') }),
  ]),
  v.intersect([UpdateLoginFlowWithCodeMethodSchema, v.object({ method: v.literal('code') })]),
  v.intersect([UpdateLoginFlowWithPasskeyMethodSchema, v.object({ method: v.literal('passkey') })]),
  v.intersect([
    UpdateLoginFlowWithIdentifierFirstMethodSchema,
    v.object({ method: v.literal('identifier_first') }),
  ]),
])

export type UpdateLoginFlowBody = v.InferOutput<typeof UpdateLoginFlowBodySchema>

export const UpdateRecoveryFlowWithLinkMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
      ),
    ),
    method: v.pipe(
      v.picklist(['link', 'code']),
      v.description(
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Recovery Flow with Link Method'),
)

export type UpdateRecoveryFlowWithLinkMethod = v.InferOutput<
  typeof UpdateRecoveryFlowWithLinkMethodSchema
>

export const UpdateRecoveryFlowWithCodeMethodSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
        ),
      ),
    ),
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
        ),
      ),
    ),
    method: v.pipe(
      v.picklist(['link', 'code']),
      v.description(
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      ),
    ),
    recovery_address: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
        ),
      ),
    ),
    recovery_confirm_address: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
        ),
      ),
    ),
    recovery_select_address: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
        ),
      ),
    ),
    screen: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
        ),
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Recovery Flow with Code Method'),
)

export type UpdateRecoveryFlowWithCodeMethod = v.InferOutput<
  typeof UpdateRecoveryFlowWithCodeMethodSchema
>

export const UpdateRecoveryFlowBodySchema = v.pipe(
  v.union([
    v.intersect([UpdateRecoveryFlowWithLinkMethodSchema, v.object({ method: v.literal('link') })]),
    v.intersect([UpdateRecoveryFlowWithCodeMethodSchema, v.object({ method: v.literal('code') })]),
  ]),
  v.description('Update Recovery Flow Request Body'),
)

export type UpdateRecoveryFlowBody = v.InferOutput<typeof UpdateRecoveryFlowBodySchema>

export const UpdateRegistrationFlowWithPasswordMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `password` when using the password method.',
      ),
    ),
    password: v.pipe(v.string(), v.description('Password to sign the user up with')),
    traits: v.pipe(v.object({}), v.description("The identity's traits")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Registration Flow with Password Method'),
)

export type UpdateRegistrationFlowWithPasswordMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithPasswordMethodSchema
>

export const UpdateRegistrationFlowWithOidcMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    id_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
        ),
      ),
    ),
    id_token_nonce: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider to register with')),
    traits: v.optional(v.pipe(v.object({}), v.description('The identity traits'))),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    upstream_parameters: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        ),
      ),
    ),
  }),
  v.description('Update Registration Flow with OpenID Connect Method'),
)

export type UpdateRegistrationFlowWithOidcMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithOidcMethodSchema
>

export const UpdateRegistrationFlowWithSamlMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `saml` when using the saml method.',
      ),
    ),
    provider: v.pipe(v.string(), v.description('The provider to register with')),
    traits: v.optional(v.pipe(v.object({}), v.description('The identity traits'))),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update registration flow using SAML'),
)

export type UpdateRegistrationFlowWithSamlMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithSamlMethodSchema
>

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
      ),
    ),
    traits: v.pipe(v.object({}), v.description("The identity's traits")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    webauthn_register: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
        ),
      ),
    ),
    webauthn_register_displayname: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
        ),
      ),
    ),
  }),
  v.description('Update Registration Flow with WebAuthn Method'),
)

export type UpdateRegistrationFlowWithWebAuthnMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithWebAuthnMethodSchema
>

export const UpdateRegistrationFlowWithCodeMethodSchema = v.pipe(
  v.object({
    code: v.optional(v.pipe(v.string(), v.description('The OTP Code sent to the user'))),
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method to use\n\nThis field must be set to `code` when using the code method.',
      ),
    ),
    resend: v.optional(
      v.pipe(v.string(), v.description('Resend restarts the flow with a new code')),
    ),
    traits: v.pipe(v.object({}), v.description("The identity's traits")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Registration Flow with Code Method'),
)

export type UpdateRegistrationFlowWithCodeMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithCodeMethodSchema
>

export const UpdateRegistrationFlowWithPasskeyMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
      ),
    ),
    passkey_register: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
        ),
      ),
    ),
    traits: v.pipe(v.object({}), v.description("The identity's traits")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Registration Flow with Passkey Method'),
)

export type UpdateRegistrationFlowWithPasskeyMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithPasskeyMethodSchema
>

export const UpdateRegistrationFlowWithProfileMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method\n\nShould be set to profile when trying to update a profile.'),
    ),
    screen: v.optional(
      v.pipe(
        v.picklist(['credential-selection', 'previous']),
        v.description(
          'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
        ),
      ),
    ),
    traits: v.pipe(v.object({}), v.description("Traits\n\nThe identity's traits.")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Registration Flow with Profile Method'),
)

export type UpdateRegistrationFlowWithProfileMethod = v.InferOutput<
  typeof UpdateRegistrationFlowWithProfileMethodSchema
>

export const UpdateRegistrationFlowBodySchema = v.pipe(
  v.union([
    v.intersect([
      UpdateRegistrationFlowWithPasswordMethodSchema,
      v.object({ method: v.literal('password') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithOidcMethodSchema,
      v.object({ method: v.literal('oidc') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithSamlMethodSchema,
      v.object({ method: v.literal('saml') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithWebAuthnMethodSchema,
      v.object({ method: v.literal('webauthn') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithCodeMethodSchema,
      v.object({ method: v.literal('code') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithPasskeyMethodSchema,
      v.object({ method: v.literal('passkey') }),
    ]),
    v.intersect([
      UpdateRegistrationFlowWithProfileMethodSchema,
      v.object({ method: v.literal('profile') }),
    ]),
  ]),
  v.description('Update Registration Request Body'),
)

export type UpdateRegistrationFlowBody = v.InferOutput<typeof UpdateRegistrationFlowBodySchema>

export const UpdateSettingsFlowWithPasswordMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description('Method\n\nShould be set to password when trying to update a password.'),
    ),
    password: v.pipe(v.string(), v.description('Password is the updated password')),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Settings Flow with Password Method'),
)

export type UpdateSettingsFlowWithPasswordMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithPasswordMethodSchema
>

export const UpdateSettingsFlowWithProfileMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method\n\nShould be set to profile when trying to update a profile.'),
    ),
    traits: v.pipe(v.object({}), v.description("Traits\n\nThe identity's traits.")),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Settings Flow with Profile Method'),
)

export type UpdateSettingsFlowWithProfileMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithProfileMethodSchema
>

export const UpdateSettingsFlowWithOidcMethodSchema = v.pipe(
  v.object({
    flow: v.optional(v.pipe(v.string(), v.description("Flow ID is the flow's ID.\n\nin: query"))),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method\n\nShould be set to profile when trying to update a profile.'),
    ),
    traits: v.optional(v.pipe(v.object({}), v.description("The identity's traits\n\nin: body"))),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    unlink: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
        ),
      ),
    ),
    upstream_parameters: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        ),
      ),
    ),
  }),
  v.description('Update Settings Flow with OpenID Connect Method'),
)

export type UpdateSettingsFlowWithOidcMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithOidcMethodSchema
>

export const UpdateSettingsFlowWithSamlMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('The CSRF Token'))),
    flow: v.optional(v.pipe(v.string(), v.description("Flow ID is the flow's ID.\n\nin: query"))),
    link: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
        ),
      ),
    ),
    method: v.pipe(
      v.string(),
      v.description('Method\n\nShould be set to saml when trying to update a profile.'),
    ),
    traits: v.optional(v.pipe(v.object({}), v.description("The identity's traits\n\nin: body"))),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    unlink: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
        ),
      ),
    ),
  }),
  v.description('Update settings flow using SAML'),
)

export type UpdateSettingsFlowWithSamlMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithSamlMethodSchema
>

export const UpdateSettingsFlowWithTotpMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
      ),
    ),
    totp_code: v.optional(
      v.pipe(v.string(), v.description('ValidationTOTP must contain a valid TOTP based on the')),
    ),
    totp_unlink: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
        ),
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Settings Flow with TOTP Method'),
)

export type UpdateSettingsFlowWithTotpMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithTotpMethodSchema
>

export const UpdateSettingsFlowWithWebAuthnMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
    webauthn_register: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
        ),
      ),
    ),
    webauthn_register_displayname: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
        ),
      ),
    ),
    webauthn_remove: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
        ),
      ),
    ),
  }),
  v.description('Update Settings Flow with WebAuthn Method'),
)

export type UpdateSettingsFlowWithWebAuthnMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithWebAuthnMethodSchema
>

export const UpdateSettingsFlowWithLookupMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    lookup_secret_confirm: v.optional(
      v.pipe(v.boolean(), v.description('If set to true will save the regenerated lookup secrets')),
    ),
    lookup_secret_disable: v.optional(
      v.pipe(v.boolean(), v.description('Disables this method if true.')),
    ),
    lookup_secret_regenerate: v.optional(
      v.pipe(v.boolean(), v.description('If set to true will regenerate the lookup secrets')),
    ),
    lookup_secret_reveal: v.optional(
      v.pipe(v.boolean(), v.description('If set to true will reveal the lookup secrets')),
    ),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Settings Flow with Lookup Method'),
)

export type UpdateSettingsFlowWithLookupMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithLookupMethodSchema
>

export const UpdateSettingsFlowWithPasskeyMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token'))),
    method: v.pipe(
      v.string(),
      v.description(
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
      ),
    ),
    passkey_remove: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
        ),
      ),
    ),
    passkey_settings_register: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
        ),
      ),
    ),
  }),
  v.description('Update Settings Flow with Passkey Method'),
)

export type UpdateSettingsFlowWithPasskeyMethod = v.InferOutput<
  typeof UpdateSettingsFlowWithPasskeyMethodSchema
>

export const UpdateSettingsFlowBodySchema = v.pipe(
  v.union([
    v.intersect([
      UpdateSettingsFlowWithPasswordMethodSchema,
      v.object({ method: v.literal('password') }),
    ]),
    v.intersect([
      UpdateSettingsFlowWithProfileMethodSchema,
      v.object({ method: v.literal('profile') }),
    ]),
    v.intersect([UpdateSettingsFlowWithOidcMethodSchema, v.object({ method: v.literal('oidc') })]),
    v.intersect([UpdateSettingsFlowWithSamlMethodSchema, v.object({ method: v.literal('saml') })]),
    v.intersect([UpdateSettingsFlowWithTotpMethodSchema, v.object({ method: v.literal('totp') })]),
    v.intersect([
      UpdateSettingsFlowWithWebAuthnMethodSchema,
      v.object({ method: v.literal('webauthn') }),
    ]),
    v.intersect([
      UpdateSettingsFlowWithLookupMethodSchema,
      v.object({ method: v.literal('lookup_secret') }),
    ]),
    v.intersect([
      UpdateSettingsFlowWithPasskeyMethodSchema,
      v.object({ method: v.literal('passkey') }),
    ]),
  ]),
  v.description('Update Settings Flow Request Body'),
)

export type UpdateSettingsFlowBody = v.InferOutput<typeof UpdateSettingsFlowBodySchema>

export const UpdateVerificationFlowWithLinkMethodSchema = v.pipe(
  v.object({
    csrf_token: v.optional(
      v.pipe(
        v.string(),
        v.description('Sending the anti-csrf token is only required for browser login flows.'),
      ),
    ),
    email: v.pipe(
      v.string(),
      v.description(
        'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
      ),
    ),
    method: v.pipe(
      v.picklist(['link', 'code']),
      v.description(
        'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
    ),
  }),
  v.description('Update Verification Flow with Link Method'),
)

export type UpdateVerificationFlowWithLinkMethod = v.InferOutput<
  typeof UpdateVerificationFlowWithLinkMethodSchema
>

export const UpdateVerificationFlowWithCodeMethodSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
      ),
    ),
  ),
  csrf_token: v.optional(
    v.pipe(
      v.string(),
      v.description('Sending the anti-csrf token is only required for browser login flows.'),
    ),
  ),
  email: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
      ),
    ),
  ),
  method: v.pipe(
    v.picklist(['link', 'code']),
    v.description(
      'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
    ),
  ),
  transient_payload: v.optional(
    v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
  ),
})

export type UpdateVerificationFlowWithCodeMethod = v.InferOutput<
  typeof UpdateVerificationFlowWithCodeMethodSchema
>

export const UpdateVerificationFlowBodySchema = v.pipe(
  v.union([
    v.intersect([
      UpdateVerificationFlowWithLinkMethodSchema,
      v.object({ method: v.literal('link') }),
    ]),
    v.intersect([
      UpdateVerificationFlowWithCodeMethodSchema,
      v.object({ method: v.literal('code') }),
    ]),
  ]),
  v.description('Update Verification Flow Request Body'),
)

export type UpdateVerificationFlowBody = v.InferOutput<typeof UpdateVerificationFlowBodySchema>

export const VerificationFlowSchema = v.pipe(
  v.object({
    active: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
        ),
      ),
    ),
    expires_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
        ),
      ),
    ),
    id: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
      ),
    ),
    issued_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('IssuedAt is the time (UTC) when the request occurred.'),
      ),
    ),
    request_url: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
        ),
      ),
    ),
    return_to: v.optional(
      v.pipe(v.string(), v.description('ReturnTo contains the requested return_to URL.')),
    ),
    state: v.pipe(
      v.any(),
      v.description(
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. verify your email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the verification challenge was passed.',
      ),
    ),
    transient_payload: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'TransientPayload is used to pass data from the verification flow to hooks and email templates',
        ),
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  }),
  v.description(
    'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
  ),
)

export type VerificationFlow = v.InferOutput<typeof VerificationFlowSchema>

export const VerificationFlowStateSchema = v.pipe(
  v.picklist(['choose_method', 'sent_email', 'passed_challenge']),
  v.description(
    'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
  ),
)

export type VerificationFlowState = v.InferOutput<typeof VerificationFlowStateSchema>

export const VersionSchema = v.partial(
  v.object({ version: v.pipe(v.string(), v.description("Version is the service's version.")) }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const WebAuthnJavaScriptSchema = v.string()

export type WebAuthnJavaScript = v.InferOutput<typeof WebAuthnJavaScriptSchema>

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
  content: { 'application/json': { schema: v.array(MessageSchema) } },
  description: 'Paginated Courier Message List Response',
}
export const ListIdentitiesResponse = {
  content: { 'application/json': { schema: v.array(IdentitySchema) } },
  description: 'Paginated Identity List Response',
}
export const ListIdentitySessionsResponse = {
  content: { 'application/json': { schema: v.array(SessionSchema) } },
  description: 'List Identity Sessions Response',
}
export const ListMySessionsResponse = {
  content: { 'application/json': { schema: v.array(SessionSchema) } },
  description: 'List My Session Response',
}
export const ListSessionsResponse = {
  content: { 'application/json': { schema: v.array(SessionSchema) } },
  description:
    'Session List Response\n\nThe response given when listing sessions in an administrative context.',
}

export const getWellKnownChangePasswordHandler = defineHandler({})

export const getWellKnownOryWebauthnJsHandler = defineHandler({
  response: WebAuthnJavaScriptSchema,
})

export const getAdminCourierMessagesHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    status: v.optional(CourierMessageStatusSchema),
    recipient: v.optional(v.string()),
  }),
  response: v.array(MessageSchema),
})

export const getAdminCourierMessagesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MessageSchema,
})

export const getAdminIdentitiesHandler = defineHandler({
  query: v.object({
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    consistency: v.optional(v.picklist(['', 'strong', 'eventual'])),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    credentials_identifier: v.optional(v.string()),
    preview_credentials_identifier_similar: v.optional(v.string()),
    include_credential: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    organization_id: v.optional(v.string()),
  }),
  response: v.array(IdentitySchema),
})

export const postAdminIdentitiesHandler = defineHandler({
  json: CreateIdentityBodySchema,
  response: IdentitySchema,
})

export const patchAdminIdentitiesHandler = defineHandler({
  json: PatchIdentitiesBodySchema,
  response: BatchPatchIdentitiesResponseSchema,
})

export const getAdminIdentitiesByExternalExternalIDHandler = defineHandler({
  param: v.object({ externalID: v.string() }),
  query: v.partial(
    v.object({
      include_credential: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'password',
            'oidc',
            'totp',
            'lookup_secret',
            'webauthn',
            'code',
            'passkey',
            'profile',
            'saml',
            'deviceauthn',
            'identifier_first',
            'link_recovery',
            'code_recovery',
          ]),
        ),
      ),
    }),
  ),
  response: IdentitySchema,
})

export const getAdminIdentitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      include_credential: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'password',
            'oidc',
            'totp',
            'lookup_secret',
            'webauthn',
            'code',
            'passkey',
            'profile',
            'saml',
            'deviceauthn',
            'identifier_first',
            'link_recovery',
            'code_recovery',
          ]),
        ),
      ),
    }),
  ),
  response: IdentitySchema,
})

export const putAdminIdentitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: UpdateIdentityBodySchema,
  response: IdentitySchema,
})

export const deleteAdminIdentitiesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchAdminIdentitiesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: JsonPatchDocumentSchema,
  response: IdentitySchema,
})

export const deleteAdminIdentitiesIdCredentialsTypeHandler = defineHandler({
  param: v.object({
    id: v.string(),
    type: v.picklist([
      'password',
      'oidc',
      'totp',
      'lookup_secret',
      'webauthn',
      'code',
      'passkey',
      'profile',
      'saml',
      'deviceauthn',
      'identifier_first',
      'link_recovery',
      'code_recovery',
    ]),
  }),
  query: v.partial(v.object({ identifier: v.string() })),
})

export const getAdminIdentitiesIdSessionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: v.array(SessionSchema),
})

export const deleteAdminIdentitiesIdSessionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postAdminRecoveryCodeHandler = defineHandler({
  json: CreateRecoveryCodeForIdentityBodySchema,
  response: RecoveryCodeForIdentitySchema,
})

export const postAdminRecoveryLinkHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string() })),
  json: CreateRecoveryLinkForIdentityBodySchema,
  response: RecoveryLinkForIdentitySchema,
})

export const getAdminSessionsHandler = defineHandler({
  query: v.object({
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    expand: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['identity', 'devices'])),
      ),
    ),
  }),
  response: v.array(SessionSchema),
})

export const postAdminSessionsHandler = defineHandler({
  json: ManageSessionsBodySchema,
  response: ManageSessionsResponseSchema,
})

export const getAdminSessionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      expand: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['identity', 'devices'])),
      ),
    }),
  ),
  response: SessionSchema,
})

export const deleteAdminSessionsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const patchAdminSessionsIdExtendHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SessionSchema,
})

export const postAdminTestLoginFlowsHandler = defineHandler({
  json: CreateTestLoginFlowBodySchema,
  response: LoginFlowSchema,
})

export const getHealthAliveHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getHealthReadyHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getSchemasHandler = defineHandler({
  query: v.object({
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
  }),
  response: IdentitySchemasSchema,
})

export const getSchemasIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: IdentitySchemaSchema,
})

export const getSelfServiceErrorsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  response: FlowErrorSchema,
})

export const getSelfServiceFedCmParametersHandler = defineHandler({
  response: CreateFedcmFlowResponseSchema,
})

export const postSelfServiceFedCmTokenHandler = defineHandler({
  form: UpdateFedcmFlowBodySchema,
  json: UpdateFedcmFlowBodySchema,
  response: SuccessfulNativeLoginSchema,
})

export const postSelfServiceLoginHandler = defineHandler({
  query: v.object({ flow: v.string() }),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  form: UpdateLoginFlowBodySchema,
  json: UpdateLoginFlowBodySchema,
  response: SuccessfulNativeLoginSchema,
})

export const getSelfServiceLoginApiHandler = defineHandler({
  query: v.partial(
    v.object({
      refresh: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      aal: v.string(),
      return_session_token_exchange_code: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      return_to: v.string(),
      organization: v.string(),
      via: v.string(),
      identity_schema: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-session-token': v.string() })),
  response: LoginFlowSchema,
})

export const getSelfServiceLoginBrowserHandler = defineHandler({
  query: v.partial(
    v.object({
      refresh: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      aal: v.string(),
      return_to: v.string(),
      login_challenge: v.string(),
      organization: v.string(),
      via: v.string(),
      identity_schema: v.string(),
    }),
  ),
  header: v.partial(v.object({ cookie: v.string() })),
  response: LoginFlowSchema,
})

export const getSelfServiceLoginFlowsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
  response: LoginFlowSchema,
})

export const deleteSelfServiceLoginTestHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
})

export const getSelfServiceLogoutHandler = defineHandler({
  query: v.partial(v.object({ token: v.string(), return_to: v.string() })),
  header: v.partial(v.object({ cookie: v.string() })),
})

export const deleteSelfServiceLogoutApiHandler = defineHandler({
  json: PerformNativeLogoutBodySchema,
})

export const getSelfServiceLogoutBrowserHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string() })),
  header: v.partial(v.object({ cookie: v.string() })),
  response: LogoutFlowSchema,
})

export const postSelfServiceRecoveryHandler = defineHandler({
  query: v.object({ flow: v.string(), token: v.optional(v.string()) }),
  header: v.partial(v.object({ cookie: v.string() })),
  form: UpdateRecoveryFlowBodySchema,
  json: UpdateRecoveryFlowBodySchema,
  response: RecoveryFlowSchema,
})

export const getSelfServiceRecoveryApiHandler = defineHandler({ response: RecoveryFlowSchema })

export const getSelfServiceRecoveryBrowserHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string(), skip_settings: v.string() })),
  response: RecoveryFlowSchema,
})

export const getSelfServiceRecoveryFlowsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
  response: RecoveryFlowSchema,
})

export const postSelfServiceRegistrationHandler = defineHandler({
  query: v.object({ flow: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
  form: UpdateRegistrationFlowBodySchema,
  json: UpdateRegistrationFlowBodySchema,
  response: SuccessfulNativeRegistrationSchema,
})

export const getSelfServiceRegistrationApiHandler = defineHandler({
  query: v.partial(
    v.object({
      return_session_token_exchange_code: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      return_to: v.string(),
      organization: v.string(),
      identity_schema: v.string(),
    }),
  ),
  response: RegistrationFlowSchema,
})

export const getSelfServiceRegistrationBrowserHandler = defineHandler({
  query: v.partial(
    v.object({
      return_to: v.string(),
      login_challenge: v.string(),
      after_verification_return_to: v.string(),
      organization: v.string(),
      identity_schema: v.string(),
    }),
  ),
  response: RegistrationFlowSchema,
})

export const getSelfServiceRegistrationFlowsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
  response: RegistrationFlowSchema,
})

export const postSelfServiceSettingsHandler = defineHandler({
  query: v.object({ flow: v.string() }),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  form: v.pipe(
    v.union([
      v.intersect([
        UpdateSettingsFlowWithPasswordMethodSchema,
        v.object({ method: v.literal('password') }),
      ]),
      v.intersect([
        UpdateSettingsFlowWithProfileMethodSchema,
        v.object({ method: v.literal('profile') }),
      ]),
      v.intersect([
        UpdateSettingsFlowWithOidcMethodSchema,
        v.object({ method: v.literal('oidc') }),
      ]),
      v.intersect([
        UpdateSettingsFlowWithSamlMethodSchema,
        v.object({ method: v.literal('saml') }),
      ]),
      v.pipe(
        v.object({
          csrf_token: v.optional(
            v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token')),
          ),
          method: v.pipe(
            v.string(),
            v.description(
              'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
            ),
          ),
          totp_code: v.optional(
            v.pipe(
              v.string(),
              v.description('ValidationTOTP must contain a valid TOTP based on the'),
            ),
          ),
          totp_unlink: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description(
                'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
              ),
            ),
          ),
          transient_payload: v.optional(
            v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
          ),
        }),
        v.description('Update Settings Flow with TOTP Method'),
      ),
      v.intersect([
        UpdateSettingsFlowWithWebAuthnMethodSchema,
        v.object({ method: v.literal('webauthn') }),
      ]),
      v.pipe(
        v.object({
          csrf_token: v.optional(
            v.pipe(v.string(), v.description('CSRFToken is the anti-CSRF token')),
          ),
          lookup_secret_confirm: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('If set to true will save the regenerated lookup secrets'),
            ),
          ),
          lookup_secret_disable: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('Disables this method if true.'),
            ),
          ),
          lookup_secret_regenerate: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('If set to true will regenerate the lookup secrets'),
            ),
          ),
          lookup_secret_reveal: v.optional(
            v.pipe(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              v.description('If set to true will reveal the lookup secrets'),
            ),
          ),
          method: v.pipe(
            v.string(),
            v.description(
              'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
            ),
          ),
          transient_payload: v.optional(
            v.pipe(v.object({}), v.description('Transient data to pass along to any webhooks')),
          ),
        }),
        v.description('Update Settings Flow with Lookup Method'),
      ),
      v.intersect([
        UpdateSettingsFlowWithPasskeyMethodSchema,
        v.object({ method: v.literal('passkey') }),
      ]),
    ]),
    v.description('Update Settings Flow Request Body'),
  ),
  json: UpdateSettingsFlowBodySchema,
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsApiHandler = defineHandler({
  query: v.partial(v.object({ organization: v.string() })),
  header: v.partial(v.object({ 'x-session-token': v.string() })),
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsBrowserHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string(), organization: v.string() })),
  header: v.partial(v.object({ cookie: v.string() })),
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsFlowsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  response: SettingsFlowSchema,
})

export const postSelfServiceVerificationHandler = defineHandler({
  query: v.object({ flow: v.string(), token: v.optional(v.string()) }),
  header: v.partial(v.object({ cookie: v.string() })),
  form: UpdateVerificationFlowBodySchema,
  json: UpdateVerificationFlowBodySchema,
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationApiHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string() })),
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationBrowserHandler = defineHandler({
  query: v.partial(v.object({ return_to: v.string() })),
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationFlowsHandler = defineHandler({
  query: v.object({ id: v.string() }),
  header: v.partial(v.object({ cookie: v.string() })),
  response: VerificationFlowSchema,
})

export const getSessionsHandler = defineHandler({
  query: v.object({
    per_page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(1000n),
      ),
      '250',
    ),
    page: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    ),
    page_size: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
        v.minValue(1n),
        v.maxValue(500n),
      ),
      '250',
    ),
    page_token: v.optional(v.string()),
  }),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  response: v.array(SessionSchema),
})

export const deleteSessionsHandler = defineHandler({
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  response: DeleteMySessionsCountSchema,
})

export const getSessionsTokenExchangeHandler = defineHandler({
  query: v.object({ init_code: v.string(), return_to_code: v.string() }),
  response: SuccessfulNativeLoginSchema,
})

export const getSessionsWhoamiHandler = defineHandler({
  query: v.partial(v.object({ tokenize_as: v.string() })),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
  response: SessionSchema,
})

export const deleteSessionsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  header: v.partial(v.object({ 'x-session-token': v.string(), cookie: v.string() })),
})

export const getVersionHandler = defineHandler({
  response: v.object({ version: v.pipe(v.string(), v.description('The version of Ory Kratos.')) }),
})
