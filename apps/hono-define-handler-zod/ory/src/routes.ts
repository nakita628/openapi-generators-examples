import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const NullTime2Schema = z.iso.datetime({ offset: true })

export type NullTime2 = z.infer<typeof NullTime2Schema>

export const IdentityCredentialsLookupSecretCodeSchema = z
  .object({
    code: z.string().meta({ description: 'A recovery code' }).exactOptional(),
    used_at: NullTime2Schema.exactOptional(),
  })
  .meta({ description: 'Recovery codes can be used once and are invalidated after use.' })

export type IdentityCredentialsLookupSecretCode = z.infer<
  typeof IdentityCredentialsLookupSecretCodeSchema
>

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = z
  .object({
    codes: z
      .array(IdentityCredentialsLookupSecretCodeSchema)
      .meta({ description: 'Codes is a list of "lookup secret" codes configured for the user.' })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import Lookup Secret Credentials Configuration' })

export type AdminIdentityImportCredentialsLookupSecretConfig = z.infer<
  typeof AdminIdentityImportCredentialsLookupSecretConfigSchema
>

export const AdminIdentityImportCredentialsLookupSecretSchema = z
  .object({ config: AdminIdentityImportCredentialsLookupSecretConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import Lookup Secret Credentials' })

export type AdminIdentityImportCredentialsLookupSecret = z.infer<
  typeof AdminIdentityImportCredentialsLookupSecretSchema
>

export const AuthenticatorTransportSchema = z
  .string()
  .meta({
    description:
      "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
  })

export type AuthenticatorTransport = z.infer<typeof AuthenticatorTransportSchema>

export const CodeChannelSchema = z.string()

export type CodeChannel = z.infer<typeof CodeChannelSchema>

export const DefaultErrorSchema = z
  .any()
  .meta({
    description:
      'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
  })

export type DefaultError = z.infer<typeof DefaultErrorSchema>

export const EnumeratedSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type Enumerated = z.infer<typeof EnumeratedSchema>

export const DeviceAuthnAndroidRootOfTrustSchema = z.object({
  device_locked: z.boolean().exactOptional(),
  verified_boot_hash: z.array(z.int()).exactOptional(),
  verified_boot_key: z.array(z.int()).exactOptional(),
  verified_boot_state: EnumeratedSchema.exactOptional(),
})

export type DeviceAuthnAndroidRootOfTrust = z.infer<typeof DeviceAuthnAndroidRootOfTrustSchema>

export const DeviceAuthnAndroidAuthorizationListSchema = z
  .object({
    active_date_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    algorithm: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    application_id: z.array(z.int()).exactOptional(),
    attestation_application_id: z.array(z.int()).exactOptional(),
    attestation_id_brand: z.array(z.int()).exactOptional(),
    attestation_id_device: z.array(z.int()).exactOptional(),
    attestation_id_imei: z.array(z.int()).exactOptional(),
    attestation_id_manufacturer: z.array(z.int()).exactOptional(),
    attestation_id_meid: z.array(z.int()).exactOptional(),
    attestation_id_model: z.array(z.int()).exactOptional(),
    attestation_id_product: z.array(z.int()).exactOptional(),
    attestation_id_serial: z.array(z.int()).exactOptional(),
    auth_timeout: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    boot_patch_level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    creation_date_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    digest: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    ec_curve: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    key_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    origin: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    origination_expire_date_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    os_patch_level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    os_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    purpose: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      )
      .exactOptional(),
    root_of_trust: DeviceAuthnAndroidRootOfTrustSchema.exactOptional(),
    usage_expire_date_time: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    user_auth_type: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    vendor_patch_level: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  })

export type DeviceAuthnAndroidAuthorizationList = z.infer<
  typeof DeviceAuthnAndroidAuthorizationListSchema
>

export const DeviceAuthnAndroidKeyDescriptionSchema = z
  .object({
    attestation_security_level: EnumeratedSchema.exactOptional(),
    attestation_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    keymaster_security_level: EnumeratedSchema.exactOptional(),
    keymaster_version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    software_enforced: DeviceAuthnAndroidAuthorizationListSchema.exactOptional(),
    tee_enforced: DeviceAuthnAndroidAuthorizationListSchema.exactOptional(),
  })
  .meta({
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  })

export type DeviceAuthnAndroidKeyDescription = z.infer<
  typeof DeviceAuthnAndroidKeyDescriptionSchema
>

export const DeviceAuthnIOSAttStmtSchema = z
  .object({
    x5c: z
      .array(z.array(z.int()))
      .meta({
        description:
          'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  })

export type DeviceAuthnIOSAttStmt = z.infer<typeof DeviceAuthnIOSAttStmtSchema>

export const DeviceAuthnIOSAttestationSchema = z
  .object({
    att_stmt: DeviceAuthnIOSAttStmtSchema.exactOptional(),
    auth_data: z.array(z.int()).exactOptional(),
    fmt: z.string().exactOptional(),
  })
  .meta({
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  })

export type DeviceAuthnIOSAttestation = z.infer<typeof DeviceAuthnIOSAttestationSchema>

export const DeviceAuthnAttestationSchema = z
  .object({
    android: DeviceAuthnAndroidKeyDescriptionSchema.exactOptional(),
    ios: DeviceAuthnIOSAttestationSchema.exactOptional(),
  })
  .meta({
    description: "Exactly one of `android` or `ios` is set, matching the key's device_type.",
  })

export type DeviceAuthnAttestation = z.infer<typeof DeviceAuthnAttestationSchema>

export const DeviceTypeSchema = z
  .enum(['Android', 'iOS'])
  .meta({ description: '"Android" and "iOS" use different attestation and signature encodings.' })

export type DeviceType = z.infer<typeof DeviceTypeSchema>

export const PINConfigSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the pin_secret was first issued.' })
      .exactOptional(),
    failed_attempts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.uint64())
      .meta({
        description:
          'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
      })
      .exactOptional(),
    pin_secret: z
      .string()
      .meta({
        description:
          'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
        writeOnly: true,
      })
      .exactOptional(),
    rotated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'When the pin_secret was last rotated. Omitted if the secret was never\nrotated.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
  })

export type PINConfig = z.infer<typeof PINConfigSchema>

export const KeyStateSchema = z
  .enum(['initial', 'confirmed', 'locked'])
  .meta({
    description:
      'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
  })

export type KeyState = z.infer<typeof KeyStateSchema>

export const UserVerificationSchema = z
  .enum(['pin', 'platform', 'none'])
  .meta({
    description:
      '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
  })

export type UserVerification = z.infer<typeof UserVerificationSchema>

export const DeviceAuthnKeySchema = z
  .object({
    attestation: DeviceAuthnAttestationSchema.exactOptional(),
    client_key_id: z
      .string()
      .meta({
        description:
          "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the key was enrolled. Only used for troubleshooting and UI.' })
      .exactOptional(),
    device_name: z
      .string()
      .meta({
        description:
          'A human-readable name for the device, helping the user tell this key\napart from others.',
      })
      .exactOptional(),
    device_type: DeviceTypeSchema.exactOptional(),
    pin: PINConfigSchema.exactOptional(),
    public_key: z
      .string()
      .meta({
        description:
          "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
      })
      .exactOptional(),
    relaxed_attestation_expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
      })
      .exactOptional(),
    state: KeyStateSchema.exactOptional(),
    user_verification: UserVerificationSchema.exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
  })

export type DeviceAuthnKey = z.infer<typeof DeviceAuthnKeySchema>

export const DurationSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())
  .meta({
    description:
      'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
  })

export type Duration = z.infer<typeof DurationSchema>

export const IDSchema = z
  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
  .transform((val) => BigInt(val))
  .pipe(z.int64())

export type ID = z.infer<typeof IDSchema>

export const JSONRawMessageSchema = z.object({})

export type JSONRawMessage = z.infer<typeof JSONRawMessageSchema>

export const NullBoolSchema = z.boolean().nullable()

export type NullBool = z.infer<typeof NullBoolSchema>

export const NullIntSchema = z.int().nullable()

export type NullInt = z.infer<typeof NullIntSchema>

export const NullStringSchema = z.string().nullable()

export type NullString = z.infer<typeof NullStringSchema>

export const NullTimeSchema = z.iso.datetime({ offset: true }).nullable()

export type NullTime = z.infer<typeof NullTimeSchema>

export const NullUUIDSchema = z.string().nullable()

export type NullUUID = z.infer<typeof NullUUIDSchema>

export const OAuth2ClientSchema = z.object({
  access_token_strategy: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
    })
    .exactOptional(),
  allowed_cors_origins: z.array(z.string()).exactOptional(),
  audience: z.array(z.string()).exactOptional(),
  authorization_code_grant_access_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  authorization_code_grant_id_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  authorization_code_grant_refresh_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  backchannel_logout_session_required: z
    .boolean()
    .meta({
      description:
        'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
    })
    .exactOptional(),
  backchannel_logout_uri: z
    .string()
    .meta({
      description:
        'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
    })
    .exactOptional(),
  client_credentials_grant_access_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  client_id: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
    })
    .exactOptional(),
  client_name: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
    })
    .exactOptional(),
  client_secret: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
    })
    .exactOptional(),
  client_secret_expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
    })
    .exactOptional(),
  client_uri: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
    })
    .exactOptional(),
  contacts: z.array(z.string()).exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
    })
    .exactOptional(),
  frontchannel_logout_session_required: z
    .boolean()
    .meta({
      description:
        'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
    })
    .exactOptional(),
  frontchannel_logout_uri: z
    .string()
    .meta({
      description:
        'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
    })
    .exactOptional(),
  grant_types: z.array(z.string()).exactOptional(),
  implicit_grant_access_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  implicit_grant_id_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  jwks: z
    .any()
    .meta({
      description:
        "OAuth 2.0 Client JSON Web Key Set  Client's JSON Web Key Set [JWK] document, passed by value. The semantics of the jwks parameter are the same as the jwks_uri parameter, other than that the JWK Set is passed by value, rather than by reference. This parameter is intended only to be used by Clients that, for some reason, are unable to use the jwks_uri parameter, for instance, by native applications that might not have a location to host the contents of the JWK Set. If a Client can use jwks_uri, it MUST NOT use jwks. One significant downside of jwks is that it does not enable key rotation (which jwks_uri does, as described in Section 10 of OpenID Connect Core 1.0 [OpenID.Core]). The jwks_uri and jwks parameters MUST NOT be used together.",
    })
    .exactOptional(),
  jwks_uri: z
    .string()
    .meta({
      description:
        "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
    })
    .exactOptional(),
  jwt_bearer_grant_access_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  logo_uri: z
    .string()
    .meta({ description: "OAuth 2.0 Client Logo URI  A URL string referencing the client's logo." })
    .exactOptional(),
  metadata: z.any().exactOptional(),
  owner: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
    })
    .exactOptional(),
  policy_uri: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
    })
    .exactOptional(),
  post_logout_redirect_uris: z.array(z.string()).exactOptional(),
  redirect_uris: z.array(z.string()).exactOptional(),
  refresh_token_grant_access_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  refresh_token_grant_id_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  refresh_token_grant_refresh_token_lifespan: z
    .string()
    .meta({ description: 'Specify a time duration in milliseconds, seconds, minutes, hours.' })
    .exactOptional(),
  registration_access_token: z
    .string()
    .meta({
      description:
        'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
    })
    .exactOptional(),
  registration_client_uri: z
    .string()
    .meta({
      description:
        'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
    })
    .exactOptional(),
  request_object_signing_alg: z
    .string()
    .meta({
      description:
        'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
    })
    .exactOptional(),
  request_uris: z.array(z.string()).exactOptional(),
  response_types: z.array(z.string()).exactOptional(),
  scope: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
    })
    .exactOptional(),
  sector_identifier_uri: z
    .string()
    .meta({
      description:
        'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
    })
    .exactOptional(),
  skip_consent: z
    .boolean()
    .meta({
      description:
        'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
    })
    .exactOptional(),
  skip_logout_consent: z
    .boolean()
    .meta({
      description:
        'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
    })
    .exactOptional(),
  subject_type: z
    .string()
    .meta({
      description:
        'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
    })
    .exactOptional(),
  token_endpoint_auth_method: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
    })
    .exactOptional(),
  token_endpoint_auth_signing_alg: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
    })
    .exactOptional(),
  tos_uri: z
    .string()
    .meta({
      description:
        'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
    })
    .exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
    })
    .exactOptional(),
  userinfo_signed_response_alg: z
    .string()
    .meta({
      description:
        'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
    })
    .exactOptional(),
})

export type OAuth2Client = z.infer<typeof OAuth2ClientSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = z
  .object({
    acr_values: z
      .array(z.string())
      .meta({
        description:
          'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
      })
      .exactOptional(),
    display: z
      .string()
      .meta({
        description:
          'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
      })
      .exactOptional(),
    id_token_hint_claims: z
      .record(z.string(), z.any())
      .meta({
        description:
          "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
      })
      .exactOptional(),
    login_hint: z
      .string()
      .meta({
        description:
          'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
      })
      .exactOptional(),
    ui_locales: z
      .array(z.string())
      .meta({
        description:
          'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
  })

export type OAuth2ConsentRequestOpenIDConnectContext = z.infer<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2LoginChallengeParamsSchema = z.object({})

export type OAuth2LoginChallengeParams = z.infer<typeof OAuth2LoginChallengeParamsSchema>

export const OAuth2LoginRequestSchema = z
  .object({
    challenge: z
      .string()
      .meta({
        description:
          'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
      })
      .exactOptional(),
    client: OAuth2ClientSchema.exactOptional(),
    oidc_context: OAuth2ConsentRequestOpenIDConnectContextSchema.exactOptional(),
    request_url: z
      .string()
      .meta({
        description:
          'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
      })
      .exactOptional(),
    requested_access_token_audience: z.array(z.string()).exactOptional(),
    requested_scope: z.array(z.string()).exactOptional(),
    session_id: z
      .string()
      .meta({
        description:
          'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      })
      .exactOptional(),
    skip: z
      .boolean()
      .meta({
        description:
          'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
      })
      .exactOptional(),
    subject: z
      .string()
      .meta({
        description:
          'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
      })
      .exactOptional(),
  })
  .meta({ description: 'OAuth2LoginRequest struct for OAuth2LoginRequest' })

export type OAuth2LoginRequest = z.infer<typeof OAuth2LoginRequestSchema>

export const ProviderSchema = z.object({
  client_id: z
    .string()
    .meta({ description: "The RP's client identifier, issued by the IdP." })
    .exactOptional(),
  config_url: z
    .string()
    .meta({ description: 'A full path of the IdP config file.' })
    .exactOptional(),
  domain_hint: z
    .string()
    .meta({
      description:
        'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    })
    .exactOptional(),
  fields: z
    .array(z.string())
    .meta({
      description:
        'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
    })
    .exactOptional(),
  login_hint: z
    .string()
    .meta({
      description:
        'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    })
    .exactOptional(),
  nonce: z
    .string()
    .meta({
      description:
        'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
    })
    .exactOptional(),
  parameters: z
    .record(z.string(), z.string())
    .meta({
      description:
        'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
    })
    .exactOptional(),
})

export type Provider = z.infer<typeof ProviderSchema>

export const TimeSchema = z.iso.datetime({ offset: true })

export type Time = z.infer<typeof TimeSchema>

export const UUIDSchema = z.string()

export type UUID = z.infer<typeof UUIDSchema>

export const UpdateFedcmFlowBodySchema = z.object({
  csrf_token: z.string().meta({ description: 'CSRFToken is the anti-CSRF token.' }),
  nonce: z
    .string()
    .meta({
      description:
        'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
    })
    .exactOptional(),
  token: z
    .string()
    .meta({ description: 'Token contains the result of `navigator.credentials.get`.' }),
  transient_payload: z
    .object({})
    .meta({ description: 'Transient data to pass along to any webhooks.' })
    .exactOptional(),
})

export type UpdateFedcmFlowBody = z.infer<typeof UpdateFedcmFlowBodySchema>

export const AuthenticatorAssuranceLevelSchema = z
  .enum(['aal0', 'aal1', 'aal2', 'aal3'])
  .meta({
    description:
      'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
  })

export type AuthenticatorAssuranceLevel = z.infer<typeof AuthenticatorAssuranceLevelSchema>

export const IdentityPatchResponseSchema = z
  .object({
    action: z
      .enum(['create', 'error'])
      .meta({
        description:
          'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
      })
      .exactOptional(),
    error: DefaultErrorSchema.exactOptional(),
    identity: z
      .uuid()
      .meta({ description: 'The identity ID payload of this patch' })
      .exactOptional(),
    patch_id: z
      .uuid()
      .meta({ description: 'The ID of this patch response, if an ID was specified in the patch.' })
      .exactOptional(),
  })
  .meta({ description: 'Response for a single identity patch' })

export type IdentityPatchResponse = z.infer<typeof IdentityPatchResponseSchema>

export const BatchPatchIdentitiesResponseSchema = z
  .object({
    identities: z
      .array(IdentityPatchResponseSchema)
      .meta({ description: 'The patch responses for the individual identities.' })
      .exactOptional(),
  })
  .meta({ description: 'Patch identities response' })

export type BatchPatchIdentitiesResponse = z.infer<typeof BatchPatchIdentitiesResponseSchema>

export const ConsistencyRequestParametersSchema = z
  .object({
    consistency: z
      .enum(['', 'strong', 'eventual'])
      .meta({
        description:
          'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Control API consistency guarantees' })

export type ConsistencyRequestParameters = z.infer<typeof ConsistencyRequestParametersSchema>

export const ContinueWithVerificationUiFlowSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the verification flow' }),
  url: z
    .string()
    .meta({
      description:
        "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    })
    .exactOptional(),
  verifiable_address: z
    .string()
    .meta({ description: 'The address that should be verified in this flow' }),
})

export type ContinueWithVerificationUiFlow = z.infer<typeof ContinueWithVerificationUiFlowSchema>

export const ContinueWithVerificationUiSchema = z
  .object({
    action: z
      .literal('show_verification_ui')
      .meta({
        description:
          'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
      }),
    flow: ContinueWithVerificationUiFlowSchema,
  })
  .meta({
    description: 'Indicates, that the UI flow could be continued by showing a verification ui',
  })

export type ContinueWithVerificationUi = z.infer<typeof ContinueWithVerificationUiSchema>

export const ContinueWithSetOrySessionTokenSchema = z
  .object({
    action: z
      .literal('set_ory_session_token')
      .meta({
        description:
          'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
      }),
    ory_session_token: z.string().meta({ description: 'Token is the token of the session' }),
  })
  .meta({
    description:
      'Indicates that a session was issued, and the application should use this token for authenticated requests',
  })

export type ContinueWithSetOrySessionToken = z.infer<typeof ContinueWithSetOrySessionTokenSchema>

export const ContinueWithSettingsUiFlowSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the settings flow' }),
  url: z
    .string()
    .meta({
      description:
        "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    })
    .exactOptional(),
})

export type ContinueWithSettingsUiFlow = z.infer<typeof ContinueWithSettingsUiFlowSchema>

export const ContinueWithSettingsUiSchema = z
  .object({
    action: z
      .literal('show_settings_ui')
      .meta({
        description:
          'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
      }),
    flow: ContinueWithSettingsUiFlowSchema,
  })
  .meta({ description: 'Indicates, that the UI flow could be continued by showing a settings ui' })

export type ContinueWithSettingsUi = z.infer<typeof ContinueWithSettingsUiSchema>

export const ContinueWithRecoveryUiFlowSchema = z.object({
  id: z.uuid().meta({ description: 'The ID of the recovery flow' }),
  url: z
    .string()
    .meta({
      description:
        "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    })
    .exactOptional(),
})

export type ContinueWithRecoveryUiFlow = z.infer<typeof ContinueWithRecoveryUiFlowSchema>

export const ContinueWithRecoveryUiSchema = z
  .object({
    action: z
      .literal('show_recovery_ui')
      .meta({
        description:
          'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
      }),
    flow: ContinueWithRecoveryUiFlowSchema,
  })
  .meta({ description: 'Indicates, that the UI flow could be continued by showing a recovery ui' })

export type ContinueWithRecoveryUi = z.infer<typeof ContinueWithRecoveryUiSchema>

export const ContinueWithRedirectBrowserToSchema = z
  .object({
    action: z
      .literal('redirect_browser_to')
      .meta({
        description:
          'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
      }),
    redirect_browser_to: z.string().meta({ description: 'The URL to redirect the browser to' }),
  })
  .meta({ description: 'Indicates, that the UI flow could be continued by showing a recovery ui' })

export type ContinueWithRedirectBrowserTo = z.infer<typeof ContinueWithRedirectBrowserToSchema>

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = z
  .object({
    ciphertext: z
      .string()
      .meta({ description: 'The base64-encoded HPKE ciphertext of the sealed pin_secret.' }),
    enc: z
      .string()
      .meta({
        description:
          'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
      }),
  })
  .meta({
    description:
      'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
  })

export type ContinueWithDeviceAuthnPinEntryUiData = z.infer<
  typeof ContinueWithDeviceAuthnPinEntryUiDataSchema
>

export const ContinueWithDeviceAuthnPinEntryUiSchema = z
  .object({
    action: z
      .literal('show_pin_entry_ui')
      .meta({
        description:
          'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
      }),
    data: ContinueWithDeviceAuthnPinEntryUiDataSchema.meta({
      description:
        "The one-time HPKE-sealed pin_secret material the device opens to bind the user's PIN after a PIN-protected DeviceAuthn enrollment or secret rotation.",
    }),
  })
  .meta({
    description:
      "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
  })

export type ContinueWithDeviceAuthnPinEntryUi = z.infer<
  typeof ContinueWithDeviceAuthnPinEntryUiSchema
>

export const ContinueWithSchema = z.xor([
  z.intersection(
    ContinueWithVerificationUiSchema,
    z.object({ action: z.literal('show_verification_ui') }),
  ),
  z.intersection(
    ContinueWithSetOrySessionTokenSchema,
    z.object({ action: z.literal('set_ory_session_token') }),
  ),
  z.intersection(ContinueWithSettingsUiSchema, z.object({ action: z.literal('show_settings_ui') })),
  z.intersection(ContinueWithRecoveryUiSchema, z.object({ action: z.literal('show_recovery_ui') })),
  z.intersection(
    ContinueWithRedirectBrowserToSchema,
    z.object({ action: z.literal('redirect_browser_to') }),
  ),
  z.intersection(
    ContinueWithDeviceAuthnPinEntryUiSchema,
    z.object({ action: z.literal('show_pin_entry_ui') }),
  ),
])

export type ContinueWith = z.infer<typeof ContinueWithSchema>

export const CourierMessageStatusSchema = z
  .enum(['queued', 'sent', 'processing', 'abandoned'])
  .meta({ description: "A Message's Status" })

export type CourierMessageStatus = z.infer<typeof CourierMessageStatusSchema>

export const CourierMessageTypeSchema = z
  .enum(['email', 'phone'])
  .meta({ description: 'It can either be `email` or `phone`' })

export type CourierMessageType = z.infer<typeof CourierMessageTypeSchema>

export const CreateFedcmFlowResponseSchema = z
  .object({
    csrf_token: z.string().exactOptional(),
    providers: z.array(ProviderSchema).exactOptional(),
  })
  .meta({ description: 'Contains a list of all available FedCM providers.' })

export type CreateFedcmFlowResponse = z.infer<typeof CreateFedcmFlowResponseSchema>

export const IdentityWithCredentialsOidcConfigProviderSchema = z
  .object({
    organization: NullUUIDSchema.exactOptional(),
    provider: z
      .string()
      .meta({
        description:
          'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
      }),
    subject: z
      .string()
      .meta({
        description:
          'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
      }),
    use_auto_link: z
      .boolean()
      .meta({
        description:
          'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import Social Sign In Credentials Configuration' })

export type IdentityWithCredentialsOidcConfigProvider = z.infer<
  typeof IdentityWithCredentialsOidcConfigProviderSchema
>

export const IdentityWithCredentialsOidcConfigSchema = z.object({
  providers: z
    .array(IdentityWithCredentialsOidcConfigProviderSchema)
    .meta({ description: 'A list of OpenID Connect Providers' })
    .exactOptional(),
})

export type IdentityWithCredentialsOidcConfig = z.infer<
  typeof IdentityWithCredentialsOidcConfigSchema
>

export const IdentityWithCredentialsOidcSchema = z
  .object({ config: IdentityWithCredentialsOidcConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import Social Sign In Credentials' })

export type IdentityWithCredentialsOidc = z.infer<typeof IdentityWithCredentialsOidcSchema>

export const IdentityCredentialsWebAuthnAttestationSchema = z.object({
  authenticator_data: z.array(z.int()).exactOptional(),
  client_dataJSON: z.array(z.int()).exactOptional(),
  client_data_hash: z.array(z.int()).exactOptional(),
  object: z.array(z.int()).exactOptional(),
  public_key_algorithm: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type IdentityCredentialsWebAuthnAttestation = z.infer<
  typeof IdentityCredentialsWebAuthnAttestationSchema
>

export const IdentityCredentialsWebAuthnAuthenticatorSchema = z.object({
  aaguid: z.array(z.int()).exactOptional(),
  clone_warning: z.boolean().exactOptional(),
  sign_count: z.uint32().exactOptional(),
})

export type IdentityCredentialsWebAuthnAuthenticator = z.infer<
  typeof IdentityCredentialsWebAuthnAuthenticatorSchema
>

export const IdentityCredentialsWebAuthnFlagsSchema = z.object({
  backup_eligible: z.boolean().exactOptional(),
  backup_state: z.boolean().exactOptional(),
  user_present: z.boolean().exactOptional(),
  user_verified: z.boolean().exactOptional(),
})

export type IdentityCredentialsWebAuthnFlags = z.infer<
  typeof IdentityCredentialsWebAuthnFlagsSchema
>

export const IdentityCredentialsWebAuthnSchema = z.object({
  added_at: z.iso.datetime({ offset: true }).exactOptional(),
  attestation: IdentityCredentialsWebAuthnAttestationSchema.exactOptional(),
  attestation_type: z.string().exactOptional(),
  authenticator: IdentityCredentialsWebAuthnAuthenticatorSchema.exactOptional(),
  display_name: z.string().exactOptional(),
  flags: IdentityCredentialsWebAuthnFlagsSchema.exactOptional(),
  id: z.array(z.int()).exactOptional(),
  is_passwordless: z.boolean().exactOptional(),
  public_key: z.array(z.int()).exactOptional(),
  transport: z.array(AuthenticatorTransportSchema).exactOptional(),
})

export type IdentityCredentialsWebAuthn = z.infer<typeof IdentityCredentialsWebAuthnSchema>

export const IdentityCredentialsWebAuthnListSchema = z.array(IdentityCredentialsWebAuthnSchema)

export type IdentityCredentialsWebAuthnList = z.infer<typeof IdentityCredentialsWebAuthnListSchema>

export const IdentityWithCredentialsPasskeyConfigSchema = z
  .object({
    credentials: IdentityCredentialsWebAuthnListSchema.exactOptional(),
    user_handle: z
      .array(z.int())
      .meta({ description: 'UserHandle is the user handle of the webauthn credential.' })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import Passkey Credentials Configuration' })

export type IdentityWithCredentialsPasskeyConfig = z.infer<
  typeof IdentityWithCredentialsPasskeyConfigSchema
>

export const IdentityWithCredentialsPasskeySchema = z
  .object({ config: IdentityWithCredentialsPasskeyConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import Passkey Credentials' })

export type IdentityWithCredentialsPasskey = z.infer<typeof IdentityWithCredentialsPasskeySchema>

export const IdentityWithCredentialsPasswordConfigSchema = z
  .object({
    hashed_password: z
      .string()
      .meta({
        description:
          'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
      })
      .exactOptional(),
    password: z
      .string()
      .meta({ description: 'The password in plain text if no hash is available.' })
      .exactOptional(),
    use_password_migration_hook: z
      .boolean()
      .meta({
        description:
          'If set to true, the password will be migrated using the password migration hook.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import Password Credentials Configuration' })

export type IdentityWithCredentialsPasswordConfig = z.infer<
  typeof IdentityWithCredentialsPasswordConfigSchema
>

export const IdentityWithCredentialsPasswordSchema = z
  .object({ config: IdentityWithCredentialsPasswordConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import Password Credentials' })

export type IdentityWithCredentialsPassword = z.infer<typeof IdentityWithCredentialsPasswordSchema>

export const IdentityWithCredentialsSamlConfigProviderSchema = z
  .object({
    organization: NullUUIDSchema.exactOptional(),
    provider: z.string().meta({ description: 'The SAML provider to link the subject to.' }),
    subject: z
      .string()
      .meta({
        description:
          'The unique subject of the SAML connection. This value must be immutable at the source.',
      }),
  })
  .meta({ description: 'Payload of specific SAML provider' })

export type IdentityWithCredentialsSamlConfigProvider = z.infer<
  typeof IdentityWithCredentialsSamlConfigProviderSchema
>

export const IdentityWithCredentialsSamlConfigSchema = z
  .object({
    providers: z
      .array(IdentityWithCredentialsSamlConfigProviderSchema)
      .meta({ description: 'A list of SAML Providers' })
      .exactOptional(),
  })
  .meta({ description: 'Payload of SAML providers' })

export type IdentityWithCredentialsSamlConfig = z.infer<
  typeof IdentityWithCredentialsSamlConfigSchema
>

export const IdentityWithCredentialsSamlSchema = z
  .object({ config: IdentityWithCredentialsSamlConfigSchema.exactOptional() })
  .meta({ description: 'Payload to import SAML credentials' })

export type IdentityWithCredentialsSaml = z.infer<typeof IdentityWithCredentialsSamlSchema>

export const IdentityWithCredentialsTotpConfigSchema = z
  .object({
    totp_url: z
      .string()
      .meta({
        description:
          'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import TOTP 2FA Credentials Configuration' })

export type IdentityWithCredentialsTotpConfig = z.infer<
  typeof IdentityWithCredentialsTotpConfigSchema
>

export const IdentityWithCredentialsTotpSchema = z
  .object({ config: IdentityWithCredentialsTotpConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import TOTP 2FA Credentials' })

export type IdentityWithCredentialsTotp = z.infer<typeof IdentityWithCredentialsTotpSchema>

export const IdentityWithCredentialsWebAuthnConfigSchema = z
  .object({
    credentials: IdentityCredentialsWebAuthnListSchema.exactOptional(),
    user_handle: z
      .array(z.int())
      .meta({ description: 'UserHandle is the user handle of the webauthn credential.' })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity and Import WebAuthn Credentials Configuration' })

export type IdentityWithCredentialsWebAuthnConfig = z.infer<
  typeof IdentityWithCredentialsWebAuthnConfigSchema
>

export const IdentityWithCredentialsWebAuthnSchema = z
  .object({ config: IdentityWithCredentialsWebAuthnConfigSchema.exactOptional() })
  .meta({ description: 'Create Identity and Import WebAuthn Credentials' })

export type IdentityWithCredentialsWebAuthn = z.infer<typeof IdentityWithCredentialsWebAuthnSchema>

export const IdentityWithCredentialsSchema = z
  .object({
    lookup_secret: AdminIdentityImportCredentialsLookupSecretSchema.exactOptional(),
    oidc: IdentityWithCredentialsOidcSchema.exactOptional(),
    passkey: IdentityWithCredentialsPasskeySchema.exactOptional(),
    password: IdentityWithCredentialsPasswordSchema.exactOptional(),
    saml: IdentityWithCredentialsSamlSchema.exactOptional(),
    totp: IdentityWithCredentialsTotpSchema.exactOptional(),
    webauthn: IdentityWithCredentialsWebAuthnSchema.exactOptional(),
  })
  .meta({ description: 'Create Identity and Import Credentials' })

export type IdentityWithCredentials = z.infer<typeof IdentityWithCredentialsSchema>

export const RecoveryIdentityAddressSchema = z.object({
  break_glass_for_organization: NullUUIDSchema.exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' })
    .exactOptional(),
  id: z.uuid().exactOptional(),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' })
    .exactOptional(),
  value: z.string(),
  via: z.string(),
})

export type RecoveryIdentityAddress = z.infer<typeof RecoveryIdentityAddressSchema>

export const IdentityVerifiableAddressStatusSchema = z
  .string()
  .meta({
    description:
      'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
  })

export type IdentityVerifiableAddressStatus = z.infer<typeof IdentityVerifiableAddressStatusSchema>

export const VerifiableIdentityAddressSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When this entry was created', examples: ['2014-01-01T23:28:56.782Z'] })
      .exactOptional(),
    id: z.uuid().meta({ description: 'The ID' }).exactOptional(),
    status: IdentityVerifiableAddressStatusSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When this entry was last updated',
        examples: ['2014-01-01T23:28:56.782Z'],
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The address value\n\nexample foo@user.com' }),
    verified: z
      .boolean()
      .meta({
        description: 'Indicates if the address has already been verified',
        examples: [true],
      }),
    verified_at: NullTime2Schema.exactOptional(),
    via: z.enum(['email', 'sms']).meta({ description: 'The delivery method', examples: ['email'] }),
  })
  .meta({ description: "VerifiableAddress is an identity's verifiable address" })

export type VerifiableIdentityAddress = z.infer<typeof VerifiableIdentityAddressSchema>

export const CreateIdentityBodySchema = z
  .object({
    credentials: IdentityWithCredentialsSchema.exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      })
      .exactOptional(),
    metadata_admin: z
      .any()
      .meta({
        description:
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
      })
      .exactOptional(),
    metadata_public: z
      .any()
      .meta({
        description:
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
      })
      .exactOptional(),
    organization_id: NullUUIDSchema.exactOptional(),
    recovery_addresses: z
      .array(RecoveryIdentityAddressSchema)
      .meta({
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      })
      .exactOptional(),
    region: z
      .enum(['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'])
      .meta({
        description:
          'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
      })
      .exactOptional(),
    schema_id: z
      .string()
      .meta({
        description:
          "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
      }),
    state: z
      .enum(['active', 'inactive'])
      .meta({
        description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
      })
      .exactOptional(),
    traits: z
      .object({})
      .meta({
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
      }),
    verifiable_addresses: z
      .array(VerifiableIdentityAddressSchema)
      .meta({
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Create Identity Body' })

export type CreateIdentityBody = z.infer<typeof CreateIdentityBodySchema>

export const SelfServiceFlowTypeSchema = z
  .string()
  .meta({ description: 'The flow type can either be `api` or `browser`.' })

export type SelfServiceFlowType = z.infer<typeof SelfServiceFlowTypeSchema>

export const CreateRecoveryCodeForIdentityBodySchema = z
  .object({
    expires_in: z
      .string()
      .regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
      .meta({
        description:
          'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      })
      .exactOptional(),
    flow_type: SelfServiceFlowTypeSchema.exactOptional(),
    identity_id: z
      .uuid()
      .meta({ description: "Identity to Recover\n\nThe identity's ID you wish to recover." }),
  })
  .meta({ description: 'Create Recovery Code for Identity Request Body' })

export type CreateRecoveryCodeForIdentityBody = z.infer<
  typeof CreateRecoveryCodeForIdentityBodySchema
>

export const CreateRecoveryLinkForIdentityBodySchema = z
  .object({
    expires_in: z
      .string()
      .regex(/^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$/)
      .meta({
        description:
          'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      })
      .exactOptional(),
    identity_id: z
      .uuid()
      .meta({ description: "Identity to Recover\n\nThe identity's ID you wish to recover." }),
  })
  .meta({ description: 'Create Recovery Link for Identity Request Body' })

export type CreateRecoveryLinkForIdentityBody = z.infer<
  typeof CreateRecoveryLinkForIdentityBodySchema
>

export const CreateTestLoginFlowBodySchema = z.object({
  provider_id: z
    .string()
    .max(255)
    .meta({
      description:
        'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
    }),
})

export type CreateTestLoginFlowBody = z.infer<typeof CreateTestLoginFlowBodySchema>

export const DeleteMySessionsCountSchema = z
  .object({
    count: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The number of sessions that were revoked.' })
      .exactOptional(),
  })
  .meta({ description: 'Deleted Session Count' })

export type DeleteMySessionsCount = z.infer<typeof DeleteMySessionsCountSchema>

export const GenericErrorSchema = z.object({
  code: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The status code', examples: [404] })
    .exactOptional(),
  debug: z
    .string()
    .meta({
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
      examples: ['SQL field "foo" is not a bool.'],
    })
    .exactOptional(),
  details: z.strictObject({}).meta({ description: 'Further error details' }).exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    })
    .exactOptional(),
  message: z
    .string()
    .meta({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
  reason: z
    .string()
    .meta({
      description: 'A human-readable reason for the error',
      examples: ['User with ID 1234 does not exist.'],
    })
    .exactOptional(),
  request: z
    .string()
    .meta({
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
      examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
    })
    .exactOptional(),
  status: z
    .string()
    .meta({ description: 'The status description', examples: ['Not Found'] })
    .exactOptional(),
})

export type GenericError = z.infer<typeof GenericErrorSchema>

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = z.object({
  error: GenericErrorSchema.exactOptional(),
  redirect_browser_to: z
    .string()
    .meta({ description: 'Points to where to redirect the user to next.' })
    .exactOptional(),
})

export type ErrorAuthenticatorAssuranceLevelNotSatisfied = z.infer<
  typeof ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema
>

export const ErrorGenericSchema = z
  .object({ error: GenericErrorSchema })
  .meta({ description: 'The standard Ory JSON API error format.' })

export type ErrorGeneric = z.infer<typeof ErrorGenericSchema>

export const ErrorBrowserLocationChangeRequiredSchema = z.object({
  error: ErrorGenericSchema.exactOptional(),
  redirect_browser_to: z
    .string()
    .meta({ description: 'Points to where to redirect the user to next.' })
    .exactOptional(),
})

export type ErrorBrowserLocationChangeRequired = z.infer<
  typeof ErrorBrowserLocationChangeRequiredSchema
>

export const ErrorFlowReplacedSchema = z
  .object({
    error: GenericErrorSchema.exactOptional(),
    use_flow_id: z
      .uuid()
      .meta({
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Is sent when a flow is replaced by a different flow of the same class' })

export type ErrorFlowReplaced = z.infer<typeof ErrorFlowReplacedSchema>

export const FlowErrorSchema = z.object({
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' })
    .exactOptional(),
  error: z.object({}).exactOptional(),
  id: z.uuid().meta({ description: 'ID of the error container.' }),
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' })
    .exactOptional(),
})

export type FlowError = z.infer<typeof FlowErrorSchema>

export const HealthNotReadyStatusSchema = z.object({
  errors: z
    .record(z.string(), z.string())
    .meta({ description: 'Errors contains a list of errors that caused the not ready status.' })
    .exactOptional(),
})

export type HealthNotReadyStatus = z.infer<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = z.object({
  status: z.string().meta({ description: 'Status always contains "ok".' }).exactOptional(),
})

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const IdentityCredentialsSchema = z
  .object({
    config: JSONRawMessageSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
    identifiers: z
      .array(z.string())
      .meta({
        description:
          'Identifiers represent a list of unique identifiers this credential type matches.',
      })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
      })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
    version: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Version refers to the version of the credential. Useful when changing the config schema.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Credentials represents a specific credential type' })

export type IdentityCredentials = z.infer<typeof IdentityCredentialsSchema>

export const NullJsonRawMessageSchema = z
  .any()
  .nullable()
  .meta({
    description:
      'NullJSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger and is NULLable-',
  })

export type NullJsonRawMessage = z.infer<typeof NullJsonRawMessageSchema>

export const IdentityTraitsSchema = z
  .any()
  .meta({
    description:
      "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
  })

export type IdentityTraits = z.infer<typeof IdentityTraitsSchema>

export const IdentitySchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
    credentials: z
      .record(z.string(), IdentityCredentialsSchema)
      .meta({
        description:
          'Credentials represents all credentials that can be used for authenticating this identity.',
      })
      .exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
      }),
    metadata_admin: NullJsonRawMessageSchema.exactOptional(),
    metadata_public: NullJsonRawMessageSchema.exactOptional(),
    organization_id: NullUUIDSchema.exactOptional(),
    recovery_addresses: z
      .array(RecoveryIdentityAddressSchema)
      .meta({
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
      })
      .exactOptional(),
    region: z
      .enum(['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'])
      .meta({
        description:
          'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
      })
      .exactOptional(),
    schema_id: z
      .string()
      .meta({
        description:
          "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
      }),
    schema_url: z
      .string()
      .meta({
        description:
          "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
      }),
    state: z
      .enum(['active', 'inactive'])
      .meta({
        description:
          "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
      })
      .exactOptional(),
    state_changed_at: NullTime2Schema.exactOptional(),
    traits: IdentityTraitsSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
    verifiable_addresses: z
      .array(VerifiableIdentityAddressSchema)
      .meta({
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
  })

export type Identity = z.infer<typeof IdentitySchema>

export const IdentityCredentialsCodeAddressSchema = z.object({
  address: z.string().meta({ description: 'The address for this code' }).exactOptional(),
  channel: CodeChannelSchema.exactOptional(),
})

export type IdentityCredentialsCodeAddress = z.infer<typeof IdentityCredentialsCodeAddressSchema>

export const IdentityCredentialsCodeSchema = z
  .object({ addresses: z.array(IdentityCredentialsCodeAddressSchema).exactOptional() })
  .meta({ description: 'CredentialsCode represents a one time login/registration code' })

export type IdentityCredentialsCode = z.infer<typeof IdentityCredentialsCodeSchema>

export const IdentityCredentialsOidcProviderSchema = z.object({
  initial_access_token: z.string().exactOptional(),
  initial_id_token: z.string().exactOptional(),
  initial_refresh_token: z.string().exactOptional(),
  organization: z.string().exactOptional(),
  provider: z.string().exactOptional(),
  subject: z.string().exactOptional(),
  use_auto_link: z.boolean().exactOptional(),
})

export type IdentityCredentialsOidcProvider = z.infer<typeof IdentityCredentialsOidcProviderSchema>

export const IdentityCredentialsOidcSchema = z.object({
  providers: z.array(IdentityCredentialsOidcProviderSchema).exactOptional(),
})

export type IdentityCredentialsOidc = z.infer<typeof IdentityCredentialsOidcSchema>

export const IdentityCredentialsPasswordSchema = z.object({
  hashed_password: z
    .string()
    .meta({ description: 'HashedPassword is a hash-representation of the password.' })
    .exactOptional(),
  use_password_migration_hook: z
    .boolean()
    .meta({
      description:
        'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
    })
    .exactOptional(),
})

export type IdentityCredentialsPassword = z.infer<typeof IdentityCredentialsPasswordSchema>

export const IdentityPatchSchema = z
  .object({
    create: CreateIdentityBodySchema.exactOptional(),
    patch_id: z
      .uuid()
      .meta({
        description:
          'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Payload for patching an identity' })

export type IdentityPatch = z.infer<typeof IdentityPatchSchema>

export const IdentitySchemaSchema = z.object({}).meta({ description: 'Raw JSON Schema' })

export type IdentitySchema = z.infer<typeof IdentitySchemaSchema>

export const IdentitySchemaContainerSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the Identity JSON Schema' }),
    schema: z.object({}).meta({ description: 'The actual Identity JSON Schema' }),
  })
  .meta({ description: 'An Identity JSON Schema Container' })

export type IdentitySchemaContainer = z.infer<typeof IdentitySchemaContainerSchema>

export const IdentitySchemasSchema = z
  .array(IdentitySchemaContainerSchema)
  .meta({ description: 'List of Identity JSON Schemas' })

export type IdentitySchemas = z.infer<typeof IdentitySchemasSchema>

export const JsonPatchSchema = z
  .object({
    from: z
      .string()
      .meta({
        description:
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      })
      .exactOptional(),
    op: z
      .string()
      .meta({
        description:
          'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
        examples: ['replace'],
      }),
    path: z
      .string()
      .meta({
        description:
          'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      }),
    value: z
      .any()
      .meta({
        description:
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['foobar'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A JSONPatch document as defined by RFC 6902' })

export type JsonPatch = z.infer<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = z
  .array(JsonPatchSchema)
  .meta({ description: 'A JSONPatchDocument request' })

export type JsonPatchDocument = z.infer<typeof JsonPatchDocumentSchema>

export const LoginFlowTestStepErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Human-readable message describing the failure.' })
      .exactOptional(),
    reason: z
      .string()
      .meta({
        description:
          'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
      })
      .exactOptional(),
    step: z
      .string()
      .meta({
        description:
          'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
  })

export type LoginFlowTestStepError = z.infer<typeof LoginFlowTestStepErrorSchema>

export const LoginFlowTestSchemaValidationErrorSchema = z
  .object({
    message: z
      .string()
      .meta({ description: 'Human-readable description of the validation failure.' })
      .exactOptional(),
    path: z
      .string()
      .meta({ description: 'JSON pointer to the field that failed validation.' })
      .exactOptional(),
  })
  .meta({
    description:
      'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
  })

export type LoginFlowTestSchemaValidationError = z.infer<
  typeof LoginFlowTestSchemaValidationErrorSchema
>

export const LoginFlowTestDebugPayloadSchema = z
  .object({
    error: LoginFlowTestStepErrorSchema.exactOptional(),
    id_token_claims: z
      .record(z.string(), z.any())
      .meta({ description: 'Claims extracted from the ID token.' })
      .exactOptional(),
    jsonnet_input: z
      .record(z.string(), z.any())
      .meta({ description: 'Input JSON that was fed into the Jsonnet mapper.' })
      .exactOptional(),
    jsonnet_mapper_url: z
      .string()
      .meta({ description: 'URL of the Jsonnet mapper that was executed on the claims.' })
      .exactOptional(),
    jsonnet_output: z
      .record(z.string(), z.any())
      .meta({ description: 'Output JSON returned by the Jsonnet mapper.' })
      .exactOptional(),
    jsonnet_stderr: z
      .string()
      .meta({ description: 'Anything the Jsonnet mapper wrote to standard error.' })
      .exactOptional(),
    schema_validation_errors: z
      .array(LoginFlowTestSchemaValidationErrorSchema)
      .meta({ description: 'Identity-schema validation errors produced from the mapped traits.' })
      .exactOptional(),
    userinfo: z
      .record(z.string(), z.any())
      .meta({ description: "Claims returned from the provider's userinfo endpoint, if any." })
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
  })

export type LoginFlowTestDebugPayload = z.infer<typeof LoginFlowTestDebugPayloadSchema>

export const LoginFlowTestContextSchema = z
  .object({
    debug_payload: LoginFlowTestDebugPayloadSchema.exactOptional(),
    provider_id: z
      .string()
      .meta({ description: 'The ID of the OIDC provider this test flow targets.' }),
  })
  .meta({
    description:
      "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
  })

export type LoginFlowTestContext = z.infer<typeof LoginFlowTestContextSchema>

export const UiTextSchema = z.object({
  context: z
    .object({})
    .meta({ description: "The message's context. Useful when customizing messages." })
    .exactOptional(),
  id: IDSchema,
  text: z.string().meta({ description: 'The message text. Written in american english.' }),
  type: z
    .enum(['info', 'error', 'success'])
    .meta({ description: 'The message type.\ninfo Info\nerror Error\nsuccess Success' }),
})

export type UiText = z.infer<typeof UiTextSchema>

export const UiTextsSchema = z.array(UiTextSchema)

export type UiTexts = z.infer<typeof UiTextsSchema>

export const UiNodeInputAttributesOptionSchema = z
  .object({
    value: z
      .any()
      .meta({
        description:
          'The value that will be submitted when this option is picked.\nIt is serialized verbatim from the JSON schema `enum` entry, so it is\nalways a scalar JSON value (string, number, or boolean).',
      }),
  })
  .meta({
    description:
      'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
  })

export type UiNodeInputAttributesOption = z.infer<typeof UiNodeInputAttributesOptionSchema>

export const UiNodeInputAttributesSchema = z
  .object({
    autocomplete: z
      .enum([
        'email',
        'tel',
        'url',
        'current-password',
        'new-password',
        'one-time-code',
        'username',
        'username webauthn',
      ])
      .meta({
        description:
          'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
      })
      .exactOptional(),
    disabled: z
      .boolean()
      .meta({ description: "Sets the input's disabled field to true or false." }),
    label: UiTextSchema.exactOptional(),
    maxlength: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: "MaxLength may contain the input's maximum length." })
      .exactOptional(),
    name: z.string().meta({ description: "The input's element name." }),
    node_type: z
      .literal('input')
      .meta({
        description:
          'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
      }),
    onclick: z
      .string()
      .meta({
        description:
          'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
      })
      .exactOptional(),
    onclickTrigger: z
      .enum([
        'oryWebAuthnRegistration',
        'oryWebAuthnLogin',
        'oryPasskeyLogin',
        'oryPasskeyLoginAutocompleteInit',
        'oryPasskeyRegistration',
        'oryPasskeySettingsRegistration',
      ])
      .meta({
        description:
          'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
      })
      .exactOptional(),
    onload: z
      .string()
      .meta({
        description:
          'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
      })
      .exactOptional(),
    onloadTrigger: z
      .enum([
        'oryWebAuthnRegistration',
        'oryWebAuthnLogin',
        'oryPasskeyLogin',
        'oryPasskeyLoginAutocompleteInit',
        'oryPasskeyRegistration',
        'oryPasskeySettingsRegistration',
      ])
      .meta({
        description:
          'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
      })
      .exactOptional(),
    options: z
      .array(UiNodeInputAttributesOptionSchema)
      .meta({
        description:
          'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
      })
      .exactOptional(),
    pattern: z.string().meta({ description: "The input's pattern." }).exactOptional(),
    required: z
      .boolean()
      .meta({ description: 'Mark this input field as required.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({
        description:
          "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
      }),
    value: z.any().nullable().meta({ description: "The input's value." }).exactOptional(),
  })
  .meta({ description: 'InputAttributes represents the attributes of an input node' })

export type UiNodeInputAttributes = z.infer<typeof UiNodeInputAttributesSchema>

export const UiNodeTextAttributesSchema = z.object({
  id: z.string().meta({ description: 'A unique identifier' }),
  node_type: z
    .literal('text')
    .meta({
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  text: UiTextSchema,
})

export type UiNodeTextAttributes = z.infer<typeof UiNodeTextAttributesSchema>

export const UiNodeImageAttributesSchema = z.object({
  height: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Height of the image' }),
  id: z.string().meta({ description: 'A unique identifier' }),
  node_type: z
    .literal('img')
    .meta({
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  src: z.string().meta({ description: "The image's source URL.\n\nformat: uri" }),
  width: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Width of the image' }),
})

export type UiNodeImageAttributes = z.infer<typeof UiNodeImageAttributesSchema>

export const UiNodeAnchorAttributesSchema = z.object({
  href: z.string().meta({ description: "The link's href (destination) URL.\n\nformat: uri" }),
  id: z.string().meta({ description: 'A unique identifier' }),
  node_type: z
    .literal('a')
    .meta({
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  title: UiTextSchema,
})

export type UiNodeAnchorAttributes = z.infer<typeof UiNodeAnchorAttributesSchema>

export const UiNodeScriptAttributesSchema = z.object({
  async: z.boolean().meta({ description: 'The script async type' }),
  crossorigin: z.string().meta({ description: 'The script cross origin policy' }),
  id: z.string().meta({ description: 'A unique identifier' }),
  integrity: z.string().meta({ description: "The script's integrity hash" }),
  node_type: z
    .literal('script')
    .meta({
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  nonce: z
    .string()
    .meta({
      description:
        'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
    }),
  referrerpolicy: z.string().meta({ description: 'The script referrer policy' }),
  src: z.string().meta({ description: 'The script source' }),
  type: z.string().meta({ description: 'The script MIME type' }),
})

export type UiNodeScriptAttributes = z.infer<typeof UiNodeScriptAttributesSchema>

export const UiNodeDivisionAttributesSchema = z
  .object({
    class: z
      .string()
      .meta({ description: 'A classname that should be rendered into the DOM.' })
      .exactOptional(),
    data: z
      .record(z.string(), z.string())
      .meta({
        description:
          'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'A unique identifier' }),
    node_type: z
      .literal('div')
      .meta({
        description:
          'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
      }),
  })
  .meta({
    description:
      'Division sections are used for interactive widgets that require a hook in the DOM / view.',
  })

export type UiNodeDivisionAttributes = z.infer<typeof UiNodeDivisionAttributesSchema>

export const UiNodeAttributesSchema = z.xor([
  z.intersection(UiNodeInputAttributesSchema, z.object({ node_type: z.literal('input') })),
  z.intersection(UiNodeTextAttributesSchema, z.object({ node_type: z.literal('text') })),
  z.intersection(UiNodeImageAttributesSchema, z.object({ node_type: z.literal('img') })),
  z.intersection(UiNodeAnchorAttributesSchema, z.object({ node_type: z.literal('a') })),
  z.intersection(UiNodeScriptAttributesSchema, z.object({ node_type: z.literal('script') })),
  z.intersection(UiNodeDivisionAttributesSchema, z.object({ node_type: z.literal('div') })),
])

export type UiNodeAttributes = z.infer<typeof UiNodeAttributesSchema>

export const UiNodeMetaSchema = z
  .object({ label: UiTextSchema.exactOptional() })
  .meta({
    description:
      'This might include a label and other information that can optionally\nbe used to render UIs.',
  })

export type UiNodeMeta = z.infer<typeof UiNodeMetaSchema>

export const UiNodeSchema = z
  .object({
    attributes: UiNodeAttributesSchema,
    group: z
      .enum([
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
      ])
      .meta({
        description:
          'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
      }),
    messages: UiTextsSchema,
    meta: UiNodeMetaSchema,
    type: z
      .enum(['text', 'input', 'img', 'a', 'script', 'div'])
      .meta({
        description:
          "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
      }),
  })
  .meta({
    description:
      'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
  })

export type UiNode = z.infer<typeof UiNodeSchema>

export const UiNodesSchema = z.array(UiNodeSchema)

export type UiNodes = z.infer<typeof UiNodesSchema>

export const UiContainerSchema = z
  .object({
    action: z
      .string()
      .meta({
        description:
          'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
      }),
    messages: UiTextsSchema.exactOptional(),
    method: z.string().meta({ description: 'Method is the form method (e.g. POST)' }),
    nodes: UiNodesSchema,
  })
  .meta({
    description:
      'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
  })

export type UiContainer = z.infer<typeof UiContainerSchema>

export const LoginFlowSchema = z
  .object({
    active: z
      .enum([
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
      ])
      .meta({
        description:
          'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
      })
      .exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
      }),
    id: z
      .uuid()
      .meta({
        description:
          "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
      }),
    identity_schema: z
      .string()
      .meta({
        description:
          'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
      })
      .exactOptional(),
    issued_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'IssuedAt is the time (UTC) when the flow started.' }),
    oauth2_login_challenge: z
      .string()
      .meta({
        description:
          'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
      })
      .exactOptional(),
    oauth2_login_request: OAuth2LoginRequestSchema.exactOptional(),
    organization_id: NullUUIDSchema.exactOptional(),
    refresh: z
      .boolean()
      .meta({
        description: 'Refresh stores whether this login flow should enforce re-authentication.',
      })
      .exactOptional(),
    request_url: z
      .string()
      .meta({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      }),
    requested_aal: AuthenticatorAssuranceLevelSchema.exactOptional(),
    return_to: z
      .string()
      .meta({ description: 'ReturnTo contains the requested return_to URL.' })
      .exactOptional(),
    session_token_exchange_code: z
      .string()
      .meta({
        description:
          'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
      })
      .exactOptional(),
    state: z
      .any()
      .meta({
        description:
          'State represents the state of this request:\n\nchoose_method: ask the user to choose a method to sign in with\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the login challenge was passed.',
      }),
    test_context: LoginFlowTestContextSchema.exactOptional(),
    transient_payload: z
      .object({})
      .meta({
        description:
          'TransientPayload is used to pass data from the login to hooks and email templates',
      })
      .exactOptional(),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' })
      .exactOptional(),
  })
  .meta({
    description:
      'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
  })

export type LoginFlow = z.infer<typeof LoginFlowSchema>

export const LoginFlowStateSchema = z
  .enum(['choose_method', 'sent_email', 'passed_challenge'])
  .meta({
    description:
      'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
  })

export type LoginFlowState = z.infer<typeof LoginFlowStateSchema>

export const LogoutFlowSchema = z
  .object({
    logout_token: z
      .string()
      .meta({ description: 'LogoutToken can be used to perform logout using AJAX.' }),
    logout_url: z
      .string()
      .meta({
        description: 'LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri',
      }),
  })
  .meta({ description: 'Logout Flow' })

export type LogoutFlow = z.infer<typeof LogoutFlowSchema>

export const ManageSessionsBodySchema = z
  .object({
    action: z
      .enum(['disable', 'delete'])
      .meta({
        description:
          'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
      }),
    identities: z
      .array(z.string())
      .meta({
        description:
          'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
      })
      .exactOptional(),
    sessions: z
      .array(z.string())
      .meta({
        description:
          'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
  })

export type ManageSessionsBody = z.infer<typeof ManageSessionsBodySchema>

export const ManageSessionsResponseSchema = z
  .object({
    more: z
      .boolean()
      .meta({
        description:
          'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
      })
      .exactOptional(),
    processed: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
  })

export type ManageSessionsResponse = z.infer<typeof ManageSessionsResponseSchema>

export const MessageDispatchSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
    error: JSONRawMessageSchema.exactOptional(),
    id: z.uuid().meta({ description: 'The ID of this message dispatch' }),
    message_id: z.uuid().meta({ description: 'The ID of the message being dispatched' }),
    status: z
      .enum(['failed', 'success'])
      .meta({
        description:
          'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
      }),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  })
  .meta({
    description:
      'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
  })

export type MessageDispatch = z.infer<typeof MessageDispatchSchema>

export const MessageSchema = z.object({
  body: z.string(),
  channel: z.string().exactOptional(),
  created_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  dispatches: z
    .array(MessageDispatchSchema)
    .meta({
      description:
        'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
    })
    .exactOptional(),
  id: z.uuid(),
  recipient: z.string(),
  send_count: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64()),
  status: CourierMessageStatusSchema,
  subject: z.string(),
  template_type: z
    .enum([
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
    ])
    .meta({
      description:
        '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
    }),
  type: CourierMessageTypeSchema,
  updated_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
})

export type Message = z.infer<typeof MessageSchema>

export const NeedsPrivilegedSessionErrorSchema = z.object({
  error: GenericErrorSchema.exactOptional(),
  redirect_browser_to: z
    .string()
    .meta({ description: 'Points to where to redirect the user to next.' }),
})

export type NeedsPrivilegedSessionError = z.infer<typeof NeedsPrivilegedSessionErrorSchema>

export const NullInt64Schema = z.int().nullable()

export type NullInt64 = z.infer<typeof NullInt64Schema>

export const PatchIdentitiesBodySchema = z
  .object({
    identities: z
      .array(IdentityPatchSchema)
      .meta({ description: 'Identities holds the list of patches to apply\n\nrequired' })
      .exactOptional(),
  })
  .meta({ description: 'Patch Identities Body' })

export type PatchIdentitiesBody = z.infer<typeof PatchIdentitiesBodySchema>

export const PerformNativeLogoutBodySchema = z
  .object({
    session_token: z
      .string()
      .meta({ description: 'The Session Token\n\nInvalidate this session token.' }),
  })
  .meta({ description: 'Perform Native Logout Request Body' })

export type PerformNativeLogoutBody = z.infer<typeof PerformNativeLogoutBodySchema>

export const RecoveryCodeForIdentitySchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
      })
      .exactOptional(),
    recovery_code: z
      .string()
      .meta({ description: 'RecoveryCode is the code that can be used to recover the account' }),
    recovery_link: z
      .string()
      .meta({
        description:
          'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
      }),
  })
  .meta({ description: 'Used when an administrator creates a recovery code for an identity.' })

export type RecoveryCodeForIdentity = z.infer<typeof RecoveryCodeForIdentitySchema>

export const RecoveryFlowSchema = z
  .object({
    active: z
      .string()
      .meta({
        description:
          'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
      })
      .exactOptional(),
    continue_with: z
      .array(ContinueWithSchema)
      .meta({ description: 'Contains possible actions that could follow this flow' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
      }),
    id: z
      .uuid()
      .meta({
        description:
          "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
      }),
    issued_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'IssuedAt is the time (UTC) when the request occurred.' }),
    request_url: z
      .string()
      .meta({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      }),
    return_to: z
      .string()
      .meta({ description: 'ReturnTo contains the requested return_to URL.' })
      .exactOptional(),
    state: z
      .any()
      .meta({
        description:
          'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. recover account via email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the recovery challenge was passed.',
      }),
    transient_payload: z
      .object({})
      .meta({
        description:
          'TransientPayload is used to pass data from the recovery flow to hooks and email templates',
      })
      .exactOptional(),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  })
  .meta({
    description:
      'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
  })

export type RecoveryFlow = z.infer<typeof RecoveryFlowSchema>

export const RecoveryFlowStateSchema = z
  .enum(['choose_method', 'sent_email', 'passed_challenge'])
  .meta({
    description:
      'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
  })

export type RecoveryFlowState = z.infer<typeof RecoveryFlowStateSchema>

export const RecoveryLinkForIdentitySchema = z
  .object({
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'Recovery Link Expires At\n\nThe timestamp when the recovery link expires.',
      })
      .exactOptional(),
    recovery_link: z
      .string()
      .meta({ description: 'Recovery Link\n\nThis link can be used to recover the account.' }),
  })
  .meta({ description: 'Used when an administrator creates a recovery link for an identity.' })

export type RecoveryLinkForIdentity = z.infer<typeof RecoveryLinkForIdentitySchema>

export const RegistrationFlowSchema = z.object({
  active: z
    .enum([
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
    ])
    .meta({
      description:
        'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
    })
    .exactOptional(),
  expires_at: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
    }),
  id: z
    .uuid()
    .meta({
      description:
        "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
    }),
  identity_schema: z
    .string()
    .meta({
      description:
        'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
    })
    .exactOptional(),
  issued_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
  oauth2_login_challenge: z
    .string()
    .meta({
      description:
        'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
    })
    .exactOptional(),
  oauth2_login_request: OAuth2LoginRequestSchema.exactOptional(),
  organization_id: NullUUIDSchema.exactOptional(),
  request_url: z
    .string()
    .meta({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
  return_to: z
    .string()
    .meta({ description: 'ReturnTo contains the requested return_to URL.' })
    .exactOptional(),
  session_token_exchange_code: z
    .string()
    .meta({
      description:
        'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
    })
    .exactOptional(),
  state: z
    .any()
    .meta({
      description:
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. registration with email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the registration challenge was passed.',
    }),
  transient_payload: z
    .object({})
    .meta({
      description: 'TransientPayload is used to pass data from the registration to a webhook',
    })
    .exactOptional(),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
})

export type RegistrationFlow = z.infer<typeof RegistrationFlowSchema>

export const RegistrationFlowStateSchema = z
  .enum(['choose_method', 'sent_email', 'passed_challenge'])
  .meta({
    description:
      'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
  })

export type RegistrationFlowState = z.infer<typeof RegistrationFlowStateSchema>

export const SelfServiceFlowExpiredErrorSchema = z
  .object({
    error: GenericErrorSchema.exactOptional(),
    expired_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the flow has expired' })
      .exactOptional(),
    since: DurationSchema.exactOptional(),
    use_flow_id: z
      .uuid()
      .meta({
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Is sent when a flow is expired' })

export type SelfServiceFlowExpiredError = z.infer<typeof SelfServiceFlowExpiredErrorSchema>

export const SessionAuthenticationMethodSchema = z
  .object({
    aal: AuthenticatorAssuranceLevelSchema.exactOptional(),
    completed_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the authentication challenge was completed.' })
      .exactOptional(),
    method: z
      .enum([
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
      ])
      .meta({
        description:
          'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
      })
      .exactOptional(),
    organization: z
      .string()
      .meta({ description: 'The Organization id used for authentication' })
      .exactOptional(),
    provider: z
      .string()
      .meta({ description: 'OIDC or SAML provider id used for authentication' })
      .exactOptional(),
    upstream_acr: z
      .string()
      .meta({
        description:
          'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
      })
      .exactOptional(),
    upstream_amr: z
      .array(z.string())
      .meta({
        description:
          'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A singular authenticator used during authentication / login.' })

export type SessionAuthenticationMethod = z.infer<typeof SessionAuthenticationMethodSchema>

export const SessionAuthenticationMethodsSchema = z
  .array(SessionAuthenticationMethodSchema)
  .meta({ description: 'A list of authenticators which were used to authenticate the session.' })

export type SessionAuthenticationMethods = z.infer<typeof SessionAuthenticationMethodsSchema>

export const SessionDeviceSchema = z
  .object({
    id: z.uuid().meta({ description: 'Device record ID' }),
    ip_address: z.string().meta({ description: 'IPAddress of the client' }).exactOptional(),
    location: z
      .string()
      .meta({ description: 'Geo Location corresponding to the IP Address' })
      .exactOptional(),
    user_agent: z.string().meta({ description: 'UserAgent of the client' }).exactOptional(),
  })
  .meta({ description: 'Device corresponding to a Session' })

export type SessionDevice = z.infer<typeof SessionDeviceSchema>

export const SessionSchema = z
  .object({
    active: z
      .boolean()
      .meta({ description: 'Active state. If false the session is no longer active.' })
      .exactOptional(),
    authenticated_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
      })
      .exactOptional(),
    authentication_methods: SessionAuthenticationMethodsSchema.exactOptional(),
    authenticator_assurance_level: AuthenticatorAssuranceLevelSchema.exactOptional(),
    devices: z
      .array(SessionDeviceSchema)
      .meta({ description: 'Devices has history of all endpoints where the session was used' })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The Session Expiry\n\nWhen this session expires at.' })
      .exactOptional(),
    id: z.uuid().meta({ description: 'Session ID' }),
    identity: IdentitySchema.exactOptional(),
    issued_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
      })
      .exactOptional(),
    tokenized: z
      .string()
      .meta({
        description:
          'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A Session' })

export type Session = z.infer<typeof SessionSchema>

export const SettingsFlowSchema = z
  .object({
    active: z
      .string()
      .meta({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      })
      .exactOptional(),
    continue_with: z
      .array(ContinueWithSchema)
      .meta({
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
      }),
    id: z
      .uuid()
      .meta({
        description:
          "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
      }),
    identity: IdentitySchema,
    issued_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
    organization_id: NullUUIDSchema.exactOptional(),
    request_url: z
      .string()
      .meta({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      }),
    return_to: z
      .string()
      .meta({ description: 'ReturnTo contains the requested return_to URL.' })
      .exactOptional(),
    state: z
      .any()
      .meta({
        description:
          'State represents the state of this flow. It knows two states:\n\nshow_form: No user data has been collected, or it is invalid, and thus the form should be shown.\nsuccess: Indicates that the settings flow has been updated successfully with the provided data.\nDone will stay true when repeatedly checking. If set to true, done will revert back to false only\nwhen a flow with invalid (e.g. "please use a valid phone number") data was sent.',
      }),
    transient_payload: z
      .object({})
      .meta({
        description:
          'TransientPayload is used to pass data from the settings flow to hooks and email templates',
      })
      .exactOptional(),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  })
  .meta({
    description:
      'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
  })

export type SettingsFlow = z.infer<typeof SettingsFlowSchema>

export const SettingsFlowStateSchema = z
  .enum(['show_form', 'success'])
  .meta({
    description:
      'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
  })

export type SettingsFlowState = z.infer<typeof SettingsFlowStateSchema>

export const SuccessfulCodeExchangeResponseSchema = z
  .object({
    session: SessionSchema,
    session_token: z
      .string()
      .meta({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Response for Registration Flows via API' })

export type SuccessfulCodeExchangeResponse = z.infer<typeof SuccessfulCodeExchangeResponseSchema>

export const SuccessfulNativeLoginSchema = z
  .object({
    continue_with: z
      .array(ContinueWithSchema)
      .meta({
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      })
      .exactOptional(),
    session: SessionSchema,
    session_token: z
      .string()
      .meta({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Response for Login Flows via API' })

export type SuccessfulNativeLogin = z.infer<typeof SuccessfulNativeLoginSchema>

export const SuccessfulNativeRegistrationSchema = z
  .object({
    continue_with: z
      .array(ContinueWithSchema)
      .meta({
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      })
      .exactOptional(),
    identity: IdentitySchema,
    session: SessionSchema.exactOptional(),
    session_token: z
      .string()
      .meta({
        description:
          'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      })
      .exactOptional(),
  })
  .meta({ description: 'The Response for Registration Flows via API' })

export type SuccessfulNativeRegistration = z.infer<typeof SuccessfulNativeRegistrationSchema>

export const TokenPaginationSchema = z.object({
  page_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64().min(1n).max(1000n))
    .default(250n)
    .meta({
      description:
        'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    })
    .exactOptional(),
  page_token: z
    .string()
    .meta({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    })
    .exactOptional(),
})

export type TokenPagination = z.infer<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = z.object({
  link: z
    .string()
    .meta({
      description:
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
    })
    .exactOptional(),
  'x-total-count': z
    .string()
    .meta({ description: 'The total number of clients.\n\nin: header' })
    .exactOptional(),
})

export type TokenPaginationHeaders = z.infer<typeof TokenPaginationHeadersSchema>

export const UnexpectedErrorSchema = z.string()

export type UnexpectedError = z.infer<typeof UnexpectedErrorSchema>

export const UpdateIdentityBodySchema = z
  .object({
    credentials: IdentityWithCredentialsSchema.exactOptional(),
    external_id: z
      .string()
      .meta({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      })
      .exactOptional(),
    metadata_admin: z
      .any()
      .meta({
        description:
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
      })
      .exactOptional(),
    metadata_public: z
      .any()
      .meta({
        description:
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
      })
      .exactOptional(),
    region: z
      .enum(['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'])
      .meta({
        description:
          'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
      })
      .exactOptional(),
    schema_id: z
      .string()
      .meta({
        description:
          "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
      }),
    state: z
      .enum(['active', 'inactive'])
      .meta({
        description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
      }),
    traits: z
      .object({})
      .meta({
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
      }),
  })
  .meta({ description: 'Update Identity Body' })

export type UpdateIdentityBody = z.infer<typeof UpdateIdentityBodySchema>

export const UpdateLoginFlowWithPasswordMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'Identifier is the email or username of the user trying to log in.' }),
    method: z
      .string()
      .meta({
        description:
          'Method should be set to "password" when logging in using the identifier and password strategy.',
      }),
    password: z.string().meta({ description: "The user's password." }),
    password_identifier: z
      .string()
      .meta({
        description:
          'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
      })
      .exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with Password Method' })

export type UpdateLoginFlowWithPasswordMethod = z.infer<
  typeof UpdateLoginFlowWithPasswordMethodSchema
>

export const UpdateLoginFlowWithOidcMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    id_token: z
      .string()
      .meta({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      })
      .exactOptional(),
    id_token_nonce: z
      .string()
      .meta({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
      }),
    provider: z.string().meta({ description: 'The provider to register with' }),
    traits: z
      .object({})
      .meta({
        description: 'The identity traits. This is a placeholder for the registration flow.',
      })
      .exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    upstream_parameters: z
      .object({})
      .meta({
        description:
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with OpenID Connect Method' })

export type UpdateLoginFlowWithOidcMethod = z.infer<typeof UpdateLoginFlowWithOidcMethodSchema>

export const UpdateLoginFlowWithSamlMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `saml` when using the saml method.',
      }),
    provider: z.string().meta({ description: 'The provider to register with' }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update login flow using SAML' })

export type UpdateLoginFlowWithSamlMethod = z.infer<typeof UpdateLoginFlowWithSamlMethodSchema>

export const UpdateLoginFlowWithTotpMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description: 'Method should be set to "totp" when logging in using the TOTP strategy.',
      }),
    totp_code: z.string().meta({ description: 'The TOTP code.' }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with TOTP Method' })

export type UpdateLoginFlowWithTotpMethod = z.infer<typeof UpdateLoginFlowWithTotpMethodSchema>

export const UpdateLoginFlowWithWebAuthnMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'Identifier is the email or username of the user trying to log in.' }),
    method: z
      .string()
      .meta({
        description:
          'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    webauthn_login: z
      .string()
      .meta({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with WebAuthn Method' })

export type UpdateLoginFlowWithWebAuthnMethod = z.infer<
  typeof UpdateLoginFlowWithWebAuthnMethodSchema
>

export const UpdateLoginFlowWithLookupSecretMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    lookup_secret: z.string().meta({ description: 'The lookup secret.' }),
    method: z
      .string()
      .meta({
        description:
          'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
      }),
  })
  .meta({ description: 'Update Login Flow with Lookup Secret Method' })

export type UpdateLoginFlowWithLookupSecretMethod = z.infer<
  typeof UpdateLoginFlowWithLookupSecretMethodSchema
>

export const UpdateLoginFlowWithCodeMethodSchema = z
  .object({
    address: z
      .string()
      .meta({
        description:
          'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
      })
      .exactOptional(),
    code: z
      .string()
      .meta({ description: 'Code is the 6 digits code sent to the user' })
      .exactOptional(),
    csrf_token: z.string().meta({ description: 'CSRFToken is the anti-CSRF token' }),
    identifier: z
      .string()
      .meta({
        description:
          'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description: 'Method should be set to "code" when logging in using the code strategy.',
      }),
    resend: z
      .string()
      .meta({ description: 'Resend is set when the user wants to resend the code' })
      .exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Login flow using the code method' })

export type UpdateLoginFlowWithCodeMethod = z.infer<typeof UpdateLoginFlowWithCodeMethodSchema>

export const UpdateLoginFlowWithPasskeyMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method should be set to "passkey" when logging in using the Passkey strategy.',
      }),
    passkey_login: z
      .string()
      .meta({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with Passkey Method' })

export type UpdateLoginFlowWithPasskeyMethod = z.infer<
  typeof UpdateLoginFlowWithPasskeyMethodSchema
>

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'Identifier is the email or username of the user trying to log in.' }),
    method: z
      .string()
      .meta({
        description:
          'Method should be set to "password" when logging in using the identifier and password strategy.',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Login Flow with Multi-Step Method' })

export type UpdateLoginFlowWithIdentifierFirstMethod = z.infer<
  typeof UpdateLoginFlowWithIdentifierFirstMethodSchema
>

export const UpdateLoginFlowBodySchema = z.xor([
  z.intersection(
    UpdateLoginFlowWithPasswordMethodSchema,
    z.object({ method: z.literal('password') }),
  ),
  z.intersection(UpdateLoginFlowWithOidcMethodSchema, z.object({ method: z.literal('oidc') })),
  z.intersection(UpdateLoginFlowWithSamlMethodSchema, z.object({ method: z.literal('saml') })),
  z.intersection(UpdateLoginFlowWithTotpMethodSchema, z.object({ method: z.literal('totp') })),
  z.intersection(
    UpdateLoginFlowWithWebAuthnMethodSchema,
    z.object({ method: z.literal('webauthn') }),
  ),
  z.intersection(
    UpdateLoginFlowWithLookupSecretMethodSchema,
    z.object({ method: z.literal('lookup_secret') }),
  ),
  z.intersection(UpdateLoginFlowWithCodeMethodSchema, z.object({ method: z.literal('code') })),
  z.intersection(
    UpdateLoginFlowWithPasskeyMethodSchema,
    z.object({ method: z.literal('passkey') }),
  ),
  z.intersection(
    UpdateLoginFlowWithIdentifierFirstMethodSchema,
    z.object({ method: z.literal('identifier_first') }),
  ),
])

export type UpdateLoginFlowBody = z.infer<typeof UpdateLoginFlowBodySchema>

export const UpdateRecoveryFlowWithLinkMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
      }),
    method: z
      .enum(['link', 'code'])
      .meta({
        description:
          'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Recovery Flow with Link Method' })

export type UpdateRecoveryFlowWithLinkMethod = z.infer<
  typeof UpdateRecoveryFlowWithLinkMethodSchema
>

export const UpdateRecoveryFlowWithCodeMethodSchema = z
  .object({
    code: z
      .string()
      .meta({
        description:
          'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
      })
      .exactOptional(),
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
      })
      .exactOptional(),
    method: z
      .enum(['link', 'code'])
      .meta({
        description:
          'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      }),
    recovery_address: z
      .string()
      .meta({
        description:
          'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
      })
      .exactOptional(),
    recovery_confirm_address: z
      .string()
      .meta({
        description:
          'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
      })
      .exactOptional(),
    recovery_select_address: z
      .string()
      .meta({
        description:
          "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
      })
      .exactOptional(),
    screen: z
      .string()
      .meta({
        description: 'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
      })
      .exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Recovery Flow with Code Method' })

export type UpdateRecoveryFlowWithCodeMethod = z.infer<
  typeof UpdateRecoveryFlowWithCodeMethodSchema
>

export const UpdateRecoveryFlowBodySchema = z
  .xor([
    z.intersection(UpdateRecoveryFlowWithLinkMethodSchema, z.object({ method: z.literal('link') })),
    z.intersection(UpdateRecoveryFlowWithCodeMethodSchema, z.object({ method: z.literal('code') })),
  ])
  .meta({ description: 'Update Recovery Flow Request Body' })

export type UpdateRecoveryFlowBody = z.infer<typeof UpdateRecoveryFlowBodySchema>

export const UpdateRegistrationFlowWithPasswordMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `password` when using the password method.',
      }),
    password: z.string().meta({ description: 'Password to sign the user up with' }),
    traits: z.object({}).meta({ description: "The identity's traits" }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with Password Method' })

export type UpdateRegistrationFlowWithPasswordMethod = z.infer<
  typeof UpdateRegistrationFlowWithPasswordMethodSchema
>

export const UpdateRegistrationFlowWithOidcMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    id_token: z
      .string()
      .meta({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      })
      .exactOptional(),
    id_token_nonce: z
      .string()
      .meta({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
      }),
    provider: z.string().meta({ description: 'The provider to register with' }),
    traits: z.object({}).meta({ description: 'The identity traits' }).exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    upstream_parameters: z
      .object({})
      .meta({
        description:
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with OpenID Connect Method' })

export type UpdateRegistrationFlowWithOidcMethod = z.infer<
  typeof UpdateRegistrationFlowWithOidcMethodSchema
>

export const UpdateRegistrationFlowWithSamlMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `saml` when using the saml method.',
      }),
    provider: z.string().meta({ description: 'The provider to register with' }),
    traits: z.object({}).meta({ description: 'The identity traits' }).exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update registration flow using SAML' })

export type UpdateRegistrationFlowWithSamlMethod = z.infer<
  typeof UpdateRegistrationFlowWithSamlMethodSchema
>

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
      }),
    traits: z.object({}).meta({ description: "The identity's traits" }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    webauthn_register: z
      .string()
      .meta({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      })
      .exactOptional(),
    webauthn_register_displayname: z
      .string()
      .meta({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with WebAuthn Method' })

export type UpdateRegistrationFlowWithWebAuthnMethod = z.infer<
  typeof UpdateRegistrationFlowWithWebAuthnMethodSchema
>

export const UpdateRegistrationFlowWithCodeMethodSchema = z
  .object({
    code: z.string().meta({ description: 'The OTP Code sent to the user' }).exactOptional(),
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method to use\n\nThis field must be set to `code` when using the code method.',
      }),
    resend: z
      .string()
      .meta({ description: 'Resend restarts the flow with a new code' })
      .exactOptional(),
    traits: z.object({}).meta({ description: "The identity's traits" }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with Code Method' })

export type UpdateRegistrationFlowWithCodeMethod = z.infer<
  typeof UpdateRegistrationFlowWithCodeMethodSchema
>

export const UpdateRegistrationFlowWithPasskeyMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
      }),
    passkey_register: z
      .string()
      .meta({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      })
      .exactOptional(),
    traits: z.object({}).meta({ description: "The identity's traits" }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with Passkey Method' })

export type UpdateRegistrationFlowWithPasskeyMethod = z.infer<
  typeof UpdateRegistrationFlowWithPasskeyMethodSchema
>

export const UpdateRegistrationFlowWithProfileMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Method\n\nShould be set to profile when trying to update a profile.' }),
    screen: z
      .enum(['credential-selection', 'previous'])
      .meta({
        description:
          'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
      })
      .exactOptional(),
    traits: z.object({}).meta({ description: "Traits\n\nThe identity's traits." }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Registration Flow with Profile Method' })

export type UpdateRegistrationFlowWithProfileMethod = z.infer<
  typeof UpdateRegistrationFlowWithProfileMethodSchema
>

export const UpdateRegistrationFlowBodySchema = z
  .xor([
    z.intersection(
      UpdateRegistrationFlowWithPasswordMethodSchema,
      z.object({ method: z.literal('password') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithOidcMethodSchema,
      z.object({ method: z.literal('oidc') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithSamlMethodSchema,
      z.object({ method: z.literal('saml') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithWebAuthnMethodSchema,
      z.object({ method: z.literal('webauthn') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithCodeMethodSchema,
      z.object({ method: z.literal('code') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithPasskeyMethodSchema,
      z.object({ method: z.literal('passkey') }),
    ),
    z.intersection(
      UpdateRegistrationFlowWithProfileMethodSchema,
      z.object({ method: z.literal('profile') }),
    ),
  ])
  .meta({ description: 'Update Registration Request Body' })

export type UpdateRegistrationFlowBody = z.infer<typeof UpdateRegistrationFlowBodySchema>

export const UpdateSettingsFlowWithPasswordMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description: 'Method\n\nShould be set to password when trying to update a password.',
      }),
    password: z.string().meta({ description: 'Password is the updated password' }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with Password Method' })

export type UpdateSettingsFlowWithPasswordMethod = z.infer<
  typeof UpdateSettingsFlowWithPasswordMethodSchema
>

export const UpdateSettingsFlowWithProfileMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Method\n\nShould be set to profile when trying to update a profile.' }),
    traits: z.object({}).meta({ description: "Traits\n\nThe identity's traits." }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with Profile Method' })

export type UpdateSettingsFlowWithProfileMethod = z.infer<
  typeof UpdateSettingsFlowWithProfileMethodSchema
>

export const UpdateSettingsFlowWithOidcMethodSchema = z
  .object({
    flow: z
      .string()
      .meta({ description: "Flow ID is the flow's ID.\n\nin: query" })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Method\n\nShould be set to profile when trying to update a profile.' }),
    traits: z.object({}).meta({ description: "The identity's traits\n\nin: body" }).exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    unlink: z
      .string()
      .meta({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      })
      .exactOptional(),
    upstream_parameters: z
      .object({})
      .meta({
        description:
          'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with OpenID Connect Method' })

export type UpdateSettingsFlowWithOidcMethod = z.infer<
  typeof UpdateSettingsFlowWithOidcMethodSchema
>

export const UpdateSettingsFlowWithSamlMethodSchema = z
  .object({
    csrf_token: z.string().meta({ description: 'The CSRF Token' }).exactOptional(),
    flow: z
      .string()
      .meta({ description: "Flow ID is the flow's ID.\n\nin: query" })
      .exactOptional(),
    link: z
      .string()
      .meta({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      })
      .exactOptional(),
    method: z
      .string()
      .meta({ description: 'Method\n\nShould be set to saml when trying to update a profile.' }),
    traits: z.object({}).meta({ description: "The identity's traits\n\nin: body" }).exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    unlink: z
      .string()
      .meta({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update settings flow using SAML' })

export type UpdateSettingsFlowWithSamlMethod = z.infer<
  typeof UpdateSettingsFlowWithSamlMethodSchema
>

export const UpdateSettingsFlowWithTotpMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
      }),
    totp_code: z
      .string()
      .meta({ description: 'ValidationTOTP must contain a valid TOTP based on the' })
      .exactOptional(),
    totp_unlink: z
      .boolean()
      .meta({
        description:
          'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
      })
      .exactOptional(),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with TOTP Method' })

export type UpdateSettingsFlowWithTotpMethod = z.infer<
  typeof UpdateSettingsFlowWithTotpMethodSchema
>

export const UpdateSettingsFlowWithWebAuthnMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
    webauthn_register: z
      .string()
      .meta({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      })
      .exactOptional(),
    webauthn_register_displayname: z
      .string()
      .meta({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      })
      .exactOptional(),
    webauthn_remove: z
      .string()
      .meta({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with WebAuthn Method' })

export type UpdateSettingsFlowWithWebAuthnMethod = z.infer<
  typeof UpdateSettingsFlowWithWebAuthnMethodSchema
>

export const UpdateSettingsFlowWithLookupMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    lookup_secret_confirm: z
      .boolean()
      .meta({ description: 'If set to true will save the regenerated lookup secrets' })
      .exactOptional(),
    lookup_secret_disable: z
      .boolean()
      .meta({ description: 'Disables this method if true.' })
      .exactOptional(),
    lookup_secret_regenerate: z
      .boolean()
      .meta({ description: 'If set to true will regenerate the lookup secrets' })
      .exactOptional(),
    lookup_secret_reveal: z
      .boolean()
      .meta({ description: 'If set to true will reveal the lookup secrets' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with Lookup Method' })

export type UpdateSettingsFlowWithLookupMethod = z.infer<
  typeof UpdateSettingsFlowWithLookupMethodSchema
>

export const UpdateSettingsFlowWithPasskeyMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({ description: 'CSRFToken is the anti-CSRF token' })
      .exactOptional(),
    method: z
      .string()
      .meta({
        description:
          'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
      }),
    passkey_remove: z
      .string()
      .meta({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      })
      .exactOptional(),
    passkey_settings_register: z
      .string()
      .meta({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Update Settings Flow with Passkey Method' })

export type UpdateSettingsFlowWithPasskeyMethod = z.infer<
  typeof UpdateSettingsFlowWithPasskeyMethodSchema
>

export const UpdateSettingsFlowBodySchema = z
  .xor([
    z.intersection(
      UpdateSettingsFlowWithPasswordMethodSchema,
      z.object({ method: z.literal('password') }),
    ),
    z.intersection(
      UpdateSettingsFlowWithProfileMethodSchema,
      z.object({ method: z.literal('profile') }),
    ),
    z.intersection(UpdateSettingsFlowWithOidcMethodSchema, z.object({ method: z.literal('oidc') })),
    z.intersection(UpdateSettingsFlowWithSamlMethodSchema, z.object({ method: z.literal('saml') })),
    z.intersection(UpdateSettingsFlowWithTotpMethodSchema, z.object({ method: z.literal('totp') })),
    z.intersection(
      UpdateSettingsFlowWithWebAuthnMethodSchema,
      z.object({ method: z.literal('webauthn') }),
    ),
    z.intersection(
      UpdateSettingsFlowWithLookupMethodSchema,
      z.object({ method: z.literal('lookup_secret') }),
    ),
    z.intersection(
      UpdateSettingsFlowWithPasskeyMethodSchema,
      z.object({ method: z.literal('passkey') }),
    ),
  ])
  .meta({ description: 'Update Settings Flow Request Body' })

export type UpdateSettingsFlowBody = z.infer<typeof UpdateSettingsFlowBodySchema>

export const UpdateVerificationFlowWithLinkMethodSchema = z
  .object({
    csrf_token: z
      .string()
      .meta({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description:
          'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
      }),
    method: z
      .enum(['link', 'code'])
      .meta({
        description:
          'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
      }),
    transient_payload: z
      .object({})
      .meta({ description: 'Transient data to pass along to any webhooks' })
      .exactOptional(),
  })
  .meta({ description: 'Update Verification Flow with Link Method' })

export type UpdateVerificationFlowWithLinkMethod = z.infer<
  typeof UpdateVerificationFlowWithLinkMethodSchema
>

export const UpdateVerificationFlowWithCodeMethodSchema = z.object({
  code: z
    .string()
    .meta({
      description:
        'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
    })
    .exactOptional(),
  csrf_token: z
    .string()
    .meta({ description: 'Sending the anti-csrf token is only required for browser login flows.' })
    .exactOptional(),
  email: z
    .string()
    .meta({
      description:
        'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
    })
    .exactOptional(),
  method: z
    .enum(['link', 'code'])
    .meta({
      description:
        'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
    }),
  transient_payload: z
    .object({})
    .meta({ description: 'Transient data to pass along to any webhooks' })
    .exactOptional(),
})

export type UpdateVerificationFlowWithCodeMethod = z.infer<
  typeof UpdateVerificationFlowWithCodeMethodSchema
>

export const UpdateVerificationFlowBodySchema = z
  .xor([
    z.intersection(
      UpdateVerificationFlowWithLinkMethodSchema,
      z.object({ method: z.literal('link') }),
    ),
    z.intersection(
      UpdateVerificationFlowWithCodeMethodSchema,
      z.object({ method: z.literal('code') }),
    ),
  ])
  .meta({ description: 'Update Verification Flow Request Body' })

export type UpdateVerificationFlowBody = z.infer<typeof UpdateVerificationFlowBodySchema>

export const VerificationFlowSchema = z
  .object({
    active: z
      .string()
      .meta({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      })
      .exactOptional(),
    expires_at: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
      })
      .exactOptional(),
    id: z
      .uuid()
      .meta({
        description:
          "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
      }),
    issued_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'IssuedAt is the time (UTC) when the request occurred.' })
      .exactOptional(),
    request_url: z
      .string()
      .meta({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      })
      .exactOptional(),
    return_to: z
      .string()
      .meta({ description: 'ReturnTo contains the requested return_to URL.' })
      .exactOptional(),
    state: z
      .any()
      .meta({
        description:
          'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. verify your email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the verification challenge was passed.',
      }),
    transient_payload: z
      .object({})
      .meta({
        description:
          'TransientPayload is used to pass data from the verification flow to hooks and email templates',
      })
      .exactOptional(),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  })
  .meta({
    description:
      'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
  })

export type VerificationFlow = z.infer<typeof VerificationFlowSchema>

export const VerificationFlowStateSchema = z
  .enum(['choose_method', 'sent_email', 'passed_challenge'])
  .meta({
    description:
      'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
  })

export type VerificationFlowState = z.infer<typeof VerificationFlowStateSchema>

export const VersionSchema = z.object({
  version: z.string().meta({ description: "Version is the service's version." }).exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const WebAuthnJavaScriptSchema = z.string()

export type WebAuthnJavaScript = z.infer<typeof WebAuthnJavaScriptSchema>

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
  content: { 'application/json': { schema: z.array(MessageSchema) } },
  description: 'Paginated Courier Message List Response',
}
export const ListIdentitiesResponse = {
  content: { 'application/json': { schema: z.array(IdentitySchema) } },
  description: 'Paginated Identity List Response',
}
export const ListIdentitySessionsResponse = {
  content: { 'application/json': { schema: z.array(SessionSchema) } },
  description: 'List Identity Sessions Response',
}
export const ListMySessionsResponse = {
  content: { 'application/json': { schema: z.array(SessionSchema) } },
  description: 'List My Session Response',
}
export const ListSessionsResponse = {
  content: { 'application/json': { schema: z.array(SessionSchema) } },
  description:
    'Session List Response\n\nThe response given when listing sessions in an administrative context.',
}

export const getWellKnownChangePasswordHandler = defineHandler({})

export const getWellKnownOryWebauthnJsHandler = defineHandler({
  response: WebAuthnJavaScriptSchema,
})

export const getAdminCourierMessagesHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    status: CourierMessageStatusSchema.exactOptional(),
    recipient: z.string().exactOptional(),
  }),
  response: z.array(MessageSchema),
})

export const getAdminCourierMessagesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MessageSchema,
})

export const getAdminIdentitiesHandler = defineHandler({
  query: z.object({
    per_page: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    consistency: z.enum(['', 'strong', 'eventual']).exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    credentials_identifier: z.string().exactOptional(),
    preview_credentials_identifier_similar: z.string().exactOptional(),
    include_credential: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    organization_id: z.string().exactOptional(),
  }),
  response: z.array(IdentitySchema),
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
  param: z.object({ externalID: z.string() }),
  query: z.object({
    include_credential: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: IdentitySchema,
})

export const getAdminIdentitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    include_credential: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
  }),
  response: IdentitySchema,
})

export const putAdminIdentitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: UpdateIdentityBodySchema,
  response: IdentitySchema,
})

export const deleteAdminIdentitiesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchAdminIdentitiesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: JsonPatchDocumentSchema,
  response: IdentitySchema,
})

export const deleteAdminIdentitiesIdCredentialsTypeHandler = defineHandler({
  param: z.object({
    id: z.string(),
    type: z.enum([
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
  query: z.object({ identifier: z.string().exactOptional() }),
})

export const getAdminIdentitiesIdSessionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    per_page: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
  }),
  response: z.array(SessionSchema),
})

export const deleteAdminIdentitiesIdSessionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postAdminRecoveryCodeHandler = defineHandler({
  json: CreateRecoveryCodeForIdentityBodySchema,
  response: RecoveryCodeForIdentitySchema,
})

export const postAdminRecoveryLinkHandler = defineHandler({
  query: z.object({ return_to: z.string().exactOptional() }),
  json: CreateRecoveryLinkForIdentityBodySchema,
  response: RecoveryLinkForIdentitySchema,
})

export const getAdminSessionsHandler = defineHandler({
  query: z.object({
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
    active: z.stringbool().exactOptional(),
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['identity', 'devices'])),
      )
      .exactOptional(),
  }),
  response: z.array(SessionSchema),
})

export const postAdminSessionsHandler = defineHandler({
  json: ManageSessionsBodySchema,
  response: ManageSessionsResponseSchema,
})

export const getAdminSessionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    expand: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['identity', 'devices'])),
      )
      .exactOptional(),
  }),
  response: SessionSchema,
})

export const deleteAdminSessionsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const patchAdminSessionsIdExtendHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SessionSchema,
})

export const postAdminTestLoginFlowsHandler = defineHandler({
  json: CreateTestLoginFlowBodySchema,
  response: LoginFlowSchema,
})

export const getHealthAliveHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getHealthReadyHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getSchemasHandler = defineHandler({
  query: z.object({
    per_page: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  response: IdentitySchemasSchema,
})

export const getSchemasIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: IdentitySchemaSchema,
})

export const getSelfServiceErrorsHandler = defineHandler({
  query: z.object({ id: z.string() }),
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
  query: z.object({ flow: z.string() }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  form: z.union([
    z.intersection(
      UpdateLoginFlowWithPasswordMethodSchema,
      z.object({ method: z.literal('password') }),
    ),
    z.intersection(UpdateLoginFlowWithOidcMethodSchema, z.object({ method: z.literal('oidc') })),
    z.intersection(UpdateLoginFlowWithSamlMethodSchema, z.object({ method: z.literal('saml') })),
    z.intersection(UpdateLoginFlowWithTotpMethodSchema, z.object({ method: z.literal('totp') })),
    z.intersection(
      UpdateLoginFlowWithWebAuthnMethodSchema,
      z.object({ method: z.literal('webauthn') }),
    ),
    z.intersection(
      UpdateLoginFlowWithLookupSecretMethodSchema,
      z.object({ method: z.literal('lookup_secret') }),
    ),
    z.intersection(UpdateLoginFlowWithCodeMethodSchema, z.object({ method: z.literal('code') })),
    z.intersection(
      UpdateLoginFlowWithPasskeyMethodSchema,
      z.object({ method: z.literal('passkey') }),
    ),
    z.intersection(
      UpdateLoginFlowWithIdentifierFirstMethodSchema,
      z.object({ method: z.literal('identifier_first') }),
    ),
  ]),
  json: UpdateLoginFlowBodySchema,
  response: SuccessfulNativeLoginSchema,
})

export const getSelfServiceLoginApiHandler = defineHandler({
  query: z.object({
    refresh: z.stringbool().exactOptional(),
    aal: z.string().exactOptional(),
    return_session_token_exchange_code: z.stringbool().exactOptional(),
    return_to: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    via: z.string().exactOptional(),
    identity_schema: z.string().exactOptional(),
  }),
  header: z.object({ 'x-session-token': z.string().exactOptional() }),
  response: LoginFlowSchema,
})

export const getSelfServiceLoginBrowserHandler = defineHandler({
  query: z.object({
    refresh: z.stringbool().exactOptional(),
    aal: z.string().exactOptional(),
    return_to: z.string().exactOptional(),
    login_challenge: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    via: z.string().exactOptional(),
    identity_schema: z.string().exactOptional(),
  }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: LoginFlowSchema,
})

export const getSelfServiceLoginFlowsHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: LoginFlowSchema,
})

export const deleteSelfServiceLoginTestHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
})

export const getSelfServiceLogoutHandler = defineHandler({
  query: z.object({ token: z.string().exactOptional(), return_to: z.string().exactOptional() }),
  header: z.object({ cookie: z.string().exactOptional() }),
})

export const deleteSelfServiceLogoutApiHandler = defineHandler({
  json: PerformNativeLogoutBodySchema,
})

export const getSelfServiceLogoutBrowserHandler = defineHandler({
  query: z.object({ return_to: z.string().exactOptional() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: LogoutFlowSchema,
})

export const postSelfServiceRecoveryHandler = defineHandler({
  query: z.object({ flow: z.string(), token: z.string().exactOptional() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  form: z
    .union([
      z.intersection(
        UpdateRecoveryFlowWithLinkMethodSchema,
        z.object({ method: z.literal('link') }),
      ),
      z.intersection(
        UpdateRecoveryFlowWithCodeMethodSchema,
        z.object({ method: z.literal('code') }),
      ),
    ])
    .meta({ description: 'Update Recovery Flow Request Body' }),
  json: UpdateRecoveryFlowBodySchema,
  response: RecoveryFlowSchema,
})

export const getSelfServiceRecoveryApiHandler = defineHandler({ response: RecoveryFlowSchema })

export const getSelfServiceRecoveryBrowserHandler = defineHandler({
  query: z.object({
    return_to: z.string().exactOptional(),
    skip_settings: z.string().exactOptional(),
  }),
  response: RecoveryFlowSchema,
})

export const getSelfServiceRecoveryFlowsHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: RecoveryFlowSchema,
})

export const postSelfServiceRegistrationHandler = defineHandler({
  query: z.object({ flow: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  form: z
    .union([
      z.intersection(
        UpdateRegistrationFlowWithPasswordMethodSchema,
        z.object({ method: z.literal('password') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithOidcMethodSchema,
        z.object({ method: z.literal('oidc') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithSamlMethodSchema,
        z.object({ method: z.literal('saml') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithWebAuthnMethodSchema,
        z.object({ method: z.literal('webauthn') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithCodeMethodSchema,
        z.object({ method: z.literal('code') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithPasskeyMethodSchema,
        z.object({ method: z.literal('passkey') }),
      ),
      z.intersection(
        UpdateRegistrationFlowWithProfileMethodSchema,
        z.object({ method: z.literal('profile') }),
      ),
    ])
    .meta({ description: 'Update Registration Request Body' }),
  json: UpdateRegistrationFlowBodySchema,
  response: SuccessfulNativeRegistrationSchema,
})

export const getSelfServiceRegistrationApiHandler = defineHandler({
  query: z.object({
    return_session_token_exchange_code: z.stringbool().exactOptional(),
    return_to: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    identity_schema: z.string().exactOptional(),
  }),
  response: RegistrationFlowSchema,
})

export const getSelfServiceRegistrationBrowserHandler = defineHandler({
  query: z.object({
    return_to: z.string().exactOptional(),
    login_challenge: z.string().exactOptional(),
    after_verification_return_to: z.string().exactOptional(),
    organization: z.string().exactOptional(),
    identity_schema: z.string().exactOptional(),
  }),
  response: RegistrationFlowSchema,
})

export const getSelfServiceRegistrationFlowsHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: RegistrationFlowSchema,
})

export const postSelfServiceSettingsHandler = defineHandler({
  query: z.object({ flow: z.string() }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  form: z
    .union([
      z.intersection(
        UpdateSettingsFlowWithPasswordMethodSchema,
        z.object({ method: z.literal('password') }),
      ),
      z.intersection(
        UpdateSettingsFlowWithProfileMethodSchema,
        z.object({ method: z.literal('profile') }),
      ),
      z.intersection(
        UpdateSettingsFlowWithOidcMethodSchema,
        z.object({ method: z.literal('oidc') }),
      ),
      z.intersection(
        UpdateSettingsFlowWithSamlMethodSchema,
        z.object({ method: z.literal('saml') }),
      ),
      z
        .object({
          csrf_token: z
            .string()
            .meta({ description: 'CSRFToken is the anti-CSRF token' })
            .exactOptional(),
          method: z
            .string()
            .meta({
              description:
                'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
            }),
          totp_code: z
            .string()
            .meta({ description: 'ValidationTOTP must contain a valid TOTP based on the' })
            .exactOptional(),
          totp_unlink: z
            .stringbool()
            .meta({
              description:
                'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
            })
            .exactOptional(),
          transient_payload: z
            .object({})
            .meta({ description: 'Transient data to pass along to any webhooks' })
            .exactOptional(),
        })
        .meta({ description: 'Update Settings Flow with TOTP Method' }),
      z.intersection(
        UpdateSettingsFlowWithWebAuthnMethodSchema,
        z.object({ method: z.literal('webauthn') }),
      ),
      z
        .object({
          csrf_token: z
            .string()
            .meta({ description: 'CSRFToken is the anti-CSRF token' })
            .exactOptional(),
          lookup_secret_confirm: z
            .stringbool()
            .meta({ description: 'If set to true will save the regenerated lookup secrets' })
            .exactOptional(),
          lookup_secret_disable: z
            .stringbool()
            .meta({ description: 'Disables this method if true.' })
            .exactOptional(),
          lookup_secret_regenerate: z
            .stringbool()
            .meta({ description: 'If set to true will regenerate the lookup secrets' })
            .exactOptional(),
          lookup_secret_reveal: z
            .stringbool()
            .meta({ description: 'If set to true will reveal the lookup secrets' })
            .exactOptional(),
          method: z
            .string()
            .meta({
              description:
                'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
            }),
          transient_payload: z
            .object({})
            .meta({ description: 'Transient data to pass along to any webhooks' })
            .exactOptional(),
        })
        .meta({ description: 'Update Settings Flow with Lookup Method' }),
      z.intersection(
        UpdateSettingsFlowWithPasskeyMethodSchema,
        z.object({ method: z.literal('passkey') }),
      ),
    ])
    .meta({ description: 'Update Settings Flow Request Body' }),
  json: UpdateSettingsFlowBodySchema,
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsApiHandler = defineHandler({
  query: z.object({ organization: z.string().exactOptional() }),
  header: z.object({ 'x-session-token': z.string().exactOptional() }),
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsBrowserHandler = defineHandler({
  query: z.object({
    return_to: z.string().exactOptional(),
    organization: z.string().exactOptional(),
  }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: SettingsFlowSchema,
})

export const getSelfServiceSettingsFlowsHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  response: SettingsFlowSchema,
})

export const postSelfServiceVerificationHandler = defineHandler({
  query: z.object({ flow: z.string(), token: z.string().exactOptional() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  form: z
    .union([
      z.intersection(
        UpdateVerificationFlowWithLinkMethodSchema,
        z.object({ method: z.literal('link') }),
      ),
      z.intersection(
        UpdateVerificationFlowWithCodeMethodSchema,
        z.object({ method: z.literal('code') }),
      ),
    ])
    .meta({ description: 'Update Verification Flow Request Body' }),
  json: UpdateVerificationFlowBodySchema,
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationApiHandler = defineHandler({
  query: z.object({ return_to: z.string().exactOptional() }),
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationBrowserHandler = defineHandler({
  query: z.object({ return_to: z.string().exactOptional() }),
  response: VerificationFlowSchema,
})

export const getSelfServiceVerificationFlowsHandler = defineHandler({
  query: z.object({ id: z.string() }),
  header: z.object({ cookie: z.string().exactOptional() }),
  response: VerificationFlowSchema,
})

export const getSessionsHandler = defineHandler({
  query: z.object({
    per_page: z.coerce.bigint().pipe(z.int64().min(1n).max(1000n)).default(250n).exactOptional(),
    page: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    page_size: z.coerce.bigint().pipe(z.int64().min(1n).max(500n)).default(250n).exactOptional(),
    page_token: z.string().exactOptional(),
  }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  response: z.array(SessionSchema),
})

export const deleteSessionsHandler = defineHandler({
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  response: DeleteMySessionsCountSchema,
})

export const getSessionsTokenExchangeHandler = defineHandler({
  query: z.object({ init_code: z.string(), return_to_code: z.string() }),
  response: SuccessfulNativeLoginSchema,
})

export const getSessionsWhoamiHandler = defineHandler({
  query: z.object({ tokenize_as: z.string().exactOptional() }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
  response: SessionSchema,
})

export const deleteSessionsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  header: z.object({
    'x-session-token': z.string().exactOptional(),
    cookie: z.string().exactOptional(),
  }),
})

export const getVersionHandler = defineHandler({
  response: z.object({ version: z.string().meta({ description: 'The version of Ory Kratos.' }) }),
})
