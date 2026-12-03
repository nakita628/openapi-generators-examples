import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const NullTime2Schema = Type.String({ ref: 'nullTime', format: 'date-time' })

export type NullTime2 = Static<typeof NullTime2Schema>

export const IdentityCredentialsLookupSecretCodeSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'A recovery code' })),
    used_at: Type.Optional(NullTime2Schema),
  },
  {
    ref: 'identityCredentialsLookupSecretCode',
    description: 'Recovery codes can be used once and are invalidated after use.',
  },
)

export type IdentityCredentialsLookupSecretCode = Static<
  typeof IdentityCredentialsLookupSecretCodeSchema
>

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = Type.Object(
  {
    codes: Type.Optional(
      Type.Array(IdentityCredentialsLookupSecretCodeSchema, {
        description: 'Codes is a list of "lookup secret" codes configured for the user.',
      }),
    ),
  },
  {
    ref: 'AdminIdentityImportCredentialsLookupSecretConfig',
    description: 'Create Identity and Import Lookup Secret Credentials Configuration',
  },
)

export type AdminIdentityImportCredentialsLookupSecretConfig = Static<
  typeof AdminIdentityImportCredentialsLookupSecretConfigSchema
>

export const AdminIdentityImportCredentialsLookupSecretSchema = Type.Object(
  { config: Type.Optional(AdminIdentityImportCredentialsLookupSecretConfigSchema) },
  {
    ref: 'AdminIdentityImportCredentialsLookupSecret',
    description: 'Create Identity and Import Lookup Secret Credentials',
  },
)

export type AdminIdentityImportCredentialsLookupSecret = Static<
  typeof AdminIdentityImportCredentialsLookupSecretSchema
>

export const AuthenticatorTransportSchema = Type.String({
  ref: 'AuthenticatorTransport',
  description:
    "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
})

export type AuthenticatorTransport = Static<typeof AuthenticatorTransportSchema>

export const CodeChannelSchema = Type.String({ ref: 'CodeChannel' })

export type CodeChannel = Static<typeof CodeChannelSchema>

export const DefaultErrorSchema = Type.Any({
  ref: 'DefaultError',
  description:
    'From https://go.dev/wiki/CodeReviewComments#receiver-type:\n> Can function or methods, either concurrently or when called from this method, be mutating the receiver? A value type creates a copy of the receiver when the method is invoked, so outside updates will not be applied to this receiver. If changes must be visible in the original receiver, the receiver must be a pointer.\n> If the receiver is a struct, array or slice and any of its elements is a pointer to something that might be mutating,\n> prefer a pointer receiver, as it will make the intention clearer to the reader.\n> Don’t mix receiver types. Choose either pointers or struct types for all available methods.',
})

export type DefaultError = Static<typeof DefaultErrorSchema>

export const EnumeratedSchema = Type.Integer({ ref: 'Enumerated' })

export type Enumerated = Static<typeof EnumeratedSchema>

export const DeviceAuthnAndroidRootOfTrustSchema = Type.Object(
  {
    device_locked: Type.Optional(Type.Boolean()),
    verified_boot_hash: Type.Optional(Type.Array(Type.Integer())),
    verified_boot_key: Type.Optional(Type.Array(Type.Integer())),
    verified_boot_state: Type.Optional(EnumeratedSchema),
  },
  { ref: 'deviceAuthnAndroidRootOfTrust' },
)

export type DeviceAuthnAndroidRootOfTrust = Static<typeof DeviceAuthnAndroidRootOfTrustSchema>

export const DeviceAuthnAndroidAuthorizationListSchema = Type.Object(
  {
    active_date_time: Type.Optional(Type.Integer()),
    algorithm: Type.Optional(Type.Integer()),
    application_id: Type.Optional(Type.Array(Type.Integer())),
    attestation_application_id: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_brand: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_device: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_imei: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_manufacturer: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_meid: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_model: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_product: Type.Optional(Type.Array(Type.Integer())),
    attestation_id_serial: Type.Optional(Type.Array(Type.Integer())),
    auth_timeout: Type.Optional(Type.Integer()),
    boot_patch_level: Type.Optional(Type.Integer()),
    creation_date_time: Type.Optional(Type.Integer()),
    digest: Type.Optional(Type.Array(Type.Integer())),
    ec_curve: Type.Optional(Type.Integer()),
    key_size: Type.Optional(Type.Integer()),
    origin: Type.Optional(Type.Integer()),
    origination_expire_date_time: Type.Optional(Type.Integer()),
    os_patch_level: Type.Optional(Type.Integer()),
    os_version: Type.Optional(Type.Integer()),
    purpose: Type.Optional(Type.Array(Type.Integer())),
    root_of_trust: Type.Optional(DeviceAuthnAndroidRootOfTrustSchema),
    usage_expire_date_time: Type.Optional(Type.Integer()),
    user_auth_type: Type.Optional(Type.Integer()),
    vendor_patch_level: Type.Optional(Type.Integer()),
  },
  {
    ref: 'deviceAuthnAndroidAuthorizationList',
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  },
)

export type DeviceAuthnAndroidAuthorizationList = Static<
  typeof DeviceAuthnAndroidAuthorizationListSchema
>

export const DeviceAuthnAndroidKeyDescriptionSchema = Type.Object(
  {
    attestation_security_level: Type.Optional(EnumeratedSchema),
    attestation_version: Type.Optional(Type.Integer()),
    keymaster_security_level: Type.Optional(EnumeratedSchema),
    keymaster_version: Type.Optional(Type.Integer()),
    software_enforced: Type.Optional(DeviceAuthnAndroidAuthorizationListSchema),
    tee_enforced: Type.Optional(DeviceAuthnAndroidAuthorizationListSchema),
  },
  {
    ref: 'deviceAuthnAndroidKeyDescription',
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  },
)

export type DeviceAuthnAndroidKeyDescription = Static<typeof DeviceAuthnAndroidKeyDescriptionSchema>

export const DeviceAuthnIOSAttStmtSchema = Type.Object(
  {
    x5c: Type.Optional(
      Type.Array(Type.Array(Type.Integer()), {
        description:
          'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
      }),
    ),
  },
  {
    ref: 'deviceAuthnIOSAttStmt',
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  },
)

export type DeviceAuthnIOSAttStmt = Static<typeof DeviceAuthnIOSAttStmtSchema>

export const DeviceAuthnIOSAttestationSchema = Type.Object(
  {
    att_stmt: Type.Optional(DeviceAuthnIOSAttStmtSchema),
    auth_data: Type.Optional(Type.Array(Type.Integer())),
    fmt: Type.Optional(Type.String()),
  },
  {
    ref: 'deviceAuthnIOSAttestation',
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  },
)

export type DeviceAuthnIOSAttestation = Static<typeof DeviceAuthnIOSAttestationSchema>

export const DeviceAuthnAttestationSchema = Type.Object(
  {
    android: Type.Optional(DeviceAuthnAndroidKeyDescriptionSchema),
    ios: Type.Optional(DeviceAuthnIOSAttestationSchema),
  },
  {
    ref: 'deviceAuthnAttestation',
    description: "Exactly one of `android` or `ios` is set, matching the key's device_type.",
  },
)

export type DeviceAuthnAttestation = Static<typeof DeviceAuthnAttestationSchema>

export const DeviceTypeSchema = Type.Union([Type.Literal('Android'), Type.Literal('iOS')], {
  ref: 'DeviceType',
  description: '"Android" and "iOS" use different attestation and signature encodings.',
})

export type DeviceType = Static<typeof DeviceTypeSchema>

export const PINConfigSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the pin_secret was first issued.' }),
    ),
    failed_attempts: Type.Optional(
      Type.Integer({
        description:
          'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
      }),
    ),
    pin_secret: Type.Optional(
      Type.String({
        description:
          'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
        writeOnly: true,
      }),
    ),
    rotated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'When the pin_secret was last rotated. Omitted if the secret was never\nrotated.',
      }),
    ),
  },
  {
    ref: 'PINConfig',
    description:
      'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
  },
)

export type PINConfig = Static<typeof PINConfigSchema>

export const KeyStateSchema = Type.Union(
  [Type.Literal('initial'), Type.Literal('confirmed'), Type.Literal('locked')],
  {
    ref: 'KeyState',
    description:
      'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
  },
)

export type KeyState = Static<typeof KeyStateSchema>

export const UserVerificationSchema = Type.Union(
  [Type.Literal('pin'), Type.Literal('platform'), Type.Literal('none')],
  {
    ref: 'UserVerification',
    description:
      '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
  },
)

export type UserVerification = Static<typeof UserVerificationSchema>

export const DeviceAuthnKeySchema = Type.Object(
  {
    attestation: Type.Optional(DeviceAuthnAttestationSchema),
    client_key_id: Type.Optional(
      Type.String({
        description:
          "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
      }),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the key was enrolled. Only used for troubleshooting and UI.',
      }),
    ),
    device_name: Type.Optional(
      Type.String({
        description:
          'A human-readable name for the device, helping the user tell this key\napart from others.',
      }),
    ),
    device_type: Type.Optional(DeviceTypeSchema),
    pin: Type.Optional(PINConfigSchema),
    public_key: Type.Optional(
      Type.String({
        description:
          "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
      }),
    ),
    relaxed_attestation_expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
      }),
    ),
    state: Type.Optional(KeyStateSchema),
    user_verification: Type.Optional(UserVerificationSchema),
    version: Type.Optional(
      Type.Integer({
        description:
          'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
      }),
    ),
  },
  {
    ref: 'DeviceAuthnKey',
    description:
      "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
  },
)

export type DeviceAuthnKey = Static<typeof DeviceAuthnKeySchema>

export const DurationSchema = Type.Integer({
  ref: 'Duration',
  description:
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
})

export type Duration = Static<typeof DurationSchema>

export const IDSchema = Type.Integer({ ref: 'ID' })

export type ID = Static<typeof IDSchema>

export const JSONRawMessageSchema = Type.Object({}, { ref: 'JSONRawMessage' })

export type JSONRawMessage = Static<typeof JSONRawMessageSchema>

export const NullBoolSchema = Type.Union([Type.Boolean({ ref: 'NullBool' }), Type.Null()])

export type NullBool = Static<typeof NullBoolSchema>

export const NullIntSchema = Type.Union([Type.Integer({ ref: 'NullInt' }), Type.Null()])

export type NullInt = Static<typeof NullIntSchema>

export const NullStringSchema = Type.Union([Type.String({ ref: 'NullString' }), Type.Null()])

export type NullString = Static<typeof NullStringSchema>

export const NullTimeSchema = Type.Union([
  Type.String({ ref: 'NullTime', format: 'date-time' }),
  Type.Null(),
])

export type NullTime = Static<typeof NullTimeSchema>

export const NullUUIDSchema = Type.Union([Type.String({ ref: 'NullUUID' }), Type.Null()])

export type NullUUID = Static<typeof NullUUIDSchema>

export const OAuth2ClientSchema = Type.Object(
  {
    access_token_strategy: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
      }),
    ),
    allowed_cors_origins: Type.Optional(Type.Array(Type.String())),
    audience: Type.Optional(Type.Array(Type.String())),
    authorization_code_grant_access_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    authorization_code_grant_id_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    authorization_code_grant_refresh_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    backchannel_logout_session_required: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
      }),
    ),
    backchannel_logout_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
      }),
    ),
    client_credentials_grant_access_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    client_id: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
      }),
    ),
    client_name: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
      }),
    ),
    client_secret: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
      }),
    ),
    client_secret_expires_at: Type.Optional(
      Type.Integer({
        description:
          'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
      }),
    ),
    client_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
      }),
    ),
    contacts: Type.Optional(Type.Array(Type.String())),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
      }),
    ),
    frontchannel_logout_session_required: Type.Optional(
      Type.Boolean({
        description:
          'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
      }),
    ),
    frontchannel_logout_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
      }),
    ),
    grant_types: Type.Optional(Type.Array(Type.String())),
    implicit_grant_access_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    implicit_grant_id_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    jwks: Type.Optional(
      Type.Any({
        description:
          "OAuth 2.0 Client JSON Web Key Set  Client's JSON Web Key Set [JWK] document, passed by value. The semantics of the jwks parameter are the same as the jwks_uri parameter, other than that the JWK Set is passed by value, rather than by reference. This parameter is intended only to be used by Clients that, for some reason, are unable to use the jwks_uri parameter, for instance, by native applications that might not have a location to host the contents of the JWK Set. If a Client can use jwks_uri, it MUST NOT use jwks. One significant downside of jwks is that it does not enable key rotation (which jwks_uri does, as described in Section 10 of OpenID Connect Core 1.0 [OpenID.Core]). The jwks_uri and jwks parameters MUST NOT be used together.",
      }),
    ),
    jwks_uri: Type.Optional(
      Type.String({
        description:
          "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
      }),
    ),
    jwt_bearer_grant_access_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    logo_uri: Type.Optional(
      Type.String({
        description: "OAuth 2.0 Client Logo URI  A URL string referencing the client's logo.",
      }),
    ),
    metadata: Type.Optional(Type.Any()),
    owner: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
      }),
    ),
    policy_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
      }),
    ),
    post_logout_redirect_uris: Type.Optional(Type.Array(Type.String())),
    redirect_uris: Type.Optional(Type.Array(Type.String())),
    refresh_token_grant_access_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    refresh_token_grant_id_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    refresh_token_grant_refresh_token_lifespan: Type.Optional(
      Type.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    registration_access_token: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
      }),
    ),
    registration_client_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
      }),
    ),
    request_object_signing_alg: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
      }),
    ),
    request_uris: Type.Optional(Type.Array(Type.String())),
    response_types: Type.Optional(Type.Array(Type.String())),
    scope: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
      }),
    ),
    sector_identifier_uri: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
      }),
    ),
    skip_consent: Type.Optional(
      Type.Boolean({
        description:
          'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
      }),
    ),
    skip_logout_consent: Type.Optional(
      Type.Boolean({
        description:
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
      }),
    ),
    subject_type: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
      }),
    ),
    token_endpoint_auth_method: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
      }),
    ),
    token_endpoint_auth_signing_alg: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
      }),
    ),
    tos_uri: Type.Optional(
      Type.String({
        description:
          'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
      }),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
      }),
    ),
    userinfo_signed_response_alg: Type.Optional(
      Type.String({
        description:
          'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
      }),
    ),
  },
  { ref: 'OAuth2Client' },
)

export type OAuth2Client = Static<typeof OAuth2ClientSchema>

export const OAuth2ConsentRequestOpenIDConnectContextSchema = Type.Object(
  {
    acr_values: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
      }),
    ),
    display: Type.Optional(
      Type.String({
        description:
          'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
      }),
    ),
    id_token_hint_claims: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
      }),
    ),
    login_hint: Type.Optional(
      Type.String({
        description:
          'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
      }),
    ),
    ui_locales: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
      }),
    ),
  },
  {
    ref: 'OAuth2ConsentRequestOpenIDConnectContext',
    description:
      'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
  },
)

export type OAuth2ConsentRequestOpenIDConnectContext = Static<
  typeof OAuth2ConsentRequestOpenIDConnectContextSchema
>

export const OAuth2LoginChallengeParamsSchema = Type.Object(
  {},
  { ref: 'OAuth2LoginChallengeParams' },
)

export type OAuth2LoginChallengeParams = Static<typeof OAuth2LoginChallengeParamsSchema>

export const OAuth2LoginRequestSchema = Type.Object(
  {
    challenge: Type.Optional(
      Type.String({
        description:
          'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
      }),
    ),
    client: Type.Optional(OAuth2ClientSchema),
    oidc_context: Type.Optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
    request_url: Type.Optional(
      Type.String({
        description:
          'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
      }),
    ),
    requested_access_token_audience: Type.Optional(Type.Array(Type.String())),
    requested_scope: Type.Optional(Type.Array(Type.String())),
    session_id: Type.Optional(
      Type.String({
        description:
          'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      }),
    ),
    skip: Type.Optional(
      Type.Boolean({
        description:
          'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description:
          'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
      }),
    ),
  },
  { ref: 'OAuth2LoginRequest', description: 'OAuth2LoginRequest struct for OAuth2LoginRequest' },
)

export type OAuth2LoginRequest = Static<typeof OAuth2LoginRequestSchema>

export const ProviderSchema = Type.Object(
  {
    client_id: Type.Optional(
      Type.String({ description: "The RP's client identifier, issued by the IdP." }),
    ),
    config_url: Type.Optional(Type.String({ description: 'A full path of the IdP config file.' })),
    domain_hint: Type.Optional(
      Type.String({
        description:
          'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
      }),
    ),
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
      }),
    ),
    login_hint: Type.Optional(
      Type.String({
        description:
          'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
      }),
    ),
    nonce: Type.Optional(
      Type.String({
        description:
          'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
      }),
    ),
    parameters: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
      }),
    ),
  },
  { ref: 'Provider' },
)

export type Provider = Static<typeof ProviderSchema>

export const TimeSchema = Type.String({ ref: 'Time', format: 'date-time' })

export type Time = Static<typeof TimeSchema>

export const UUIDSchema = Type.String({ ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const UpdateFedcmFlowBodySchema = Type.Object(
  {
    csrf_token: Type.String({ description: 'CSRFToken is the anti-CSRF token.' }),
    nonce: Type.Optional(
      Type.String({
        description:
          'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
      }),
    ),
    token: Type.String({
      description: 'Token contains the result of `navigator.credentials.get`.',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks.' }),
    ),
  },
  { ref: 'UpdateFedcmFlowBody' },
)

export type UpdateFedcmFlowBody = Static<typeof UpdateFedcmFlowBodySchema>

export const AuthenticatorAssuranceLevelSchema = Type.Union(
  [Type.Literal('aal0'), Type.Literal('aal1'), Type.Literal('aal2'), Type.Literal('aal3')],
  {
    ref: 'authenticatorAssuranceLevel',
    description:
      'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
  },
)

export type AuthenticatorAssuranceLevel = Static<typeof AuthenticatorAssuranceLevelSchema>

export const IdentityPatchResponseSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Union([Type.Literal('create'), Type.Literal('error')], {
        description:
          'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
      }),
    ),
    error: Type.Optional(DefaultErrorSchema),
    identity: Type.Optional(
      Type.String({ format: 'uuid', description: 'The identity ID payload of this patch' }),
    ),
    patch_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'The ID of this patch response, if an ID was specified in the patch.',
      }),
    ),
  },
  { ref: 'identityPatchResponse', description: 'Response for a single identity patch' },
)

export type IdentityPatchResponse = Static<typeof IdentityPatchResponseSchema>

export const BatchPatchIdentitiesResponseSchema = Type.Object(
  {
    identities: Type.Optional(
      Type.Array(IdentityPatchResponseSchema, {
        description: 'The patch responses for the individual identities.',
      }),
    ),
  },
  { ref: 'batchPatchIdentitiesResponse', description: 'Patch identities response' },
)

export type BatchPatchIdentitiesResponse = Static<typeof BatchPatchIdentitiesResponseSchema>

export const ConsistencyRequestParametersSchema = Type.Object(
  {
    consistency: Type.Optional(
      Type.Union([Type.Literal(''), Type.Literal('strong'), Type.Literal('eventual')], {
        description:
          'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
      }),
    ),
  },
  { ref: 'consistencyRequestParameters', description: 'Control API consistency guarantees' },
)

export type ConsistencyRequestParameters = Static<typeof ConsistencyRequestParametersSchema>

export const ContinueWithVerificationUiFlowSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the verification flow' }),
    url: Type.Optional(
      Type.String({
        description:
          "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      }),
    ),
    verifiable_address: Type.String({
      description: 'The address that should be verified in this flow',
    }),
  },
  { ref: 'continueWithVerificationUiFlow' },
)

export type ContinueWithVerificationUiFlow = Static<typeof ContinueWithVerificationUiFlowSchema>

export const ContinueWithVerificationUiSchema = Type.Object(
  {
    action: Type.Literal('show_verification_ui', {
      description:
        'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
    }),
    flow: ContinueWithVerificationUiFlowSchema,
  },
  {
    ref: 'continueWithVerificationUi',
    description: 'Indicates, that the UI flow could be continued by showing a verification ui',
  },
)

export type ContinueWithVerificationUi = Static<typeof ContinueWithVerificationUiSchema>

export const ContinueWithSetOrySessionTokenSchema = Type.Object(
  {
    action: Type.Literal('set_ory_session_token', {
      description:
        'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
    }),
    ory_session_token: Type.String({ description: 'Token is the token of the session' }),
  },
  {
    ref: 'continueWithSetOrySessionToken',
    description:
      'Indicates that a session was issued, and the application should use this token for authenticated requests',
  },
)

export type ContinueWithSetOrySessionToken = Static<typeof ContinueWithSetOrySessionTokenSchema>

export const ContinueWithSettingsUiFlowSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the settings flow' }),
    url: Type.Optional(
      Type.String({
        description:
          "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      }),
    ),
  },
  { ref: 'continueWithSettingsUiFlow' },
)

export type ContinueWithSettingsUiFlow = Static<typeof ContinueWithSettingsUiFlowSchema>

export const ContinueWithSettingsUiSchema = Type.Object(
  {
    action: Type.Literal('show_settings_ui', {
      description:
        'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
    }),
    flow: ContinueWithSettingsUiFlowSchema,
  },
  {
    ref: 'continueWithSettingsUi',
    description: 'Indicates, that the UI flow could be continued by showing a settings ui',
  },
)

export type ContinueWithSettingsUi = Static<typeof ContinueWithSettingsUiSchema>

export const ContinueWithRecoveryUiFlowSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'The ID of the recovery flow' }),
    url: Type.Optional(
      Type.String({
        description:
          "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
      }),
    ),
  },
  { ref: 'continueWithRecoveryUiFlow' },
)

export type ContinueWithRecoveryUiFlow = Static<typeof ContinueWithRecoveryUiFlowSchema>

export const ContinueWithRecoveryUiSchema = Type.Object(
  {
    action: Type.Literal('show_recovery_ui', {
      description:
        'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
    }),
    flow: ContinueWithRecoveryUiFlowSchema,
  },
  {
    ref: 'continueWithRecoveryUi',
    description: 'Indicates, that the UI flow could be continued by showing a recovery ui',
  },
)

export type ContinueWithRecoveryUi = Static<typeof ContinueWithRecoveryUiSchema>

export const ContinueWithRedirectBrowserToSchema = Type.Object(
  {
    action: Type.Literal('redirect_browser_to', {
      description:
        'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
    }),
    redirect_browser_to: Type.String({ description: 'The URL to redirect the browser to' }),
  },
  {
    ref: 'continueWithRedirectBrowserTo',
    description: 'Indicates, that the UI flow could be continued by showing a recovery ui',
  },
)

export type ContinueWithRedirectBrowserTo = Static<typeof ContinueWithRedirectBrowserToSchema>

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = Type.Object(
  {
    ciphertext: Type.String({
      description: 'The base64-encoded HPKE ciphertext of the sealed pin_secret.',
    }),
    enc: Type.String({
      description:
        'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
    }),
  },
  {
    ref: 'continueWithDeviceAuthnPinEntryUiData',
    description:
      'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
  },
)

export type ContinueWithDeviceAuthnPinEntryUiData = Static<
  typeof ContinueWithDeviceAuthnPinEntryUiDataSchema
>

export const ContinueWithDeviceAuthnPinEntryUiSchema = Type.Object(
  {
    action: Type.Literal('show_pin_entry_ui', {
      description:
        'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
    }),
    data: ContinueWithDeviceAuthnPinEntryUiDataSchema,
  },
  {
    ref: 'continueWithDeviceAuthnPinEntryUi',
    description:
      "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
  },
)

export type ContinueWithDeviceAuthnPinEntryUi = Static<
  typeof ContinueWithDeviceAuthnPinEntryUiSchema
>

export const ContinueWithSchema = Type.Union(
  [
    Type.Intersect([
      ContinueWithVerificationUiSchema,
      Type.Object({ action: Type.Literal('show_verification_ui') }),
    ]),
    Type.Intersect([
      ContinueWithSetOrySessionTokenSchema,
      Type.Object({ action: Type.Literal('set_ory_session_token') }),
    ]),
    Type.Intersect([
      ContinueWithSettingsUiSchema,
      Type.Object({ action: Type.Literal('show_settings_ui') }),
    ]),
    Type.Intersect([
      ContinueWithRecoveryUiSchema,
      Type.Object({ action: Type.Literal('show_recovery_ui') }),
    ]),
    Type.Intersect([
      ContinueWithRedirectBrowserToSchema,
      Type.Object({ action: Type.Literal('redirect_browser_to') }),
    ]),
    Type.Intersect([
      ContinueWithDeviceAuthnPinEntryUiSchema,
      Type.Object({ action: Type.Literal('show_pin_entry_ui') }),
    ]),
  ],
  { ref: 'continueWith' },
)

export type ContinueWith = Static<typeof ContinueWithSchema>

export const CourierMessageStatusSchema = Type.Union(
  [
    Type.Literal('queued'),
    Type.Literal('sent'),
    Type.Literal('processing'),
    Type.Literal('abandoned'),
  ],
  { ref: 'courierMessageStatus', description: "A Message's Status" },
)

export type CourierMessageStatus = Static<typeof CourierMessageStatusSchema>

export const CourierMessageTypeSchema = Type.Union([Type.Literal('email'), Type.Literal('phone')], {
  ref: 'courierMessageType',
  description: 'It can either be `email` or `phone`',
})

export type CourierMessageType = Static<typeof CourierMessageTypeSchema>

export const CreateFedcmFlowResponseSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String()),
    providers: Type.Optional(Type.Array(ProviderSchema)),
  },
  {
    ref: 'createFedcmFlowResponse',
    description: 'Contains a list of all available FedCM providers.',
  },
)

export type CreateFedcmFlowResponse = Static<typeof CreateFedcmFlowResponseSchema>

export const IdentityWithCredentialsOidcConfigProviderSchema = Type.Object(
  {
    organization: Type.Optional(NullUUIDSchema),
    provider: Type.String({
      description:
        'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
    }),
    subject: Type.String({
      description:
        'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
    }),
    use_auto_link: Type.Optional(
      Type.Boolean({
        description:
          'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
      }),
    ),
  },
  {
    ref: 'identityWithCredentialsOidcConfigProvider',
    description: 'Create Identity and Import Social Sign In Credentials Configuration',
  },
)

export type IdentityWithCredentialsOidcConfigProvider = Static<
  typeof IdentityWithCredentialsOidcConfigProviderSchema
>

export const IdentityWithCredentialsOidcConfigSchema = Type.Object(
  {
    providers: Type.Optional(
      Type.Array(IdentityWithCredentialsOidcConfigProviderSchema, {
        description: 'A list of OpenID Connect Providers',
      }),
    ),
  },
  { ref: 'identityWithCredentialsOidcConfig' },
)

export type IdentityWithCredentialsOidcConfig = Static<
  typeof IdentityWithCredentialsOidcConfigSchema
>

export const IdentityWithCredentialsOidcSchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsOidcConfigSchema) },
  {
    ref: 'identityWithCredentialsOidc',
    description: 'Create Identity and Import Social Sign In Credentials',
  },
)

export type IdentityWithCredentialsOidc = Static<typeof IdentityWithCredentialsOidcSchema>

export const IdentityCredentialsWebAuthnAttestationSchema = Type.Object(
  {
    authenticator_data: Type.Optional(Type.Array(Type.Integer())),
    client_dataJSON: Type.Optional(Type.Array(Type.Integer())),
    client_data_hash: Type.Optional(Type.Array(Type.Integer())),
    object: Type.Optional(Type.Array(Type.Integer())),
    public_key_algorithm: Type.Optional(Type.Integer()),
  },
  { ref: 'identityCredentialsWebAuthnAttestation' },
)

export type IdentityCredentialsWebAuthnAttestation = Static<
  typeof IdentityCredentialsWebAuthnAttestationSchema
>

export const IdentityCredentialsWebAuthnAuthenticatorSchema = Type.Object(
  {
    aaguid: Type.Optional(Type.Array(Type.Integer())),
    clone_warning: Type.Optional(Type.Boolean()),
    sign_count: Type.Optional(Type.Integer()),
  },
  { ref: 'identityCredentialsWebAuthnAuthenticator' },
)

export type IdentityCredentialsWebAuthnAuthenticator = Static<
  typeof IdentityCredentialsWebAuthnAuthenticatorSchema
>

export const IdentityCredentialsWebAuthnFlagsSchema = Type.Object(
  {
    backup_eligible: Type.Optional(Type.Boolean()),
    backup_state: Type.Optional(Type.Boolean()),
    user_present: Type.Optional(Type.Boolean()),
    user_verified: Type.Optional(Type.Boolean()),
  },
  { ref: 'identityCredentialsWebAuthnFlags' },
)

export type IdentityCredentialsWebAuthnFlags = Static<typeof IdentityCredentialsWebAuthnFlagsSchema>

export const IdentityCredentialsWebAuthnSchema = Type.Object(
  {
    added_at: Type.Optional(Type.String({ format: 'date-time' })),
    attestation: Type.Optional(IdentityCredentialsWebAuthnAttestationSchema),
    attestation_type: Type.Optional(Type.String()),
    authenticator: Type.Optional(IdentityCredentialsWebAuthnAuthenticatorSchema),
    display_name: Type.Optional(Type.String()),
    flags: Type.Optional(IdentityCredentialsWebAuthnFlagsSchema),
    id: Type.Optional(Type.Array(Type.Integer())),
    is_passwordless: Type.Optional(Type.Boolean()),
    public_key: Type.Optional(Type.Array(Type.Integer())),
    transport: Type.Optional(Type.Array(AuthenticatorTransportSchema)),
  },
  { ref: 'identityCredentialsWebAuthn' },
)

export type IdentityCredentialsWebAuthn = Static<typeof IdentityCredentialsWebAuthnSchema>

export const IdentityCredentialsWebAuthnListSchema = Type.Array(IdentityCredentialsWebAuthnSchema, {
  ref: 'identityCredentialsWebAuthnList',
})

export type IdentityCredentialsWebAuthnList = Static<typeof IdentityCredentialsWebAuthnListSchema>

export const IdentityWithCredentialsPasskeyConfigSchema = Type.Object(
  {
    credentials: Type.Optional(IdentityCredentialsWebAuthnListSchema),
    user_handle: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'UserHandle is the user handle of the webauthn credential.',
      }),
    ),
  },
  {
    ref: 'identityWithCredentialsPasskeyConfig',
    description: 'Create Identity and Import Passkey Credentials Configuration',
  },
)

export type IdentityWithCredentialsPasskeyConfig = Static<
  typeof IdentityWithCredentialsPasskeyConfigSchema
>

export const IdentityWithCredentialsPasskeySchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsPasskeyConfigSchema) },
  {
    ref: 'identityWithCredentialsPasskey',
    description: 'Create Identity and Import Passkey Credentials',
  },
)

export type IdentityWithCredentialsPasskey = Static<typeof IdentityWithCredentialsPasskeySchema>

export const IdentityWithCredentialsPasswordConfigSchema = Type.Object(
  {
    hashed_password: Type.Optional(
      Type.String({
        description:
          'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
      }),
    ),
    password: Type.Optional(
      Type.String({ description: 'The password in plain text if no hash is available.' }),
    ),
    use_password_migration_hook: Type.Optional(
      Type.Boolean({
        description:
          'If set to true, the password will be migrated using the password migration hook.',
      }),
    ),
  },
  {
    ref: 'identityWithCredentialsPasswordConfig',
    description: 'Create Identity and Import Password Credentials Configuration',
  },
)

export type IdentityWithCredentialsPasswordConfig = Static<
  typeof IdentityWithCredentialsPasswordConfigSchema
>

export const IdentityWithCredentialsPasswordSchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsPasswordConfigSchema) },
  {
    ref: 'identityWithCredentialsPassword',
    description: 'Create Identity and Import Password Credentials',
  },
)

export type IdentityWithCredentialsPassword = Static<typeof IdentityWithCredentialsPasswordSchema>

export const IdentityWithCredentialsSamlConfigProviderSchema = Type.Object(
  {
    organization: Type.Optional(NullUUIDSchema),
    provider: Type.String({ description: 'The SAML provider to link the subject to.' }),
    subject: Type.String({
      description:
        'The unique subject of the SAML connection. This value must be immutable at the source.',
    }),
  },
  {
    ref: 'identityWithCredentialsSamlConfigProvider',
    description: 'Payload of specific SAML provider',
  },
)

export type IdentityWithCredentialsSamlConfigProvider = Static<
  typeof IdentityWithCredentialsSamlConfigProviderSchema
>

export const IdentityWithCredentialsSamlConfigSchema = Type.Object(
  {
    providers: Type.Optional(
      Type.Array(IdentityWithCredentialsSamlConfigProviderSchema, {
        description: 'A list of SAML Providers',
      }),
    ),
  },
  { ref: 'identityWithCredentialsSamlConfig', description: 'Payload of SAML providers' },
)

export type IdentityWithCredentialsSamlConfig = Static<
  typeof IdentityWithCredentialsSamlConfigSchema
>

export const IdentityWithCredentialsSamlSchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsSamlConfigSchema) },
  { ref: 'identityWithCredentialsSaml', description: 'Payload to import SAML credentials' },
)

export type IdentityWithCredentialsSaml = Static<typeof IdentityWithCredentialsSamlSchema>

export const IdentityWithCredentialsTotpConfigSchema = Type.Object(
  {
    totp_url: Type.Optional(
      Type.String({
        description:
          'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
      }),
    ),
  },
  {
    ref: 'identityWithCredentialsTotpConfig',
    description: 'Create Identity and Import TOTP 2FA Credentials Configuration',
  },
)

export type IdentityWithCredentialsTotpConfig = Static<
  typeof IdentityWithCredentialsTotpConfigSchema
>

export const IdentityWithCredentialsTotpSchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsTotpConfigSchema) },
  {
    ref: 'identityWithCredentialsTotp',
    description: 'Create Identity and Import TOTP 2FA Credentials',
  },
)

export type IdentityWithCredentialsTotp = Static<typeof IdentityWithCredentialsTotpSchema>

export const IdentityWithCredentialsWebAuthnConfigSchema = Type.Object(
  {
    credentials: Type.Optional(IdentityCredentialsWebAuthnListSchema),
    user_handle: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'UserHandle is the user handle of the webauthn credential.',
      }),
    ),
  },
  {
    ref: 'identityWithCredentialsWebAuthnConfig',
    description: 'Create Identity and Import WebAuthn Credentials Configuration',
  },
)

export type IdentityWithCredentialsWebAuthnConfig = Static<
  typeof IdentityWithCredentialsWebAuthnConfigSchema
>

export const IdentityWithCredentialsWebAuthnSchema = Type.Object(
  { config: Type.Optional(IdentityWithCredentialsWebAuthnConfigSchema) },
  {
    ref: 'identityWithCredentialsWebAuthn',
    description: 'Create Identity and Import WebAuthn Credentials',
  },
)

export type IdentityWithCredentialsWebAuthn = Static<typeof IdentityWithCredentialsWebAuthnSchema>

export const IdentityWithCredentialsSchema = Type.Object(
  {
    lookup_secret: Type.Optional(AdminIdentityImportCredentialsLookupSecretSchema),
    oidc: Type.Optional(IdentityWithCredentialsOidcSchema),
    passkey: Type.Optional(IdentityWithCredentialsPasskeySchema),
    password: Type.Optional(IdentityWithCredentialsPasswordSchema),
    saml: Type.Optional(IdentityWithCredentialsSamlSchema),
    totp: Type.Optional(IdentityWithCredentialsTotpSchema),
    webauthn: Type.Optional(IdentityWithCredentialsWebAuthnSchema),
  },
  { ref: 'identityWithCredentials', description: 'Create Identity and Import Credentials' },
)

export type IdentityWithCredentials = Static<typeof IdentityWithCredentialsSchema>

export const RecoveryIdentityAddressSchema = Type.Object(
  {
    break_glass_for_organization: Type.Optional(NullUUIDSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    value: Type.String(),
    via: Type.String(),
  },
  { ref: 'recoveryIdentityAddress' },
)

export type RecoveryIdentityAddress = Static<typeof RecoveryIdentityAddressSchema>

export const IdentityVerifiableAddressStatusSchema = Type.String({
  ref: 'identityVerifiableAddressStatus',
  description:
    'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
})

export type IdentityVerifiableAddressStatus = Static<typeof IdentityVerifiableAddressStatusSchema>

export const VerifiableIdentityAddressSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this entry was created',
        examples: ['2014-01-01T23:28:56.782Z'],
      }),
    ),
    id: Type.Optional(Type.String({ format: 'uuid', description: 'The ID' })),
    status: IdentityVerifiableAddressStatusSchema,
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When this entry was last updated',
        examples: ['2014-01-01T23:28:56.782Z'],
      }),
    ),
    value: Type.String({ description: 'The address value\n\nexample foo@user.com' }),
    verified: Type.Boolean({
      description: 'Indicates if the address has already been verified',
      examples: [true],
    }),
    verified_at: Type.Optional(NullTime2Schema),
    via: Type.Union([Type.Literal('email'), Type.Literal('sms')], {
      description: 'The delivery method',
      examples: ['email'],
    }),
  },
  {
    ref: 'verifiableIdentityAddress',
    description: "VerifiableAddress is an identity's verifiable address",
  },
)

export type VerifiableIdentityAddress = Static<typeof VerifiableIdentityAddressSchema>

export const CreateIdentityBodySchema = Type.Object(
  {
    credentials: Type.Optional(IdentityWithCredentialsSchema),
    external_id: Type.Optional(
      Type.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    metadata_admin: Type.Optional(
      Type.Any({
        description:
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
      }),
    ),
    metadata_public: Type.Optional(
      Type.Any({
        description:
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
      }),
    ),
    organization_id: Type.Optional(NullUUIDSchema),
    recovery_addresses: Type.Optional(
      Type.Array(RecoveryIdentityAddressSchema, {
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('eu-central'),
          Type.Literal('asia-northeast'),
          Type.Literal('us-east'),
          Type.Literal('us-west'),
          Type.Literal('eu'),
          Type.Literal('asia'),
          Type.Literal('us'),
          Type.Literal('global'),
        ],
        {
          description:
            'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        },
      ),
    ),
    schema_id: Type.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
    }),
    state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
      }),
    ),
    traits: Type.Object(
      {},
      {
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
      },
    ),
    verifiable_addresses: Type.Optional(
      Type.Array(VerifiableIdentityAddressSchema, {
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      }),
    ),
  },
  { ref: 'createIdentityBody', description: 'Create Identity Body' },
)

export type CreateIdentityBody = Static<typeof CreateIdentityBodySchema>

export const SelfServiceFlowTypeSchema = Type.String({
  ref: 'selfServiceFlowType',
  description: 'The flow type can either be `api` or `browser`.',
})

export type SelfServiceFlowType = Static<typeof SelfServiceFlowTypeSchema>

export const CreateRecoveryCodeForIdentityBodySchema = Type.Object(
  {
    expires_in: Type.Optional(
      Type.String({
        pattern: '^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$',
        description:
          'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      }),
    ),
    flow_type: Type.Optional(SelfServiceFlowTypeSchema),
    identity_id: Type.String({
      format: 'uuid',
      description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
    }),
  },
  {
    ref: 'createRecoveryCodeForIdentityBody',
    description: 'Create Recovery Code for Identity Request Body',
  },
)

export type CreateRecoveryCodeForIdentityBody = Static<
  typeof CreateRecoveryCodeForIdentityBodySchema
>

export const CreateRecoveryLinkForIdentityBodySchema = Type.Object(
  {
    expires_in: Type.Optional(
      Type.String({
        pattern: '^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$',
        description:
          'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      }),
    ),
    identity_id: Type.String({
      format: 'uuid',
      description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
    }),
  },
  {
    ref: 'createRecoveryLinkForIdentityBody',
    description: 'Create Recovery Link for Identity Request Body',
  },
)

export type CreateRecoveryLinkForIdentityBody = Static<
  typeof CreateRecoveryLinkForIdentityBodySchema
>

export const CreateTestLoginFlowBodySchema = Type.Object(
  {
    provider_id: Type.String({
      maxLength: 255,
      description:
        'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
    }),
  },
  { ref: 'createTestLoginFlowBody' },
)

export type CreateTestLoginFlowBody = Static<typeof CreateTestLoginFlowBodySchema>

export const DeleteMySessionsCountSchema = Type.Object(
  {
    count: Type.Optional(
      Type.Integer({ description: 'The number of sessions that were revoked.' }),
    ),
  },
  { ref: 'deleteMySessionsCount', description: 'Deleted Session Count' },
)

export type DeleteMySessionsCount = Static<typeof DeleteMySessionsCountSchema>

export const GenericErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer({ description: 'The status code', examples: [404] })),
    debug: Type.Optional(
      Type.String({
        description:
          'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
        examples: ['SQL field "foo" is not a bool.'],
      }),
    ),
    details: Type.Optional(
      Type.Object({}, { additionalProperties: false, description: 'Further error details' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'The error ID\n\nUseful when trying to identify various errors in application logic.',
      }),
    ),
    message: Type.String({
      description: "Error message\n\nThe error's message.",
      examples: ['The resource could not be found'],
    }),
    reason: Type.Optional(
      Type.String({
        description: 'A human-readable reason for the error',
        examples: ['User with ID 1234 does not exist.'],
      }),
    ),
    request: Type.Optional(
      Type.String({
        description:
          'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
        examples: ['d7ef54b1-ec15-46e6-bccb-524b82c035e6'],
      }),
    ),
    status: Type.Optional(
      Type.String({ description: 'The status description', examples: ['Not Found'] }),
    ),
  },
  { ref: 'genericError' },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = Type.Object(
  {
    error: Type.Optional(GenericErrorSchema),
    redirect_browser_to: Type.Optional(
      Type.String({ description: 'Points to where to redirect the user to next.' }),
    ),
  },
  { ref: 'errorAuthenticatorAssuranceLevelNotSatisfied' },
)

export type ErrorAuthenticatorAssuranceLevelNotSatisfied = Static<
  typeof ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema
>

export const ErrorGenericSchema = Type.Object(
  { error: GenericErrorSchema },
  { ref: 'errorGeneric', description: 'The standard Ory JSON API error format.' },
)

export type ErrorGeneric = Static<typeof ErrorGenericSchema>

export const ErrorBrowserLocationChangeRequiredSchema = Type.Object(
  {
    error: Type.Optional(ErrorGenericSchema),
    redirect_browser_to: Type.Optional(
      Type.String({ description: 'Points to where to redirect the user to next.' }),
    ),
  },
  { ref: 'errorBrowserLocationChangeRequired' },
)

export type ErrorBrowserLocationChangeRequired = Static<
  typeof ErrorBrowserLocationChangeRequiredSchema
>

export const ErrorFlowReplacedSchema = Type.Object(
  {
    error: Type.Optional(GenericErrorSchema),
    use_flow_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      }),
    ),
  },
  {
    ref: 'errorFlowReplaced',
    description: 'Is sent when a flow is replaced by a different flow of the same class',
  },
)

export type ErrorFlowReplaced = Static<typeof ErrorFlowReplacedSchema>

export const FlowErrorSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    error: Type.Optional(Type.Object({})),
    id: Type.String({ format: 'uuid', description: 'ID of the error container.' }),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
  },
  { ref: 'flowError' },
)

export type FlowError = Static<typeof FlowErrorSchema>

export const HealthNotReadyStatusSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { ref: 'healthNotReadyStatus' },
)

export type HealthNotReadyStatus = Static<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Status always contains "ok".' })) },
  { ref: 'healthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const IdentityCredentialsSchema = Type.Object(
  {
    config: Type.Optional(JSONRawMessageSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    identifiers: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identifiers represent a list of unique identifiers this credential type matches.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('password'),
          Type.Literal('oidc'),
          Type.Literal('totp'),
          Type.Literal('lookup_secret'),
          Type.Literal('webauthn'),
          Type.Literal('code'),
          Type.Literal('passkey'),
          Type.Literal('profile'),
          Type.Literal('saml'),
          Type.Literal('deviceauthn'),
          Type.Literal('identifier_first'),
          Type.Literal('link_recovery'),
          Type.Literal('code_recovery'),
        ],
        {
          description:
            'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({
        description:
          'Version refers to the version of the credential. Useful when changing the config schema.',
      }),
    ),
  },
  { ref: 'identityCredentials', description: 'Credentials represents a specific credential type' },
)

export type IdentityCredentials = Static<typeof IdentityCredentialsSchema>

export const NullJsonRawMessageSchema = Type.Union([
  Type.Any({
    ref: 'nullJsonRawMessage',
    description:
      'NullJSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger and is NULLable-',
  }),
  Type.Null(),
])

export type NullJsonRawMessage = Static<typeof NullJsonRawMessageSchema>

export const IdentityTraitsSchema = Type.Any({
  ref: 'identityTraits',
  description:
    "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
})

export type IdentityTraits = Static<typeof IdentityTraitsSchema>

export const IdentitySchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    credentials: Type.Optional(
      Type.Record(Type.String(), IdentityCredentialsSchema, {
        description:
          'Credentials represents all credentials that can be used for authenticating this identity.',
      }),
    ),
    external_id: Type.Optional(
      Type.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      description:
        "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
    }),
    metadata_admin: Type.Optional(NullJsonRawMessageSchema),
    metadata_public: Type.Optional(NullJsonRawMessageSchema),
    organization_id: Type.Optional(NullUUIDSchema),
    recovery_addresses: Type.Optional(
      Type.Array(RecoveryIdentityAddressSchema, {
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('eu-central'),
          Type.Literal('asia-northeast'),
          Type.Literal('us-east'),
          Type.Literal('us-west'),
          Type.Literal('eu'),
          Type.Literal('asia'),
          Type.Literal('us'),
          Type.Literal('global'),
        ],
        {
          description:
            'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        },
      ),
    ),
    schema_id: Type.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
    }),
    schema_url: Type.String({
      description:
        "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
    }),
    state: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description:
          "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
      }),
    ),
    state_changed_at: Type.Optional(NullTime2Schema),
    traits: IdentityTraitsSchema,
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    verifiable_addresses: Type.Optional(
      Type.Array(VerifiableIdentityAddressSchema, {
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.',
      }),
    ),
  },
  {
    ref: 'identity',
    description:
      'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
  },
)

export type Identity = Static<typeof IdentitySchema>

export const IdentityCredentialsCodeAddressSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'The address for this code' })),
    channel: Type.Optional(CodeChannelSchema),
  },
  { ref: 'identityCredentialsCodeAddress' },
)

export type IdentityCredentialsCodeAddress = Static<typeof IdentityCredentialsCodeAddressSchema>

export const IdentityCredentialsCodeSchema = Type.Object(
  { addresses: Type.Optional(Type.Array(IdentityCredentialsCodeAddressSchema)) },
  {
    ref: 'identityCredentialsCode',
    description: 'CredentialsCode represents a one time login/registration code',
  },
)

export type IdentityCredentialsCode = Static<typeof IdentityCredentialsCodeSchema>

export const IdentityCredentialsOidcProviderSchema = Type.Object(
  {
    initial_access_token: Type.Optional(Type.String()),
    initial_id_token: Type.Optional(Type.String()),
    initial_refresh_token: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    provider: Type.Optional(Type.String()),
    subject: Type.Optional(Type.String()),
    use_auto_link: Type.Optional(Type.Boolean()),
  },
  { ref: 'identityCredentialsOidcProvider' },
)

export type IdentityCredentialsOidcProvider = Static<typeof IdentityCredentialsOidcProviderSchema>

export const IdentityCredentialsOidcSchema = Type.Object(
  { providers: Type.Optional(Type.Array(IdentityCredentialsOidcProviderSchema)) },
  { ref: 'identityCredentialsOidc' },
)

export type IdentityCredentialsOidc = Static<typeof IdentityCredentialsOidcSchema>

export const IdentityCredentialsPasswordSchema = Type.Object(
  {
    hashed_password: Type.Optional(
      Type.String({ description: 'HashedPassword is a hash-representation of the password.' }),
    ),
    use_password_migration_hook: Type.Optional(
      Type.Boolean({
        description:
          'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
      }),
    ),
  },
  { ref: 'identityCredentialsPassword' },
)

export type IdentityCredentialsPassword = Static<typeof IdentityCredentialsPasswordSchema>

export const IdentityPatchSchema = Type.Object(
  {
    create: Type.Optional(CreateIdentityBodySchema),
    patch_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
      }),
    ),
  },
  { ref: 'identityPatch', description: 'Payload for patching an identity' },
)

export type IdentityPatch = Static<typeof IdentityPatchSchema>

export const IdentitySchemaSchema = Type.Object(
  {},
  { ref: 'identitySchema', description: 'Raw JSON Schema' },
)

export type IdentitySchema = Static<typeof IdentitySchemaSchema>

export const IdentitySchemaContainerSchema = Type.Object(
  {
    id: Type.String({ description: 'The ID of the Identity JSON Schema' }),
    schema: Type.Object({}, { description: 'The actual Identity JSON Schema' }),
  },
  { ref: 'identitySchemaContainer', description: 'An Identity JSON Schema Container' },
)

export type IdentitySchemaContainer = Static<typeof IdentitySchemaContainerSchema>

export const IdentitySchemasSchema = Type.Array(IdentitySchemaContainerSchema, {
  ref: 'identitySchemas',
  description: 'List of Identity JSON Schemas',
})

export type IdentitySchemas = Static<typeof IdentitySchemasSchema>

export const JsonPatchSchema = Type.Object(
  {
    from: Type.Optional(
      Type.String({
        description:
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['/name'],
      }),
    ),
    op: Type.String({
      description:
        'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
      examples: ['replace'],
    }),
    path: Type.String({
      description:
        'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      examples: ['/name'],
    }),
    value: Type.Optional(
      Type.Any({
        description:
          'The value to be used within the operations.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
        examples: ['foobar'],
      }),
    ),
  },
  { ref: 'jsonPatch', description: 'A JSONPatch document as defined by RFC 6902' },
)

export type JsonPatch = Static<typeof JsonPatchSchema>

export const JsonPatchDocumentSchema = Type.Array(JsonPatchSchema, {
  ref: 'jsonPatchDocument',
  description: 'A JSONPatchDocument request',
})

export type JsonPatchDocument = Static<typeof JsonPatchDocumentSchema>

export const LoginFlowTestStepErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Human-readable message describing the failure.' }),
    ),
    reason: Type.Optional(
      Type.String({
        description:
          'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
      }),
    ),
    step: Type.Optional(
      Type.String({
        description:
          'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
      }),
    ),
  },
  {
    ref: 'loginFlowTestStepError',
    description:
      'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
  },
)

export type LoginFlowTestStepError = Static<typeof LoginFlowTestStepErrorSchema>

export const LoginFlowTestSchemaValidationErrorSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ description: 'Human-readable description of the validation failure.' }),
    ),
    path: Type.Optional(
      Type.String({ description: 'JSON pointer to the field that failed validation.' }),
    ),
  },
  {
    ref: 'loginFlowTestSchemaValidationError',
    description:
      'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
  },
)

export type LoginFlowTestSchemaValidationError = Static<
  typeof LoginFlowTestSchemaValidationErrorSchema
>

export const LoginFlowTestDebugPayloadSchema = Type.Object(
  {
    error: Type.Optional(LoginFlowTestStepErrorSchema),
    id_token_claims: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Claims extracted from the ID token.',
      }),
    ),
    jsonnet_input: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Input JSON that was fed into the Jsonnet mapper.',
      }),
    ),
    jsonnet_mapper_url: Type.Optional(
      Type.String({ description: 'URL of the Jsonnet mapper that was executed on the claims.' }),
    ),
    jsonnet_output: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: 'Output JSON returned by the Jsonnet mapper.',
      }),
    ),
    jsonnet_stderr: Type.Optional(
      Type.String({ description: 'Anything the Jsonnet mapper wrote to standard error.' }),
    ),
    schema_validation_errors: Type.Optional(
      Type.Array(LoginFlowTestSchemaValidationErrorSchema, {
        description: 'Identity-schema validation errors produced from the mapped traits.',
      }),
    ),
    userinfo: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description: "Claims returned from the provider's userinfo endpoint, if any.",
      }),
    ),
  },
  {
    ref: 'loginFlowTestDebugPayload',
    description:
      'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
  },
)

export type LoginFlowTestDebugPayload = Static<typeof LoginFlowTestDebugPayloadSchema>

export const LoginFlowTestContextSchema = Type.Object(
  {
    debug_payload: Type.Optional(LoginFlowTestDebugPayloadSchema),
    provider_id: Type.String({
      description: 'The ID of the OIDC provider this test flow targets.',
    }),
  },
  {
    ref: 'loginFlowTestContext',
    description:
      "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
  },
)

export type LoginFlowTestContext = Static<typeof LoginFlowTestContextSchema>

export const UiTextSchema = Type.Object(
  {
    context: Type.Optional(
      Type.Object({}, { description: "The message's context. Useful when customizing messages." }),
    ),
    id: IDSchema,
    text: Type.String({ description: 'The message text. Written in american english.' }),
    type: Type.Union([Type.Literal('info'), Type.Literal('error'), Type.Literal('success')], {
      description: 'The message type.\ninfo Info\nerror Error\nsuccess Success',
    }),
  },
  { ref: 'uiText' },
)

export type UiText = Static<typeof UiTextSchema>

export const UiTextsSchema = Type.Array(UiTextSchema, { ref: 'uiTexts' })

export type UiTexts = Static<typeof UiTextsSchema>

export const UiNodeInputAttributesOptionSchema = Type.Object(
  {
    value: Type.Any({
      description:
        'The value that will be submitted when this option is picked.\nIt is serialized verbatim from the JSON schema `enum` entry, so it is\nalways a scalar JSON value (string, number, or boolean).',
    }),
  },
  {
    ref: 'uiNodeInputAttributesOption',
    description:
      'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
  },
)

export type UiNodeInputAttributesOption = Static<typeof UiNodeInputAttributesOptionSchema>

export const UiNodeInputAttributesSchema = Type.Object(
  {
    autocomplete: Type.Optional(
      Type.Union(
        [
          Type.Literal('email'),
          Type.Literal('tel'),
          Type.Literal('url'),
          Type.Literal('current-password'),
          Type.Literal('new-password'),
          Type.Literal('one-time-code'),
          Type.Literal('username'),
          Type.Literal('username webauthn'),
        ],
        {
          description:
            'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
        },
      ),
    ),
    disabled: Type.Boolean({ description: "Sets the input's disabled field to true or false." }),
    label: Type.Optional(UiTextSchema),
    maxlength: Type.Optional(
      Type.Integer({ description: "MaxLength may contain the input's maximum length." }),
    ),
    name: Type.String({ description: "The input's element name." }),
    node_type: Type.Literal('input', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    onclick: Type.Optional(
      Type.String({
        description:
          'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
      }),
    ),
    onclickTrigger: Type.Optional(
      Type.Union(
        [
          Type.Literal('oryWebAuthnRegistration'),
          Type.Literal('oryWebAuthnLogin'),
          Type.Literal('oryPasskeyLogin'),
          Type.Literal('oryPasskeyLoginAutocompleteInit'),
          Type.Literal('oryPasskeyRegistration'),
          Type.Literal('oryPasskeySettingsRegistration'),
        ],
        {
          description:
            'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
        },
      ),
    ),
    onload: Type.Optional(
      Type.String({
        description:
          'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
      }),
    ),
    onloadTrigger: Type.Optional(
      Type.Union(
        [
          Type.Literal('oryWebAuthnRegistration'),
          Type.Literal('oryWebAuthnLogin'),
          Type.Literal('oryPasskeyLogin'),
          Type.Literal('oryPasskeyLoginAutocompleteInit'),
          Type.Literal('oryPasskeyRegistration'),
          Type.Literal('oryPasskeySettingsRegistration'),
        ],
        {
          description:
            'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
        },
      ),
    ),
    options: Type.Optional(
      Type.Array(UiNodeInputAttributesOptionSchema, {
        description:
          'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
      }),
    ),
    pattern: Type.Optional(Type.String({ description: "The input's pattern." })),
    required: Type.Optional(Type.Boolean({ description: 'Mark this input field as required.' })),
    type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('password'),
        Type.Literal('number'),
        Type.Literal('checkbox'),
        Type.Literal('hidden'),
        Type.Literal('email'),
        Type.Literal('tel'),
        Type.Literal('submit'),
        Type.Literal('button'),
        Type.Literal('datetime-local'),
        Type.Literal('date'),
        Type.Literal('url'),
      ],
      {
        description:
          "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
      },
    ),
    value: Type.Optional(
      Type.Union([Type.Any({ description: "The input's value." }), Type.Null()]),
    ),
  },
  {
    ref: 'uiNodeInputAttributes',
    description: 'InputAttributes represents the attributes of an input node',
  },
)

export type UiNodeInputAttributes = Static<typeof UiNodeInputAttributesSchema>

export const UiNodeTextAttributesSchema = Type.Object(
  {
    id: Type.String({ description: 'A unique identifier' }),
    node_type: Type.Literal('text', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    text: UiTextSchema,
  },
  { ref: 'uiNodeTextAttributes' },
)

export type UiNodeTextAttributes = Static<typeof UiNodeTextAttributesSchema>

export const UiNodeImageAttributesSchema = Type.Object(
  {
    height: Type.Integer({ description: 'Height of the image' }),
    id: Type.String({ description: 'A unique identifier' }),
    node_type: Type.Literal('img', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    src: Type.String({ description: "The image's source URL.\n\nformat: uri" }),
    width: Type.Integer({ description: 'Width of the image' }),
  },
  { ref: 'uiNodeImageAttributes' },
)

export type UiNodeImageAttributes = Static<typeof UiNodeImageAttributesSchema>

export const UiNodeAnchorAttributesSchema = Type.Object(
  {
    href: Type.String({ description: "The link's href (destination) URL.\n\nformat: uri" }),
    id: Type.String({ description: 'A unique identifier' }),
    node_type: Type.Literal('a', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    title: UiTextSchema,
  },
  { ref: 'uiNodeAnchorAttributes' },
)

export type UiNodeAnchorAttributes = Static<typeof UiNodeAnchorAttributesSchema>

export const UiNodeScriptAttributesSchema = Type.Object(
  {
    async: Type.Boolean({ description: 'The script async type' }),
    crossorigin: Type.String({ description: 'The script cross origin policy' }),
    id: Type.String({ description: 'A unique identifier' }),
    integrity: Type.String({ description: "The script's integrity hash" }),
    node_type: Type.Literal('script', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    nonce: Type.String({
      description:
        'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
    }),
    referrerpolicy: Type.String({ description: 'The script referrer policy' }),
    src: Type.String({ description: 'The script source' }),
    type: Type.String({ description: 'The script MIME type' }),
  },
  { ref: 'uiNodeScriptAttributes' },
)

export type UiNodeScriptAttributes = Static<typeof UiNodeScriptAttributesSchema>

export const UiNodeDivisionAttributesSchema = Type.Object(
  {
    class: Type.Optional(
      Type.String({ description: 'A classname that should be rendered into the DOM.' }),
    ),
    data: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description:
          'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
      }),
    ),
    id: Type.String({ description: 'A unique identifier' }),
    node_type: Type.Literal('div', {
      description:
        'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  },
  {
    ref: 'uiNodeDivisionAttributes',
    description:
      'Division sections are used for interactive widgets that require a hook in the DOM / view.',
  },
)

export type UiNodeDivisionAttributes = Static<typeof UiNodeDivisionAttributesSchema>

export const UiNodeAttributesSchema = Type.Union(
  [
    Type.Intersect([
      UiNodeInputAttributesSchema,
      Type.Object({ node_type: Type.Literal('input') }),
    ]),
    Type.Intersect([UiNodeTextAttributesSchema, Type.Object({ node_type: Type.Literal('text') })]),
    Type.Intersect([UiNodeImageAttributesSchema, Type.Object({ node_type: Type.Literal('img') })]),
    Type.Intersect([UiNodeAnchorAttributesSchema, Type.Object({ node_type: Type.Literal('a') })]),
    Type.Intersect([
      UiNodeScriptAttributesSchema,
      Type.Object({ node_type: Type.Literal('script') }),
    ]),
    Type.Intersect([
      UiNodeDivisionAttributesSchema,
      Type.Object({ node_type: Type.Literal('div') }),
    ]),
  ],
  { ref: 'uiNodeAttributes' },
)

export type UiNodeAttributes = Static<typeof UiNodeAttributesSchema>

export const UiNodeMetaSchema = Type.Object(
  { label: Type.Optional(UiTextSchema) },
  {
    ref: 'uiNodeMeta',
    description:
      'This might include a label and other information that can optionally\nbe used to render UIs.',
  },
)

export type UiNodeMeta = Static<typeof UiNodeMetaSchema>

export const UiNodeSchema = Type.Object(
  {
    attributes: UiNodeAttributesSchema,
    group: Type.Union(
      [
        Type.Literal('default'),
        Type.Literal('password'),
        Type.Literal('oidc'),
        Type.Literal('profile'),
        Type.Literal('link'),
        Type.Literal('code'),
        Type.Literal('totp'),
        Type.Literal('lookup_secret'),
        Type.Literal('webauthn'),
        Type.Literal('passkey'),
        Type.Literal('identifier_first'),
        Type.Literal('captcha'),
        Type.Literal('saml'),
        Type.Literal('deviceauthn'),
      ],
      {
        description:
          'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
      },
    ),
    messages: UiTextsSchema,
    meta: UiNodeMetaSchema,
    type: Type.Union(
      [
        Type.Literal('text'),
        Type.Literal('input'),
        Type.Literal('img'),
        Type.Literal('a'),
        Type.Literal('script'),
        Type.Literal('div'),
      ],
      {
        description:
          "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
      },
    ),
  },
  {
    ref: 'uiNode',
    description:
      'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
  },
)

export type UiNode = Static<typeof UiNodeSchema>

export const UiNodesSchema = Type.Array(UiNodeSchema, { ref: 'uiNodes' })

export type UiNodes = Static<typeof UiNodesSchema>

export const UiContainerSchema = Type.Object(
  {
    action: Type.String({
      description:
        'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
    }),
    messages: Type.Optional(UiTextsSchema),
    method: Type.String({ description: 'Method is the form method (e.g. POST)' }),
    nodes: UiNodesSchema,
  },
  {
    ref: 'uiContainer',
    description:
      'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
  },
)

export type UiContainer = Static<typeof UiContainerSchema>

export const LoginFlowSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union(
        [
          Type.Literal('password'),
          Type.Literal('oidc'),
          Type.Literal('totp'),
          Type.Literal('lookup_secret'),
          Type.Literal('webauthn'),
          Type.Literal('code'),
          Type.Literal('passkey'),
          Type.Literal('profile'),
          Type.Literal('saml'),
          Type.Literal('deviceauthn'),
          Type.Literal('identifier_first'),
          Type.Literal('link_recovery'),
          Type.Literal('code_recovery'),
        ],
        {
          description:
            'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        },
      ),
    ),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
    }),
    id: Type.String({
      format: 'uuid',
      description:
        "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
    }),
    identity_schema: Type.Optional(
      Type.String({
        description:
          'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
      }),
    ),
    issued_at: Type.String({
      format: 'date-time',
      description: 'IssuedAt is the time (UTC) when the flow started.',
    }),
    oauth2_login_challenge: Type.Optional(
      Type.String({
        description:
          'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
      }),
    ),
    oauth2_login_request: Type.Optional(OAuth2LoginRequestSchema),
    organization_id: Type.Optional(NullUUIDSchema),
    refresh: Type.Optional(
      Type.Boolean({
        description: 'Refresh stores whether this login flow should enforce re-authentication.',
      }),
    ),
    request_url: Type.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    requested_aal: Type.Optional(AuthenticatorAssuranceLevelSchema),
    return_to: Type.Optional(
      Type.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    session_token_exchange_code: Type.Optional(
      Type.String({
        description:
          'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
      }),
    ),
    state: Type.Any({
      description:
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method to sign in with\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the login challenge was passed.',
    }),
    test_context: Type.Optional(LoginFlowTestContextSchema),
    transient_payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'TransientPayload is used to pass data from the login to hooks and email templates',
        },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
      }),
    ),
  },
  {
    ref: 'loginFlow',
    description:
      'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
  },
)

export type LoginFlow = Static<typeof LoginFlowSchema>

export const LoginFlowStateSchema = Type.Union(
  [Type.Literal('choose_method'), Type.Literal('sent_email'), Type.Literal('passed_challenge')],
  {
    ref: 'loginFlowState',
    description:
      'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
  },
)

export type LoginFlowState = Static<typeof LoginFlowStateSchema>

export const LogoutFlowSchema = Type.Object(
  {
    logout_token: Type.String({
      description: 'LogoutToken can be used to perform logout using AJAX.',
    }),
    logout_url: Type.String({
      description: 'LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri',
    }),
  },
  { ref: 'logoutFlow', description: 'Logout Flow' },
)

export type LogoutFlow = Static<typeof LogoutFlowSchema>

export const ManageSessionsBodySchema = Type.Object(
  {
    action: Type.Union([Type.Literal('disable'), Type.Literal('delete')], {
      description:
        'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
    }),
    identities: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
      }),
    ),
    sessions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
      }),
    ),
  },
  {
    ref: 'manageSessionsBody',
    description:
      'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
  },
)

export type ManageSessionsBody = Static<typeof ManageSessionsBodySchema>

export const ManageSessionsResponseSchema = Type.Object(
  {
    more: Type.Optional(
      Type.Boolean({
        description:
          'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
      }),
    ),
    processed: Type.Optional(
      Type.Integer({
        description:
          'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
      }),
    ),
  },
  {
    ref: 'manageSessionsResponse',
    description:
      'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
  },
)

export type ManageSessionsResponse = Static<typeof ManageSessionsResponseSchema>

export const MessageDispatchSchema = Type.Object(
  {
    created_at: Type.String({
      format: 'date-time',
      description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
    }),
    error: Type.Optional(JSONRawMessageSchema),
    id: Type.String({ format: 'uuid', description: 'The ID of this message dispatch' }),
    message_id: Type.String({
      format: 'uuid',
      description: 'The ID of the message being dispatched',
    }),
    status: Type.Union([Type.Literal('failed'), Type.Literal('success')], {
      description:
        'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
    }),
    updated_at: Type.String({
      format: 'date-time',
      description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
    }),
  },
  {
    ref: 'messageDispatch',
    description:
      'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
  },
)

export type MessageDispatch = Static<typeof MessageDispatchSchema>

export const MessageSchema = Type.Object(
  {
    body: Type.String(),
    channel: Type.Optional(Type.String()),
    created_at: Type.String({
      format: 'date-time',
      description: 'CreatedAt is a helper struct field for gobuffalo.pop.',
    }),
    dispatches: Type.Optional(
      Type.Array(MessageDispatchSchema, {
        description:
          'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
      }),
    ),
    id: Type.String({ format: 'uuid' }),
    recipient: Type.String(),
    send_count: Type.Integer(),
    status: CourierMessageStatusSchema,
    subject: Type.String(),
    template_type: Type.Union(
      [
        Type.Literal('recovery_invalid'),
        Type.Literal('recovery_valid'),
        Type.Literal('recovery_code_invalid'),
        Type.Literal('recovery_code_valid'),
        Type.Literal('verification_invalid'),
        Type.Literal('verification_valid'),
        Type.Literal('verification_code_invalid'),
        Type.Literal('verification_code_valid'),
        Type.Literal('stub'),
        Type.Literal('login_code_valid'),
        Type.Literal('registration_code_valid'),
        Type.Literal('verifiable_address_changed'),
        Type.Literal('authenticator_key_added'),
      ],
      {
        description:
          '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
      },
    ),
    type: CourierMessageTypeSchema,
    updated_at: Type.String({
      format: 'date-time',
      description: 'UpdatedAt is a helper struct field for gobuffalo.pop.',
    }),
  },
  { ref: 'message' },
)

export type Message = Static<typeof MessageSchema>

export const NeedsPrivilegedSessionErrorSchema = Type.Object(
  {
    error: Type.Optional(GenericErrorSchema),
    redirect_browser_to: Type.String({
      description: 'Points to where to redirect the user to next.',
    }),
  },
  { ref: 'needsPrivilegedSessionError' },
)

export type NeedsPrivilegedSessionError = Static<typeof NeedsPrivilegedSessionErrorSchema>

export const NullInt64Schema = Type.Union([Type.Integer({ ref: 'nullInt64' }), Type.Null()])

export type NullInt64 = Static<typeof NullInt64Schema>

export const PatchIdentitiesBodySchema = Type.Object(
  {
    identities: Type.Optional(
      Type.Array(IdentityPatchSchema, {
        description: 'Identities holds the list of patches to apply\n\nrequired',
      }),
    ),
  },
  { ref: 'patchIdentitiesBody', description: 'Patch Identities Body' },
)

export type PatchIdentitiesBody = Static<typeof PatchIdentitiesBodySchema>

export const PerformNativeLogoutBodySchema = Type.Object(
  {
    session_token: Type.String({
      description: 'The Session Token\n\nInvalidate this session token.',
    }),
  },
  { ref: 'performNativeLogoutBody', description: 'Perform Native Logout Request Body' },
)

export type PerformNativeLogoutBody = Static<typeof PerformNativeLogoutBodySchema>

export const RecoveryCodeForIdentitySchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
      }),
    ),
    recovery_code: Type.String({
      description: 'RecoveryCode is the code that can be used to recover the account',
    }),
    recovery_link: Type.String({
      description:
        'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
    }),
  },
  {
    ref: 'recoveryCodeForIdentity',
    description: 'Used when an administrator creates a recovery code for an identity.',
  },
)

export type RecoveryCodeForIdentity = Static<typeof RecoveryCodeForIdentitySchema>

export const RecoveryFlowSchema = Type.Object(
  {
    active: Type.Optional(
      Type.String({
        description:
          'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
      }),
    ),
    continue_with: Type.Optional(
      Type.Array(ContinueWithSchema, {
        description: 'Contains possible actions that could follow this flow',
      }),
    ),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
    }),
    id: Type.String({
      format: 'uuid',
      description:
        "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
    }),
    issued_at: Type.String({
      format: 'date-time',
      description: 'IssuedAt is the time (UTC) when the request occurred.',
    }),
    request_url: Type.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    return_to: Type.Optional(
      Type.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: Type.Any({
      description:
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. recover account via email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the recovery challenge was passed.',
    }),
    transient_payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'TransientPayload is used to pass data from the recovery flow to hooks and email templates',
        },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  },
  {
    ref: 'recoveryFlow',
    description:
      'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
  },
)

export type RecoveryFlow = Static<typeof RecoveryFlowSchema>

export const RecoveryFlowStateSchema = Type.Union(
  [Type.Literal('choose_method'), Type.Literal('sent_email'), Type.Literal('passed_challenge')],
  {
    ref: 'recoveryFlowState',
    description:
      'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
  },
)

export type RecoveryFlowState = Static<typeof RecoveryFlowStateSchema>

export const RecoveryLinkForIdentitySchema = Type.Object(
  {
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Recovery Link Expires At\n\nThe timestamp when the recovery link expires.',
      }),
    ),
    recovery_link: Type.String({
      description: 'Recovery Link\n\nThis link can be used to recover the account.',
    }),
  },
  {
    ref: 'recoveryLinkForIdentity',
    description: 'Used when an administrator creates a recovery link for an identity.',
  },
)

export type RecoveryLinkForIdentity = Static<typeof RecoveryLinkForIdentitySchema>

export const RegistrationFlowSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Union(
        [
          Type.Literal('password'),
          Type.Literal('oidc'),
          Type.Literal('totp'),
          Type.Literal('lookup_secret'),
          Type.Literal('webauthn'),
          Type.Literal('code'),
          Type.Literal('passkey'),
          Type.Literal('profile'),
          Type.Literal('saml'),
          Type.Literal('deviceauthn'),
          Type.Literal('identifier_first'),
          Type.Literal('link_recovery'),
          Type.Literal('code_recovery'),
        ],
        {
          description:
            'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        },
      ),
    ),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
    }),
    id: Type.String({
      format: 'uuid',
      description:
        "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
    }),
    identity_schema: Type.Optional(
      Type.String({
        description:
          'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
      }),
    ),
    issued_at: Type.String({
      format: 'date-time',
      description: 'IssuedAt is the time (UTC) when the flow occurred.',
    }),
    oauth2_login_challenge: Type.Optional(
      Type.String({
        description:
          'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
      }),
    ),
    oauth2_login_request: Type.Optional(OAuth2LoginRequestSchema),
    organization_id: Type.Optional(NullUUIDSchema),
    request_url: Type.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    return_to: Type.Optional(
      Type.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    session_token_exchange_code: Type.Optional(
      Type.String({
        description:
          'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
      }),
    ),
    state: Type.Any({
      description:
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. registration with email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the registration challenge was passed.',
    }),
    transient_payload: Type.Optional(
      Type.Object(
        {},
        { description: 'TransientPayload is used to pass data from the registration to a webhook' },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  },
  { ref: 'registrationFlow' },
)

export type RegistrationFlow = Static<typeof RegistrationFlowSchema>

export const RegistrationFlowStateSchema = Type.Union(
  [Type.Literal('choose_method'), Type.Literal('sent_email'), Type.Literal('passed_challenge')],
  {
    ref: 'registrationFlowState',
    description:
      'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
  },
)

export type RegistrationFlowState = Static<typeof RegistrationFlowStateSchema>

export const SelfServiceFlowExpiredErrorSchema = Type.Object(
  {
    error: Type.Optional(GenericErrorSchema),
    expired_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'When the flow has expired' }),
    ),
    since: Type.Optional(DurationSchema),
    use_flow_id: Type.Optional(
      Type.String({
        format: 'uuid',
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      }),
    ),
  },
  { ref: 'selfServiceFlowExpiredError', description: 'Is sent when a flow is expired' },
)

export type SelfServiceFlowExpiredError = Static<typeof SelfServiceFlowExpiredErrorSchema>

export const SessionAuthenticationMethodSchema = Type.Object(
  {
    aal: Type.Optional(AuthenticatorAssuranceLevelSchema),
    completed_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the authentication challenge was completed.',
      }),
    ),
    method: Type.Optional(
      Type.Union(
        [
          Type.Literal('password'),
          Type.Literal('oidc'),
          Type.Literal('totp'),
          Type.Literal('lookup_secret'),
          Type.Literal('webauthn'),
          Type.Literal('code'),
          Type.Literal('passkey'),
          Type.Literal('profile'),
          Type.Literal('saml'),
          Type.Literal('deviceauthn'),
          Type.Literal('identifier_first'),
          Type.Literal('link_recovery'),
          Type.Literal('code_recovery'),
        ],
        {
          description:
            'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        },
      ),
    ),
    organization: Type.Optional(
      Type.String({ description: 'The Organization id used for authentication' }),
    ),
    provider: Type.Optional(
      Type.String({ description: 'OIDC or SAML provider id used for authentication' }),
    ),
    upstream_acr: Type.Optional(
      Type.String({
        description:
          'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
      }),
    ),
    upstream_amr: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
      }),
    ),
  },
  {
    ref: 'sessionAuthenticationMethod',
    description: 'A singular authenticator used during authentication / login.',
  },
)

export type SessionAuthenticationMethod = Static<typeof SessionAuthenticationMethodSchema>

export const SessionAuthenticationMethodsSchema = Type.Array(SessionAuthenticationMethodSchema, {
  ref: 'sessionAuthenticationMethods',
  description: 'A list of authenticators which were used to authenticate the session.',
})

export type SessionAuthenticationMethods = Static<typeof SessionAuthenticationMethodsSchema>

export const SessionDeviceSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid', description: 'Device record ID' }),
    ip_address: Type.Optional(Type.String({ description: 'IPAddress of the client' })),
    location: Type.Optional(
      Type.String({ description: 'Geo Location corresponding to the IP Address' }),
    ),
    user_agent: Type.Optional(Type.String({ description: 'UserAgent of the client' })),
  },
  { ref: 'sessionDevice', description: 'Device corresponding to a Session' },
)

export type SessionDevice = Static<typeof SessionDeviceSchema>

export const SessionSchema = Type.Object(
  {
    active: Type.Optional(
      Type.Boolean({ description: 'Active state. If false the session is no longer active.' }),
    ),
    authenticated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
      }),
    ),
    authentication_methods: Type.Optional(SessionAuthenticationMethodsSchema),
    authenticator_assurance_level: Type.Optional(AuthenticatorAssuranceLevelSchema),
    devices: Type.Optional(
      Type.Array(SessionDeviceSchema, {
        description: 'Devices has history of all endpoints where the session was used',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The Session Expiry\n\nWhen this session expires at.',
      }),
    ),
    id: Type.String({ format: 'uuid', description: 'Session ID' }),
    identity: Type.Optional(IdentitySchema),
    issued_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
      }),
    ),
    tokenized: Type.Optional(
      Type.String({
        description:
          'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
      }),
    ),
  },
  { ref: 'session', description: 'A Session' },
)

export type Session = Static<typeof SessionSchema>

export const SettingsFlowSchema = Type.Object(
  {
    active: Type.Optional(
      Type.String({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      }),
    ),
    continue_with: Type.Optional(
      Type.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
      }),
    ),
    expires_at: Type.String({
      format: 'date-time',
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
    }),
    id: Type.String({
      format: 'uuid',
      description:
        "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
    }),
    identity: IdentitySchema,
    issued_at: Type.String({
      format: 'date-time',
      description: 'IssuedAt is the time (UTC) when the flow occurred.',
    }),
    organization_id: Type.Optional(NullUUIDSchema),
    request_url: Type.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    return_to: Type.Optional(
      Type.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: Type.Any({
      description:
        'State represents the state of this flow. It knows two states:\n\nshow_form: No user data has been collected, or it is invalid, and thus the form should be shown.\nsuccess: Indicates that the settings flow has been updated successfully with the provided data.\nDone will stay true when repeatedly checking. If set to true, done will revert back to false only\nwhen a flow with invalid (e.g. "please use a valid phone number") data was sent.',
    }),
    transient_payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'TransientPayload is used to pass data from the settings flow to hooks and email templates',
        },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  },
  {
    ref: 'settingsFlow',
    description:
      'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
  },
)

export type SettingsFlow = Static<typeof SettingsFlowSchema>

export const SettingsFlowStateSchema = Type.Union(
  [Type.Literal('show_form'), Type.Literal('success')],
  {
    ref: 'settingsFlowState',
    description:
      'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
  },
)

export type SettingsFlowState = Static<typeof SettingsFlowStateSchema>

export const SuccessfulCodeExchangeResponseSchema = Type.Object(
  {
    session: SessionSchema,
    session_token: Type.Optional(
      Type.String({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  {
    ref: 'successfulCodeExchangeResponse',
    description: 'The Response for Registration Flows via API',
  },
)

export type SuccessfulCodeExchangeResponse = Static<typeof SuccessfulCodeExchangeResponseSchema>

export const SuccessfulNativeLoginSchema = Type.Object(
  {
    continue_with: Type.Optional(
      Type.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      }),
    ),
    session: SessionSchema,
    session_token: Type.Optional(
      Type.String({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  { ref: 'successfulNativeLogin', description: 'The Response for Login Flows via API' },
)

export type SuccessfulNativeLogin = Static<typeof SuccessfulNativeLoginSchema>

export const SuccessfulNativeRegistrationSchema = Type.Object(
  {
    continue_with: Type.Optional(
      Type.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      }),
    ),
    identity: IdentitySchema,
    session: Type.Optional(SessionSchema),
    session_token: Type.Optional(
      Type.String({
        description:
          'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  {
    ref: 'successfulNativeRegistration',
    description: 'The Response for Registration Flows via API',
  },
)

export type SuccessfulNativeRegistration = Static<typeof SuccessfulNativeRegistrationSchema>

export const TokenPaginationSchema = Type.Object(
  {
    page_size: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 1000,
        description:
          'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
        default: 250,
      }),
    ),
    page_token: Type.Optional(
      Type.String({
        description:
          'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      }),
    ),
  },
  { ref: 'tokenPagination' },
)

export type TokenPagination = Static<typeof TokenPaginationSchema>

export const TokenPaginationHeadersSchema = Type.Object(
  {
    link: Type.Optional(
      Type.String({
        description:
          'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
      }),
    ),
    'x-total-count': Type.Optional(
      Type.String({ description: 'The total number of clients.\n\nin: header' }),
    ),
  },
  { ref: 'tokenPaginationHeaders' },
)

export type TokenPaginationHeaders = Static<typeof TokenPaginationHeadersSchema>

export const UnexpectedErrorSchema = Type.String({ ref: 'unexpectedError' })

export type UnexpectedError = Static<typeof UnexpectedErrorSchema>

export const UpdateIdentityBodySchema = Type.Object(
  {
    credentials: Type.Optional(IdentityWithCredentialsSchema),
    external_id: Type.Optional(
      Type.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    metadata_admin: Type.Optional(
      Type.Any({
        description:
          'Store metadata about the user which is only accessible through admin APIs such as `GET /admin/identities/<id>`.',
      }),
    ),
    metadata_public: Type.Optional(
      Type.Any({
        description:
          'Store metadata about the identity which the identity itself can see when calling for example the\nsession endpoint. Do not store sensitive information (e.g. credit score) about the identity in this field.',
      }),
    ),
    region: Type.Optional(
      Type.Union(
        [
          Type.Literal('eu-central'),
          Type.Literal('asia-northeast'),
          Type.Literal('us-east'),
          Type.Literal('us-west'),
          Type.Literal('eu'),
          Type.Literal('asia'),
          Type.Literal('us'),
          Type.Literal('global'),
        ],
        {
          description:
            'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
        },
      ),
    ),
    schema_id: Type.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
    }),
    state: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
      description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
    }),
    traits: Type.Object(
      {},
      {
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
      },
    ),
  },
  { ref: 'updateIdentityBody', description: 'Update Identity Body' },
)

export type UpdateIdentityBody = Static<typeof UpdateIdentityBodySchema>

export const UpdateLoginFlowWithPasswordMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: Type.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: Type.String({
      description:
        'Method should be set to "password" when logging in using the identifier and password strategy.',
    }),
    password: Type.String({ description: "The user's password." }),
    password_identifier: Type.Optional(
      Type.String({
        description:
          'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
      }),
    ),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateLoginFlowWithPasswordMethod',
    description: 'Update Login Flow with Password Method',
  },
)

export type UpdateLoginFlowWithPasswordMethod = Static<
  typeof UpdateLoginFlowWithPasswordMethodSchema
>

export const UpdateLoginFlowWithOidcMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    id_token: Type.Optional(
      Type.String({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      }),
    ),
    id_token_nonce: Type.Optional(
      Type.String({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
      }),
    ),
    method: Type.String({
      description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
    }),
    provider: Type.String({ description: 'The provider to register with' }),
    traits: Type.Optional(
      Type.Object(
        {},
        { description: 'The identity traits. This is a placeholder for the registration flow.' },
      ),
    ),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    upstream_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  {
    ref: 'updateLoginFlowWithOidcMethod',
    description: 'Update Login Flow with OpenID Connect Method',
  },
)

export type UpdateLoginFlowWithOidcMethod = Static<typeof UpdateLoginFlowWithOidcMethodSchema>

export const UpdateLoginFlowWithSamlMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    method: Type.String({
      description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
    }),
    provider: Type.String({ description: 'The provider to register with' }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateLoginFlowWithSamlMethod', description: 'Update login flow using SAML' },
)

export type UpdateLoginFlowWithSamlMethod = Static<typeof UpdateLoginFlowWithSamlMethodSchema>

export const UpdateLoginFlowWithTotpMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    method: Type.String({
      description: 'Method should be set to "totp" when logging in using the TOTP strategy.',
    }),
    totp_code: Type.String({ description: 'The TOTP code.' }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateLoginFlowWithTotpMethod', description: 'Update Login Flow with TOTP Method' },
)

export type UpdateLoginFlowWithTotpMethod = Static<typeof UpdateLoginFlowWithTotpMethodSchema>

export const UpdateLoginFlowWithWebAuthnMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: Type.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: Type.String({
      description:
        'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_login: Type.Optional(
      Type.String({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  {
    ref: 'updateLoginFlowWithWebAuthnMethod',
    description: 'Update Login Flow with WebAuthn Method',
  },
)

export type UpdateLoginFlowWithWebAuthnMethod = Static<
  typeof UpdateLoginFlowWithWebAuthnMethodSchema
>

export const UpdateLoginFlowWithLookupSecretMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    lookup_secret: Type.String({ description: 'The lookup secret.' }),
    method: Type.String({
      description:
        'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
    }),
  },
  {
    ref: 'updateLoginFlowWithLookupSecretMethod',
    description: 'Update Login Flow with Lookup Secret Method',
  },
)

export type UpdateLoginFlowWithLookupSecretMethod = Static<
  typeof UpdateLoginFlowWithLookupSecretMethodSchema
>

export const UpdateLoginFlowWithCodeMethodSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({
        description:
          'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
      }),
    ),
    code: Type.Optional(Type.String({ description: 'Code is the 6 digits code sent to the user' })),
    csrf_token: Type.String({ description: 'CSRFToken is the anti-CSRF token' }),
    identifier: Type.Optional(
      Type.String({
        description:
          'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
      }),
    ),
    method: Type.String({
      description: 'Method should be set to "code" when logging in using the code strategy.',
    }),
    resend: Type.Optional(
      Type.String({ description: 'Resend is set when the user wants to resend the code' }),
    ),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateLoginFlowWithCodeMethod', description: 'Update Login flow using the code method' },
)

export type UpdateLoginFlowWithCodeMethod = Static<typeof UpdateLoginFlowWithCodeMethodSchema>

export const UpdateLoginFlowWithPasskeyMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    method: Type.String({
      description: 'Method should be set to "passkey" when logging in using the Passkey strategy.',
    }),
    passkey_login: Type.Optional(
      Type.String({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  { ref: 'updateLoginFlowWithPasskeyMethod', description: 'Update Login Flow with Passkey Method' },
)

export type UpdateLoginFlowWithPasskeyMethod = Static<typeof UpdateLoginFlowWithPasskeyMethodSchema>

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: Type.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: Type.String({
      description:
        'Method should be set to "password" when logging in using the identifier and password strategy.',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateLoginFlowWithIdentifierFirstMethod',
    description: 'Update Login Flow with Multi-Step Method',
  },
)

export type UpdateLoginFlowWithIdentifierFirstMethod = Static<
  typeof UpdateLoginFlowWithIdentifierFirstMethodSchema
>

export const UpdateLoginFlowBodySchema = Type.Union(
  [
    Type.Intersect([
      UpdateLoginFlowWithPasswordMethodSchema,
      Type.Object({ method: Type.Literal('password') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithOidcMethodSchema,
      Type.Object({ method: Type.Literal('oidc') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithSamlMethodSchema,
      Type.Object({ method: Type.Literal('saml') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithTotpMethodSchema,
      Type.Object({ method: Type.Literal('totp') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithWebAuthnMethodSchema,
      Type.Object({ method: Type.Literal('webauthn') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithLookupSecretMethodSchema,
      Type.Object({ method: Type.Literal('lookup_secret') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithCodeMethodSchema,
      Type.Object({ method: Type.Literal('code') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithPasskeyMethodSchema,
      Type.Object({ method: Type.Literal('passkey') }),
    ]),
    Type.Intersect([
      UpdateLoginFlowWithIdentifierFirstMethodSchema,
      Type.Object({ method: Type.Literal('identifier_first') }),
    ]),
  ],
  { ref: 'updateLoginFlowBody' },
)

export type UpdateLoginFlowBody = Static<typeof UpdateLoginFlowBodySchema>

export const UpdateRecoveryFlowWithLinkMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: Type.String({
      description:
        'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
    }),
    method: Type.Union([Type.Literal('link'), Type.Literal('code')], {
      description:
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateRecoveryFlowWithLinkMethod', description: 'Update Recovery Flow with Link Method' },
)

export type UpdateRecoveryFlowWithLinkMethod = Static<typeof UpdateRecoveryFlowWithLinkMethodSchema>

export const UpdateRecoveryFlowWithCodeMethodSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
      }),
    ),
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
      }),
    ),
    method: Type.Union([Type.Literal('link'), Type.Literal('code')], {
      description:
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
    }),
    recovery_address: Type.Optional(
      Type.String({
        description:
          'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
      }),
    ),
    recovery_confirm_address: Type.Optional(
      Type.String({
        description:
          'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
      }),
    ),
    recovery_select_address: Type.Optional(
      Type.String({
        description:
          "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
      }),
    ),
    screen: Type.Optional(
      Type.String({
        description: 'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
      }),
    ),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateRecoveryFlowWithCodeMethod', description: 'Update Recovery Flow with Code Method' },
)

export type UpdateRecoveryFlowWithCodeMethod = Static<typeof UpdateRecoveryFlowWithCodeMethodSchema>

export const UpdateRecoveryFlowBodySchema = Type.Union(
  [
    Type.Intersect([
      UpdateRecoveryFlowWithLinkMethodSchema,
      Type.Object({ method: Type.Literal('link') }),
    ]),
    Type.Intersect([
      UpdateRecoveryFlowWithCodeMethodSchema,
      Type.Object({ method: Type.Literal('code') }),
    ]),
  ],
  { ref: 'updateRecoveryFlowBody', description: 'Update Recovery Flow Request Body' },
)

export type UpdateRecoveryFlowBody = Static<typeof UpdateRecoveryFlowBodySchema>

export const UpdateRegistrationFlowWithPasswordMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    method: Type.String({
      description:
        'Method to use\n\nThis field must be set to `password` when using the password method.',
    }),
    password: Type.String({ description: 'Password to sign the user up with' }),
    traits: Type.Object({}, { description: "The identity's traits" }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithPasswordMethod',
    description: 'Update Registration Flow with Password Method',
  },
)

export type UpdateRegistrationFlowWithPasswordMethod = Static<
  typeof UpdateRegistrationFlowWithPasswordMethodSchema
>

export const UpdateRegistrationFlowWithOidcMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    id_token: Type.Optional(
      Type.String({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      }),
    ),
    id_token_nonce: Type.Optional(
      Type.String({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
      }),
    ),
    method: Type.String({
      description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
    }),
    provider: Type.String({ description: 'The provider to register with' }),
    traits: Type.Optional(Type.Object({}, { description: 'The identity traits' })),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    upstream_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithOidcMethod',
    description: 'Update Registration Flow with OpenID Connect Method',
  },
)

export type UpdateRegistrationFlowWithOidcMethod = Static<
  typeof UpdateRegistrationFlowWithOidcMethodSchema
>

export const UpdateRegistrationFlowWithSamlMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    method: Type.String({
      description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
    }),
    provider: Type.String({ description: 'The provider to register with' }),
    traits: Type.Optional(Type.Object({}, { description: 'The identity traits' })),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithSamlMethod',
    description: 'Update registration flow using SAML',
  },
)

export type UpdateRegistrationFlowWithSamlMethod = Static<
  typeof UpdateRegistrationFlowWithSamlMethodSchema
>

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description:
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
    }),
    traits: Type.Object({}, { description: "The identity's traits" }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_register: Type.Optional(
      Type.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    webauthn_register_displayname: Type.Optional(
      Type.String({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithWebAuthnMethod',
    description: 'Update Registration Flow with WebAuthn Method',
  },
)

export type UpdateRegistrationFlowWithWebAuthnMethod = Static<
  typeof UpdateRegistrationFlowWithWebAuthnMethodSchema
>

export const UpdateRegistrationFlowWithCodeMethodSchema = Type.Object(
  {
    code: Type.Optional(Type.String({ description: 'The OTP Code sent to the user' })),
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    method: Type.String({
      description: 'Method to use\n\nThis field must be set to `code` when using the code method.',
    }),
    resend: Type.Optional(Type.String({ description: 'Resend restarts the flow with a new code' })),
    traits: Type.Object({}, { description: "The identity's traits" }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithCodeMethod',
    description: 'Update Registration Flow with Code Method',
  },
)

export type UpdateRegistrationFlowWithCodeMethod = Static<
  typeof UpdateRegistrationFlowWithCodeMethodSchema
>

export const UpdateRegistrationFlowWithPasskeyMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description:
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
    }),
    passkey_register: Type.Optional(
      Type.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    traits: Type.Object({}, { description: "The identity's traits" }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithPasskeyMethod',
    description: 'Update Registration Flow with Passkey Method',
  },
)

export type UpdateRegistrationFlowWithPasskeyMethod = Static<
  typeof UpdateRegistrationFlowWithPasskeyMethodSchema
>

export const UpdateRegistrationFlowWithProfileMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      }),
    ),
    method: Type.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    screen: Type.Optional(
      Type.Union([Type.Literal('credential-selection'), Type.Literal('previous')], {
        description:
          'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
      }),
    ),
    traits: Type.Object({}, { description: "Traits\n\nThe identity's traits." }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateRegistrationFlowWithProfileMethod',
    description: 'Update Registration Flow with Profile Method',
  },
)

export type UpdateRegistrationFlowWithProfileMethod = Static<
  typeof UpdateRegistrationFlowWithProfileMethodSchema
>

export const UpdateRegistrationFlowBodySchema = Type.Union(
  [
    Type.Intersect([
      UpdateRegistrationFlowWithPasswordMethodSchema,
      Type.Object({ method: Type.Literal('password') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithOidcMethodSchema,
      Type.Object({ method: Type.Literal('oidc') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithSamlMethodSchema,
      Type.Object({ method: Type.Literal('saml') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithWebAuthnMethodSchema,
      Type.Object({ method: Type.Literal('webauthn') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithCodeMethodSchema,
      Type.Object({ method: Type.Literal('code') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithPasskeyMethodSchema,
      Type.Object({ method: Type.Literal('passkey') }),
    ]),
    Type.Intersect([
      UpdateRegistrationFlowWithProfileMethodSchema,
      Type.Object({ method: Type.Literal('profile') }),
    ]),
  ],
  { ref: 'updateRegistrationFlowBody', description: 'Update Registration Request Body' },
)

export type UpdateRegistrationFlowBody = Static<typeof UpdateRegistrationFlowBodySchema>

export const UpdateSettingsFlowWithPasswordMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description: 'Method\n\nShould be set to password when trying to update a password.',
    }),
    password: Type.String({ description: 'Password is the updated password' }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateSettingsFlowWithPasswordMethod',
    description: 'Update Settings Flow with Password Method',
  },
)

export type UpdateSettingsFlowWithPasswordMethod = Static<
  typeof UpdateSettingsFlowWithPasswordMethodSchema
>

export const UpdateSettingsFlowWithProfileMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      }),
    ),
    method: Type.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    traits: Type.Object({}, { description: "Traits\n\nThe identity's traits." }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateSettingsFlowWithProfileMethod',
    description: 'Update Settings Flow with Profile Method',
  },
)

export type UpdateSettingsFlowWithProfileMethod = Static<
  typeof UpdateSettingsFlowWithProfileMethodSchema
>

export const UpdateSettingsFlowWithOidcMethodSchema = Type.Object(
  {
    flow: Type.Optional(Type.String({ description: "Flow ID is the flow's ID.\n\nin: query" })),
    link: Type.Optional(
      Type.String({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      }),
    ),
    method: Type.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    traits: Type.Optional(Type.Object({}, { description: "The identity's traits\n\nin: body" })),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    unlink: Type.Optional(
      Type.String({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      }),
    ),
    upstream_parameters: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  {
    ref: 'updateSettingsFlowWithOidcMethod',
    description: 'Update Settings Flow with OpenID Connect Method',
  },
)

export type UpdateSettingsFlowWithOidcMethod = Static<typeof UpdateSettingsFlowWithOidcMethodSchema>

export const UpdateSettingsFlowWithSamlMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'The CSRF Token' })),
    flow: Type.Optional(Type.String({ description: "Flow ID is the flow's ID.\n\nin: query" })),
    link: Type.Optional(
      Type.String({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      }),
    ),
    method: Type.String({
      description: 'Method\n\nShould be set to saml when trying to update a profile.',
    }),
    traits: Type.Optional(Type.Object({}, { description: "The identity's traits\n\nin: body" })),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    unlink: Type.Optional(
      Type.String({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      }),
    ),
  },
  { ref: 'updateSettingsFlowWithSamlMethod', description: 'Update settings flow using SAML' },
)

export type UpdateSettingsFlowWithSamlMethod = Static<typeof UpdateSettingsFlowWithSamlMethodSchema>

export const UpdateSettingsFlowWithTotpMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description:
        'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
    }),
    totp_code: Type.Optional(
      Type.String({ description: 'ValidationTOTP must contain a valid TOTP based on the' }),
    ),
    totp_unlink: Type.Optional(
      Type.Boolean({
        description:
          'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
      }),
    ),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateSettingsFlowWithTotpMethod', description: 'Update Settings Flow with TOTP Method' },
)

export type UpdateSettingsFlowWithTotpMethod = Static<typeof UpdateSettingsFlowWithTotpMethodSchema>

export const UpdateSettingsFlowWithWebAuthnMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description:
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_register: Type.Optional(
      Type.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    webauthn_register_displayname: Type.Optional(
      Type.String({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      }),
    ),
    webauthn_remove: Type.Optional(
      Type.String({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  {
    ref: 'updateSettingsFlowWithWebAuthnMethod',
    description: 'Update Settings Flow with WebAuthn Method',
  },
)

export type UpdateSettingsFlowWithWebAuthnMethod = Static<
  typeof UpdateSettingsFlowWithWebAuthnMethodSchema
>

export const UpdateSettingsFlowWithLookupMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    lookup_secret_confirm: Type.Optional(
      Type.Boolean({ description: 'If set to true will save the regenerated lookup secrets' }),
    ),
    lookup_secret_disable: Type.Optional(
      Type.Boolean({ description: 'Disables this method if true.' }),
    ),
    lookup_secret_regenerate: Type.Optional(
      Type.Boolean({ description: 'If set to true will regenerate the lookup secrets' }),
    ),
    lookup_secret_reveal: Type.Optional(
      Type.Boolean({ description: 'If set to true will reveal the lookup secrets' }),
    ),
    method: Type.String({
      description:
        'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateSettingsFlowWithLookupMethod',
    description: 'Update Settings Flow with Lookup Method',
  },
)

export type UpdateSettingsFlowWithLookupMethod = Static<
  typeof UpdateSettingsFlowWithLookupMethodSchema
>

export const UpdateSettingsFlowWithPasskeyMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(Type.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: Type.String({
      description:
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
    }),
    passkey_remove: Type.Optional(
      Type.String({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
    passkey_settings_register: Type.Optional(
      Type.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
  },
  {
    ref: 'updateSettingsFlowWithPasskeyMethod',
    description: 'Update Settings Flow with Passkey Method',
  },
)

export type UpdateSettingsFlowWithPasskeyMethod = Static<
  typeof UpdateSettingsFlowWithPasskeyMethodSchema
>

export const UpdateSettingsFlowBodySchema = Type.Union(
  [
    Type.Intersect([
      UpdateSettingsFlowWithPasswordMethodSchema,
      Type.Object({ method: Type.Literal('password') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithProfileMethodSchema,
      Type.Object({ method: Type.Literal('profile') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithOidcMethodSchema,
      Type.Object({ method: Type.Literal('oidc') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithSamlMethodSchema,
      Type.Object({ method: Type.Literal('saml') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithTotpMethodSchema,
      Type.Object({ method: Type.Literal('totp') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithWebAuthnMethodSchema,
      Type.Object({ method: Type.Literal('webauthn') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithLookupMethodSchema,
      Type.Object({ method: Type.Literal('lookup_secret') }),
    ]),
    Type.Intersect([
      UpdateSettingsFlowWithPasskeyMethodSchema,
      Type.Object({ method: Type.Literal('passkey') }),
    ]),
  ],
  { ref: 'updateSettingsFlowBody', description: 'Update Settings Flow Request Body' },
)

export type UpdateSettingsFlowBody = Static<typeof UpdateSettingsFlowBodySchema>

export const UpdateVerificationFlowWithLinkMethodSchema = Type.Object(
  {
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: Type.String({
      description:
        'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
    }),
    method: Type.Union([Type.Literal('link'), Type.Literal('code')], {
      description:
        'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  {
    ref: 'updateVerificationFlowWithLinkMethod',
    description: 'Update Verification Flow with Link Method',
  },
)

export type UpdateVerificationFlowWithLinkMethod = Static<
  typeof UpdateVerificationFlowWithLinkMethodSchema
>

export const UpdateVerificationFlowWithCodeMethodSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
      }),
    ),
    csrf_token: Type.Optional(
      Type.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
      }),
    ),
    method: Type.Union([Type.Literal('link'), Type.Literal('code')], {
      description:
        'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
    }),
    transient_payload: Type.Optional(
      Type.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { ref: 'updateVerificationFlowWithCodeMethod' },
)

export type UpdateVerificationFlowWithCodeMethod = Static<
  typeof UpdateVerificationFlowWithCodeMethodSchema
>

export const UpdateVerificationFlowBodySchema = Type.Union(
  [
    Type.Intersect([
      UpdateVerificationFlowWithLinkMethodSchema,
      Type.Object({ method: Type.Literal('link') }),
    ]),
    Type.Intersect([
      UpdateVerificationFlowWithCodeMethodSchema,
      Type.Object({ method: Type.Literal('code') }),
    ]),
  ],
  { ref: 'updateVerificationFlowBody', description: 'Update Verification Flow Request Body' },
)

export type UpdateVerificationFlowBody = Static<typeof UpdateVerificationFlowBodySchema>

export const VerificationFlowSchema = Type.Object(
  {
    active: Type.Optional(
      Type.String({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      }),
    ),
    expires_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
      }),
    ),
    id: Type.String({
      format: 'uuid',
      description:
        "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
    }),
    issued_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'IssuedAt is the time (UTC) when the request occurred.',
      }),
    ),
    request_url: Type.Optional(
      Type.String({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      }),
    ),
    return_to: Type.Optional(
      Type.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: Type.Any({
      description:
        'State represents the state of this request:\n\nchoose_method: ask the user to choose a method (e.g. verify your email)\nsent_email: the email has been sent to the user\npassed_challenge: the request was successful and the verification challenge was passed.',
    }),
    transient_payload: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'TransientPayload is used to pass data from the verification flow to hooks and email templates',
        },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
  },
  {
    ref: 'verificationFlow',
    description:
      'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
  },
)

export type VerificationFlow = Static<typeof VerificationFlowSchema>

export const VerificationFlowStateSchema = Type.Union(
  [Type.Literal('choose_method'), Type.Literal('sent_email'), Type.Literal('passed_challenge')],
  {
    ref: 'verificationFlowState',
    description:
      'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
  },
)

export type VerificationFlowState = Static<typeof VerificationFlowStateSchema>

export const VersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: "Version is the service's version." })) },
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

export const WebAuthnJavaScriptSchema = Type.String({ ref: 'webAuthnJavaScript' })

export type WebAuthnJavaScript = Static<typeof WebAuthnJavaScriptSchema>

export const OryAccessTokenSecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }

export const EmptyResponseResponse = {
  description:
    'Empty responses are sent when, for example, resources are deleted. The HTTP status code for empty responses is typically 204.',
}
export const IdentitySchemasResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(IdentitySchemasSchema)) } },
  description: 'List Identity JSON Schemas Response',
}
export const ListCourierMessagesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(MessageSchema))) },
  },
  description: 'Paginated Courier Message List Response',
}
export const ListIdentitiesResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(IdentitySchema))) },
  },
  description: 'Paginated Identity List Response',
}
export const ListIdentitySessionsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SessionSchema))) },
  },
  description: 'List Identity Sessions Response',
}
export const ListMySessionsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SessionSchema))) },
  },
  description: 'List My Session Response',
}
export const ListSessionsResponse = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(SessionSchema))) },
  },
  description:
    'Session List Response\n\nThe response given when listing sessions in an administrative context.',
}
