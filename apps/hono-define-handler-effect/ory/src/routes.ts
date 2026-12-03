import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const NullTime2Schema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type NullTime2 = Schema.Schema.Type<typeof NullTime2Schema>

export const IdentityCredentialsLookupSecretCodeSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.String.annotate({ description: 'A recovery code' })),
  used_at: Schema.optionalKey(NullTime2Schema),
}).annotate({ description: 'Recovery codes can be used once and are invalidated after use.' })

export type IdentityCredentialsLookupSecretCode = Schema.Schema.Type<
  typeof IdentityCredentialsLookupSecretCodeSchema
>

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(IdentityCredentialsLookupSecretCodeSchema).annotate({
      description: 'Codes is a list of "lookup secret" codes configured for the user.',
    }),
  ),
}).annotate({ description: 'Create Identity and Import Lookup Secret Credentials Configuration' })

export type AdminIdentityImportCredentialsLookupSecretConfig = Schema.Schema.Type<
  typeof AdminIdentityImportCredentialsLookupSecretConfigSchema
>

export const AdminIdentityImportCredentialsLookupSecretSchema = Schema.Struct({
  config: Schema.optionalKey(AdminIdentityImportCredentialsLookupSecretConfigSchema),
}).annotate({ description: 'Create Identity and Import Lookup Secret Credentials' })

export type AdminIdentityImportCredentialsLookupSecret = Schema.Schema.Type<
  typeof AdminIdentityImportCredentialsLookupSecretSchema
>

export const AuthenticatorTransportSchema = Schema.String.annotate({
  description:
    "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
})

export type AuthenticatorTransport = Schema.Schema.Type<typeof AuthenticatorTransportSchema>

export const CodeChannelSchema = Schema.String

export type CodeChannel = Schema.Schema.Type<typeof CodeChannelSchema>

export const DefaultErrorSchema = Schema.Unknown.annotate({
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Schema.Schema.Type<typeof DefaultErrorSchema>

export const EnumeratedSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type Enumerated = Schema.Schema.Type<typeof EnumeratedSchema>

export const DeviceAuthnAndroidRootOfTrustSchema = Schema.Struct({
  device_locked: Schema.optionalKey(Schema.Boolean),
  verified_boot_hash: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  verified_boot_key: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  verified_boot_state: Schema.optionalKey(EnumeratedSchema),
})

export type DeviceAuthnAndroidRootOfTrust = Schema.Schema.Type<
  typeof DeviceAuthnAndroidRootOfTrustSchema
>

export const DeviceAuthnAndroidAuthorizationListSchema = Schema.Struct({
  active_date_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  algorithm: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  application_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_application_id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_brand: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_device: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_imei: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_manufacturer: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())),
  ),
  attestation_id_meid: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_model: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_product: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  attestation_id_serial: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  auth_timeout: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  boot_patch_level: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  creation_date_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  digest: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  ec_curve: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  key_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  origin: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  origination_expire_date_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  os_patch_level: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  os_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  purpose: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
    ),
  ),
  root_of_trust: Schema.optionalKey(DeviceAuthnAndroidRootOfTrustSchema),
  usage_expire_date_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  user_auth_type: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  vendor_patch_level: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({
  description:
    'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
})

export type DeviceAuthnAndroidAuthorizationList = Schema.Schema.Type<
  typeof DeviceAuthnAndroidAuthorizationListSchema
>

export const DeviceAuthnAndroidKeyDescriptionSchema = Schema.Struct({
  attestation_security_level: Schema.optionalKey(EnumeratedSchema),
  attestation_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  keymaster_security_level: Schema.optionalKey(EnumeratedSchema),
  keymaster_version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  software_enforced: Schema.optionalKey(DeviceAuthnAndroidAuthorizationListSchema),
  tee_enforced: Schema.optionalKey(DeviceAuthnAndroidAuthorizationListSchema),
}).annotate({
  description:
    'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
})

export type DeviceAuthnAndroidKeyDescription = Schema.Schema.Type<
  typeof DeviceAuthnAndroidKeyDescriptionSchema
>

export const DeviceAuthnIOSAttStmtSchema = Schema.Struct({
  x5c: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.Number.check(Schema.isInt()))).annotate({
      description:
        'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
    }),
  ),
}).annotate({
  description:
    'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
})

export type DeviceAuthnIOSAttStmt = Schema.Schema.Type<typeof DeviceAuthnIOSAttStmtSchema>

export const DeviceAuthnIOSAttestationSchema = Schema.Struct({
  att_stmt: Schema.optionalKey(DeviceAuthnIOSAttStmtSchema),
  auth_data: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  fmt: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
})

export type DeviceAuthnIOSAttestation = Schema.Schema.Type<typeof DeviceAuthnIOSAttestationSchema>

export const DeviceAuthnAttestationSchema = Schema.Struct({
  android: Schema.optionalKey(DeviceAuthnAndroidKeyDescriptionSchema),
  ios: Schema.optionalKey(DeviceAuthnIOSAttestationSchema),
}).annotate({
  description: "Exactly one of `android` or `ios` is set, matching the key's device_type.",
})

export type DeviceAuthnAttestation = Schema.Schema.Type<typeof DeviceAuthnAttestationSchema>

export const DeviceTypeSchema = Schema.Literals(['Android', 'iOS']).annotate({
  description: '"Android" and "iOS" use different attestation and signature encodings.',
})

export type DeviceType = Schema.Schema.Type<typeof DeviceTypeSchema>

export const PINConfigSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the pin_secret was first issued.' }),
  ),
  failed_attempts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }))
      .annotate({
        description:
          'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
      }),
  ),
  pin_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
      writeOnly: true,
    }),
  ),
  rotated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'When the pin_secret was last rotated. Omitted if the secret was never\nrotated.',
    }),
  ),
}).annotate({
  description:
    'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
})

export type PINConfig = Schema.Schema.Type<typeof PINConfigSchema>

export const KeyStateSchema = Schema.Literals(['initial', 'confirmed', 'locked']).annotate({
  description:
    'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
})

export type KeyState = Schema.Schema.Type<typeof KeyStateSchema>

export const UserVerificationSchema = Schema.Literals(['pin', 'platform', 'none']).annotate({
  description:
    '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
})

export type UserVerification = Schema.Schema.Type<typeof UserVerificationSchema>

export const DeviceAuthnKeySchema = Schema.Struct({
  attestation: Schema.optionalKey(DeviceAuthnAttestationSchema),
  client_key_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the key was enrolled. Only used for troubleshooting and UI.' }),
  ),
  device_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A human-readable name for the device, helping the user tell this key\napart from others.',
    }),
  ),
  device_type: Schema.optionalKey(DeviceTypeSchema),
  pin: Schema.optionalKey(PINConfigSchema),
  public_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
    }),
  ),
  relaxed_attestation_expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
    }),
  ),
  state: Schema.optionalKey(KeyStateSchema),
  user_verification: Schema.optionalKey(UserVerificationSchema),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
      }),
  ),
}).annotate({
  description:
    "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
})

export type DeviceAuthnKey = Schema.Schema.Type<typeof DeviceAuthnKeySchema>

export const DurationSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))
  .annotate({
    description:
      'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  })

export type Duration = Schema.Schema.Type<typeof DurationSchema>

export const IDSchema = Schema.Union([
  Schema.BigInt,
  Schema.Number.check(Schema.isInt()),
  Schema.String.check(Schema.isPattern(/^-?\d+$/)),
])
  .pipe(
    Schema.decodeTo(
      Schema.BigInt,
      SchemaTransformation.transform({
        decode: (input) => BigInt(input),
        encode: (output) => output,
      }),
    ),
  )
  .check(Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }))

export type ID = Schema.Schema.Type<typeof IDSchema>

export const JSONRawMessageSchema = Schema.Struct({})

export type JSONRawMessage = Schema.Schema.Type<typeof JSONRawMessageSchema>

export const NullBoolSchema = Schema.NullOr(Schema.Boolean)

export type NullBool = Schema.Schema.Type<typeof NullBoolSchema>

export const NullIntSchema = Schema.NullOr(Schema.Number.check(Schema.isInt()))

export type NullInt = Schema.Schema.Type<typeof NullIntSchema>

export const NullStringSchema = Schema.NullOr(Schema.String)

export type NullString = Schema.Schema.Type<typeof NullStringSchema>

export const NullTimeSchema = Schema.NullOr(
  Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
)

export type NullTime = Schema.Schema.Type<typeof NullTimeSchema>

export const NullUUIDSchema = Schema.NullOr(Schema.String)

export type NullUUID = Schema.Schema.Type<typeof NullUUIDSchema>

export const OAuth2ClientSchema = Schema.Struct({
  access_token_strategy: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
    }),
  ),
  allowed_cors_origins: Schema.optionalKey(Schema.Array(Schema.String)),
  audience: Schema.optionalKey(Schema.Array(Schema.String)),
  authorization_code_grant_access_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  authorization_code_grant_id_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  authorization_code_grant_refresh_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  backchannel_logout_session_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
    }),
  ),
  backchannel_logout_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
    }),
  ),
  client_credentials_grant_access_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  client_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
    }),
  ),
  client_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
    }),
  ),
  client_secret: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
    }),
  ),
  client_secret_expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
      }),
  ),
  client_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
    }),
  ),
  contacts: Schema.optionalKey(Schema.Array(Schema.String)),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
    }),
  ),
  frontchannel_logout_session_required: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
    }),
  ),
  frontchannel_logout_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
    }),
  ),
  grant_types: Schema.optionalKey(Schema.Array(Schema.String)),
  implicit_grant_access_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  implicit_grant_id_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  jwks: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "OAuth 2.0 Client JSON Web Key Set  Client's JSON Web Key Set [JWK] document, passed by value. The semantics of the jwks parameter are the same as the jwks_uri parameter, other than that the JWK Set is passed by value, rather than by reference. This parameter is intended only to be used by Clients that, for some reason, are unable to use the jwks_uri parameter, for instance, by native applications that might not have a location to host the contents of the JWK Set. If a Client can use jwks_uri, it MUST NOT use jwks. One significant downside of jwks is that it does not enable key rotation (which jwks_uri does, as described in Section 10 of OpenID Connect Core 1.0 [OpenID.Core]). The jwks_uri and jwks parameters MUST NOT be used together.",
    }),
  ),
  jwks_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
    }),
  ),
  jwt_bearer_grant_access_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  logo_uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "OAuth 2.0 Client Logo URI  A URL string referencing the client's logo.",
    }),
  ),
  metadata: Schema.optionalKey(Schema.Unknown),
  owner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
    }),
  ),
  policy_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
    }),
  ),
  post_logout_redirect_uris: Schema.optionalKey(Schema.Array(Schema.String)),
  redirect_uris: Schema.optionalKey(Schema.Array(Schema.String)),
  refresh_token_grant_access_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  refresh_token_grant_id_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  refresh_token_grant_refresh_token_lifespan: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
    }),
  ),
  registration_access_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
    }),
  ),
  registration_client_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
    }),
  ),
  request_object_signing_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
    }),
  ),
  request_uris: Schema.optionalKey(Schema.Array(Schema.String)),
  response_types: Schema.optionalKey(Schema.Array(Schema.String)),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
    }),
  ),
  sector_identifier_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
    }),
  ),
  skip_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
    }),
  ),
  skip_logout_consent: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
    }),
  ),
  subject_type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
    }),
  ),
  token_endpoint_auth_method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
    }),
  ),
  token_endpoint_auth_signing_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
    }),
  ),
  tos_uri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
    }),
  ),
  userinfo_signed_response_alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
    }),
  ),
})

export type OAuth2Client = Schema.Schema.Type<typeof OAuth2ClientSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = Schema.Struct({
  acr_values: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
    }),
  ),
  display: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
    }),
  ),
  id_token_hint_claims: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
    }),
  ),
  login_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
    }),
  ),
  ui_locales: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
    }),
  ),
}).annotate({
  description:
    'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
})

export type OAuth2ConsentRequestOpenIDConnectContext = Schema.Schema.Type<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2LoginChallengeParamsSchema = Schema.Struct({})

export type OAuth2LoginChallengeParams = Schema.Schema.Type<typeof OAuth2LoginChallengeParamsSchema>

export const OAuth2LoginRequestSchema = Schema.Struct({
  challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
    }),
  ),
  client: Schema.optionalKey(OAuth2ClientSchema),
  oidc_context: Schema.optionalKey(OAuth2ConsentRequestOpenIDConnectContextSchema),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
    }),
  ),
  requested_access_token_audience: Schema.optionalKey(Schema.Array(Schema.String)),
  requested_scope: Schema.optionalKey(Schema.Array(Schema.String)),
  session_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
    }),
  ),
  skip: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
    }),
  ),
  subject: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
    }),
  ),
}).annotate({ description: 'OAuth2LoginRequest struct for OAuth2LoginRequest' })

export type OAuth2LoginRequest = Schema.Schema.Type<typeof OAuth2LoginRequestSchema>

export const ProviderSchema = Schema.Struct({
  client_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The RP's client identifier, issued by the IdP." }),
  ),
  config_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'A full path of the IdP config file.' }),
  ),
  domain_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
    }),
  ),
  login_hint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    }),
  ),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
    }),
  ),
  parameters: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
    }),
  ),
})

export type Provider = Schema.Schema.Type<typeof ProviderSchema>

export const TimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Time = Schema.Schema.Type<typeof TimeSchema>

export const UUIDSchema = Schema.String

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const UpdateFedcmFlowBodySchema = Schema.Struct({
  csrf_token: Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token.' }),
  nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
    }),
  ),
  token: Schema.String.annotate({
    description: 'Token contains the result of `navigator.credentials.get`.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks.' }),
  ),
})

export type UpdateFedcmFlowBody = Schema.Schema.Type<typeof UpdateFedcmFlowBodySchema>

export const AuthenticatorAssuranceLevelSchema = Schema.Literals([
  'aal0',
  'aal1',
  'aal2',
  'aal3',
]).annotate({
  description:
    'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
})

export type AuthenticatorAssuranceLevel = Schema.Schema.Type<
  typeof AuthenticatorAssuranceLevelSchema
>

export const IdentityPatchResponseSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.Literals(['create', 'error']).annotate({
      description:
        'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
    }),
  ),
  error: Schema.optionalKey(DefaultErrorSchema),
  identity: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The identity ID payload of this patch',
    }),
  ),
  patch_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'The ID of this patch response, if an ID was specified in the patch.',
    }),
  ),
}).annotate({ description: 'Response for a single identity patch' })

export type IdentityPatchResponse = Schema.Schema.Type<typeof IdentityPatchResponseSchema>

export const BatchPatchIdentitiesResponseSchema = Schema.Struct({
  identities: Schema.optionalKey(
    Schema.Array(IdentityPatchResponseSchema).annotate({
      description: 'The patch responses for the individual identities.',
    }),
  ),
}).annotate({ description: 'Patch identities response' })

export type BatchPatchIdentitiesResponse = Schema.Schema.Type<
  typeof BatchPatchIdentitiesResponseSchema
>

export const ConsistencyRequestParametersSchema = Schema.Struct({
  consistency: Schema.optionalKey(
    Schema.Literals(['', 'strong', 'eventual']).annotate({
      description:
        'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
    }),
  ),
}).annotate({ description: 'Control API consistency guarantees' })

export type ConsistencyRequestParameters = Schema.Schema.Type<
  typeof ConsistencyRequestParametersSchema
>

export const ContinueWithVerificationUiFlowSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the verification flow',
  }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
  verifiable_address: Schema.String.annotate({
    description: 'The address that should be verified in this flow',
  }),
})

export type ContinueWithVerificationUiFlow = Schema.Schema.Type<
  typeof ContinueWithVerificationUiFlowSchema
>

export const ContinueWithVerificationUiSchema = Schema.Struct({
  action: Schema.Literal('show_verification_ui').annotate({
    description:
      'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
  }),
  flow: ContinueWithVerificationUiFlowSchema,
}).annotate({
  description: 'Indicates, that the UI flow could be continued by showing a verification ui',
})

export type ContinueWithVerificationUi = Schema.Schema.Type<typeof ContinueWithVerificationUiSchema>

export const ContinueWithSetOrySessionTokenSchema = Schema.Struct({
  action: Schema.Literal('set_ory_session_token').annotate({
    description:
      'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
  }),
  ory_session_token: Schema.String.annotate({ description: 'Token is the token of the session' }),
}).annotate({
  description:
    'Indicates that a session was issued, and the application should use this token for authenticated requests',
})

export type ContinueWithSetOrySessionToken = Schema.Schema.Type<
  typeof ContinueWithSetOrySessionTokenSchema
>

export const ContinueWithSettingsUiFlowSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the settings flow' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
})

export type ContinueWithSettingsUiFlow = Schema.Schema.Type<typeof ContinueWithSettingsUiFlowSchema>

export const ContinueWithSettingsUiSchema = Schema.Struct({
  action: Schema.Literal('show_settings_ui').annotate({
    description:
      'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
  }),
  flow: ContinueWithSettingsUiFlowSchema,
}).annotate({
  description: 'Indicates, that the UI flow could be continued by showing a settings ui',
})

export type ContinueWithSettingsUi = Schema.Schema.Type<typeof ContinueWithSettingsUiSchema>

export const ContinueWithRecoveryUiFlowSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID of the recovery flow' }),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
})

export type ContinueWithRecoveryUiFlow = Schema.Schema.Type<typeof ContinueWithRecoveryUiFlowSchema>

export const ContinueWithRecoveryUiSchema = Schema.Struct({
  action: Schema.Literal('show_recovery_ui').annotate({
    description:
      'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
  }),
  flow: ContinueWithRecoveryUiFlowSchema,
}).annotate({
  description: 'Indicates, that the UI flow could be continued by showing a recovery ui',
})

export type ContinueWithRecoveryUi = Schema.Schema.Type<typeof ContinueWithRecoveryUiSchema>

export const ContinueWithRedirectBrowserToSchema = Schema.Struct({
  action: Schema.Literal('redirect_browser_to').annotate({
    description:
      'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
  }),
  redirect_browser_to: Schema.String.annotate({
    description: 'The URL to redirect the browser to',
  }),
}).annotate({
  description: 'Indicates, that the UI flow could be continued by showing a recovery ui',
})

export type ContinueWithRedirectBrowserTo = Schema.Schema.Type<
  typeof ContinueWithRedirectBrowserToSchema
>

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = Schema.Struct({
  ciphertext: Schema.String.annotate({
    description: 'The base64-encoded HPKE ciphertext of the sealed pin_secret.',
  }),
  enc: Schema.String.annotate({
    description:
      'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
  }),
}).annotate({
  description:
    'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
})

export type ContinueWithDeviceAuthnPinEntryUiData = Schema.Schema.Type<
  typeof ContinueWithDeviceAuthnPinEntryUiDataSchema
>

export const ContinueWithDeviceAuthnPinEntryUiSchema = Schema.Struct({
  action: Schema.Literal('show_pin_entry_ui').annotate({
    description:
      'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
  }),
  data: ContinueWithDeviceAuthnPinEntryUiDataSchema.annotate({
    description:
      "The one-time HPKE-sealed pin_secret material the device opens to bind the user's PIN after a PIN-protected DeviceAuthn enrollment or secret rotation.",
  }),
}).annotate({
  description:
    "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
})

export type ContinueWithDeviceAuthnPinEntryUi = Schema.Schema.Type<
  typeof ContinueWithDeviceAuthnPinEntryUiSchema
>

export const ContinueWithSchema = Schema.Union([
  (() => {
    const M0 = ContinueWithVerificationUiSchema
    const M1 = Schema.Struct({ action: Schema.Literal('show_verification_ui') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContinueWithSetOrySessionTokenSchema
    const M1 = Schema.Struct({ action: Schema.Literal('set_ory_session_token') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContinueWithSettingsUiSchema
    const M1 = Schema.Struct({ action: Schema.Literal('show_settings_ui') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContinueWithRecoveryUiSchema
    const M1 = Schema.Struct({ action: Schema.Literal('show_recovery_ui') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContinueWithRedirectBrowserToSchema
    const M1 = Schema.Struct({ action: Schema.Literal('redirect_browser_to') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = ContinueWithDeviceAuthnPinEntryUiSchema
    const M1 = Schema.Struct({ action: Schema.Literal('show_pin_entry_ui') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type ContinueWith = Schema.Schema.Type<typeof ContinueWithSchema>

export const CourierMessageStatusSchema = Schema.Literals([
  'queued',
  'sent',
  'processing',
  'abandoned',
]).annotate({ description: "A Message's Status" })

export type CourierMessageStatus = Schema.Schema.Type<typeof CourierMessageStatusSchema>

export const CourierMessageTypeSchema = Schema.Literals(['email', 'phone']).annotate({
  description: 'It can either be `email` or `phone`',
})

export type CourierMessageType = Schema.Schema.Type<typeof CourierMessageTypeSchema>

export const CreateFedcmFlowResponseSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String),
  providers: Schema.optionalKey(Schema.Array(ProviderSchema)),
}).annotate({ description: 'Contains a list of all available FedCM providers.' })

export type CreateFedcmFlowResponse = Schema.Schema.Type<typeof CreateFedcmFlowResponseSchema>

export const IdentityWithCredentialsOidcConfigProviderSchema = Schema.Struct({
  organization: Schema.optionalKey(NullUUIDSchema),
  provider: Schema.String.annotate({
    description:
      'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
  }),
  subject: Schema.String.annotate({
    description:
      'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
  }),
  use_auto_link: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
    }),
  ),
}).annotate({ description: 'Create Identity and Import Social Sign In Credentials Configuration' })

export type IdentityWithCredentialsOidcConfigProvider = Schema.Schema.Type<
  typeof IdentityWithCredentialsOidcConfigProviderSchema
>

export const IdentityWithCredentialsOidcConfigSchema = Schema.Struct({
  providers: Schema.optionalKey(
    Schema.Array(IdentityWithCredentialsOidcConfigProviderSchema).annotate({
      description: 'A list of OpenID Connect Providers',
    }),
  ),
})

export type IdentityWithCredentialsOidcConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsOidcConfigSchema
>

export const IdentityWithCredentialsOidcSchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsOidcConfigSchema),
}).annotate({ description: 'Create Identity and Import Social Sign In Credentials' })

export type IdentityWithCredentialsOidc = Schema.Schema.Type<
  typeof IdentityWithCredentialsOidcSchema
>

export const IdentityCredentialsWebAuthnAttestationSchema = Schema.Struct({
  authenticator_data: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  client_dataJSON: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  client_data_hash: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  object: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  public_key_algorithm: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type IdentityCredentialsWebAuthnAttestation = Schema.Schema.Type<
  typeof IdentityCredentialsWebAuthnAttestationSchema
>

export const IdentityCredentialsWebAuthnAuthenticatorSchema = Schema.Struct({
  aaguid: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  clone_warning: Schema.optionalKey(Schema.Boolean),
  sign_count: Schema.optionalKey(Schema.Number.check(Schema.isUint32())),
})

export type IdentityCredentialsWebAuthnAuthenticator = Schema.Schema.Type<
  typeof IdentityCredentialsWebAuthnAuthenticatorSchema
>

export const IdentityCredentialsWebAuthnFlagsSchema = Schema.Struct({
  backup_eligible: Schema.optionalKey(Schema.Boolean),
  backup_state: Schema.optionalKey(Schema.Boolean),
  user_present: Schema.optionalKey(Schema.Boolean),
  user_verified: Schema.optionalKey(Schema.Boolean),
})

export type IdentityCredentialsWebAuthnFlags = Schema.Schema.Type<
  typeof IdentityCredentialsWebAuthnFlagsSchema
>

export const IdentityCredentialsWebAuthnSchema = Schema.Struct({
  added_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  attestation: Schema.optionalKey(IdentityCredentialsWebAuthnAttestationSchema),
  attestation_type: Schema.optionalKey(Schema.String),
  authenticator: Schema.optionalKey(IdentityCredentialsWebAuthnAuthenticatorSchema),
  display_name: Schema.optionalKey(Schema.String),
  flags: Schema.optionalKey(IdentityCredentialsWebAuthnFlagsSchema),
  id: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  is_passwordless: Schema.optionalKey(Schema.Boolean),
  public_key: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  transport: Schema.optionalKey(Schema.Array(AuthenticatorTransportSchema)),
})

export type IdentityCredentialsWebAuthn = Schema.Schema.Type<
  typeof IdentityCredentialsWebAuthnSchema
>

export const IdentityCredentialsWebAuthnListSchema = Schema.Array(IdentityCredentialsWebAuthnSchema)

export type IdentityCredentialsWebAuthnList = Schema.Schema.Type<
  typeof IdentityCredentialsWebAuthnListSchema
>

export const IdentityWithCredentialsPasskeyConfigSchema = Schema.Struct({
  credentials: Schema.optionalKey(IdentityCredentialsWebAuthnListSchema),
  user_handle: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'UserHandle is the user handle of the webauthn credential.',
    }),
  ),
}).annotate({ description: 'Create Identity and Import Passkey Credentials Configuration' })

export type IdentityWithCredentialsPasskeyConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsPasskeyConfigSchema
>

export const IdentityWithCredentialsPasskeySchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsPasskeyConfigSchema),
}).annotate({ description: 'Create Identity and Import Passkey Credentials' })

export type IdentityWithCredentialsPasskey = Schema.Schema.Type<
  typeof IdentityWithCredentialsPasskeySchema
>

export const IdentityWithCredentialsPasswordConfigSchema = Schema.Struct({
  hashed_password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password in plain text if no hash is available.' }),
  ),
  use_password_migration_hook: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If set to true, the password will be migrated using the password migration hook.',
    }),
  ),
}).annotate({ description: 'Create Identity and Import Password Credentials Configuration' })

export type IdentityWithCredentialsPasswordConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsPasswordConfigSchema
>

export const IdentityWithCredentialsPasswordSchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsPasswordConfigSchema),
}).annotate({ description: 'Create Identity and Import Password Credentials' })

export type IdentityWithCredentialsPassword = Schema.Schema.Type<
  typeof IdentityWithCredentialsPasswordSchema
>

export const IdentityWithCredentialsSamlConfigProviderSchema = Schema.Struct({
  organization: Schema.optionalKey(NullUUIDSchema),
  provider: Schema.String.annotate({ description: 'The SAML provider to link the subject to.' }),
  subject: Schema.String.annotate({
    description:
      'The unique subject of the SAML connection. This value must be immutable at the source.',
  }),
}).annotate({ description: 'Payload of specific SAML provider' })

export type IdentityWithCredentialsSamlConfigProvider = Schema.Schema.Type<
  typeof IdentityWithCredentialsSamlConfigProviderSchema
>

export const IdentityWithCredentialsSamlConfigSchema = Schema.Struct({
  providers: Schema.optionalKey(
    Schema.Array(IdentityWithCredentialsSamlConfigProviderSchema).annotate({
      description: 'A list of SAML Providers',
    }),
  ),
}).annotate({ description: 'Payload of SAML providers' })

export type IdentityWithCredentialsSamlConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsSamlConfigSchema
>

export const IdentityWithCredentialsSamlSchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsSamlConfigSchema),
}).annotate({ description: 'Payload to import SAML credentials' })

export type IdentityWithCredentialsSaml = Schema.Schema.Type<
  typeof IdentityWithCredentialsSamlSchema
>

export const IdentityWithCredentialsTotpConfigSchema = Schema.Struct({
  totp_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
    }),
  ),
}).annotate({ description: 'Create Identity and Import TOTP 2FA Credentials Configuration' })

export type IdentityWithCredentialsTotpConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsTotpConfigSchema
>

export const IdentityWithCredentialsTotpSchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsTotpConfigSchema),
}).annotate({ description: 'Create Identity and Import TOTP 2FA Credentials' })

export type IdentityWithCredentialsTotp = Schema.Schema.Type<
  typeof IdentityWithCredentialsTotpSchema
>

export const IdentityWithCredentialsWebAuthnConfigSchema = Schema.Struct({
  credentials: Schema.optionalKey(IdentityCredentialsWebAuthnListSchema),
  user_handle: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'UserHandle is the user handle of the webauthn credential.',
    }),
  ),
}).annotate({ description: 'Create Identity and Import WebAuthn Credentials Configuration' })

export type IdentityWithCredentialsWebAuthnConfig = Schema.Schema.Type<
  typeof IdentityWithCredentialsWebAuthnConfigSchema
>

export const IdentityWithCredentialsWebAuthnSchema = Schema.Struct({
  config: Schema.optionalKey(IdentityWithCredentialsWebAuthnConfigSchema),
}).annotate({ description: 'Create Identity and Import WebAuthn Credentials' })

export type IdentityWithCredentialsWebAuthn = Schema.Schema.Type<
  typeof IdentityWithCredentialsWebAuthnSchema
>

export const IdentityWithCredentialsSchema = Schema.Struct({
  lookup_secret: Schema.optionalKey(AdminIdentityImportCredentialsLookupSecretSchema),
  oidc: Schema.optionalKey(IdentityWithCredentialsOidcSchema),
  passkey: Schema.optionalKey(IdentityWithCredentialsPasskeySchema),
  password: Schema.optionalKey(IdentityWithCredentialsPasswordSchema),
  saml: Schema.optionalKey(IdentityWithCredentialsSamlSchema),
  totp: Schema.optionalKey(IdentityWithCredentialsTotpSchema),
  webauthn: Schema.optionalKey(IdentityWithCredentialsWebAuthnSchema),
}).annotate({ description: 'Create Identity and Import Credentials' })

export type IdentityWithCredentials = Schema.Schema.Type<typeof IdentityWithCredentialsSchema>

export const RecoveryIdentityAddressSchema = Schema.Struct({
  break_glass_for_organization: Schema.optionalKey(NullUUIDSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  value: Schema.String,
  via: Schema.String,
})

export type RecoveryIdentityAddress = Schema.Schema.Type<typeof RecoveryIdentityAddressSchema>

export const IdentityVerifiableAddressStatusSchema = Schema.String.annotate({
  description:
    'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
})

export type IdentityVerifiableAddressStatus = Schema.Schema.Type<
  typeof IdentityVerifiableAddressStatusSchema
>

export const VerifiableIdentityAddressSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this entry was created',
      jsonSchemaExamples: ['2014-01-01T23:28:56.782Z'],
    }),
  ),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID()).annotate({ description: 'The ID' })),
  status: IdentityVerifiableAddressStatusSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'When this entry was last updated',
      jsonSchemaExamples: ['2014-01-01T23:28:56.782Z'],
    }),
  ),
  value: Schema.String.annotate({ description: 'The address value\n\nexample foo@user.com' }),
  verified: Schema.Boolean.annotate({
    description: 'Indicates if the address has already been verified',
    jsonSchemaExamples: [true],
  }),
  verified_at: Schema.optionalKey(NullTime2Schema),
  via: Schema.Literals(['email', 'sms']).annotate({
    description: 'The delivery method',
    jsonSchemaExamples: ['email'],
  }),
}).annotate({ description: "VerifiableAddress is an identity's verifiable address" })

export type VerifiableIdentityAddress = Schema.Schema.Type<typeof VerifiableIdentityAddressSchema>

export const CreateIdentityBodySchema = Schema.Struct({
  credentials: Schema.optionalKey(IdentityWithCredentialsSchema),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
    }),
  ),
  metadata_admin: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
    }),
  ),
  metadata_public: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
    }),
  ),
  organization_id: Schema.optionalKey(NullUUIDSchema),
  recovery_addresses: Schema.optionalKey(
    Schema.Array(RecoveryIdentityAddressSchema).annotate({
      description:
        'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
      'eu-central',
      'asia-northeast',
      'us-east',
      'us-west',
      'eu',
      'asia',
      'us',
      'global',
    ]).annotate({
      description:
        'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
    }),
  ),
  schema_id: Schema.String.annotate({
    description:
      "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
  }),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
    }),
  ),
  traits: Schema.Struct({}).annotate({
    description:
      "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
  }),
  verifiable_addresses: Schema.optionalKey(
    Schema.Array(VerifiableIdentityAddressSchema).annotate({
      description:
        'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
    }),
  ),
}).annotate({ description: 'Create Identity Body' })

export type CreateIdentityBody = Schema.Schema.Type<typeof CreateIdentityBodySchema>

export const SelfServiceFlowTypeSchema = Schema.String.annotate({
  description: 'The flow type can either be `api` or `browser`.',
})

export type SelfServiceFlowType = Schema.Schema.Type<typeof SelfServiceFlowTypeSchema>

export const CreateRecoveryCodeForIdentityBodySchema = Schema.Struct({
  expires_in: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)).annotate({
      description:
        'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
    }),
  ),
  flow_type: Schema.optionalKey(SelfServiceFlowTypeSchema),
  identity_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
  }),
}).annotate({ description: 'Create Recovery Code for Identity Request Body' })

export type CreateRecoveryCodeForIdentityBody = Schema.Schema.Type<
  typeof CreateRecoveryCodeForIdentityBodySchema
>

export const CreateRecoveryLinkForIdentityBodySchema = Schema.Struct({
  expires_in: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)).annotate({
      description:
        'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
    }),
  ),
  identity_id: Schema.String.check(Schema.isUUID()).annotate({
    description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
  }),
}).annotate({ description: 'Create Recovery Link for Identity Request Body' })

export type CreateRecoveryLinkForIdentityBody = Schema.Schema.Type<
  typeof CreateRecoveryLinkForIdentityBodySchema
>

export const CreateTestLoginFlowBodySchema = Schema.Struct({
  provider_id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 255, {
      expected: 'a string of at most 255 characters',
    }),
  ).annotate({
    description:
      'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
  }),
})

export type CreateTestLoginFlowBody = Schema.Schema.Type<typeof CreateTestLoginFlowBodySchema>

export const DeleteMySessionsCountSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The number of sessions that were revoked.' }),
  ),
}).annotate({ description: 'Deleted Session Count' })

export type DeleteMySessionsCount = Schema.Schema.Type<typeof DeleteMySessionsCountSchema>

export const GenericErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The status code', jsonSchemaExamples: [404] }),
  ),
  debug: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      jsonSchemaExamples: ['SQL field "foo" is not a bool.'],
    }),
  ),
  details: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
      .check(Schema.makeFilter((input) => Object.keys(input).length === 0))
      .annotate({ description: 'Further error details' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    }),
  ),
  message: Schema.String.annotate({
    description: "Error message\n\nThe error's message.",
    jsonSchemaExamples: ['The resource could not be found'],
  }),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable reason for the error',
      jsonSchemaExamples: ['User with ID 1234 does not exist.'],
    }),
  ),
  request: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      jsonSchemaExamples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status description',
      jsonSchemaExamples: ['Not Found'],
    }),
  ),
})

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = Schema.Struct({
  error: Schema.optionalKey(GenericErrorSchema),
  redirect_browser_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'Points to where to redirect the user to next.' }),
  ),
})

export type ErrorAuthenticatorAssuranceLevelNotSatisfied = Schema.Schema.Type<
  typeof ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema
>

export const ErrorGenericSchema = Schema.Struct({ error: GenericErrorSchema }).annotate({
  description: 'The standard Ory JSON API error format.',
})

export type ErrorGeneric = Schema.Schema.Type<typeof ErrorGenericSchema>

export const ErrorBrowserLocationChangeRequiredSchema = Schema.Struct({
  error: Schema.optionalKey(ErrorGenericSchema),
  redirect_browser_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'Points to where to redirect the user to next.' }),
  ),
})

export type ErrorBrowserLocationChangeRequired = Schema.Schema.Type<
  typeof ErrorBrowserLocationChangeRequiredSchema
>

export const ErrorFlowReplacedSchema = Schema.Struct({
  error: Schema.optionalKey(GenericErrorSchema),
  use_flow_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The flow ID that should be used for the new flow as it contains the correct messages.',
    }),
  ),
}).annotate({
  description: 'Is sent when a flow is replaced by a different flow of the same class',
})

export type ErrorFlowReplaced = Schema.Schema.Type<typeof ErrorFlowReplacedSchema>

export const FlowErrorSchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  error: Schema.optionalKey(Schema.Struct({})),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'ID of the error container.' }),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
})

export type FlowError = Schema.Schema.Type<typeof FlowErrorSchema>

export const HealthNotReadyStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Errors contains a list of errors that caused the not ready status.',
    }),
  ),
})

export type HealthNotReadyStatus = Schema.Schema.Type<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status always contains "ok".' }),
  ),
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const IdentityCredentialsSchema = Schema.Struct({
  config: Schema.optionalKey(JSONRawMessageSchema),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  identifiers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identifiers represent a list of unique identifiers this credential type matches.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
    }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  version: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Version refers to the version of the credential. Useful when changing the config schema.',
      }),
  ),
}).annotate({ description: 'Credentials represents a specific credential type' })

export type IdentityCredentials = Schema.Schema.Type<typeof IdentityCredentialsSchema>

export const NullJsonRawMessageSchema = Schema.NullOr(Schema.Unknown).annotate({
  description:
    'NullJSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger and is NULLable-',
})

export type NullJsonRawMessage = Schema.Schema.Type<typeof NullJsonRawMessageSchema>

export const IdentityTraitsSchema = Schema.Unknown.annotate({
  description:
    "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
})

export type IdentityTraits = Schema.Schema.Type<typeof IdentityTraitsSchema>

export const IdentitySchema = Schema.Struct({
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  credentials: Schema.optionalKey(
    Schema.Record(Schema.String, IdentityCredentialsSchema).annotate({
      description:
        'Credentials represents all credentials that can be used for authenticating this identity.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
  }),
  metadata_admin: Schema.optionalKey(NullJsonRawMessageSchema),
  metadata_public: Schema.optionalKey(NullJsonRawMessageSchema),
  organization_id: Schema.optionalKey(NullUUIDSchema),
  recovery_addresses: Schema.optionalKey(
    Schema.Array(RecoveryIdentityAddressSchema).annotate({
      description:
        'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
      'eu-central',
      'asia-northeast',
      'us-east',
      'us-west',
      'eu',
      'asia',
      'us',
      'global',
    ]).annotate({
      description:
        'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
    }),
  ),
  schema_id: Schema.String.annotate({
    description:
      "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
  }),
  schema_url: Schema.String.annotate({
    description:
      "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
  }),
  state: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description:
        "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
    }),
  ),
  state_changed_at: Schema.optionalKey(NullTime2Schema),
  traits: IdentityTraitsSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  verifiable_addresses: Schema.optionalKey(
    Schema.Array(VerifiableIdentityAddressSchema).annotate({
      description:
        'VerifiableAddresses contains all the addresses that can be verified by the user.',
    }),
  ),
}).annotate({
  description:
    'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
})

export type Identity = Schema.Schema.Type<typeof IdentitySchema>

export const IdentityCredentialsCodeAddressSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.annotate({ description: 'The address for this code' })),
  channel: Schema.optionalKey(CodeChannelSchema),
})

export type IdentityCredentialsCodeAddress = Schema.Schema.Type<
  typeof IdentityCredentialsCodeAddressSchema
>

export const IdentityCredentialsCodeSchema = Schema.Struct({
  addresses: Schema.optionalKey(Schema.Array(IdentityCredentialsCodeAddressSchema)),
}).annotate({ description: 'CredentialsCode represents a one time login/registration code' })

export type IdentityCredentialsCode = Schema.Schema.Type<typeof IdentityCredentialsCodeSchema>

export const IdentityCredentialsOidcProviderSchema = Schema.Struct({
  initial_access_token: Schema.optionalKey(Schema.String),
  initial_id_token: Schema.optionalKey(Schema.String),
  initial_refresh_token: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  subject: Schema.optionalKey(Schema.String),
  use_auto_link: Schema.optionalKey(Schema.Boolean),
})

export type IdentityCredentialsOidcProvider = Schema.Schema.Type<
  typeof IdentityCredentialsOidcProviderSchema
>

export const IdentityCredentialsOidcSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.Array(IdentityCredentialsOidcProviderSchema)),
})

export type IdentityCredentialsOidc = Schema.Schema.Type<typeof IdentityCredentialsOidcSchema>

export const IdentityCredentialsPasswordSchema = Schema.Struct({
  hashed_password: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HashedPassword is a hash-representation of the password.',
    }),
  ),
  use_password_migration_hook: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
    }),
  ),
})

export type IdentityCredentialsPassword = Schema.Schema.Type<
  typeof IdentityCredentialsPasswordSchema
>

export const IdentityPatchSchema = Schema.Struct({
  create: Schema.optionalKey(CreateIdentityBodySchema),
  patch_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
    }),
  ),
}).annotate({ description: 'Payload for patching an identity' })

export type IdentityPatch = Schema.Schema.Type<typeof IdentityPatchSchema>

export const IdentitySchemaSchema = Schema.Struct({}).annotate({ description: 'Raw JSON Schema' })

export type IdentitySchema = Schema.Schema.Type<typeof IdentitySchemaSchema>

export const IdentitySchemaContainerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the Identity JSON Schema' }),
  schema: Schema.Struct({}).annotate({ description: 'The actual Identity JSON Schema' }),
}).annotate({ description: 'An Identity JSON Schema Container' })

export type IdentitySchemaContainer = Schema.Schema.Type<typeof IdentitySchemaContainerSchema>

export const IdentitySchemasSchema = Schema.Array(IdentitySchemaContainerSchema).annotate({
  description: 'List of Identity JSON Schemas',
})

export type IdentitySchemas = Schema.Schema.Type<typeof IdentitySchemasSchema>

export const JsonPatchSchema = Schema.Struct({
  from: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      jsonSchemaExamples: ['/name'],
    }),
  ),
  op: Schema.String.annotate({
    description:
      'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
    jsonSchemaExamples: ['replace'],
  }),
  path: Schema.String.annotate({
    description:
      'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
    jsonSchemaExamples: ['/name'],
  }),
  value: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      jsonSchemaExamples: ['foobar'],
    }),
  ),
}).annotate({ description: 'A JSONPatch document as defined by RFC 6902' })

export type JsonPatch = Schema.Schema.Type<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = Schema.Array(JsonPatchSchema).annotate({
  description: 'A JSONPatchDocument request',
})

export type JsonPatchDocument = Schema.Schema.Type<typeof JsonPatchDocumentSchema>

export const LoginFlowTestStepErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable message describing the failure.' }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
    }),
  ),
  step: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
    }),
  ),
}).annotate({
  description:
    'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
})

export type LoginFlowTestStepError = Schema.Schema.Type<typeof LoginFlowTestStepErrorSchema>

export const LoginFlowTestSchemaValidationErrorSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable description of the validation failure.',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'JSON pointer to the field that failed validation.' }),
  ),
}).annotate({
  description:
    'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
})

export type LoginFlowTestSchemaValidationError = Schema.Schema.Type<
  typeof LoginFlowTestSchemaValidationErrorSchema
>

export const LoginFlowTestDebugPayloadSchema = Schema.Struct({
  error: Schema.optionalKey(LoginFlowTestStepErrorSchema),
  id_token_claims: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Claims extracted from the ID token.',
    }),
  ),
  jsonnet_input: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Input JSON that was fed into the Jsonnet mapper.',
    }),
  ),
  jsonnet_mapper_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL of the Jsonnet mapper that was executed on the claims.',
    }),
  ),
  jsonnet_output: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: 'Output JSON returned by the Jsonnet mapper.',
    }),
  ),
  jsonnet_stderr: Schema.optionalKey(
    Schema.String.annotate({ description: 'Anything the Jsonnet mapper wrote to standard error.' }),
  ),
  schema_validation_errors: Schema.optionalKey(
    Schema.Array(LoginFlowTestSchemaValidationErrorSchema).annotate({
      description: 'Identity-schema validation errors produced from the mapped traits.',
    }),
  ),
  userinfo: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description: "Claims returned from the provider's userinfo endpoint, if any.",
    }),
  ),
}).annotate({
  description:
    'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
})

export type LoginFlowTestDebugPayload = Schema.Schema.Type<typeof LoginFlowTestDebugPayloadSchema>

export const LoginFlowTestContextSchema = Schema.Struct({
  debug_payload: Schema.optionalKey(LoginFlowTestDebugPayloadSchema),
  provider_id: Schema.String.annotate({
    description: 'The ID of the OIDC provider this test flow targets.',
  }),
}).annotate({
  description:
    "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
})

export type LoginFlowTestContext = Schema.Schema.Type<typeof LoginFlowTestContextSchema>

export const UiTextSchema = Schema.Struct({
  context: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The message's context. Useful when customizing messages.",
    }),
  ),
  id: IDSchema,
  text: Schema.String.annotate({ description: 'The message text. Written in american english.' }),
  type: Schema.Literals(['info', 'error', 'success']).annotate({
    description: 'The message type.\ninfo Info\nerror Error\nsuccess Success',
  }),
})

export type UiText = Schema.Schema.Type<typeof UiTextSchema>

export const UiTextsSchema = Schema.Array(UiTextSchema)

export type UiTexts = Schema.Schema.Type<typeof UiTextsSchema>

export const UiNodeInputAttributesOptionSchema = Schema.Struct({
  value: Schema.Unknown.annotate({
    description:
      'The value that will be submitted when this option is picked.\nIt is serialized verbatim from the JSON schema `enum` entry, so it is\nalways a scalar JSON value (string, number, or boolean).',
  }),
}).annotate({
  description:
    'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
})

export type UiNodeInputAttributesOption = Schema.Schema.Type<
  typeof UiNodeInputAttributesOptionSchema
>

export const UiNodeInputAttributesSchema = Schema.Struct({
  autocomplete: Schema.optionalKey(
    Schema.Literals([
      'email',
      'tel',
      'url',
      'current-password',
      'new-password',
      'one-time-code',
      'username',
      'username webauthn',
    ]).annotate({
      description:
        'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
    }),
  ),
  disabled: Schema.Boolean.annotate({
    description: "Sets the input's disabled field to true or false.",
  }),
  label: Schema.optionalKey(UiTextSchema),
  maxlength: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: "MaxLength may contain the input's maximum length." }),
  ),
  name: Schema.String.annotate({ description: "The input's element name." }),
  node_type: Schema.Literal('input').annotate({
    description:
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
  onclick: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
    }),
  ),
  onclickTrigger: Schema.optionalKey(
    Schema.Literals([
      'oryWebAuthnRegistration',
      'oryWebAuthnLogin',
      'oryPasskeyLogin',
      'oryPasskeyLoginAutocompleteInit',
      'oryPasskeyRegistration',
      'oryPasskeySettingsRegistration',
    ]).annotate({
      description:
        'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
    }),
  ),
  onload: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
    }),
  ),
  onloadTrigger: Schema.optionalKey(
    Schema.Literals([
      'oryWebAuthnRegistration',
      'oryWebAuthnLogin',
      'oryPasskeyLogin',
      'oryPasskeyLoginAutocompleteInit',
      'oryPasskeyRegistration',
      'oryPasskeySettingsRegistration',
    ]).annotate({
      description:
        'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(UiNodeInputAttributesOptionSchema).annotate({
      description:
        'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
    }),
  ),
  pattern: Schema.optionalKey(Schema.String.annotate({ description: "The input's pattern." })),
  required: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Mark this input field as required.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({
    description:
      "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
  }),
  value: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({ description: "The input's value." }),
  ),
}).annotate({ description: 'InputAttributes represents the attributes of an input node' })

export type UiNodeInputAttributes = Schema.Schema.Type<typeof UiNodeInputAttributesSchema>

export const UiNodeTextAttributesSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'A unique identifier' }),
  node_type: Schema.Literal('text').annotate({
    description:
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
  text: UiTextSchema,
})

export type UiNodeTextAttributes = Schema.Schema.Type<typeof UiNodeTextAttributesSchema>

export const UiNodeImageAttributesSchema = Schema.Struct({
  height: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Height of the image' }),
  id: Schema.String.annotate({ description: 'A unique identifier' }),
  node_type: Schema.Literal('img').annotate({
    description:
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
  src: Schema.String.annotate({ description: "The image's source URL.\n\nformat: uri" }),
  width: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Width of the image' }),
})

export type UiNodeImageAttributes = Schema.Schema.Type<typeof UiNodeImageAttributesSchema>

export const UiNodeAnchorAttributesSchema = Schema.Struct({
  href: Schema.String.annotate({
    description: "The link's href (destination) URL.\n\nformat: uri",
  }),
  id: Schema.String.annotate({ description: 'A unique identifier' }),
  node_type: Schema.Literal('a').annotate({
    description:
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
  title: UiTextSchema,
})

export type UiNodeAnchorAttributes = Schema.Schema.Type<typeof UiNodeAnchorAttributesSchema>

export const UiNodeScriptAttributesSchema = Schema.Struct({
  async: Schema.Boolean.annotate({ description: 'The script async type' }),
  crossorigin: Schema.String.annotate({ description: 'The script cross origin policy' }),
  id: Schema.String.annotate({ description: 'A unique identifier' }),
  integrity: Schema.String.annotate({ description: "The script's integrity hash" }),
  node_type: Schema.Literal('script').annotate({
    description:
      'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
  nonce: Schema.String.annotate({
    description:
      'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
  }),
  referrerpolicy: Schema.String.annotate({ description: 'The script referrer policy' }),
  src: Schema.String.annotate({ description: 'The script source' }),
  type: Schema.String.annotate({ description: 'The script MIME type' }),
})

export type UiNodeScriptAttributes = Schema.Schema.Type<typeof UiNodeScriptAttributesSchema>

export const UiNodeDivisionAttributesSchema = Schema.Struct({
  class: Schema.optionalKey(
    Schema.String.annotate({ description: 'A classname that should be rendered into the DOM.' }),
  ),
  data: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
    }),
  ),
  id: Schema.String.annotate({ description: 'A unique identifier' }),
  node_type: Schema.Literal('div').annotate({
    description:
      'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
  }),
}).annotate({
  description:
    'Division sections are used for interactive widgets that require a hook in the DOM / view.',
})

export type UiNodeDivisionAttributes = Schema.Schema.Type<typeof UiNodeDivisionAttributesSchema>

export const UiNodeAttributesSchema = Schema.Union([
  (() => {
    const M0 = UiNodeInputAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('input') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UiNodeTextAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('text') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UiNodeImageAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('img') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UiNodeAnchorAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('a') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UiNodeScriptAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('script') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UiNodeDivisionAttributesSchema
    const M1 = Schema.Struct({ node_type: Schema.Literal('div') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type UiNodeAttributes = Schema.Schema.Type<typeof UiNodeAttributesSchema>

export const UiNodeMetaSchema = Schema.Struct({ label: Schema.optionalKey(UiTextSchema) }).annotate(
  {
    description:
      'This might include a label and other information that can optionally\nbe used to render UIs.',
  },
)

export type UiNodeMeta = Schema.Schema.Type<typeof UiNodeMetaSchema>

export const UiNodeSchema = Schema.Struct({
  attributes: UiNodeAttributesSchema,
  group: Schema.Literals([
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
  ]).annotate({
    description:
      'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
  }),
  messages: UiTextsSchema,
  meta: UiNodeMetaSchema,
  type: Schema.Literals(['text', 'input', 'img', 'a', 'script', 'div']).annotate({
    description:
      "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
  }),
}).annotate({
  description:
    'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
})

export type UiNode = Schema.Schema.Type<typeof UiNodeSchema>

export const UiNodesSchema = Schema.Array(UiNodeSchema)

export type UiNodes = Schema.Schema.Type<typeof UiNodesSchema>

export const UiContainerSchema = Schema.Struct({
  action: Schema.String.annotate({
    description:
      'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
  }),
  messages: Schema.optionalKey(UiTextsSchema),
  method: Schema.String.annotate({ description: 'Method is the form method (e.g. POST)' }),
  nodes: UiNodesSchema,
}).annotate({
  description:
    'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
})

export type UiContainer = Schema.Schema.Type<typeof UiContainerSchema>

export const LoginFlowSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
  }),
  identity_schema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
    }),
  ),
  issued_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'IssuedAt is the time (UTC) when the flow started.' }),
  oauth2_login_challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
    }),
  ),
  oauth2_login_request: Schema.optionalKey(OAuth2LoginRequestSchema),
  organization_id: Schema.optionalKey(NullUUIDSchema),
  refresh: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Refresh stores whether this login flow should enforce re-authentication.',
    }),
  ),
  request_url: Schema.String.annotate({
    description:
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  }),
  requested_aal: Schema.optionalKey(AuthenticatorAssuranceLevelSchema),
  return_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  session_token_exchange_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
    }),
  ),
  state: Schema.Unknown.annotate({
    description:
      'State represents the state of this request:\n\nchoose_method: ask the user to choose a method to sign in with\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the login challenge was passed.',
  }),
  test_context: Schema.optionalKey(LoginFlowTestContextSchema),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'TransientPayload is used to pass data from the login to hooks and email templates',
    }),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
}).annotate({
  description:
    'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
})

export type LoginFlow = Schema.Schema.Type<typeof LoginFlowSchema>

export const LoginFlowStateSchema = Schema.Literals([
  'choose_method',
  'sent_email',
  'passed_challenge',
]).annotate({
  description:
    'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
})

export type LoginFlowState = Schema.Schema.Type<typeof LoginFlowStateSchema>

export const LogoutFlowSchema = Schema.Struct({
  logout_token: Schema.String.annotate({
    description: 'LogoutToken can be used to perform logout using AJAX.',
  }),
  logout_url: Schema.String.annotate({
    description: 'LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri',
  }),
}).annotate({ description: 'Logout Flow' })

export type LogoutFlow = Schema.Schema.Type<typeof LogoutFlowSchema>

export const ManageSessionsBodySchema = Schema.Struct({
  action: Schema.Literals(['disable', 'delete']).annotate({
    description:
      'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
  }),
  identities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
    }),
  ),
  sessions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
    }),
  ),
}).annotate({
  description:
    'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
})

export type ManageSessionsBody = Schema.Schema.Type<typeof ManageSessionsBodySchema>

export const ManageSessionsResponseSchema = Schema.Struct({
  more: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
    }),
  ),
  processed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
      }),
  ),
}).annotate({
  description:
    'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
})

export type ManageSessionsResponse = Schema.Schema.Type<typeof ManageSessionsResponseSchema>

export const MessageDispatchSchema = Schema.Struct({
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  error: Schema.optionalKey(JSONRawMessageSchema),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of this message dispatch',
  }),
  message_id: Schema.String.check(Schema.isUUID()).annotate({
    description: 'The ID of the message being dispatched',
  }),
  status: Schema.Literals(['failed', 'success']).annotate({
    description:
      'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
}).annotate({
  description:
    'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
})

export type MessageDispatch = Schema.Schema.Type<typeof MessageDispatchSchema>

export const MessageSchema = Schema.Struct({
  body: Schema.String,
  channel: Schema.optionalKey(Schema.String),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  dispatches: Schema.optionalKey(
    Schema.Array(MessageDispatchSchema).annotate({
      description:
        'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()),
  recipient: Schema.String,
  send_count: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  status: CourierMessageStatusSchema,
  subject: Schema.String,
  template_type: Schema.Literals([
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
  ]).annotate({
    description:
      '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
  }),
  type: CourierMessageTypeSchema,
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const NeedsPrivilegedSessionErrorSchema = Schema.Struct({
  error: Schema.optionalKey(GenericErrorSchema),
  redirect_browser_to: Schema.String.annotate({
    description: 'Points to where to redirect the user to next.',
  }),
})

export type NeedsPrivilegedSessionError = Schema.Schema.Type<
  typeof NeedsPrivilegedSessionErrorSchema
>

export const NullInt64Schema = Schema.NullOr(Schema.Number.check(Schema.isInt()))

export type NullInt64 = Schema.Schema.Type<typeof NullInt64Schema>

export const PatchIdentitiesBodySchema = Schema.Struct({
  identities: Schema.optionalKey(
    Schema.Array(IdentityPatchSchema).annotate({
      description: 'Identities holds the list of patches to apply\n\nrequired',
    }),
  ),
}).annotate({ description: 'Patch Identities Body' })

export type PatchIdentitiesBody = Schema.Schema.Type<typeof PatchIdentitiesBodySchema>

export const PerformNativeLogoutBodySchema = Schema.Struct({
  session_token: Schema.String.annotate({
    description: 'The Session Token\n\nInvalidate this session token.',
  }),
}).annotate({ description: 'Perform Native Logout Request Body' })

export type PerformNativeLogoutBody = Schema.Schema.Type<typeof PerformNativeLogoutBodySchema>

export const RecoveryCodeForIdentitySchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
    }),
  ),
  recovery_code: Schema.String.annotate({
    description: 'RecoveryCode is the code that can be used to recover the account',
  }),
  recovery_link: Schema.String.annotate({
    description:
      'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
  }),
}).annotate({ description: 'Used when an administrator creates a recovery code for an identity.' })

export type RecoveryCodeForIdentity = Schema.Schema.Type<typeof RecoveryCodeForIdentitySchema>

export const RecoveryFlowSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
    }),
  ),
  continue_with: Schema.optionalKey(
    Schema.Array(ContinueWithSchema).annotate({
      description: 'Contains possible actions that could follow this flow',
    }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
  }),
  issued_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'IssuedAt is the time (UTC) when the request occurred.' }),
  request_url: Schema.String.annotate({
    description:
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  }),
  return_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  state: Schema.Unknown.annotate({
    description:
      'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. recover account via email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the recovery challenge was passed.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'TransientPayload is used to pass data from the recovery flow to hooks and email templates',
    }),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).annotate({
  description:
    'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
})

export type RecoveryFlow = Schema.Schema.Type<typeof RecoveryFlowSchema>

export const RecoveryFlowStateSchema = Schema.Literals([
  'choose_method',
  'sent_email',
  'passed_challenge',
]).annotate({
  description:
    'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
})

export type RecoveryFlowState = Schema.Schema.Type<typeof RecoveryFlowStateSchema>

export const RecoveryLinkForIdentitySchema = Schema.Struct({
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Recovery Link Expires At\n\nThe timestamp when the recovery link expires.',
    }),
  ),
  recovery_link: Schema.String.annotate({
    description: 'Recovery Link\n\nThis link can be used to recover the account.',
  }),
}).annotate({ description: 'Used when an administrator creates a recovery link for an identity.' })

export type RecoveryLinkForIdentity = Schema.Schema.Type<typeof RecoveryLinkForIdentitySchema>

export const RegistrationFlowSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
    }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
  }),
  identity_schema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
    }),
  ),
  issued_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
  oauth2_login_challenge: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
    }),
  ),
  oauth2_login_request: Schema.optionalKey(OAuth2LoginRequestSchema),
  organization_id: Schema.optionalKey(NullUUIDSchema),
  request_url: Schema.String.annotate({
    description:
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  }),
  return_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  session_token_exchange_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
    }),
  ),
  state: Schema.Unknown.annotate({
    description:
      'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. registration with email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the registration challenge was passed.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'TransientPayload is used to pass data from the registration to a webhook',
    }),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
})

export type RegistrationFlow = Schema.Schema.Type<typeof RegistrationFlowSchema>

export const RegistrationFlowStateSchema = Schema.Literals([
  'choose_method',
  'sent_email',
  'passed_challenge',
]).annotate({
  description:
    'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
})

export type RegistrationFlowState = Schema.Schema.Type<typeof RegistrationFlowStateSchema>

export const SelfServiceFlowExpiredErrorSchema = Schema.Struct({
  error: Schema.optionalKey(GenericErrorSchema),
  expired_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the flow has expired' }),
  ),
  since: Schema.optionalKey(DurationSchema),
  use_flow_id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description:
        'The flow ID that should be used for the new flow as it contains the correct messages.',
    }),
  ),
}).annotate({ description: 'Is sent when a flow is expired' })

export type SelfServiceFlowExpiredError = Schema.Schema.Type<
  typeof SelfServiceFlowExpiredErrorSchema
>

export const SessionAuthenticationMethodSchema = Schema.Struct({
  aal: Schema.optionalKey(AuthenticatorAssuranceLevelSchema),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'When the authentication challenge was completed.' }),
  ),
  method: Schema.optionalKey(
    Schema.Literals([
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
    ]).annotate({
      description:
        'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
    }),
  ),
  organization: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Organization id used for authentication' }),
  ),
  provider: Schema.optionalKey(
    Schema.String.annotate({ description: 'OIDC or SAML provider id used for authentication' }),
  ),
  upstream_acr: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
    }),
  ),
  upstream_amr: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
    }),
  ),
}).annotate({ description: 'A singular authenticator used during authentication / login.' })

export type SessionAuthenticationMethod = Schema.Schema.Type<
  typeof SessionAuthenticationMethodSchema
>

export const SessionAuthenticationMethodsSchema = Schema.Array(
  SessionAuthenticationMethodSchema,
).annotate({ description: 'A list of authenticators which were used to authenticate the session.' })

export type SessionAuthenticationMethods = Schema.Schema.Type<
  typeof SessionAuthenticationMethodsSchema
>

export const SessionDeviceSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Device record ID' }),
  ip_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'IPAddress of the client' }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({ description: 'Geo Location corresponding to the IP Address' }),
  ),
  user_agent: Schema.optionalKey(
    Schema.String.annotate({ description: 'UserAgent of the client' }),
  ),
}).annotate({ description: 'Device corresponding to a Session' })

export type SessionDevice = Schema.Schema.Type<typeof SessionDeviceSchema>

export const SessionSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Active state. If false the session is no longer active.',
    }),
  ),
  authenticated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
    }),
  ),
  authentication_methods: Schema.optionalKey(SessionAuthenticationMethodsSchema),
  authenticator_assurance_level: Schema.optionalKey(AuthenticatorAssuranceLevelSchema),
  devices: Schema.optionalKey(
    Schema.Array(SessionDeviceSchema).annotate({
      description: 'Devices has history of all endpoints where the session was used',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The Session Expiry\n\nWhen this session expires at.' }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({ description: 'Session ID' }),
  identity: Schema.optionalKey(IdentitySchema),
  issued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
    }),
  ),
  tokenized: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
    }),
  ),
}).annotate({ description: 'A Session' })

export type Session = Schema.Schema.Type<typeof SessionSchema>

export const SettingsFlowSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
    }),
  ),
  continue_with: Schema.optionalKey(
    Schema.Array(ContinueWithSchema).annotate({
      description:
        "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
    }),
  ),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
  }),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
  }),
  identity: IdentitySchema,
  issued_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
  organization_id: Schema.optionalKey(NullUUIDSchema),
  request_url: Schema.String.annotate({
    description:
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  }),
  return_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  state: Schema.Unknown.annotate({
    description:
      'State represents the state of this flow. It knows two states:\n\nshow_form: No user data has been collected, or it is invalid, and thus the form should be shown.\nsuccess: Indicates that the settings flow has been updated successfully with the provided data.\nDone will stay true when repeatedly checking. If set to true, done will revert back to false only\nwhen a flow with invalid (e.g. "please use a valid phone number") data was sent.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'TransientPayload is used to pass data from the settings flow to hooks and email templates',
    }),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).annotate({
  description:
    'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
})

export type SettingsFlow = Schema.Schema.Type<typeof SettingsFlowSchema>

export const SettingsFlowStateSchema = Schema.Literals(['show_form', 'success']).annotate({
  description:
    'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
})

export type SettingsFlowState = Schema.Schema.Type<typeof SettingsFlowStateSchema>

export const SuccessfulCodeExchangeResponseSchema = Schema.Struct({
  session: SessionSchema,
  session_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
    }),
  ),
}).annotate({ description: 'The Response for Registration Flows via API' })

export type SuccessfulCodeExchangeResponse = Schema.Schema.Type<
  typeof SuccessfulCodeExchangeResponseSchema
>

export const SuccessfulNativeLoginSchema = Schema.Struct({
  continue_with: Schema.optionalKey(
    Schema.Array(ContinueWithSchema).annotate({
      description:
        "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
    }),
  ),
  session: SessionSchema,
  session_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
    }),
  ),
}).annotate({ description: 'The Response for Login Flows via API' })

export type SuccessfulNativeLogin = Schema.Schema.Type<typeof SuccessfulNativeLoginSchema>

export const SuccessfulNativeRegistrationSchema = Schema.Struct({
  continue_with: Schema.optionalKey(
    Schema.Array(ContinueWithSchema).annotate({
      description:
        "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
    }),
  ),
  identity: IdentitySchema,
  session: Schema.optionalKey(SessionSchema),
  session_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
    }),
  ),
}).annotate({ description: 'The Response for Registration Flows via API' })

export type SuccessfulNativeRegistration = Schema.Schema.Type<
  typeof SuccessfulNativeRegistrationSchema
>

export const TokenPaginationSchema = Schema.Struct({
  page_size: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      Schema.isGreaterThanOrEqualToBigInt(1n),
      Schema.isLessThanOrEqualToBigInt(1000n),
    )
    .pipe(Schema.withDecodingDefault(Effect.succeed(250n)))
    .annotate({
      description:
        'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  page_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  ),
})

export type TokenPagination = Schema.Schema.Type<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = Schema.Struct({
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
    }),
  ),
  'x-total-count': Schema.optionalKey(
    Schema.String.annotate({ description: 'The total number of clients.\n\nin: header' }),
  ),
})

export type TokenPaginationHeaders = Schema.Schema.Type<typeof TokenPaginationHeadersSchema>

export const UnexpectedErrorSchema = Schema.String

export type UnexpectedError = Schema.Schema.Type<typeof UnexpectedErrorSchema>

export const UpdateIdentityBodySchema = Schema.Struct({
  credentials: Schema.optionalKey(IdentityWithCredentialsSchema),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
    }),
  ),
  metadata_admin: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
    }),
  ),
  metadata_public: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Literals([
      'eu-central',
      'asia-northeast',
      'us-east',
      'us-west',
      'eu',
      'asia',
      'us',
      'global',
    ]).annotate({
      description:
        'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
    }),
  ),
  schema_id: Schema.String.annotate({
    description:
      "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
  }),
  state: Schema.Literals(['active', 'inactive']).annotate({
    description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
  }),
  traits: Schema.Struct({}).annotate({
    description:
      "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
  }),
}).annotate({ description: 'Update Identity Body' })

export type UpdateIdentityBody = Schema.Schema.Type<typeof UpdateIdentityBodySchema>

export const UpdateLoginFlowWithPasswordMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  identifier: Schema.String.annotate({
    description: 'Identifier is the email or username of the user trying to log in.',
  }),
  method: Schema.String.annotate({
    description:
      'Method should be set to "password" when logging in using the identifier and password strategy.',
  }),
  password: Schema.String.annotate({ description: "The user's password." }),
  password_identifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
    }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Login Flow with Password Method' })

export type UpdateLoginFlowWithPasswordMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithPasswordMethodSchema
>

export const UpdateLoginFlowWithOidcMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
    }),
  ),
  id_token_nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
  }),
  provider: Schema.String.annotate({ description: 'The provider to register with' }),
  traits: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'The identity traits. This is a placeholder for the registration flow.',
    }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  upstream_parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
    }),
  ),
}).annotate({ description: 'Update Login Flow with OpenID Connect Method' })

export type UpdateLoginFlowWithOidcMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithOidcMethodSchema
>

export const UpdateLoginFlowWithSamlMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  method: Schema.String.annotate({
    description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
  }),
  provider: Schema.String.annotate({ description: 'The provider to register with' }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update login flow using SAML' })

export type UpdateLoginFlowWithSamlMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithSamlMethodSchema
>

export const UpdateLoginFlowWithTotpMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method should be set to "totp" when logging in using the TOTP strategy.',
  }),
  totp_code: Schema.String.annotate({ description: 'The TOTP code.' }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Login Flow with TOTP Method' })

export type UpdateLoginFlowWithTotpMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithTotpMethodSchema
>

export const UpdateLoginFlowWithWebAuthnMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  identifier: Schema.String.annotate({
    description: 'Identifier is the email or username of the user trying to log in.',
  }),
  method: Schema.String.annotate({
    description: 'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  webauthn_login: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
    }),
  ),
}).annotate({ description: 'Update Login Flow with WebAuthn Method' })

export type UpdateLoginFlowWithWebAuthnMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithWebAuthnMethodSchema
>

export const UpdateLoginFlowWithLookupSecretMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  lookup_secret: Schema.String.annotate({ description: 'The lookup secret.' }),
  method: Schema.String.annotate({
    description:
      'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
  }),
}).annotate({ description: 'Update Login Flow with Lookup Secret Method' })

export type UpdateLoginFlowWithLookupSecretMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithLookupSecretMethodSchema
>

export const UpdateLoginFlowWithCodeMethodSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
    }),
  ),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Code is the 6 digits code sent to the user' }),
  ),
  csrf_token: Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method should be set to "code" when logging in using the code strategy.',
  }),
  resend: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resend is set when the user wants to resend the code' }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Login flow using the code method' })

export type UpdateLoginFlowWithCodeMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithCodeMethodSchema
>

export const UpdateLoginFlowWithPasskeyMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method should be set to "passkey" when logging in using the Passkey strategy.',
  }),
  passkey_login: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
    }),
  ),
}).annotate({ description: 'Update Login Flow with Passkey Method' })

export type UpdateLoginFlowWithPasskeyMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithPasskeyMethodSchema
>

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  identifier: Schema.String.annotate({
    description: 'Identifier is the email or username of the user trying to log in.',
  }),
  method: Schema.String.annotate({
    description:
      'Method should be set to "password" when logging in using the identifier and password strategy.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Login Flow with Multi-Step Method' })

export type UpdateLoginFlowWithIdentifierFirstMethod = Schema.Schema.Type<
  typeof UpdateLoginFlowWithIdentifierFirstMethodSchema
>

export const UpdateLoginFlowBodySchema = Schema.Union([
  (() => {
    const M0 = UpdateLoginFlowWithPasswordMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('password') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithOidcMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('oidc') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithSamlMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('saml') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithTotpMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('totp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithWebAuthnMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('webauthn') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithLookupSecretMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('lookup_secret') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithCodeMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('code') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithPasskeyMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('passkey') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateLoginFlowWithIdentifierFirstMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('identifier_first') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
])

export type UpdateLoginFlowBody = Schema.Schema.Type<typeof UpdateLoginFlowBodySchema>

export const UpdateRecoveryFlowWithLinkMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  email: Schema.String.annotate({
    description:
      'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
  }),
  method: Schema.Literals(['link', 'code']).annotate({
    description:
      'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Recovery Flow with Link Method' })

export type UpdateRecoveryFlowWithLinkMethod = Schema.Schema.Type<
  typeof UpdateRecoveryFlowWithLinkMethodSchema
>

export const UpdateRecoveryFlowWithCodeMethodSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
    }),
  ),
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
    }),
  ),
  method: Schema.Literals(['link', 'code']).annotate({
    description:
      'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
  }),
  recovery_address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
    }),
  ),
  recovery_confirm_address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
    }),
  ),
  recovery_select_address: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
    }),
  ),
  screen: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
    }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Recovery Flow with Code Method' })

export type UpdateRecoveryFlowWithCodeMethod = Schema.Schema.Type<
  typeof UpdateRecoveryFlowWithCodeMethodSchema
>

export const UpdateRecoveryFlowBodySchema = Schema.Union([
  (() => {
    const M0 = UpdateRecoveryFlowWithLinkMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('link') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRecoveryFlowWithCodeMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('code') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Update Recovery Flow Request Body' })

export type UpdateRecoveryFlowBody = Schema.Schema.Type<typeof UpdateRecoveryFlowBodySchema>

export const UpdateRegistrationFlowWithPasswordMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  method: Schema.String.annotate({
    description:
      'Method to use\n\nThis field must be set to `password` when using the password method.',
  }),
  password: Schema.String.annotate({ description: 'Password to sign the user up with' }),
  traits: Schema.Struct({}).annotate({ description: "The identity's traits" }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Registration Flow with Password Method' })

export type UpdateRegistrationFlowWithPasswordMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithPasswordMethodSchema
>

export const UpdateRegistrationFlowWithOidcMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  id_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
    }),
  ),
  id_token_nonce: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
  }),
  provider: Schema.String.annotate({ description: 'The provider to register with' }),
  traits: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'The identity traits' })),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  upstream_parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
    }),
  ),
}).annotate({ description: 'Update Registration Flow with OpenID Connect Method' })

export type UpdateRegistrationFlowWithOidcMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithOidcMethodSchema
>

export const UpdateRegistrationFlowWithSamlMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  method: Schema.String.annotate({
    description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
  }),
  provider: Schema.String.annotate({ description: 'The provider to register with' }),
  traits: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'The identity traits' })),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update registration flow using SAML' })

export type UpdateRegistrationFlowWithSamlMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithSamlMethodSchema
>

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
  }),
  traits: Schema.Struct({}).annotate({ description: "The identity's traits" }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  webauthn_register: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
    }),
  ),
  webauthn_register_displayname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
    }),
  ),
}).annotate({ description: 'Update Registration Flow with WebAuthn Method' })

export type UpdateRegistrationFlowWithWebAuthnMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithWebAuthnMethodSchema
>

export const UpdateRegistrationFlowWithCodeMethodSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The OTP Code sent to the user' }),
  ),
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  method: Schema.String.annotate({
    description: 'Method to use\n\nThis field must be set to `code` when using the code method.',
  }),
  resend: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resend restarts the flow with a new code' }),
  ),
  traits: Schema.Struct({}).annotate({ description: "The identity's traits" }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Registration Flow with Code Method' })

export type UpdateRegistrationFlowWithCodeMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithCodeMethodSchema
>

export const UpdateRegistrationFlowWithPasskeyMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
  }),
  passkey_register: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
    }),
  ),
  traits: Schema.Struct({}).annotate({ description: "The identity's traits" }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Registration Flow with Passkey Method' })

export type UpdateRegistrationFlowWithPasskeyMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithPasskeyMethodSchema
>

export const UpdateRegistrationFlowWithProfileMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method\n\nShould be set to profile when trying to update a profile.',
  }),
  screen: Schema.optionalKey(
    Schema.Literals(['credential-selection', 'previous']).annotate({
      description:
        'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
    }),
  ),
  traits: Schema.Struct({}).annotate({ description: "Traits\n\nThe identity's traits." }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Registration Flow with Profile Method' })

export type UpdateRegistrationFlowWithProfileMethod = Schema.Schema.Type<
  typeof UpdateRegistrationFlowWithProfileMethodSchema
>

export const UpdateRegistrationFlowBodySchema = Schema.Union([
  (() => {
    const M0 = UpdateRegistrationFlowWithPasswordMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('password') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithOidcMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('oidc') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithSamlMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('saml') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithWebAuthnMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('webauthn') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithCodeMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('code') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithPasskeyMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('passkey') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateRegistrationFlowWithProfileMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('profile') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Update Registration Request Body' })

export type UpdateRegistrationFlowBody = Schema.Schema.Type<typeof UpdateRegistrationFlowBodySchema>

export const UpdateSettingsFlowWithPasswordMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description: 'Method\n\nShould be set to password when trying to update a password.',
  }),
  password: Schema.String.annotate({ description: 'Password is the updated password' }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Settings Flow with Password Method' })

export type UpdateSettingsFlowWithPasswordMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithPasswordMethodSchema
>

export const UpdateSettingsFlowWithProfileMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method\n\nShould be set to profile when trying to update a profile.',
  }),
  traits: Schema.Struct({}).annotate({ description: "Traits\n\nThe identity's traits." }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Settings Flow with Profile Method' })

export type UpdateSettingsFlowWithProfileMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithProfileMethodSchema
>

export const UpdateSettingsFlowWithOidcMethodSchema = Schema.Struct({
  flow: Schema.optionalKey(
    Schema.String.annotate({ description: "Flow ID is the flow's ID.\n\nin: query" }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method\n\nShould be set to profile when trying to update a profile.',
  }),
  traits: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The identity's traits\n\nin: body" }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  unlink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
    }),
  ),
  upstream_parameters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
    }),
  ),
}).annotate({ description: 'Update Settings Flow with OpenID Connect Method' })

export type UpdateSettingsFlowWithOidcMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithOidcMethodSchema
>

export const UpdateSettingsFlowWithSamlMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(Schema.String.annotate({ description: 'The CSRF Token' })),
  flow: Schema.optionalKey(
    Schema.String.annotate({ description: "Flow ID is the flow's ID.\n\nin: query" }),
  ),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
    }),
  ),
  method: Schema.String.annotate({
    description: 'Method\n\nShould be set to saml when trying to update a profile.',
  }),
  traits: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The identity's traits\n\nin: body" }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  unlink: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
    }),
  ),
}).annotate({ description: 'Update settings flow using SAML' })

export type UpdateSettingsFlowWithSamlMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithSamlMethodSchema
>

export const UpdateSettingsFlowWithTotpMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
  }),
  totp_code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'ValidationTOTP must contain a valid TOTP based on the',
    }),
  ),
  totp_unlink: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
    }),
  ),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Settings Flow with TOTP Method' })

export type UpdateSettingsFlowWithTotpMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithTotpMethodSchema
>

export const UpdateSettingsFlowWithWebAuthnMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
  webauthn_register: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
    }),
  ),
  webauthn_register_displayname: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
    }),
  ),
  webauthn_remove: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
    }),
  ),
}).annotate({ description: 'Update Settings Flow with WebAuthn Method' })

export type UpdateSettingsFlowWithWebAuthnMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithWebAuthnMethodSchema
>

export const UpdateSettingsFlowWithLookupMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  lookup_secret_confirm: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If set to true will save the regenerated lookup secrets',
    }),
  ),
  lookup_secret_disable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disables this method if true.' }),
  ),
  lookup_secret_regenerate: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true will regenerate the lookup secrets' }),
  ),
  lookup_secret_reveal: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If set to true will reveal the lookup secrets' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Settings Flow with Lookup Method' })

export type UpdateSettingsFlowWithLookupMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithLookupMethodSchema
>

export const UpdateSettingsFlowWithPasskeyMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
  ),
  method: Schema.String.annotate({
    description:
      'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
  }),
  passkey_remove: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
    }),
  ),
  passkey_settings_register: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
    }),
  ),
}).annotate({ description: 'Update Settings Flow with Passkey Method' })

export type UpdateSettingsFlowWithPasskeyMethod = Schema.Schema.Type<
  typeof UpdateSettingsFlowWithPasskeyMethodSchema
>

export const UpdateSettingsFlowBodySchema = Schema.Union([
  (() => {
    const M0 = UpdateSettingsFlowWithPasswordMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('password') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithProfileMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('profile') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithOidcMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('oidc') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithSamlMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('saml') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithTotpMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('totp') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithWebAuthnMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('webauthn') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithLookupMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('lookup_secret') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateSettingsFlowWithPasskeyMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('passkey') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Update Settings Flow Request Body' })

export type UpdateSettingsFlowBody = Schema.Schema.Type<typeof UpdateSettingsFlowBodySchema>

export const UpdateVerificationFlowWithLinkMethodSchema = Schema.Struct({
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  email: Schema.String.annotate({
    description:
      'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
  }),
  method: Schema.Literals(['link', 'code']).annotate({
    description:
      'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
}).annotate({ description: 'Update Verification Flow with Link Method' })

export type UpdateVerificationFlowWithLinkMethod = Schema.Schema.Type<
  typeof UpdateVerificationFlowWithLinkMethodSchema
>

export const UpdateVerificationFlowWithCodeMethodSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
    }),
  ),
  csrf_token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
    }),
  ),
  method: Schema.Literals(['link', 'code']).annotate({
    description:
      'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Transient data to pass along to any webhooks' }),
  ),
})

export type UpdateVerificationFlowWithCodeMethod = Schema.Schema.Type<
  typeof UpdateVerificationFlowWithCodeMethodSchema
>

export const UpdateVerificationFlowBodySchema = Schema.Union([
  (() => {
    const M0 = UpdateVerificationFlowWithLinkMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('link') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  (() => {
    const M0 = UpdateVerificationFlowWithCodeMethodSchema
    const M1 = Schema.Struct({ method: Schema.Literal('code') })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
]).annotate({ description: 'Update Verification Flow Request Body' })

export type UpdateVerificationFlowBody = Schema.Schema.Type<typeof UpdateVerificationFlowBodySchema>

export const VerificationFlowSchema = Schema.Struct({
  active: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
    }),
  ),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
    }),
  ),
  id: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
  }),
  issued_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'IssuedAt is the time (UTC) when the request occurred.' }),
  ),
  request_url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
  ),
  return_to: Schema.optionalKey(
    Schema.String.annotate({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  state: Schema.Unknown.annotate({
    description:
      'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. verify your email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the verification challenge was passed.',
  }),
  transient_payload: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'TransientPayload is used to pass data from the verification flow to hooks and email templates',
    }),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
}).annotate({
  description:
    'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
})

export type VerificationFlow = Schema.Schema.Type<typeof VerificationFlowSchema>

export const VerificationFlowStateSchema = Schema.Literals([
  'choose_method',
  'sent_email',
  'passed_challenge',
]).annotate({
  description:
    'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
})

export type VerificationFlowState = Schema.Schema.Type<typeof VerificationFlowStateSchema>

export const VersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: "Version is the service's version." }),
  ),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const WebAuthnJavaScriptSchema = Schema.String

export type WebAuthnJavaScript = Schema.Schema.Type<typeof WebAuthnJavaScriptSchema>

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
  content: { 'application/json': { schema: Schema.Array(MessageSchema) } },
  description: 'Paginated Courier Message List Response',
}
export const ListIdentitiesResponse = {
  content: { 'application/json': { schema: Schema.Array(IdentitySchema) } },
  description: 'Paginated Identity List Response',
}
export const ListIdentitySessionsResponse = {
  content: { 'application/json': { schema: Schema.Array(SessionSchema) } },
  description: 'List Identity Sessions Response',
}
export const ListMySessionsResponse = {
  content: { 'application/json': { schema: Schema.Array(SessionSchema) } },
  description: 'List My Session Response',
}
export const ListSessionsResponse = {
  content: { 'application/json': { schema: Schema.Array(SessionSchema) } },
  description:
    'Session List Response\n\nThe response given when listing sessions in an administrative context.',
}

export const getWellKnownChangePasswordHandler = defineHandler({})

export const getWellKnownOryWebauthnJsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(WebAuthnJavaScriptSchema),
})

export const getAdminCourierMessagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(CourierMessageStatusSchema),
      recipient: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MessageSchema)),
})

export const getAdminCourierMessagesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MessageSchema),
})

export const getAdminIdentitiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(500n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      consistency: Schema.optionalKey(Schema.Literals(['', 'strong', 'eventual'])),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      credentials_identifier: Schema.optionalKey(Schema.String),
      preview_credentials_identifier_similar: Schema.optionalKey(Schema.String),
      include_credential: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      organization_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IdentitySchema)),
})

export const postAdminIdentitiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateIdentityBodySchema),
  response: Schema.toStandardSchemaV1(IdentitySchema),
})

export const patchAdminIdentitiesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PatchIdentitiesBodySchema),
  response: Schema.toStandardSchemaV1(BatchPatchIdentitiesResponseSchema),
})

export const getAdminIdentitiesByExternalExternalIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ externalID: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_credential: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentitySchema),
})

export const getAdminIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      include_credential: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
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
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentitySchema),
})

export const putAdminIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateIdentityBodySchema),
  response: Schema.toStandardSchemaV1(IdentitySchema),
})

export const deleteAdminIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAdminIdentitiesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(JsonPatchDocumentSchema),
  response: Schema.toStandardSchemaV1(IdentitySchema),
})

export const deleteAdminIdentitiesIdCredentialsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      type: Schema.Literals([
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
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ identifier: Schema.optionalKey(Schema.String) }),
  ),
})

export const getAdminIdentitiesIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(500n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const deleteAdminIdentitiesIdSessionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postAdminRecoveryCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateRecoveryCodeForIdentityBodySchema),
  response: Schema.toStandardSchemaV1(RecoveryCodeForIdentitySchema),
})

export const postAdminRecoveryLinkHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
  json: Schema.toStandardSchemaV1(CreateRecoveryLinkForIdentityBodySchema),
  response: Schema.toStandardSchemaV1(RecoveryLinkForIdentitySchema),
})

export const getAdminSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
      active: Schema.optionalKey(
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
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['identity', 'devices']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const postAdminSessionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ManageSessionsBodySchema),
  response: Schema.toStandardSchemaV1(ManageSessionsResponseSchema),
})

export const getAdminSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expand: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['identity', 'devices']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteAdminSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const patchAdminSessionsIdExtendHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const postAdminTestLoginFlowsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CreateTestLoginFlowBodySchema),
  response: Schema.toStandardSchemaV1(LoginFlowSchema),
})

export const getHealthAliveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getHealthReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getSchemasHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(500n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(IdentitySchemasSchema),
})

export const getSchemasIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(IdentitySchemaSchema),
})

export const getSelfServiceErrorsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(FlowErrorSchema),
})

export const getSelfServiceFedCmParametersHandler = defineHandler({
  response: Schema.toStandardSchemaV1(CreateFedcmFlowResponseSchema),
})

export const postSelfServiceFedCmTokenHandler = defineHandler({
  form: Schema.toStandardSchemaV1(UpdateFedcmFlowBodySchema),
  json: Schema.toStandardSchemaV1(UpdateFedcmFlowBodySchema),
  response: Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema),
})

export const postSelfServiceLoginHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ flow: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(UpdateLoginFlowBodySchema),
  json: Schema.toStandardSchemaV1(UpdateLoginFlowBodySchema),
  response: Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema),
})

export const getSelfServiceLoginApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh: Schema.optionalKey(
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
      aal: Schema.optionalKey(Schema.String),
      return_session_token_exchange_code: Schema.optionalKey(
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
      return_to: Schema.optionalKey(Schema.String),
      organization: Schema.optionalKey(Schema.String),
      via: Schema.optionalKey(Schema.String),
      identity_schema: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-session-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(LoginFlowSchema),
})

export const getSelfServiceLoginBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      refresh: Schema.optionalKey(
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
      aal: Schema.optionalKey(Schema.String),
      return_to: Schema.optionalKey(Schema.String),
      login_challenge: Schema.optionalKey(Schema.String),
      organization: Schema.optionalKey(Schema.String),
      via: Schema.optionalKey(Schema.String),
      identity_schema: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(LoginFlowSchema),
})

export const getSelfServiceLoginFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(LoginFlowSchema),
})

export const deleteSelfServiceLoginTestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
})

export const getSelfServiceLogoutHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String),
      return_to: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
})

export const deleteSelfServiceLogoutApiHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PerformNativeLogoutBodySchema),
})

export const getSelfServiceLogoutBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(LogoutFlowSchema),
})

export const postSelfServiceRecoveryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ flow: Schema.String, token: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(UpdateRecoveryFlowBodySchema),
  json: Schema.toStandardSchemaV1(UpdateRecoveryFlowBodySchema),
  response: Schema.toStandardSchemaV1(RecoveryFlowSchema),
})

export const getSelfServiceRecoveryApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(RecoveryFlowSchema),
})

export const getSelfServiceRecoveryBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_to: Schema.optionalKey(Schema.String),
      skip_settings: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RecoveryFlowSchema),
})

export const getSelfServiceRecoveryFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(RecoveryFlowSchema),
})

export const postSelfServiceRegistrationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ flow: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(UpdateRegistrationFlowBodySchema),
  json: Schema.toStandardSchemaV1(UpdateRegistrationFlowBodySchema),
  response: Schema.toStandardSchemaV1(SuccessfulNativeRegistrationSchema),
})

export const getSelfServiceRegistrationApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_session_token_exchange_code: Schema.optionalKey(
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
      return_to: Schema.optionalKey(Schema.String),
      organization: Schema.optionalKey(Schema.String),
      identity_schema: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegistrationFlowSchema),
})

export const getSelfServiceRegistrationBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_to: Schema.optionalKey(Schema.String),
      login_challenge: Schema.optionalKey(Schema.String),
      after_verification_return_to: Schema.optionalKey(Schema.String),
      organization: Schema.optionalKey(Schema.String),
      identity_schema: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RegistrationFlowSchema),
})

export const getSelfServiceRegistrationFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(RegistrationFlowSchema),
})

export const postSelfServiceSettingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ flow: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Union([
      (() => {
        const M0 = UpdateSettingsFlowWithPasswordMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('password') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpdateSettingsFlowWithProfileMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('profile') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpdateSettingsFlowWithOidcMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('oidc') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      (() => {
        const M0 = UpdateSettingsFlowWithSamlMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('saml') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      Schema.Struct({
        csrf_token: Schema.optionalKey(
          Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
        ),
        method: Schema.String.annotate({
          description:
            'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
        }),
        totp_code: Schema.optionalKey(
          Schema.String.annotate({
            description: 'ValidationTOTP must contain a valid TOTP based on the',
          }),
        ),
        totp_unlink: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description:
                'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
            }),
        ),
        transient_payload: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Transient data to pass along to any webhooks',
          }),
        ),
      }).annotate({ description: 'Update Settings Flow with TOTP Method' }),
      (() => {
        const M0 = UpdateSettingsFlowWithWebAuthnMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('webauthn') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
      Schema.Struct({
        csrf_token: Schema.optionalKey(
          Schema.String.annotate({ description: 'CSRFToken is the anti-CSRF token' }),
        ),
        lookup_secret_confirm: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'If set to true will save the regenerated lookup secrets' }),
        ),
        lookup_secret_disable: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'Disables this method if true.' }),
        ),
        lookup_secret_regenerate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'If set to true will regenerate the lookup secrets' }),
        ),
        lookup_secret_reveal: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({ description: 'If set to true will reveal the lookup secrets' }),
        ),
        method: Schema.String.annotate({
          description:
            'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
        }),
        transient_payload: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Transient data to pass along to any webhooks',
          }),
        ),
      }).annotate({ description: 'Update Settings Flow with Lookup Method' }),
      (() => {
        const M0 = UpdateSettingsFlowWithPasskeyMethodSchema
        const M1 = Schema.Struct({ method: Schema.Literal('passkey') })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ]).annotate({ description: 'Update Settings Flow Request Body' }),
  ),
  json: Schema.toStandardSchemaV1(UpdateSettingsFlowBodySchema),
  response: Schema.toStandardSchemaV1(SettingsFlowSchema),
})

export const getSelfServiceSettingsApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organization: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-session-token': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(SettingsFlowSchema),
})

export const getSelfServiceSettingsBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      return_to: Schema.optionalKey(Schema.String),
      organization: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(SettingsFlowSchema),
})

export const getSelfServiceSettingsFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SettingsFlowSchema),
})

export const postSelfServiceVerificationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ flow: Schema.String, token: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  form: Schema.toStandardSchemaV1(UpdateVerificationFlowBodySchema),
  json: Schema.toStandardSchemaV1(UpdateVerificationFlowBodySchema),
  response: Schema.toStandardSchemaV1(VerificationFlowSchema),
})

export const getSelfServiceVerificationApiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(VerificationFlowSchema),
})

export const getSelfServiceVerificationBrowserHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ return_to: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(VerificationFlowSchema),
})

export const getSelfServiceVerificationFlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ cookie: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(VerificationFlowSchema),
})

export const getSessionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      per_page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(1000n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      page_size: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(500n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(250n))),
      page_token: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SessionSchema)),
})

export const deleteSessionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeleteMySessionsCountSchema),
})

export const getSessionsTokenExchangeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ init_code: Schema.String, return_to_code: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(SuccessfulNativeLoginSchema),
})

export const getSessionsWhoamiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ tokenize_as: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SessionSchema),
})

export const deleteSessionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-session-token': Schema.optionalKey(Schema.String),
      cookie: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.annotate({ description: 'The version of Ory Kratos.' }),
    }),
  ),
})
