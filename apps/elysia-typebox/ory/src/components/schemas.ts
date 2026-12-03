import { t } from 'elysia'

export const NullTime2Schema = t.Date({ title: 'NullTime implements sql.NullTime functionality.' })

export const IdentityCredentialsLookupSecretCodeSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'A recovery code' })),
    used_at: t.Optional(NullTime2Schema),
  },
  {
    title: 'RecoveryCode represents one recovery code associated with a lookup_secret credential.',
    description: 'Recovery codes can be used once and are invalidated after use.',
  },
)

export const AdminIdentityImportCredentialsLookupSecretConfigSchema = t.Object(
  {
    codes: t.Optional(
      t.Array(IdentityCredentialsLookupSecretCodeSchema, {
        description: 'Codes is a list of "lookup secret" codes configured for the user.',
      }),
    ),
  },
  { description: 'Create Identity and Import Lookup Secret Credentials Configuration' },
)

export const AdminIdentityImportCredentialsLookupSecretSchema = t.Object(
  { config: t.Optional(AdminIdentityImportCredentialsLookupSecretConfigSchema) },
  { description: 'Create Identity and Import Lookup Secret Credentials' },
)

export const AuthenticatorTransportSchema = t.String({
  title: 'AuthenticatorTransport represents the IDL enum with the same name.',
  description:
    "Authenticators may implement various transports for communicating with clients. This enumeration defines hints as to\nhow clients might communicate with a particular authenticator in order to obtain an assertion for a specific\ncredential. Note that these hints represent the WebAuthn Relying Party's best belief as to how an authenticator may\nbe reached. A Relying Party will typically learn of the supported transports for a public key credential via\ngetTransports().\n\nSpecification: §5.8.4. Authenticator Transport Enumeration (https://www.w3.org/TR/webauthn/#enumdef-authenticatortransport)",
})

export const CodeChannelSchema = t.String()

export const DefaultErrorSchema = t.Unknown()

export const EnumeratedSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  title: 'An Enumerated is represented as a plain int.',
})

export const DeviceAuthnAndroidRootOfTrustSchema = t.Object({
  device_locked: t.Optional(t.Boolean()),
  verified_boot_hash: t.Optional(
    t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
  ),
  verified_boot_key: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
  verified_boot_state: t.Optional(EnumeratedSchema),
})

export const DeviceAuthnAndroidAuthorizationListSchema = t.Object(
  {
    active_date_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    algorithm: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    application_id: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    attestation_application_id: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_brand: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_device: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_imei: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_manufacturer: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_meid: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_model: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_product: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    attestation_id_serial: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    auth_timeout: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    boot_patch_level: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    creation_date_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    digest: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    ec_curve: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    key_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    origin: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    origination_expire_date_time: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991 }),
    ),
    os_patch_level: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    os_version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    purpose: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    root_of_trust: t.Optional(DeviceAuthnAndroidRootOfTrustSchema),
    usage_expire_date_time: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    user_auth_type: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    vendor_patch_level: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    title: 'AndroidAuthorizationList maps the ASN.1 tags to the fields defined in KeyMint 4.',
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  },
)

export const DeviceAuthnAndroidKeyDescriptionSchema = t.Object(
  {
    attestation_security_level: t.Optional(EnumeratedSchema),
    attestation_version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    keymaster_security_level: t.Optional(EnumeratedSchema),
    keymaster_version: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    software_enforced: t.Optional(DeviceAuthnAndroidAuthorizationListSchema),
    tee_enforced: t.Optional(DeviceAuthnAndroidAuthorizationListSchema),
  },
  {
    title:
      "AndroidKeyDescription matches the ASN.1 sequence defined by Android.\nIt is stored in the leaf certificate's x509 extension.",
    description:
      'Schema: https://source.android.com/docs/security/features/keystore/attestation#schema',
  },
)

export const DeviceAuthnIOSAttStmtSchema = t.Object(
  {
    x5c: t.Optional(
      t.Array(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })), {
        description:
          'X5c is the leaf-first certificate chain encoded as base64(DER), per\nthe JOSE convention defined in RFC 7515 §4.1.6.',
      }),
    ),
  },
  {
    title: 'IOSAttStmt is the attestation statement of an Apple App Attest attestation.',
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  },
)

export const DeviceAuthnIOSAttestationSchema = t.Object(
  {
    att_stmt: t.Optional(DeviceAuthnIOSAttStmtSchema),
    auth_data: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    fmt: t.Optional(t.String()),
  },
  {
    title: 'IOSAttestation is an Apple App Attest attestation.',
    description:
      'Defined in https://developer.apple.com/documentation/devicecheck/validating-apps-that-connect-to-your-server#Verify-the-attestation .',
  },
)

export const DeviceAuthnAttestationSchema = t.Object(
  {
    android: t.Optional(DeviceAuthnAndroidKeyDescriptionSchema),
    ios: t.Optional(DeviceAuthnIOSAttestationSchema),
  },
  {
    title: 'Attestation holds the platform-specific attestation parsed at enrollment.',
    description: "Exactly one of `android` or `ios` is set, matching the key's device_type.",
  },
)

export const DeviceTypeSchema = t.UnionEnum(['Android', 'iOS'], {
  title: 'DeviceType is the platform the key was enrolled on.',
  description: '"Android" and "iOS" use different attestation and signature encodings.',
  default: undefined,
})

export const PINConfigSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'When the pin_secret was first issued.' })),
    failed_attempts: t.Optional(
      t.Integer({
        format: 'uint64',
        maximum: 9007199254740991,
        description:
          'The number of consecutive wrong-PIN attempts so far; the key locks when\nit reaches the configured maximum (pin_max_attempts, default 5).',
      }),
    ),
    pin_secret: t.Optional(
      t.String({
        description:
          'The at-rest ciphertext of the pin_secret. It never leaves the server and\nis cleared once the key locks.',
        writeOnly: true,
      }),
    ),
    rotated_at: t.Optional(
      t.Date({
        description:
          'When the pin_secret was last rotated. Omitted if the secret was never\nrotated.',
      }),
    ),
  },
  {
    title: 'PINConfig is the per-key PIN state.',
    description:
      'The pin_secret field holds only the at-rest ciphertext; the plaintext\nexists transiently in server memory during verification and is invalidated\nonce the key locks.',
  },
)

export const KeyStateSchema = t.UnionEnum(['initial', 'confirmed', 'locked'], {
  title: 'KeyState is the lifecycle state of an enrolled key.',
  description:
    'Only a "confirmed" key can be used to authenticate. A "locked" key was\ndisabled after too many wrong-PIN attempts; rotating its pin_secret unlocks\nit.',
  default: undefined,
})

export const UserVerificationSchema = t.UnionEnum(['pin', 'platform', 'none'], {
  title: "UserVerification records how the key's holder is verified at use time.",
  description:
    '"pin" means the holder proves knowledge of a PIN via pin_proof at login;\n"platform" means the device gates key use behind platform biometrics or an\nequivalent lock screen; "none" marks a possession-only key, usable as a\nsecond factor but never as the sole first factor. The empty value marks a\nlegacy key from before user verification existed; such keys are rejected at\nlogin and must be re-enrolled.',
  default: undefined,
})

export const DeviceAuthnKeySchema = t.Object(
  {
    attestation: t.Optional(DeviceAuthnAttestationSchema),
    client_key_id: t.Optional(
      t.String({
        description:
          "The key's stable id, unique per identity. Submit it as the\n`client_key_id` when logging in with the key, deleting it, or rotating\nits pin_secret.\n\nThe device can also compute the id without reading it back from the\nserver: it is the lowercase-hex SHA-256 of `public_key` (the key's\nPKIX, ASN.1 DER encoding). Keys enrolled before the server derived the\nid keep their original client-chosen value, so prefer reading this\nfield over recomputing it for older keys.",
      }),
    ),
    created_at: t.Optional(
      t.Date({ description: 'When the key was enrolled. Only used for troubleshooting and UI.' }),
    ),
    device_name: t.Optional(
      t.String({
        description:
          'A human-readable name for the device, helping the user tell this key\napart from others.',
      }),
    ),
    device_type: t.Optional(DeviceTypeSchema),
    pin: t.Optional(PINConfigSchema),
    public_key: t.Optional(
      t.String({
        format: 'byte',
        description:
          "The device's public key (an elliptic-curve key on P-224, P-256, P-384,\nor P-521 in version 1) in PKIX, ASN.1 DER (SubjectPublicKeyInfo) form,\nbase64-encoded. Signatures are verified against this key.",
      }),
    ),
    relaxed_attestation_expires_at: t.Optional(
      t.Date({
        description:
          "Set only when the key's attestation chain was accepted under relaxed\nrules (software roots, expired certificates, software security level)\nrather than strict hardware attestation. Such keys are refused at login\nafter this time, or immediately once relaxed attestation is turned off.\nAbsent for hardware-attested keys that pass strict validation.",
      }),
    ),
    state: t.Optional(KeyStateSchema),
    user_verification: t.Optional(UserVerificationSchema),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'The cryptography version of the key. Version 1 uses ECDSA with SHA-256\non an elliptic curve (P-224, P-256, P-384, or P-521); further versions\nare reserved for future signature suites.',
      }),
    ),
  },
  {
    title: 'An enrolled device authentication (DeviceAuthn) key.',
    description:
      "Represents a hardware-backed signing key enrolled from a mobile device.\nThe private key resides inside the device and never exists on the server.\n\nTo list the identity's enrolled keys, fetch a settings flow: each key's\nremove button (a `ui.nodes` entry named `deviceauthn_remove` in group\n`deviceauthn`) carries the key, with its PIN state redacted, in the node\nlabel's `context`.",
  },
)

export const DurationSchema = t.Integer({
  format: 'int64',
  maximum: 9007199254740991,
  description:
    'A Duration represents the elapsed time between two instants\nas an int64 nanosecond count. The representation limits the\nlargest representable duration to approximately 290 years.',
})

export const IDSchema = t.Integer({ format: 'int64', maximum: 9007199254740991 })

export const JSONRawMessageSchema = t.Object(
  {},
  {
    title:
      'JSONRawMessage represents a json.RawMessage that works well with JSON, SQL, and Swagger.',
  },
)

export const NullBoolSchema = t.Union([t.Boolean(), t.Null()])

export const NullIntSchema = t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])

export const NullStringSchema = t.Union([t.String(), t.Null()])

export const NullTimeSchema = t.Union([t.Date(), t.Null()])

export const NullUUIDSchema = t.Union([t.String(), t.Null()])

export const OAuth2ClientSchema = t.Object(
  {
    access_token_strategy: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Access Token Strategy  AccessTokenStrategy is the strategy used to generate access tokens. Valid options are `jwt` and `opaque`. `jwt` is a bad idea, see https://www.ory.sh/docs/hydra/advanced#json-web-tokens Setting the stragegy here overrides the global setting in `strategies.access_token`.',
      }),
    ),
    allowed_cors_origins: t.Optional(t.Array(t.String())),
    audience: t.Optional(t.Array(t.String())),
    authorization_code_grant_access_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    authorization_code_grant_id_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    authorization_code_grant_refresh_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    backchannel_logout_session_required: t.Optional(
      t.Boolean({
        description:
          'OpenID Connect Back-Channel Logout Session Required  Boolean value specifying whether the RP requires that a sid (session ID) Claim be included in the Logout Token to identify the RP session with the OP when the backchannel_logout_uri is used. If omitted, the default value is false.',
      }),
    ),
    backchannel_logout_uri: t.Optional(
      t.String({
        description:
          'OpenID Connect Back-Channel Logout URI  RP URL that will cause the RP to log itself out when sent a Logout Token by the OP.',
      }),
    ),
    client_credentials_grant_access_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    client_id: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client ID  The ID is immutable. If no ID is provided, a UUID4 will be generated.',
      }),
    ),
    client_name: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Name  The human-readable name of the client to be presented to the end-user during authorization.',
      }),
    ),
    client_secret: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Secret  The secret will be included in the create request as cleartext, and then never again. The secret is kept in hashed format and is not recoverable once lost.',
      }),
    ),
    client_secret_expires_at: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'OAuth 2.0 Client Secret Expires At  The field is currently not supported and its value is always 0.',
      }),
    ),
    client_uri: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client URI  ClientURI is a URL string of a web page providing information about the client. If present, the server SHOULD display this URL to the end-user in a clickable fashion.',
      }),
    ),
    contacts: t.Optional(t.Array(t.String())),
    created_at: t.Optional(
      t.Date({
        description:
          "OAuth 2.0 Client Creation Date  CreatedAt returns the timestamp of the client's creation.",
      }),
    ),
    frontchannel_logout_session_required: t.Optional(
      t.Boolean({
        description:
          'OpenID Connect Front-Channel Logout Session Required  Boolean value specifying whether the RP requires that iss (issuer) and sid (session ID) query parameters be included to identify the RP session with the OP when the frontchannel_logout_uri is used. If omitted, the default value is false.',
      }),
    ),
    frontchannel_logout_uri: t.Optional(
      t.String({
        description:
          'OpenID Connect Front-Channel Logout URI  RP URL that will cause the RP to log itself out when rendered in an iframe by the OP. An iss (issuer) query parameter and a sid (session ID) query parameter MAY be included by the OP to enable the RP to validate the request and to determine which of the potentially multiple sessions is to be logged out; if either is included, both MUST be.',
      }),
    ),
    grant_types: t.Optional(t.Array(t.String())),
    implicit_grant_access_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    implicit_grant_id_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    jwks: t.Optional(t.Unknown()),
    jwks_uri: t.Optional(
      t.String({
        description:
          "OAuth 2.0 Client JSON Web Key Set URL  URL for the Client's JSON Web Key Set [JWK] document. If the Client signs requests to the Server, it contains the signing key(s) the Server uses to validate signatures from the Client. The JWK Set MAY also contain the Client's encryption keys(s), which are used by the Server to encrypt responses to the Client. When both signing and encryption keys are made available, a use (Key Use) parameter value is REQUIRED for all keys in the referenced JWK Set to indicate each key's intended usage. Although some algorithms allow the same key to be used for both signatures and encryption, doing so is NOT RECOMMENDED, as it is less secure. The JWK x5c parameter MAY be used to provide X.509 representations of keys provided. When used, the bare key values MUST still be present and MUST match those in the certificate.",
      }),
    ),
    jwt_bearer_grant_access_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    logo_uri: t.Optional(
      t.String({
        description: "OAuth 2.0 Client Logo URI  A URL string referencing the client's logo.",
      }),
    ),
    metadata: t.Optional(t.Unknown()),
    owner: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Owner  Owner is a string identifying the owner of the OAuth 2.0 Client.',
      }),
    ),
    policy_uri: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Policy URI  PolicyURI is a URL string that points to a human-readable privacy policy document that describes how the deployment organization collects, uses, retains, and discloses personal data.',
      }),
    ),
    post_logout_redirect_uris: t.Optional(t.Array(t.String())),
    redirect_uris: t.Optional(t.Array(t.String())),
    refresh_token_grant_access_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    refresh_token_grant_id_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    refresh_token_grant_refresh_token_lifespan: t.Optional(
      t.String({
        description: 'Specify a time duration in milliseconds, seconds, minutes, hours.',
      }),
    ),
    registration_access_token: t.Optional(
      t.String({
        description:
          'OpenID Connect Dynamic Client Registration Access Token  RegistrationAccessToken can be used to update, get, or delete the OAuth2 Client. It is sent when creating a client using Dynamic Client Registration.',
      }),
    ),
    registration_client_uri: t.Optional(
      t.String({
        description:
          'OpenID Connect Dynamic Client Registration URL  RegistrationClientURI is the URL used to update, get, or delete the OAuth2 Client.',
      }),
    ),
    request_object_signing_alg: t.Optional(
      t.String({
        description:
          'OpenID Connect Request Object Signing Algorithm  JWS [JWS] alg algorithm [JWA] that MUST be used for signing Request Objects sent to the OP. All Request Objects from this Client MUST be rejected, if not signed with this algorithm.',
      }),
    ),
    request_uris: t.Optional(t.Array(t.String())),
    response_types: t.Optional(t.Array(t.String())),
    scope: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Scope  Scope is a string containing a space-separated list of scope values (as described in Section 3.3 of OAuth 2.0 [RFC6749]) that the client can use when requesting access tokens.',
      }),
    ),
    sector_identifier_uri: t.Optional(
      t.String({
        description:
          'OpenID Connect Sector Identifier URI  URL using the https scheme to be used in calculating Pseudonymous Identifiers by the OP. The URL references a file with a single JSON array of redirect_uri values.',
      }),
    ),
    skip_consent: t.Optional(
      t.Boolean({
        description:
          'SkipConsent skips the consent screen for this client. This field can only be set from the admin API.',
      }),
    ),
    skip_logout_consent: t.Optional(
      t.Boolean({
        description:
          'SkipLogoutConsent skips the logout consent screen for this client. This field can only be set from the admin API.',
      }),
    ),
    subject_type: t.Optional(
      t.String({
        description:
          'OpenID Connect Subject Type  The `subject_types_supported` Discovery parameter contains a list of the supported subject_type values for this server. Valid types include `pairwise` and `public`.',
      }),
    ),
    token_endpoint_auth_method: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Token Endpoint Authentication Method  Requested Client Authentication method for the Token Endpoint. The options are:  `client_secret_basic`: (default) Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` encoded in the HTTP Authorization header. `client_secret_post`: Send `client_id` and `client_secret` as `application/x-www-form-urlencoded` in the HTTP body. `private_key_jwt`: Use JSON Web Tokens to authenticate the client. `none`: Used for public clients (native apps, mobile apps) which can not have secrets.',
      }),
    ),
    token_endpoint_auth_signing_alg: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Token Endpoint Signing Algorithm  Requested Client Authentication signing algorithm for the Token Endpoint.',
      }),
    ),
    tos_uri: t.Optional(
      t.String({
        description:
          'OAuth 2.0 Client Terms of Service URI  A URL string pointing to a human-readable terms of service document for the client that describes a contractual relationship between the end-user and the client that the end-user accepts when authorizing the client.',
      }),
    ),
    updated_at: t.Optional(
      t.Date({
        description:
          'OAuth 2.0 Client Last Update Date  UpdatedAt returns the timestamp of the last update.',
      }),
    ),
    userinfo_signed_response_alg: t.Optional(
      t.String({
        description:
          'OpenID Connect Request Userinfo Signed Response Algorithm  JWS alg algorithm [JWA] REQUIRED for signing UserInfo Responses. If this is specified, the response will be JWT [JWT] serialized, and signed using JWS. The default, if omitted, is for the UserInfo Response to return the Claims as a UTF-8 encoded JSON object using the application/json content-type.',
      }),
    ),
  },
  {
    title:
      'OAuth2Client OAuth 2.0 Clients are used to perform OAuth 2.0 and OpenID Connect flows. Usually, OAuth 2.0 clients are generated for applications which want to consume your OAuth 2.0 or OpenID Connect capabilities.',
  },
)

export const OAuth2ConsentRequestOpenIDConnectContextSchema = t.Object(
  {
    acr_values: t.Optional(
      t.Array(t.String(), {
        description:
          'ACRValues is the Authentication AuthorizationContext Class Reference requested in the OAuth 2.0 Authorization request. It is a parameter defined by OpenID Connect and expresses which level of authentication (e.g. 2FA) is required.  OpenID Connect defines it as follows: > Requested Authentication AuthorizationContext Class Reference values. Space-separated string that specifies the acr values that the Authorization Server is being requested to use for processing this Authentication Request, with the values appearing in order of preference. The Authentication AuthorizationContext Class satisfied by the authentication performed is returned as the acr Claim Value, as specified in Section 2. The acr Claim is requested as a Voluntary Claim by this parameter.',
      }),
    ),
    display: t.Optional(
      t.String({
        description:
          'Display is a string value that specifies how the Authorization Server displays the authentication and consent user interface pages to the End-User. The defined values are: page: The Authorization Server SHOULD display the authentication and consent UI consistent with a full User Agent page view. If the display parameter is not specified, this is the default display mode. popup: The Authorization Server SHOULD display the authentication and consent UI consistent with a popup User Agent window. The popup User Agent window should be of an appropriate size for a login-focused dialog and should not obscure the entire window that it is popping up over. touch: The Authorization Server SHOULD display the authentication and consent UI consistent with a device that leverages a touch interface. wap: The Authorization Server SHOULD display the authentication and consent UI consistent with a \\"feature phone\\" type display.  The Authorization Server MAY also attempt to detect the capabilities of the User Agent and present an appropriate display.',
      }),
    ),
    id_token_hint_claims: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          "IDTokenHintClaims are the claims of the ID Token previously issued by the Authorization Server being passed as a hint about the End-User's current or past authenticated session with the Client.",
      }),
    ),
    login_hint: t.Optional(
      t.String({
        description:
          'LoginHint hints about the login identifier the End-User might use to log in (if necessary). This hint can be used by an RP if it first asks the End-User for their e-mail address (or other identifier) and then wants to pass that value as a hint to the discovered authorization service. This value MAY also be a phone number in the format specified for the phone_number Claim. The use of this parameter is optional.',
      }),
    ),
    ui_locales: t.Optional(
      t.Array(t.String(), {
        description:
          'UILocales is the End-User\'id preferred languages and scripts for the user interface, represented as a space-separated list of BCP47 [RFC5646] language tag values, ordered by preference. For instance, the value \\"fr-CA fr en\\" represents a preference for French as spoken in Canada, then French (without a region designation), followed by English (without a region designation). An error SHOULD NOT result if some or all of the requested locales are not supported by the OpenID Provider.',
      }),
    ),
  },
  {
    description:
      'OAuth2ConsentRequestOpenIDConnectContext struct for OAuth2ConsentRequestOpenIDConnectContext',
  },
)

export const OAuth2LoginChallengeParamsSchema = t.Object({})

export const OAuth2LoginRequestSchema = t.Object(
  {
    challenge: t.Optional(
      t.String({
        description:
          'ID is the identifier (\\"login challenge\\") of the login request. It is used to identify the session.',
      }),
    ),
    client: t.Optional(OAuth2ClientSchema),
    oidc_context: t.Optional(OAuth2ConsentRequestOpenIDConnectContextSchema),
    request_url: t.Optional(
      t.String({
        description:
          'RequestURL is the original OAuth 2.0 Authorization URL requested by the OAuth 2.0 client. It is the URL which initiates the OAuth 2.0 Authorization Code or OAuth 2.0 Implicit flow. This URL is typically not needed, but might come in handy if you want to deal with additional request parameters.',
      }),
    ),
    requested_access_token_audience: t.Optional(t.Array(t.String())),
    requested_scope: t.Optional(t.Array(t.String())),
    session_id: t.Optional(
      t.String({
        description:
          'SessionID is the login session ID. If the user-agent reuses a login session (via cookie / remember flag) this ID will remain the same. If the user-agent did not have an existing authentication session (e.g. remember is false) this will be a new random value. This value is used as the \\"sid\\" parameter in the ID Token and in OIDC Front-/Back- channel logout. It\'s value can generally be used to associate consecutive login requests by a certain user.',
      }),
    ),
    skip: t.Optional(
      t.Boolean({
        description:
          'Skip, if true, implies that the client has requested the same scopes from the same user previously. If true, you can skip asking the user to grant the requested scopes, and simply forward the user to the redirect URL.  This feature allows you to update / set session information.',
      }),
    ),
    subject: t.Optional(
      t.String({
        description:
          'Subject is the user ID of the end-user that authenticated. Now, that end user needs to grant or deny the scope requested by the OAuth 2.0 client. If this value is set and `skip` is true, you MUST include this subject type when accepting the login request, or the request will fail.',
      }),
    ),
  },
  { description: 'OAuth2LoginRequest struct for OAuth2LoginRequest' },
)

export const ProviderSchema = t.Object({
  client_id: t.Optional(
    t.String({ description: "The RP's client identifier, issued by the IdP." }),
  ),
  config_url: t.Optional(t.String({ description: 'A full path of the IdP config file.' })),
  domain_hint: t.Optional(
    t.String({
      description:
        'By specifying one of domain_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    }),
  ),
  fields: t.Optional(
    t.Array(t.String(), {
      description:
        'Array of strings that specifies the user information ("name", " email",\n"picture") that RP needs IdP to share with them.\n\nNote: Field API is supported by Chrome 132 and later.',
    }),
  ),
  login_hint: t.Optional(
    t.String({
      description:
        'By specifying one of login_hints values provided by the accounts endpoints,\nthe FedCM dialog selectively shows the specified account.',
    }),
  ),
  nonce: t.Optional(
    t.String({
      description:
        'A random string to ensure the response is issued for this specific request.\nPrevents replay attacks.',
    }),
  ),
  parameters: t.Optional(
    t.Record(t.String(), t.String(), {
      description:
        'Custom object that allows to specify additional key-value parameters:\nscope: A string value containing additional permissions that RP needs to\nrequest, for example " drive.readonly calendar.readonly"\nnonce: A random string to ensure the response is issued for this specific\nrequest. Prevents replay attacks.\n\nOther custom key-value parameters.\n\nNote: parameters is supported from Chrome 132.',
    }),
  ),
})

export const TimeSchema = t.Date()

export const UUIDSchema = t.String()

export const UpdateFedcmFlowBodySchema = t.Object({
  csrf_token: t.String({ description: 'CSRFToken is the anti-CSRF token.' }),
  nonce: t.Optional(
    t.String({
      description:
        'Nonce is the nonce that was used in the `navigator.credentials.get` call. If\nspecified, it must match the `nonce` claim in the token.',
    }),
  ),
  token: t.String({ description: 'Token contains the result of `navigator.credentials.get`.' }),
  transient_payload: t.Optional(
    t.Object({}, { description: 'Transient data to pass along to any webhooks.' }),
  ),
})

export const AuthenticatorAssuranceLevelSchema = t.UnionEnum(['aal0', 'aal1', 'aal2', 'aal3'], {
  title: 'Authenticator Assurance Level (AAL)',
  description:
    'The authenticator assurance level can be one of "aal1", "aal2", or "aal3". A higher number means that it is harder\nfor an attacker to compromise the account.\n\nGenerally, "aal1" implies that one authentication factor was used while AAL2 implies that two factors (e.g.\npassword + TOTP) have been used.\n\nTo learn more about these levels please head over to: https://www.ory.com/kratos/docs/concepts/credentials',
  default: undefined,
})

export const IdentityPatchResponseSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(['create', 'error'], {
        description:
          'The action for this specific patch\ncreate ActionCreate  Create this identity.\nerror ActionError  Error indicates that the patch failed.',
        default: undefined,
      }),
    ),
    error: t.Optional(DefaultErrorSchema),
    identity: t.Optional(
      t.String({ format: 'uuid', description: 'The identity ID payload of this patch' }),
    ),
    patch_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'The ID of this patch response, if an ID was specified in the patch.',
      }),
    ),
  },
  { description: 'Response for a single identity patch' },
)

export const BatchPatchIdentitiesResponseSchema = t.Object(
  {
    identities: t.Optional(
      t.Array(IdentityPatchResponseSchema, {
        description: 'The patch responses for the individual identities.',
      }),
    ),
  },
  { description: 'Patch identities response' },
)

export const ConsistencyRequestParametersSchema = t.Object(
  {
    consistency: t.Optional(
      t.UnionEnum(['', 'strong', 'eventual'], {
        description:
          'Read Consistency Level (preview)\n\nThe read consistency level determines the consistency guarantee for reads:\n\nstrong (slow): The read is guaranteed to return the most recent data committed at the start of the read.\neventual (very fast): The result will return data that is about 4.8 seconds old.\n\nThe default consistency guarantee can be changed in the Ory Network Console or using the Ory CLI with\n`ory patch project --replace \'/previews/default_read_consistency_level="strong"\'`.\n\nSetting the default consistency level to `eventual` may cause regressions in the future as we add consistency\ncontrols to more APIs. Currently, the following APIs will be affected by this setting:\n\n`GET /admin/identities`\n\nThis feature is in preview and only available in Ory Network.\n ConsistencyLevelUnset  ConsistencyLevelUnset is the unset / default consistency level.\nstrong ConsistencyLevelStrong  ConsistencyLevelStrong is the strong consistency level.\neventual ConsistencyLevelEventual  ConsistencyLevelEventual is the eventual consistency level using follower read timestamps.',
        default: undefined,
      }),
    ),
  },
  { description: 'Control API consistency guarantees' },
)

export const ContinueWithVerificationUiFlowSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the verification flow' }),
  url: t.Optional(
    t.String({
      description:
        "The URL of the verification flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
  verifiable_address: t.String({ description: 'The address that should be verified in this flow' }),
})

export const ContinueWithVerificationUiSchema = t.Object(
  {
    action: t.Literal('show_verification_ui', {
      description:
        'Action will always be `show_verification_ui`\nshow_verification_ui ContinueWithActionShowVerificationUIString',
    }),
    flow: ContinueWithVerificationUiFlowSchema,
  },
  { description: 'Indicates, that the UI flow could be continued by showing a verification ui' },
)

export const ContinueWithSetOrySessionTokenSchema = t.Object(
  {
    action: t.Literal('set_ory_session_token', {
      description:
        'Action will always be `set_ory_session_token`\nset_ory_session_token ContinueWithActionSetOrySessionTokenString',
    }),
    ory_session_token: t.String({ description: 'Token is the token of the session' }),
  },
  {
    description:
      'Indicates that a session was issued, and the application should use this token for authenticated requests',
  },
)

export const ContinueWithSettingsUiFlowSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the settings flow' }),
  url: t.Optional(
    t.String({
      description:
        "The URL of the settings flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
})

export const ContinueWithSettingsUiSchema = t.Object(
  {
    action: t.Literal('show_settings_ui', {
      description:
        'Action will always be `show_settings_ui`\nshow_settings_ui ContinueWithActionShowSettingsUIString',
    }),
    flow: ContinueWithSettingsUiFlowSchema,
  },
  { description: 'Indicates, that the UI flow could be continued by showing a settings ui' },
)

export const ContinueWithRecoveryUiFlowSchema = t.Object({
  id: t.String({ format: 'uuid', description: 'The ID of the recovery flow' }),
  url: t.Optional(
    t.String({
      description:
        "The URL of the recovery flow\n\nIf this value is set, redirect the user's browser to this URL. This value is typically unset for native clients / API flows.",
    }),
  ),
})

export const ContinueWithRecoveryUiSchema = t.Object(
  {
    action: t.Literal('show_recovery_ui', {
      description:
        'Action will always be `show_recovery_ui`\nshow_recovery_ui ContinueWithActionShowRecoveryUIString',
    }),
    flow: ContinueWithRecoveryUiFlowSchema,
  },
  { description: 'Indicates, that the UI flow could be continued by showing a recovery ui' },
)

export const ContinueWithRedirectBrowserToSchema = t.Object(
  {
    action: t.Literal('redirect_browser_to', {
      description:
        'Action will always be `redirect_browser_to`\nredirect_browser_to ContinueWithActionRedirectBrowserToString',
    }),
    redirect_browser_to: t.String({ description: 'The URL to redirect the browser to' }),
  },
  { description: 'Indicates, that the UI flow could be continued by showing a recovery ui' },
)

export const ContinueWithDeviceAuthnPinEntryUiDataSchema = t.Object(
  {
    ciphertext: t.String({
      description: 'The base64-encoded HPKE ciphertext of the sealed pin_secret.',
    }),
    enc: t.String({
      description:
        'The base64-encoded HPKE encapsulated key (the `enc` output of the seal\noperation).',
    }),
  },
  {
    title: 'The one-time HPKE-sealed pin_secret material',
    description:
      'Contains the encapsulated key and the sealed ciphertext that the device\nopens with the X25519 transport private key it generated for this\nenrollment or rotation. Open it with HPKE (RFC 9180) using the suite\nDHKEM(X25519, HKDF-SHA256), HKDF-SHA256, AES-128-GCM, the ASCII info\nstring "ory/deviceauthn/pin-secret/v1", and the key\'s client_key_id (its\nASCII hex form) as the AAD.',
  },
)

export const ContinueWithDeviceAuthnPinEntryUiSchema = t.Object(
  {
    action: t.Literal('show_pin_entry_ui', {
      description:
        'Action will always be `show_pin_entry_ui`\nshow_pin_entry_ui ContinueWithActionShowPINEntryUIString',
    }),
    data: ContinueWithDeviceAuthnPinEntryUiDataSchema,
  },
  {
    title: 'Instructs the client to show its PIN entry UI',
    description:
      "Returned after a PIN-protected DeviceAuthn enrollment or secret rotation.\nIt carries the one-time HPKE-sealed pin_secret, which the device opens with\nthe transport private key it generated for this enrollment and binds to the\nuser's PIN. The plaintext secret never leaves the device; the server only\never stores its at-rest ciphertext.\n\nThe enrolled key's client_key_id is not included: it is the SHA-256 fingerprint\nof the device's own public key, which the device derives locally. Non-PIN keys\nneed no client action at all and therefore produce no continue_with.",
  },
)

export const ContinueWithSchema = t.Union([
  ContinueWithVerificationUiSchema,
  ContinueWithSetOrySessionTokenSchema,
  ContinueWithSettingsUiSchema,
  ContinueWithRecoveryUiSchema,
  ContinueWithRedirectBrowserToSchema,
  ContinueWithDeviceAuthnPinEntryUiSchema,
])

export const CourierMessageStatusSchema = t.UnionEnum(
  ['queued', 'sent', 'processing', 'abandoned'],
  { description: "A Message's Status", default: undefined },
)

export const CourierMessageTypeSchema = t.UnionEnum(['email', 'phone'], {
  title: "A Message's Type",
  description: 'It can either be `email` or `phone`',
  default: undefined,
})

export const CreateFedcmFlowResponseSchema = t.Object(
  { csrf_token: t.Optional(t.String()), providers: t.Optional(t.Array(ProviderSchema)) },
  {
    title: 'CreateFedcmFlowResponse',
    description: 'Contains a list of all available FedCM providers.',
  },
)

export const IdentityWithCredentialsOidcConfigProviderSchema = t.Object(
  {
    organization: t.Optional(NullUUIDSchema),
    provider: t.String({
      description:
        'The OpenID Connect provider to link the subject to. Usually something like `google` or `github`.',
    }),
    subject: t.String({
      description:
        'The subject (`sub`) of the OpenID Connect connection. Usually the `sub` field of the ID Token.',
    }),
    use_auto_link: t.Optional(
      t.Boolean({
        description:
          'If set, this credential allows the user to sign in using the OpenID Connect provider without setting the subject first.',
      }),
    ),
  },
  { description: 'Create Identity and Import Social Sign In Credentials Configuration' },
)

export const IdentityWithCredentialsOidcConfigSchema = t.Object({
  providers: t.Optional(
    t.Array(IdentityWithCredentialsOidcConfigProviderSchema, {
      description: 'A list of OpenID Connect Providers',
    }),
  ),
})

export const IdentityWithCredentialsOidcSchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsOidcConfigSchema) },
  { description: 'Create Identity and Import Social Sign In Credentials' },
)

export const IdentityCredentialsWebAuthnAttestationSchema = t.Object(
  {
    authenticator_data: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    client_dataJSON: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    client_data_hash: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 })),
    ),
    object: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    public_key_algorithm: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  },
  {
    title:
      'CredentialWebAuthnAttestation contains information about attestation of a webauthn credential.',
  },
)

export const IdentityCredentialsWebAuthnAuthenticatorSchema = t.Object(
  {
    aaguid: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    clone_warning: t.Optional(t.Boolean()),
    sign_count: t.Optional(t.Integer({ format: 'uint32', maximum: 9007199254740991 })),
  },
  {
    title:
      'AuthenticatorWebAuthn contains information about the authenticator of a webauthn credential.',
  },
)

export const IdentityCredentialsWebAuthnFlagsSchema = t.Object(
  {
    backup_eligible: t.Optional(t.Boolean()),
    backup_state: t.Optional(t.Boolean()),
    user_present: t.Optional(t.Boolean()),
    user_verified: t.Optional(t.Boolean()),
  },
  {
    title: 'CredentialWebAuthnFlags contains information about the flags of a webauthn credential.',
  },
)

export const IdentityCredentialsWebAuthnSchema = t.Object(
  {
    added_at: t.Optional(t.Date()),
    attestation: t.Optional(IdentityCredentialsWebAuthnAttestationSchema),
    attestation_type: t.Optional(t.String()),
    authenticator: t.Optional(IdentityCredentialsWebAuthnAuthenticatorSchema),
    display_name: t.Optional(t.String()),
    flags: t.Optional(IdentityCredentialsWebAuthnFlagsSchema),
    id: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    is_passwordless: t.Optional(t.Boolean()),
    public_key: t.Optional(t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }))),
    transport: t.Optional(t.Array(AuthenticatorTransportSchema)),
  },
  { title: 'CredentialWebAuthn contains information about a webauthn credential.' },
)

export const IdentityCredentialsWebAuthnListSchema = t.Array(IdentityCredentialsWebAuthnSchema)

export const IdentityWithCredentialsPasskeyConfigSchema = t.Object(
  {
    credentials: t.Optional(IdentityCredentialsWebAuthnListSchema),
    user_handle: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }), {
        description: 'UserHandle is the user handle of the webauthn credential.',
      }),
    ),
  },
  { description: 'Create Identity and Import Passkey Credentials Configuration' },
)

export const IdentityWithCredentialsPasskeySchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsPasskeyConfigSchema) },
  { description: 'Create Identity and Import Passkey Credentials' },
)

export const IdentityWithCredentialsPasswordConfigSchema = t.Object(
  {
    hashed_password: t.Optional(
      t.String({
        description:
          'The hashed password in [PHC format](https://www.ory.com/docs/kratos/manage-identities/import-user-accounts-identities#hashed-passwords)',
      }),
    ),
    password: t.Optional(
      t.String({ description: 'The password in plain text if no hash is available.' }),
    ),
    use_password_migration_hook: t.Optional(
      t.Boolean({
        description:
          'If set to true, the password will be migrated using the password migration hook.',
      }),
    ),
  },
  { description: 'Create Identity and Import Password Credentials Configuration' },
)

export const IdentityWithCredentialsPasswordSchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsPasswordConfigSchema) },
  { description: 'Create Identity and Import Password Credentials' },
)

export const IdentityWithCredentialsSamlConfigProviderSchema = t.Object(
  {
    organization: t.Optional(NullUUIDSchema),
    provider: t.String({ description: 'The SAML provider to link the subject to.' }),
    subject: t.String({
      description:
        'The unique subject of the SAML connection. This value must be immutable at the source.',
    }),
  },
  { description: 'Payload of specific SAML provider' },
)

export const IdentityWithCredentialsSamlConfigSchema = t.Object(
  {
    providers: t.Optional(
      t.Array(IdentityWithCredentialsSamlConfigProviderSchema, {
        description: 'A list of SAML Providers',
      }),
    ),
  },
  { description: 'Payload of SAML providers' },
)

export const IdentityWithCredentialsSamlSchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsSamlConfigSchema) },
  { description: 'Payload to import SAML credentials' },
)

export const IdentityWithCredentialsTotpConfigSchema = t.Object(
  {
    totp_url: t.Optional(
      t.String({
        description:
          'TOTPURL is the TOTP URL\n\nFor more details see: https://github.com/google/google-authenticator/wiki/Key-Uri-Format',
      }),
    ),
  },
  { description: 'Create Identity and Import TOTP 2FA Credentials Configuration' },
)

export const IdentityWithCredentialsTotpSchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsTotpConfigSchema) },
  { description: 'Create Identity and Import TOTP 2FA Credentials' },
)

export const IdentityWithCredentialsWebAuthnConfigSchema = t.Object(
  {
    credentials: t.Optional(IdentityCredentialsWebAuthnListSchema),
    user_handle: t.Optional(
      t.Array(t.Integer({ format: 'uint8', maximum: 9007199254740991 }), {
        description: 'UserHandle is the user handle of the webauthn credential.',
      }),
    ),
  },
  { description: 'Create Identity and Import WebAuthn Credentials Configuration' },
)

export const IdentityWithCredentialsWebAuthnSchema = t.Object(
  { config: t.Optional(IdentityWithCredentialsWebAuthnConfigSchema) },
  { description: 'Create Identity and Import WebAuthn Credentials' },
)

export const IdentityWithCredentialsSchema = t.Object(
  {
    lookup_secret: t.Optional(AdminIdentityImportCredentialsLookupSecretSchema),
    oidc: t.Optional(IdentityWithCredentialsOidcSchema),
    passkey: t.Optional(IdentityWithCredentialsPasskeySchema),
    password: t.Optional(IdentityWithCredentialsPasswordSchema),
    saml: t.Optional(IdentityWithCredentialsSamlSchema),
    totp: t.Optional(IdentityWithCredentialsTotpSchema),
    webauthn: t.Optional(IdentityWithCredentialsWebAuthnSchema),
  },
  { description: 'Create Identity and Import Credentials' },
)

export const RecoveryIdentityAddressSchema = t.Object({
  break_glass_for_organization: t.Optional(NullUUIDSchema),
  created_at: t.Optional(
    t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  id: t.Optional(t.String({ format: 'uuid' })),
  updated_at: t.Optional(
    t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  value: t.String(),
  via: t.String(),
})

export const IdentityVerifiableAddressStatusSchema = t.String({
  description:
    'VerifiableAddressStatus must not exceed 16 characters as that is the limitation in the SQL Schema',
})

export const VerifiableIdentityAddressSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2014-01-01T23:28:56.782Z', description: 'When this entry was created' }),
    ),
    id: t.Optional(t.String({ format: 'uuid', description: 'The ID' })),
    status: IdentityVerifiableAddressStatusSchema,
    updated_at: t.Optional(
      t.Date({
        example: '2014-01-01T23:28:56.782Z',
        description: 'When this entry was last updated',
      }),
    ),
    value: t.String({ description: 'The address value\n\nexample foo@user.com' }),
    verified: t.Boolean({
      example: true,
      description: 'Indicates if the address has already been verified',
    }),
    verified_at: t.Optional(NullTime2Schema),
    via: t.UnionEnum(['email', 'sms'], {
      example: 'email',
      description: 'The delivery method',
      default: undefined,
    }),
  },
  { description: "VerifiableAddress is an identity's verifiable address" },
)

export const CreateIdentityBodySchema = t.Object(
  {
    credentials: t.Optional(IdentityWithCredentialsSchema),
    external_id: t.Optional(
      t.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    metadata_admin: t.Optional(t.Unknown()),
    metadata_public: t.Optional(t.Unknown()),
    organization_id: t.Optional(NullUUIDSchema),
    recovery_addresses: t.Optional(
      t.Array(RecoveryIdentityAddressSchema, {
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.\n\nUse this structure to import recovery addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      }),
    ),
    region: t.Optional(
      t.UnionEnum(
        ['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'],
        {
          description:
            'Region is the Ory Network region this identity will be created in.\nOptional; defaults to the project home region if omitted. Only effective\non the Ory Network.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
          default: undefined,
        },
      ),
    ),
    schema_id: t.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
    }),
    state: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
        default: undefined,
      }),
    ),
    traits: t.Object(
      {},
      {
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_url`.",
      },
    ),
    verifiable_addresses: t.Optional(
      t.Array(VerifiableIdentityAddressSchema, {
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.\n\nUse this structure to import verified addresses for an identity. Please keep in mind\nthat the address needs to be represented in the Identity Schema or this field will be overwritten\non the next identity update.',
      }),
    ),
  },
  { description: 'Create Identity Body' },
)

export const SelfServiceFlowTypeSchema = t.String({
  title: 'Type is the flow type.',
  description: 'The flow type can either be `api` or `browser`.',
})

export const CreateRecoveryCodeForIdentityBodySchema = t.Object(
  {
    expires_in: t.Optional(
      t.String({
        pattern: '^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$',
        description:
          'Code Expires In\n\nThe recovery code will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      }),
    ),
    flow_type: t.Optional(SelfServiceFlowTypeSchema),
    identity_id: t.String({
      format: 'uuid',
      description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
    }),
  },
  { description: 'Create Recovery Code for Identity Request Body' },
)

export const CreateRecoveryLinkForIdentityBodySchema = t.Object(
  {
    expires_in: t.Optional(
      t.String({
        pattern: '^([0-9]+([.][0-9]+)?(ns|us|µs|ms|s|m|h))+$',
        description:
          'Link Expires In\n\nThe recovery link will expire after that amount of time has passed. Defaults to the configuration value of\n`selfservice.methods.code.config.lifespan`.',
      }),
    ),
    identity_id: t.String({
      format: 'uuid',
      description: "Identity to Recover\n\nThe identity's ID you wish to recover.",
    }),
  },
  { description: 'Create Recovery Link for Identity Request Body' },
)

export const CreateTestLoginFlowBodySchema = t.Object(
  {
    provider_id: t.String({
      maxLength: 255,
      description:
        'ID of the OIDC provider to test. Must match a provider configured on\nthe project that serves this request.',
    }),
  },
  { title: 'Request body for creating a test OIDC login flow.' },
)

export const DeleteMySessionsCountSchema = t.Object(
  {
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of sessions that were revoked.',
      }),
    ),
  },
  { description: 'Deleted Session Count' },
)

export const GenericErrorSchema = t.Object({
  code: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 404,
      description: 'The status code',
    }),
  ),
  debug: t.Optional(
    t.String({
      example: 'SQL field "foo" is not a bool.',
      description:
        'Debug information\n\nThis field is often not exposed to protect against leaking\nsensitive information.',
    }),
  ),
  details: t.Optional(
    t.Object({}, { additionalProperties: false, description: 'Further error details' }),
  ),
  id: t.Optional(
    t.String({
      description:
        'The error ID\n\nUseful when trying to identify various errors in application logic.',
    }),
  ),
  message: t.String({
    example: 'The resource could not be found',
    description: "Error message\n\nThe error's message.",
  }),
  reason: t.Optional(
    t.String({
      example: 'User with ID 1234 does not exist.',
      description: 'A human-readable reason for the error',
    }),
  ),
  request: t.Optional(
    t.String({
      example: 'd7ef54b1-ec15-46e6-bccb-524b82c035e6',
      description:
        'The request ID\n\nThe request ID is often exposed internally in order to trace\nerrors across service architectures. This is often a UUID.',
    }),
  ),
  status: t.Optional(t.String({ example: 'Not Found', description: 'The status description' })),
})

export const ErrorAuthenticatorAssuranceLevelNotSatisfiedSchema = t.Object(
  {
    error: t.Optional(GenericErrorSchema),
    redirect_browser_to: t.Optional(
      t.String({ description: 'Points to where to redirect the user to next.' }),
    ),
  },
  { title: 'Is returned when an active session was found but the requested AAL is not satisfied.' },
)

export const ErrorGenericSchema = t.Object(
  { error: GenericErrorSchema },
  { title: 'JSON API Error Response', description: 'The standard Ory JSON API error format.' },
)

export const ErrorBrowserLocationChangeRequiredSchema = t.Object(
  {
    error: t.Optional(ErrorGenericSchema),
    redirect_browser_to: t.Optional(
      t.String({ description: 'Points to where to redirect the user to next.' }),
    ),
  },
  { title: 'Is sent when a flow requires a browser to change its location.' },
)

export const ErrorFlowReplacedSchema = t.Object(
  {
    error: t.Optional(GenericErrorSchema),
    use_flow_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      }),
    ),
  },
  { description: 'Is sent when a flow is replaced by a different flow of the same class' },
)

export const FlowErrorSchema = t.Object({
  created_at: t.Optional(
    t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
  error: t.Optional(t.Object({})),
  id: t.String({ format: 'uuid', description: 'ID of the error container.' }),
  updated_at: t.Optional(
    t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  ),
})

export const HealthNotReadyStatusSchema = t.Object(
  {
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { title: 'The not ready status of the service.' },
)

export const HealthStatusSchema = t.Object(
  { status: t.Optional(t.String({ description: 'Status always contains "ok".' })) },
  { title: 'The health status of the service.' },
)

export const IdentityCredentialsSchema = t.Object(
  {
    config: t.Optional(JSONRawMessageSchema),
    created_at: t.Optional(
      t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
    identifiers: t.Optional(
      t.Array(t.String(), {
        description:
          'Identifiers represent a list of unique identifiers this credential type matches.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'Type discriminates between different types of credentials.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
          default: undefined,
        },
      ),
    ),
    updated_at: t.Optional(
      t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
    version: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Version refers to the version of the credential. Useful when changing the config schema.',
      }),
    ),
  },
  { description: 'Credentials represents a specific credential type' },
)

export const NullJsonRawMessageSchema = t.Unknown()

export const IdentityTraitsSchema = t.Unknown()

export const IdentitySchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
    credentials: t.Optional(
      t.Record(t.String(), IdentityCredentialsSchema, {
        description:
          'Credentials represents all credentials that can be used for authenticating this identity.',
      }),
    ),
    external_id: t.Optional(
      t.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    id: t.String({
      format: 'uuid',
      description:
        "ID is the identity's unique identifier.\n\nThe Identity ID can not be changed and can not be chosen. This ensures future\ncompatibility and optimization for distributed stores such as CockroachDB.",
    }),
    metadata_admin: t.Optional(NullJsonRawMessageSchema),
    metadata_public: t.Optional(NullJsonRawMessageSchema),
    organization_id: t.Optional(NullUUIDSchema),
    recovery_addresses: t.Optional(
      t.Array(RecoveryIdentityAddressSchema, {
        description:
          'RecoveryAddresses contains all the addresses that can be used to recover an identity.',
      }),
    ),
    region: t.Optional(
      t.UnionEnum(
        ['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'],
        {
          description:
            'Region is the Ory Network region this identity is homed in. Set by\nthe multi-region persister; empty on OSS and single-region deployments.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
          default: undefined,
        },
      ),
    ),
    schema_id: t.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits.",
    }),
    schema_url: t.String({
      description:
        "SchemaURL is the URL of the endpoint where the identity's traits schema can be fetched from.\n\nformat: url",
    }),
    state: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        description:
          "State is the identity's state.\n\nThis value has currently no effect.\nactive StateActive\ninactive StateInactive",
        default: undefined,
      }),
    ),
    state_changed_at: t.Optional(NullTime2Schema),
    traits: IdentityTraitsSchema,
    updated_at: t.Optional(
      t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
    verifiable_addresses: t.Optional(
      t.Array(VerifiableIdentityAddressSchema, {
        description:
          'VerifiableAddresses contains all the addresses that can be verified by the user.',
      }),
    ),
  },
  {
    title: 'Identity represents an Ory Kratos identity',
    description:
      'An [identity](https://www.ory.com/docs/kratos/concepts/identity-user-model) represents a (human) user in Ory.',
  },
)

export const IdentityCredentialsCodeAddressSchema = t.Object({
  address: t.Optional(t.String({ description: 'The address for this code' })),
  channel: t.Optional(CodeChannelSchema),
})

export const IdentityCredentialsCodeSchema = t.Object(
  { addresses: t.Optional(t.Array(IdentityCredentialsCodeAddressSchema)) },
  { description: 'CredentialsCode represents a one time login/registration code' },
)

export const IdentityCredentialsOidcProviderSchema = t.Object(
  {
    initial_access_token: t.Optional(t.String()),
    initial_id_token: t.Optional(t.String()),
    initial_refresh_token: t.Optional(t.String()),
    organization: t.Optional(t.String()),
    provider: t.Optional(t.String()),
    subject: t.Optional(t.String()),
    use_auto_link: t.Optional(t.Boolean()),
  },
  {
    title:
      'CredentialsOIDCProvider is contains a specific OpenID COnnect credential for a particular connection (e.g. Google).',
  },
)

export const IdentityCredentialsOidcSchema = t.Object(
  { providers: t.Optional(t.Array(IdentityCredentialsOidcProviderSchema)) },
  { title: 'CredentialsOIDC is contains the configuration for credentials of the type oidc.' },
)

export const IdentityCredentialsPasswordSchema = t.Object(
  {
    hashed_password: t.Optional(
      t.String({ description: 'HashedPassword is a hash-representation of the password.' }),
    ),
    use_password_migration_hook: t.Optional(
      t.Boolean({
        description:
          'UsePasswordMigrationHook is set to true if the password should be migrated\nusing the password migration hook. If set, and the HashedPassword is empty, a\nwebhook will be called during login to migrate the password.',
      }),
    ),
  },
  {
    title:
      'CredentialsPassword is contains the configuration for credentials of the type password.',
  },
)

export const IdentityPatchSchema = t.Object(
  {
    create: t.Optional(CreateIdentityBodySchema),
    patch_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The ID of this patch.\n\nThe patch ID is optional. If specified, the ID will be returned in the\nresponse, so consumers of this API can correlate the response with the\npatch.',
      }),
    ),
  },
  { description: 'Payload for patching an identity' },
)

export const IdentitySchemaSchema = t.Object({}, { description: 'Raw JSON Schema' })

export const IdentitySchemaContainerSchema = t.Object(
  {
    id: t.String({ description: 'The ID of the Identity JSON Schema' }),
    schema: t.Object({}, { description: 'The actual Identity JSON Schema' }),
  },
  { description: 'An Identity JSON Schema Container' },
)

export const IdentitySchemasSchema = t.Array(IdentitySchemaContainerSchema, {
  description: 'List of Identity JSON Schemas',
})

export const JsonPatchSchema = t.Object(
  {
    from: t.Optional(
      t.String({
        example: '/name',
        description:
          'This field is used together with operation "move" and uses JSON Pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
      }),
    ),
    op: t.String({
      example: 'replace',
      description:
        'The operation to be performed. One of "add", "remove", "replace", "move", "copy", or "test".',
    }),
    path: t.String({
      example: '/name',
      description:
        'The path to the target path. Uses JSON pointer notation.\n\nLearn more [about JSON Pointers](https://datatracker.ietf.org/doc/html/rfc6901#section-5).',
    }),
    value: t.Optional(t.Unknown()),
  },
  { description: 'A JSONPatch document as defined by RFC 6902' },
)

export const JsonPatchDocumentSchema = t.Array(JsonPatchSchema, {
  description: 'A JSONPatchDocument request',
})

export const LoginFlowTestStepErrorSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Human-readable message describing the failure.' }),
    ),
    reason: t.Optional(
      t.String({
        description:
          'Short classification of the failure cause (for example,\n"access_denied" or "traits_invalid").',
      }),
    ),
    step: t.Optional(
      t.String({
        description:
          'Machine-readable identifier of the failed step (for example,\n"token_exchange" or "schema_validate").',
      }),
    ),
  },
  {
    title: 'Classified failure of a step in an OIDC test round-trip.',
    description:
      'Populated when any step (token exchange, claims decode, Jsonnet\nevaluation, schema validation) cannot complete.',
  },
)

export const LoginFlowTestSchemaValidationErrorSchema = t.Object(
  {
    message: t.Optional(
      t.String({ description: 'Human-readable description of the validation failure.' }),
    ),
    path: t.Optional(
      t.String({ description: 'JSON pointer to the field that failed validation.' }),
    ),
  },
  {
    description:
      'One identity-schema validation failure recorded while evaluating the\ntraits produced by the Jsonnet mapper.',
  },
)

export const LoginFlowTestDebugPayloadSchema = t.Object(
  {
    error: t.Optional(LoginFlowTestStepErrorSchema),
    id_token_claims: t.Optional(
      t.Record(t.String(), t.Unknown(), { description: 'Claims extracted from the ID token.' }),
    ),
    jsonnet_input: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Input JSON that was fed into the Jsonnet mapper.',
      }),
    ),
    jsonnet_mapper_url: t.Optional(
      t.String({ description: 'URL of the Jsonnet mapper that was executed on the claims.' }),
    ),
    jsonnet_output: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: 'Output JSON returned by the Jsonnet mapper.',
      }),
    ),
    jsonnet_stderr: t.Optional(
      t.String({ description: 'Anything the Jsonnet mapper wrote to standard error.' }),
    ),
    schema_validation_errors: t.Optional(
      t.Array(LoginFlowTestSchemaValidationErrorSchema, {
        description: 'Identity-schema validation errors produced from the mapped traits.',
      }),
    ),
    userinfo: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description: "Claims returned from the provider's userinfo endpoint, if any.",
      }),
    ),
  },
  {
    title: 'Diagnostic payload captured during a test-mode OIDC round-trip.',
    description:
      'Contains the parsed claims, the Jsonnet mapper input and output, and any\nschema validation errors. Bearer tokens (id_token, access_token,\nrefresh_token) are intentionally excluded to limit the blast radius of\nthe debug payload leaking through audit logs or admin browsers.',
  },
)

export const LoginFlowTestContextSchema = t.Object(
  {
    debug_payload: t.Optional(LoginFlowTestDebugPayloadSchema),
    provider_id: t.String({ description: 'The ID of the OIDC provider this test flow targets.' }),
  },
  {
    description:
      "Admin-test extension of a login flow. Populated only for flows created by\nthe admin test endpoint; included in the flow's API response so the admin\nUI can render the pre-scoped provider and (once captured) the debug\nround-trip result.",
  },
)

export const UiTextSchema = t.Object({
  context: t.Optional(
    t.Object({}, { description: "The message's context. Useful when customizing messages." }),
  ),
  id: IDSchema,
  text: t.String({ description: 'The message text. Written in american english.' }),
  type: t.UnionEnum(['info', 'error', 'success'], {
    description: 'The message type.\ninfo Info\nerror Error\nsuccess Success',
    default: undefined,
  }),
})

export const UiTextsSchema = t.Array(UiTextSchema)

export const UiNodeInputAttributesOptionSchema = t.Object(
  { value: t.Unknown() },
  {
    description:
      'Represents a single selectable value for an input whose JSON schema\ndefined an `enum`. The value is always a scalar JSON type (string, number,\nor boolean) serialized verbatim from the schema. When present, clients\nshould render the parent input as a select/dropdown.',
  },
)

export const UiNodeInputAttributesSchema = t.Object(
  {
    autocomplete: t.Optional(
      t.UnionEnum(
        [
          'email',
          'tel',
          'url',
          'current-password',
          'new-password',
          'one-time-code',
          'username',
          'username webauthn',
        ],
        {
          description:
            'The autocomplete attribute for the input.\nemail InputAttributeAutocompleteEmail\ntel InputAttributeAutocompleteTel\nurl InputAttributeAutocompleteUrl\ncurrent-password InputAttributeAutocompleteCurrentPassword\nnew-password InputAttributeAutocompleteNewPassword\none-time-code InputAttributeAutocompleteOneTimeCode\nusername InputAttributeAutocompleteUsername\nusername webauthn InputAttributeAutocompleteUsernameWebauthn',
          default: undefined,
        },
      ),
    ),
    disabled: t.Boolean({ description: "Sets the input's disabled field to true or false." }),
    label: t.Optional(UiTextSchema),
    maxlength: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: "MaxLength may contain the input's maximum length.",
      }),
    ),
    name: t.String({ description: "The input's element name." }),
    node_type: t.Literal('input', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "input".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    onclick: t.Optional(
      t.String({
        description:
          'OnClick may contain javascript which should be executed on click. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnClick requires the use of eval() which is a security risk. Use OnClickTrigger instead.',
      }),
    ),
    onclickTrigger: t.Optional(
      t.UnionEnum(
        [
          'oryWebAuthnRegistration',
          'oryWebAuthnLogin',
          'oryPasskeyLogin',
          'oryPasskeyLoginAutocompleteInit',
          'oryPasskeyRegistration',
          'oryPasskeySettingsRegistration',
        ],
        {
          description:
            'OnClickTrigger may contain a WebAuthn trigger which should be executed on click.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
          default: undefined,
        },
      ),
    ),
    onload: t.Optional(
      t.String({
        description:
          'OnLoad may contain javascript which should be executed on load. This is primarily\nused for WebAuthn.\n\nDeprecated: Using OnLoad requires the use of eval() which is a security risk. Use OnLoadTrigger instead.',
      }),
    ),
    onloadTrigger: t.Optional(
      t.UnionEnum(
        [
          'oryWebAuthnRegistration',
          'oryWebAuthnLogin',
          'oryPasskeyLogin',
          'oryPasskeyLoginAutocompleteInit',
          'oryPasskeyRegistration',
          'oryPasskeySettingsRegistration',
        ],
        {
          description:
            'OnLoadTrigger may contain a WebAuthn trigger which should be executed on load.\n\nThe trigger maps to a JavaScript function provided by Ory, which triggers actions such as PassKey registration or login.\noryWebAuthnRegistration WebAuthnTriggersWebAuthnRegistration\noryWebAuthnLogin WebAuthnTriggersWebAuthnLogin\noryPasskeyLogin WebAuthnTriggersPasskeyLogin\noryPasskeyLoginAutocompleteInit WebAuthnTriggersPasskeyLoginAutocompleteInit\noryPasskeyRegistration WebAuthnTriggersPasskeyRegistration\noryPasskeySettingsRegistration WebAuthnTriggersPasskeySettingsRegistration',
          default: undefined,
        },
      ),
    ),
    options: t.Optional(
      t.Array(UiNodeInputAttributesOptionSchema, {
        description:
          'The allowed values for the input when the underlying JSON schema\ndefines an `enum`. When present, clients should render the field as a\nselect/dropdown rather than a free-form text input. When absent,\nclients continue to render a plain text input, so this field is\nbackward compatible with UIs that do not look at it.',
      }),
    ),
    pattern: t.Optional(t.String({ description: "The input's pattern." })),
    required: t.Optional(t.Boolean({ description: 'Mark this input field as required.' })),
    type: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The input's element type.\ntext InputAttributeTypeText\npassword InputAttributeTypePassword\nnumber InputAttributeTypeNumber\ncheckbox InputAttributeTypeCheckbox\nhidden InputAttributeTypeHidden\nemail InputAttributeTypeEmail\ntel InputAttributeTypeTel\nsubmit InputAttributeTypeSubmit\nbutton InputAttributeTypeButton\ndatetime-local InputAttributeTypeDateTimeLocal\ndate InputAttributeTypeDate\nurl InputAttributeTypeURI",
        default: undefined,
      },
    ),
    value: t.Optional(t.Unknown()),
  },
  { description: 'InputAttributes represents the attributes of an input node' },
)

export const UiNodeTextAttributesSchema = t.Object(
  {
    id: t.String({ description: 'A unique identifier' }),
    node_type: t.Literal('text', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "text".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    text: UiTextSchema,
  },
  { title: 'TextAttributes represents the attributes of a text node.' },
)

export const UiNodeImageAttributesSchema = t.Object(
  {
    height: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Height of the image',
    }),
    id: t.String({ description: 'A unique identifier' }),
    node_type: t.Literal('img', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "img".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    src: t.String({ description: "The image's source URL.\n\nformat: uri" }),
    width: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Width of the image',
    }),
  },
  { title: 'ImageAttributes represents the attributes of an image node.' },
)

export const UiNodeAnchorAttributesSchema = t.Object(
  {
    href: t.String({ description: "The link's href (destination) URL.\n\nformat: uri" }),
    id: t.String({ description: 'A unique identifier' }),
    node_type: t.Literal('a', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0.  In this struct it technically always is "a".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    title: UiTextSchema,
  },
  { title: 'AnchorAttributes represents the attributes of an anchor node.' },
)

export const UiNodeScriptAttributesSchema = t.Object(
  {
    async: t.Boolean({ description: 'The script async type' }),
    crossorigin: t.String({ description: 'The script cross origin policy' }),
    id: t.String({ description: 'A unique identifier' }),
    integrity: t.String({ description: "The script's integrity hash" }),
    node_type: t.Literal('script', {
      description:
        'NodeType represents this node\'s types. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
    nonce: t.String({
      description:
        'Nonce for CSP\n\nA nonce you may want to use to improve your Content Security Policy.\nYou do not have to use this value but if you want to improve your CSP\npolicies you may use it. You can also choose to use your own nonce value!',
    }),
    referrerpolicy: t.String({ description: 'The script referrer policy' }),
    src: t.String({ description: 'The script source' }),
    type: t.String({ description: 'The script MIME type' }),
  },
  { title: 'ScriptAttributes represent script nodes which load javascript.' },
)

export const UiNodeDivisionAttributesSchema = t.Object(
  {
    class: t.Optional(
      t.String({ description: 'A classname that should be rendered into the DOM.' }),
    ),
    data: t.Optional(
      t.Record(t.String(), t.String(), {
        description:
          'Data is a map of key-value pairs that are passed to the division.\n\nThey may be used for `data-...` attributes.',
      }),
    ),
    id: t.String({ description: 'A unique identifier' }),
    node_type: t.Literal('div', {
      description:
        'NodeType represents this node\'s type. It is a mirror of `node.type` and\nis primarily used to allow compatibility with OpenAPI 3.0. In this struct it technically always is "script".\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division',
    }),
  },
  {
    title: 'DivisionAttributes represent a division section.',
    description:
      'Division sections are used for interactive widgets that require a hook in the DOM / view.',
  },
)

export const UiNodeAttributesSchema = t.Union(
  [
    UiNodeInputAttributesSchema,
    UiNodeTextAttributesSchema,
    UiNodeImageAttributesSchema,
    UiNodeAnchorAttributesSchema,
    UiNodeScriptAttributesSchema,
    UiNodeDivisionAttributesSchema,
  ],
  { title: 'Attributes represents a list of attributes (e.g. `href="foo"` for links).' },
)

export const UiNodeMetaSchema = t.Object(
  { label: t.Optional(UiTextSchema) },
  {
    title: "A Node's Meta Information",
    description:
      'This might include a label and other information that can optionally\nbe used to render UIs.',
  },
)

export const UiNodeSchema = t.Object(
  {
    attributes: UiNodeAttributesSchema,
    group: t.UnionEnum(
      [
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
      ],
      {
        description:
          'Group specifies which group (e.g. password authenticator) this node belongs to.\ndefault DefaultGroup\npassword PasswordGroup\noidc OpenIDConnectGroup\nprofile ProfileGroup\nlink LinkGroup\ncode CodeGroup\ntotp TOTPGroup\nlookup_secret LookupGroup\nwebauthn WebAuthnGroup\npasskey PasskeyGroup\nidentifier_first IdentifierFirstGroup\ncaptcha CaptchaGroup\nsaml SAMLGroup\ndeviceauthn DeviceAuthnGroup',
        default: undefined,
      },
    ),
    messages: UiTextsSchema,
    meta: UiNodeMetaSchema,
    type: t.UnionEnum(['text', 'input', 'img', 'a', 'script', 'div'], {
      description:
        "The node's type\ntext Text\ninput Input\nimg Image\na Anchor\nscript Script\ndiv Division",
      default: undefined,
    }),
  },
  {
    title: "Node represents a flow's nodes",
    description:
      'Nodes are represented as HTML elements or their native UI equivalents. For example,\na node can be an `<img>` tag, or an `<input element>` but also `some plain text`.',
  },
)

export const UiNodesSchema = t.Array(UiNodeSchema)

export const UiContainerSchema = t.Object(
  {
    action: t.String({
      description:
        'Action should be used as the form action URL `<form action="{{ .Action }}" method="post">`.',
    }),
    messages: t.Optional(UiTextsSchema),
    method: t.String({ description: 'Method is the form method (e.g. POST)' }),
    nodes: UiNodesSchema,
  },
  {
    description:
      'Container represents a HTML Form. The container can work with both HTTP Form and JSON requests',
  },
)

export const LoginFlowSchema = t.Object(
  {
    active: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The active login method\n\nIf set contains the login method used. If the flow is new, it is unset.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
          default: undefined,
        },
      ),
    ),
    created_at: t.Optional(
      t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
    expires_at: t.Date({
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
    }),
    id: t.String({
      format: 'uuid',
      description:
        "ID represents the flow's unique ID. When performing the login flow, this\nrepresents the id in the login UI's query parameter: http://<selfservice.flows.login.ui_url>/?flow=<flow_id>",
    }),
    identity_schema: t.Optional(
      t.String({
        description:
          'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
      }),
    ),
    issued_at: t.Date({ description: 'IssuedAt is the time (UTC) when the flow started.' }),
    oauth2_login_challenge: t.Optional(
      t.String({
        description:
          'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
      }),
    ),
    oauth2_login_request: t.Optional(OAuth2LoginRequestSchema),
    organization_id: t.Optional(NullUUIDSchema),
    refresh: t.Optional(
      t.Boolean({
        description: 'Refresh stores whether this login flow should enforce re-authentication.',
      }),
    ),
    request_url: t.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    requested_aal: t.Optional(AuthenticatorAssuranceLevelSchema),
    return_to: t.Optional(
      t.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    session_token_exchange_code: t.Optional(
      t.String({
        description:
          'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the login flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the login flow.',
      }),
    ),
    state: t.Unknown(),
    test_context: t.Optional(LoginFlowTestContextSchema),
    transient_payload: t.Optional(
      t.Object(
        {},
        {
          description:
            'TransientPayload is used to pass data from the login to hooks and email templates',
        },
      ),
    ),
    type: SelfServiceFlowTypeSchema,
    ui: UiContainerSchema,
    updated_at: t.Optional(
      t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
    ),
  },
  {
    title: 'Login Flow',
    description:
      'This object represents a login flow. A login flow is initiated at the "Initiate Login API / Browser Flow"\nendpoint by a client.\n\nOnce a login flow is completed successfully, a session cookie or session token will be issued.',
  },
)

export const LoginFlowStateSchema = t.UnionEnum(
  ['choose_method', 'sent_email', 'passed_challenge'],
  {
    title: 'Login flow state (experimental)',
    description:
      'The experimental state represents the state of a login flow. This field is EXPERIMENTAL and subject to change!',
    default: undefined,
  },
)

export const LogoutFlowSchema = t.Object(
  {
    logout_token: t.String({
      description: 'LogoutToken can be used to perform logout using AJAX.',
    }),
    logout_url: t.String({
      description: 'LogoutURL can be opened in a browser to sign the user out.\n\nformat: uri',
    }),
  },
  { description: 'Logout Flow' },
)

export const ManageSessionsBodySchema = t.Object(
  {
    action: t.UnionEnum(['disable', 'delete'], {
      description:
        'Action to perform on the matching sessions.\ndisable ManageSessionsActionDisable\ndelete ManageSessionsActionDelete',
      default: undefined,
    }),
    identities: t.Optional(
      t.Array(t.String(), {
        description:
          'Identity IDs whose sessions should be disabled or deleted, or `["*"]`\nto operate on every session in the network. Mutually exclusive with\n`sessions`.',
      }),
    ),
    sessions: t.Optional(
      t.Array(t.String(), {
        description:
          'Session IDs to disable or delete. Mutually exclusive with `identities`.\nThe wildcard `["*"]` is not accepted in this field — pass\n`identities: ["*"]` to scope the operation to every session in the\nnetwork.',
      }),
    ),
  },
  {
    title: 'Manage Sessions Body',
    description:
      'Body for the bulk session management endpoint. Exactly one of `identities`\nor `sessions` must be provided. To operate on every session in the network,\npass `identities: ["*"]` — the wildcard must appear alone, never mixed with\nexplicit IDs.',
  },
)

export const ManageSessionsResponseSchema = t.Object(
  {
    more: t.Optional(
      t.Boolean({
        description:
          'True when the call reached the per-call batch limit and additional\nmatching rows may remain. Always false for explicit-IDs requests.',
      }),
    ),
    processed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'Number of sessions processed in this call. For `disable`, counts only\nsessions that were active before the call (already-inactive sessions\nare skipped). For `delete`, counts every matching row removed.',
      }),
    ),
  },
  {
    title: 'Manage Sessions Response',
    description:
      'Response body for the bulk session management endpoint. Reports how many\nrows the call processed and, for the wildcard variant, whether the network\nstill has matching rows left. Explicit-IDs requests always return\n`more: false`. Wildcard callers drain the network by re-issuing the same\nrequest while `more` is `true`.',
  },
)

export const MessageDispatchSchema = t.Object(
  {
    created_at: t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
    error: t.Optional(JSONRawMessageSchema),
    id: t.String({ format: 'uuid', description: 'The ID of this message dispatch' }),
    message_id: t.String({ format: 'uuid', description: 'The ID of the message being dispatched' }),
    status: t.UnionEnum(['failed', 'success'], {
      description:
        'The status of this dispatch\nEither "failed" or "success"\nfailed CourierMessageDispatchStatusFailed\nsuccess CourierMessageDispatchStatusSuccess',
      default: undefined,
    }),
    updated_at: t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
  },
  {
    description:
      'MessageDispatch represents an attempt of sending a courier message\nIt contains the status of the attempt (failed or successful) and the error if any occured',
  },
)

export const MessageSchema = t.Object({
  body: t.String(),
  channel: t.Optional(t.String()),
  created_at: t.Date({ description: 'CreatedAt is a helper struct field for gobuffalo.pop.' }),
  dispatches: t.Optional(
    t.Array(MessageDispatchSchema, {
      description:
        'Dispatches store information about the attempts of delivering a message\nMay contain an error if any happened, or just the `success` state.',
    }),
  ),
  id: t.String({ format: 'uuid' }),
  recipient: t.String(),
  send_count: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  status: CourierMessageStatusSchema,
  subject: t.String(),
  template_type: t.UnionEnum(
    [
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
    ],
    {
      description:
        '\nrecovery_invalid TypeRecoveryInvalid\nrecovery_valid TypeRecoveryValid\nrecovery_code_invalid TypeRecoveryCodeInvalid\nrecovery_code_valid TypeRecoveryCodeValid\nverification_invalid TypeVerificationInvalid\nverification_valid TypeVerificationValid\nverification_code_invalid TypeVerificationCodeInvalid\nverification_code_valid TypeVerificationCodeValid\nstub TypeTestStub\nlogin_code_valid TypeLoginCodeValid\nregistration_code_valid TypeRegistrationCodeValid\nverifiable_address_changed TypeVerifiableAddressChanged\nauthenticator_key_added TypeAuthenticatorKeyAdded',
      default: undefined,
    },
  ),
  type: CourierMessageTypeSchema,
  updated_at: t.Date({ description: 'UpdatedAt is a helper struct field for gobuffalo.pop.' }),
})

export const NeedsPrivilegedSessionErrorSchema = t.Object(
  {
    error: t.Optional(GenericErrorSchema),
    redirect_browser_to: t.String({ description: 'Points to where to redirect the user to next.' }),
  },
  { title: 'Is sent when a privileged session is required to perform the settings update.' },
)

export const NullInt64Schema = t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])

export const PatchIdentitiesBodySchema = t.Object(
  {
    identities: t.Optional(
      t.Array(IdentityPatchSchema, {
        description: 'Identities holds the list of patches to apply\n\nrequired',
      }),
    ),
  },
  { description: 'Patch Identities Body' },
)

export const PerformNativeLogoutBodySchema = t.Object(
  {
    session_token: t.String({ description: 'The Session Token\n\nInvalidate this session token.' }),
  },
  { description: 'Perform Native Logout Request Body' },
)

export const RecoveryCodeForIdentitySchema = t.Object(
  {
    expires_at: t.Optional(
      t.Date({
        description:
          'Expires At is the timestamp of when the recovery flow expires\n\nThe timestamp when the recovery code expires.',
      }),
    ),
    recovery_code: t.String({
      description: 'RecoveryCode is the code that can be used to recover the account',
    }),
    recovery_link: t.String({
      description:
        'RecoveryLink with flow\n\nThis link opens the recovery UI with an empty `code` field.',
    }),
  },
  {
    title: 'Recovery Code for Identity',
    description: 'Used when an administrator creates a recovery code for an identity.',
  },
)

export const RecoveryFlowSchema = t.Object(
  {
    active: t.Optional(
      t.String({
        description:
          'Active, if set, contains the recovery method that is being used. It is initially\nnot set.',
      }),
    ),
    continue_with: t.Optional(
      t.Array(ContinueWithSchema, {
        description: 'Contains possible actions that could follow this flow',
      }),
    ),
    expires_at: t.Date({
      description:
        'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to update the setting,\na new request has to be initiated.',
    }),
    id: t.String({
      format: 'uuid',
      description:
        "ID represents the request's unique ID. When performing the recovery flow, this\nrepresents the id in the recovery ui's query parameter: http://<selfservice.flows.recovery.ui_url>?request=<id>",
    }),
    issued_at: t.Date({ description: 'IssuedAt is the time (UTC) when the request occurred.' }),
    request_url: t.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    return_to: t.Optional(
      t.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: t.Unknown(),
    transient_payload: t.Optional(
      t.Object(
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
    title: 'A Recovery Flow',
    description:
      'This request is used when an identity wants to recover their account.\n\nWe recommend reading the [Account Recovery Documentation](../self-service/flows/password-reset-account-recovery)',
  },
)

export const RecoveryFlowStateSchema = t.UnionEnum(
  ['choose_method', 'sent_email', 'passed_challenge'],
  {
    title: 'Recovery flow state (experimental)',
    description:
      'The experimental state represents the state of a recovery flow. This field is EXPERIMENTAL and subject to change!',
    default: undefined,
  },
)

export const RecoveryLinkForIdentitySchema = t.Object(
  {
    expires_at: t.Optional(
      t.Date({
        description: 'Recovery Link Expires At\n\nThe timestamp when the recovery link expires.',
      }),
    ),
    recovery_link: t.String({
      description: 'Recovery Link\n\nThis link can be used to recover the account.',
    }),
  },
  {
    title: 'Identity Recovery Link',
    description: 'Used when an administrator creates a recovery link for an identity.',
  },
)

export const RegistrationFlowSchema = t.Object({
  active: t.Optional(
    t.UnionEnum(
      [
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
      ],
      {
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
        default: undefined,
      },
    ),
  ),
  expires_at: t.Date({
    description:
      'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to log in,\na new flow has to be initiated.',
  }),
  id: t.String({
    format: 'uuid',
    description:
      "ID represents the flow's unique ID. When performing the registration flow, this\nrepresents the id in the registration ui's query parameter: http://<selfservice.flows.registration.ui_url>/?flow=<id>",
  }),
  identity_schema: t.Optional(
    t.String({
      description:
        'IdentitySchema optionally holds the ID of the identity schema that is used\nfor this flow. This value can be set by the user when creating the flow and\nshould be retained when the flow is saved or converted to another flow.',
    }),
  ),
  issued_at: t.Date({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
  oauth2_login_challenge: t.Optional(
    t.String({
      description:
        'Ory OAuth 2.0 Login Challenge.\n\nThis value is set using the `login_challenge` query parameter of the registration and login endpoints.\nIf set will cooperate with Ory OAuth2 and OpenID to act as an OAuth2 server / OpenID Provider.',
    }),
  ),
  oauth2_login_request: t.Optional(OAuth2LoginRequestSchema),
  organization_id: t.Optional(NullUUIDSchema),
  request_url: t.String({
    description:
      "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
  }),
  return_to: t.Optional(
    t.String({ description: 'ReturnTo contains the requested return_to URL.' }),
  ),
  session_token_exchange_code: t.Optional(
    t.String({
      description:
        'SessionTokenExchangeCode holds the secret code that the client can use to retrieve a session token after the flow has been completed.\nThis is only set if the client has requested a session token exchange code, and if the flow is of type "api",\nand only on creating the flow.',
    }),
  ),
  state: t.Unknown(),
  transient_payload: t.Optional(
    t.Object(
      {},
      { description: 'TransientPayload is used to pass data from the registration to a webhook' },
    ),
  ),
  type: SelfServiceFlowTypeSchema,
  ui: UiContainerSchema,
})

export const RegistrationFlowStateSchema = t.UnionEnum(
  ['choose_method', 'sent_email', 'passed_challenge'],
  {
    title: 'Registration flow state (experimental)',
    description:
      'The experimental state represents the state of a registration flow. This field is EXPERIMENTAL and subject to change!',
    default: undefined,
  },
)

export const SelfServiceFlowExpiredErrorSchema = t.Object(
  {
    error: t.Optional(GenericErrorSchema),
    expired_at: t.Optional(t.Date({ description: 'When the flow has expired' })),
    since: t.Optional(DurationSchema),
    use_flow_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'The flow ID that should be used for the new flow as it contains the correct messages.',
      }),
    ),
  },
  { description: 'Is sent when a flow is expired' },
)

export const SessionAuthenticationMethodSchema = t.Object(
  {
    aal: t.Optional(AuthenticatorAssuranceLevelSchema),
    completed_at: t.Optional(
      t.Date({ description: 'When the authentication challenge was completed.' }),
    ),
    method: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The method used in this authenticator.\npassword CredentialsTypePassword\noidc CredentialsTypeOIDC\ntotp CredentialsTypeTOTP\nlookup_secret CredentialsTypeLookup\nwebauthn CredentialsTypeWebAuthn\ncode CredentialsTypeCodeAuth\npasskey CredentialsTypePasskey\nprofile CredentialsTypeProfile\nsaml CredentialsTypeSAML\ndeviceauthn CredentialsTypeDeviceAuthn\nidentifier_first CredentialsTypeIdentifierFirst\nlink_recovery CredentialsTypeRecoveryLink  CredentialsTypeRecoveryLink is a special credential type linked to the link strategy (recovery flow).  It is not used within the credentials object itself.\ncode_recovery CredentialsTypeRecoveryCode',
          default: undefined,
        },
      ),
    ),
    organization: t.Optional(
      t.String({ description: 'The Organization id used for authentication' }),
    ),
    provider: t.Optional(
      t.String({ description: 'OIDC or SAML provider id used for authentication' }),
    ),
    upstream_acr: t.Optional(
      t.String({
        description:
          'UpstreamACR is the `acr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `acr` claim.',
      }),
    ),
    upstream_amr: t.Optional(
      t.Array(t.String(), {
        description:
          'UpstreamAMR is the `amr` claim reported by the upstream OIDC\nprovider, if any. Populated only for OIDC login methods when the\nupstream ID token contained an `amr` claim.',
      }),
    ),
  },
  {
    title: 'AuthenticationMethod identifies an authentication method',
    description: 'A singular authenticator used during authentication / login.',
  },
)

export const SessionAuthenticationMethodsSchema = t.Array(SessionAuthenticationMethodSchema, {
  title: 'List of (Used) AuthenticationMethods',
  description: 'A list of authenticators which were used to authenticate the session.',
})

export const SessionDeviceSchema = t.Object(
  {
    id: t.String({ format: 'uuid', description: 'Device record ID' }),
    ip_address: t.Optional(t.String({ description: 'IPAddress of the client' })),
    location: t.Optional(t.String({ description: 'Geo Location corresponding to the IP Address' })),
    user_agent: t.Optional(t.String({ description: 'UserAgent of the client' })),
  },
  { description: 'Device corresponding to a Session' },
)

export const SessionSchema = t.Object(
  {
    active: t.Optional(
      t.Boolean({ description: 'Active state. If false the session is no longer active.' }),
    ),
    authenticated_at: t.Optional(
      t.Date({
        description:
          'The Session Authentication Timestamp\n\nWhen this session was authenticated at. If multi-factor authentication was used this\nis the time when the last factor was authenticated (e.g. the TOTP code challenge was completed).',
      }),
    ),
    authentication_methods: t.Optional(SessionAuthenticationMethodsSchema),
    authenticator_assurance_level: t.Optional(AuthenticatorAssuranceLevelSchema),
    devices: t.Optional(
      t.Array(SessionDeviceSchema, {
        description: 'Devices has history of all endpoints where the session was used',
      }),
    ),
    expires_at: t.Optional(
      t.Date({ description: 'The Session Expiry\n\nWhen this session expires at.' }),
    ),
    id: t.String({ format: 'uuid', description: 'Session ID' }),
    identity: t.Optional(IdentitySchema),
    issued_at: t.Optional(
      t.Date({
        description:
          'The Session Issuance Timestamp\n\nWhen this session was issued at. Usually equal or close to `authenticated_at`.',
      }),
    ),
    tokenized: t.Optional(
      t.String({
        description:
          'Tokenized is the tokenized (e.g. JWT) version of the session.\n\nIt is only set when the `tokenize_as` query parameter was set to a valid tokenize template during calls to `/session/whoami`.',
      }),
    ),
  },
  { description: 'A Session' },
)

export const SettingsFlowSchema = t.Object(
  {
    active: t.Optional(
      t.String({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      }),
    ),
    continue_with: t.Optional(
      t.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, contain a reference to the verification flow, created as part of the user's\nregistration.",
      }),
    ),
    expires_at: t.Date({
      description:
        'ExpiresAt is the time (UTC) when the flow expires. If the user still wishes to update the setting,\na new flow has to be initiated.',
    }),
    id: t.String({
      format: 'uuid',
      description:
        "ID represents the flow's unique ID. When performing the settings flow, this\nrepresents the id in the settings ui's query parameter: http://<selfservice.flows.settings.ui_url>?flow=<id>",
    }),
    identity: IdentitySchema,
    issued_at: t.Date({ description: 'IssuedAt is the time (UTC) when the flow occurred.' }),
    organization_id: t.Optional(NullUUIDSchema),
    request_url: t.String({
      description:
        "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
    }),
    return_to: t.Optional(
      t.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: t.Unknown(),
    transient_payload: t.Optional(
      t.Object(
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
    title: 'Flow represents a Settings Flow',
    description:
      'This flow is used when an identity wants to update settings\n(e.g. profile data, passwords, ...) in a selfservice manner.\n\nWe recommend reading the [User Settings Documentation](../self-service/flows/user-settings)',
  },
)

export const SettingsFlowStateSchema = t.UnionEnum(['show_form', 'success'], {
  title: 'Settings flow state (experimental)',
  description:
    'The experimental state represents the state of a settings flow. This field is EXPERIMENTAL and subject to change!',
  default: undefined,
})

export const SuccessfulCodeExchangeResponseSchema = t.Object(
  {
    session: SessionSchema,
    session_token: t.Optional(
      t.String({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  { description: 'The Response for Registration Flows via API' },
)

export const SuccessfulNativeLoginSchema = t.Object(
  {
    continue_with: t.Optional(
      t.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      }),
    ),
    session: SessionSchema,
    session_token: t.Optional(
      t.String({
        description:
          'The Session Token\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  { description: 'The Response for Login Flows via API' },
)

export const SuccessfulNativeRegistrationSchema = t.Object(
  {
    continue_with: t.Optional(
      t.Array(ContinueWithSchema, {
        description:
          "Contains a list of actions, that could follow this flow\n\nIt can, for example, this will contain a reference to the verification flow, created as part of the user's\nregistration or the token of the session.",
      }),
    ),
    identity: IdentitySchema,
    session: t.Optional(SessionSchema),
    session_token: t.Optional(
      t.String({
        description:
          'The Session Token\n\nThis field is only set when the session hook is configured as a post-registration hook.\n\nA session token is equivalent to a session cookie, but it can be sent in the HTTP Authorization\nHeader:\n\nAuthorization: bearer ${session-token}\n\nThe session token is only issued for API flows, not for Browser flows!',
      }),
    ),
  },
  { description: 'The Response for Registration Flows via API' },
)

export const TokenPaginationSchema = t.Object({
  page_size: t.Optional(
    t.Integer({
      format: 'int64',
      minimum: 1,
      maximum: 1000,
      description:
        'Items per page\n\nThis is the number of items per page to return.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
      default: 250,
    }),
  ),
  page_token: t.Optional(
    t.String({
      description:
        'Next Page Token\n\nThe next page token.\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).',
    }),
  ),
})

export const TokenPaginationHeadersSchema = t.Object({
  link: t.Optional(
    t.String({
      description:
        'The link header contains pagination links.\n\nFor details on pagination please head over to the [pagination documentation](https://www.ory.com/docs/ecosystem/api-design#pagination).\n\nin: header',
    }),
  ),
  'x-total-count': t.Optional(
    t.String({ description: 'The total number of clients.\n\nin: header' }),
  ),
})

export const UnexpectedErrorSchema = t.String()

export const UpdateIdentityBodySchema = t.Object(
  {
    credentials: t.Optional(IdentityWithCredentialsSchema),
    external_id: t.Optional(
      t.String({
        description:
          'ExternalID is an optional external ID of the identity. This is used to link\nthe identity to an external system. If set, the external ID must be unique\nacross all identities.',
      }),
    ),
    metadata_admin: t.Optional(t.Unknown()),
    metadata_public: t.Optional(t.Unknown()),
    region: t.Optional(
      t.UnionEnum(
        ['eu-central', 'asia-northeast', 'us-east', 'us-west', 'eu', 'asia', 'us', 'global'],
        {
          description:
            'Region is the Ory Network region this identity is homed in. Optional;\nomit to leave the current region unchanged.\neu-central EUCentral\nasia-northeast AsiaNorthEast\nus-east USEast\nus-west USWest\neu EU\nasia Asia\nus US\nglobal Global',
          default: undefined,
        },
      ),
    ),
    schema_id: t.String({
      description:
        "SchemaID is the ID of the JSON Schema to be used for validating the identity's traits. If set\nwill update the Identity's SchemaID.",
    }),
    state: t.UnionEnum(['active', 'inactive'], {
      description: "State is the identity's state.\nactive StateActive\ninactive StateInactive",
      default: undefined,
    }),
    traits: t.Object(
      {},
      {
        description:
          "Traits represent an identity's traits. The identity is able to create, modify, and delete traits\nin a self-service manner. The input will always be validated against the JSON Schema defined\nin `schema_id`.",
      },
    ),
  },
  { description: 'Update Identity Body' },
)

export const UpdateLoginFlowWithPasswordMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: t.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: t.String({
      description:
        'Method should be set to "password" when logging in using the identifier and password strategy.',
    }),
    password: t.String({ description: "The user's password." }),
    password_identifier: t.Optional(
      t.String({
        description:
          'Identifier is the email or username of the user trying to log in.\nThis field is deprecated!',
      }),
    ),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Login Flow with Password Method' },
)

export const UpdateLoginFlowWithOidcMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    id_token: t.Optional(
      t.String({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      }),
    ),
    id_token_nonce: t.Optional(
      t.String({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and required.',
      }),
    ),
    method: t.String({
      description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
    }),
    provider: t.String({ description: 'The provider to register with' }),
    traits: t.Optional(
      t.Object(
        {},
        { description: 'The identity traits. This is a placeholder for the registration flow.' },
      ),
    ),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    upstream_parameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  { description: 'Update Login Flow with OpenID Connect Method' },
)

export const UpdateLoginFlowWithSamlMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    method: t.String({
      description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
    }),
    provider: t.String({ description: 'The provider to register with' }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update login flow using SAML' },
)

export const UpdateLoginFlowWithTotpMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    method: t.String({
      description: 'Method should be set to "totp" when logging in using the TOTP strategy.',
    }),
    totp_code: t.String({ description: 'The TOTP code.' }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Login Flow with TOTP Method' },
)

export const UpdateLoginFlowWithWebAuthnMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: t.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: t.String({
      description:
        'Method should be set to "webAuthn" when logging in using the WebAuthn strategy.',
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_login: t.Optional(
      t.String({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  { description: 'Update Login Flow with WebAuthn Method' },
)

export const UpdateLoginFlowWithLookupSecretMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    lookup_secret: t.String({ description: 'The lookup secret.' }),
    method: t.String({
      description:
        'Method should be set to "lookup_secret" when logging in using the lookup_secret strategy.',
    }),
  },
  { description: 'Update Login Flow with Lookup Secret Method' },
)

export const UpdateLoginFlowWithCodeMethodSchema = t.Object(
  {
    address: t.Optional(
      t.String({
        description:
          'Address is the address to send the code to, in case that there are multiple addresses. This field\nis only used in two-factor flows and is ineffective for passwordless flows.',
      }),
    ),
    code: t.Optional(t.String({ description: 'Code is the 6 digits code sent to the user' })),
    csrf_token: t.String({ description: 'CSRFToken is the anti-CSRF token' }),
    identifier: t.Optional(
      t.String({
        description:
          'Identifier is the code identifier\nThe identifier requires that the user has already completed the registration or settings with code flow.',
      }),
    ),
    method: t.String({
      description: 'Method should be set to "code" when logging in using the code strategy.',
    }),
    resend: t.Optional(
      t.String({ description: 'Resend is set when the user wants to resend the code' }),
    ),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Login flow using the code method' },
)

export const UpdateLoginFlowWithPasskeyMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    method: t.String({
      description: 'Method should be set to "passkey" when logging in using the Passkey strategy.',
    }),
    passkey_login: t.Optional(
      t.String({
        description:
          'Login a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  { description: 'Update Login Flow with Passkey Method' },
)

export const UpdateLoginFlowWithIdentifierFirstMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    identifier: t.String({
      description: 'Identifier is the email or username of the user trying to log in.',
    }),
    method: t.String({
      description:
        'Method should be set to "password" when logging in using the identifier and password strategy.',
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Login Flow with Multi-Step Method' },
)

export const UpdateLoginFlowBodySchema = t.Union([
  UpdateLoginFlowWithPasswordMethodSchema,
  UpdateLoginFlowWithOidcMethodSchema,
  UpdateLoginFlowWithSamlMethodSchema,
  UpdateLoginFlowWithTotpMethodSchema,
  UpdateLoginFlowWithWebAuthnMethodSchema,
  UpdateLoginFlowWithLookupSecretMethodSchema,
  UpdateLoginFlowWithCodeMethodSchema,
  UpdateLoginFlowWithPasskeyMethodSchema,
  UpdateLoginFlowWithIdentifierFirstMethodSchema,
])

export const UpdateRecoveryFlowWithLinkMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: t.String({
      description:
        'Email to Recover\n\nNeeds to be set when initiating the flow. If the email is a registered\nrecovery email, a recovery link will be sent. If the email is not known,\nan email with details on what happened will be sent instead.\n\nformat: email',
    }),
    method: t.UnionEnum(['link', 'code'], {
      description:
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      default: undefined,
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Recovery Flow with Link Method' },
)

export const UpdateRecoveryFlowWithCodeMethodSchema = t.Object(
  {
    code: t.Optional(
      t.String({
        description:
          'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
      }),
    ),
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: t.Optional(
      t.String({
        description:
          'The email address of the account to recover\n\nIf the email belongs to a valid account, a recovery email will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/account-recovery-password-reset#attempted-recovery-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.\n\nformat: email',
      }),
    ),
    method: t.UnionEnum(['link', 'code'], {
      description:
        'Method is the method that should be used for this recovery flow\n\nAllowed values are `link` and `code`.\nlink RecoveryStrategyLink\ncode RecoveryStrategyCode',
      default: undefined,
    }),
    recovery_address: t.Optional(
      t.String({
        description:
          'A recovery address that is registered for the user.\nIt can be an email, a phone number (to receive the code via SMS), etc.\nUsed in RecoveryV2.',
      }),
    ),
    recovery_confirm_address: t.Optional(
      t.String({
        description:
          'If there are multiple recovery addresses registered for the user, and the initially provided address\nis different from the address chosen when the choice (of masked addresses) is presented, then we need to make sure\nthat the user actually knows the full address to avoid information exfiltration, so we ask for the full address.\nUsed in RecoveryV2.',
      }),
    ),
    recovery_select_address: t.Optional(
      t.String({
        description:
          "If there are multiple addresses registered for the user, a choice is presented and this field\nstores the result of this choice.\nAddresses are 'masked' (never sent in full to the client and shown partially in the UI) since at this point in the recovery flow,\nthe user has not yet proven that it knows the full address and we want to avoid\ninformation exfiltration.\nSo for all intents and purposes, the value of this field should be treated as an opaque identifier.\nUsed in RecoveryV2.",
      }),
    ),
    screen: t.Optional(
      t.String({
        description: 'Set to "previous" to go back in the flow, meaningfully.\nUsed in RecoveryV2.',
      }),
    ),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Recovery Flow with Code Method' },
)

export const UpdateRecoveryFlowBodySchema = t.Union(
  [UpdateRecoveryFlowWithLinkMethodSchema, UpdateRecoveryFlowWithCodeMethodSchema],
  { description: 'Update Recovery Flow Request Body' },
)

export const UpdateRegistrationFlowWithPasswordMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    method: t.String({
      description:
        'Method to use\n\nThis field must be set to `password` when using the password method.',
    }),
    password: t.String({ description: 'Password to sign the user up with' }),
    traits: t.Object({}, { description: "The identity's traits" }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Registration Flow with Password Method' },
)

export const UpdateRegistrationFlowWithOidcMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    id_token: t.Optional(
      t.String({
        description:
          "IDToken is an optional id token provided by an OIDC provider\n\nIf submitted, it is verified using the OIDC provider's public key set and the claims are used to populate\nthe OIDC credentials of the identity.\nIf the OIDC provider does not store additional claims (such as name, etc.) in the IDToken itself, you can use\nthe `traits` field to populate the identity's traits. Note, that Apple only includes the users email in the IDToken.\n\nSupported providers are\nApple\nGoogle",
      }),
    ),
    id_token_nonce: t.Optional(
      t.String({
        description:
          'IDTokenNonce is the nonce, used when generating the IDToken.\nIf the provider supports nonce validation, the nonce will be validated against this value and is required.',
      }),
    ),
    method: t.String({
      description: 'Method to use\n\nThis field must be set to `oidc` when using the oidc method.',
    }),
    provider: t.String({ description: 'The provider to register with' }),
    traits: t.Optional(t.Object({}, { description: 'The identity traits' })),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    upstream_parameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  { description: 'Update Registration Flow with OpenID Connect Method' },
)

export const UpdateRegistrationFlowWithSamlMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    method: t.String({
      description: 'Method to use\n\nThis field must be set to `saml` when using the saml method.',
    }),
    provider: t.String({ description: 'The provider to register with' }),
    traits: t.Optional(t.Object({}, { description: 'The identity traits' })),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update registration flow using SAML' },
)

export const UpdateRegistrationFlowWithWebAuthnMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description:
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
    }),
    traits: t.Object({}, { description: "The identity's traits" }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_register: t.Optional(
      t.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    webauthn_register_displayname: t.Optional(
      t.String({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      }),
    ),
  },
  { description: 'Update Registration Flow with WebAuthn Method' },
)

export const UpdateRegistrationFlowWithCodeMethodSchema = t.Object(
  {
    code: t.Optional(t.String({ description: 'The OTP Code sent to the user' })),
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    method: t.String({
      description: 'Method to use\n\nThis field must be set to `code` when using the code method.',
    }),
    resend: t.Optional(t.String({ description: 'Resend restarts the flow with a new code' })),
    traits: t.Object({}, { description: "The identity's traits" }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Registration Flow with Code Method' },
)

export const UpdateRegistrationFlowWithPasskeyMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description:
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a Passkey.',
    }),
    passkey_register: t.Optional(
      t.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    traits: t.Object({}, { description: "The identity's traits" }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Registration Flow with Passkey Method' },
)

export const UpdateRegistrationFlowWithProfileMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      }),
    ),
    method: t.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    screen: t.Optional(
      t.UnionEnum(['credential-selection', 'previous'], {
        description:
          'Screen requests navigation to a previous screen.\n\nThis must be set to credential-selection to go back to the credential\nselection screen.\ncredential-selection RegistrationScreenCredentialSelection nolint:gosec // not a credential\nprevious RegistrationScreenPrevious',
        default: undefined,
      }),
    ),
    traits: t.Object({}, { description: "Traits\n\nThe identity's traits." }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Registration Flow with Profile Method' },
)

export const UpdateRegistrationFlowBodySchema = t.Union(
  [
    UpdateRegistrationFlowWithPasswordMethodSchema,
    UpdateRegistrationFlowWithOidcMethodSchema,
    UpdateRegistrationFlowWithSamlMethodSchema,
    UpdateRegistrationFlowWithWebAuthnMethodSchema,
    UpdateRegistrationFlowWithCodeMethodSchema,
    UpdateRegistrationFlowWithPasskeyMethodSchema,
    UpdateRegistrationFlowWithProfileMethodSchema,
  ],
  { description: 'Update Registration Request Body' },
)

export const UpdateSettingsFlowWithPasswordMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description: 'Method\n\nShould be set to password when trying to update a password.',
    }),
    password: t.String({ description: 'Password is the updated password' }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Settings Flow with Password Method' },
)

export const UpdateSettingsFlowWithProfileMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description:
          'The Anti-CSRF Token\n\nThis token is only required when performing browser flows.',
      }),
    ),
    method: t.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    traits: t.Object({}, { description: "Traits\n\nThe identity's traits." }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Settings Flow with Profile Method' },
)

export const UpdateSettingsFlowWithOidcMethodSchema = t.Object(
  {
    flow: t.Optional(t.String({ description: "Flow ID is the flow's ID.\n\nin: query" })),
    link: t.Optional(
      t.String({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      }),
    ),
    method: t.String({
      description: 'Method\n\nShould be set to profile when trying to update a profile.',
    }),
    traits: t.Optional(t.Object({}, { description: "The identity's traits\n\nin: body" })),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    unlink: t.Optional(
      t.String({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      }),
    ),
    upstream_parameters: t.Optional(
      t.Object(
        {},
        {
          description:
            'UpstreamParameters are the parameters that are passed to the upstream identity provider.\n\nThese parameters are optional and depend on what the upstream identity provider supports.\nSupported parameters are:\n`hd` (string): The `hd` parameter limits the login/registration process to a Google Organization, e.g. `mycollege.edu`.\n`prompt` (string): The `prompt` specifies whether the Authorization Server prompts the End-User for reauthentication and consent, e.g. `select_account`.\n`acr_values` (string): The `acr_values` specifies the Authentication Context Class Reference values for the authorization request.',
        },
      ),
    ),
  },
  { description: 'Update Settings Flow with OpenID Connect Method' },
)

export const UpdateSettingsFlowWithSamlMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'The CSRF Token' })),
    flow: t.Optional(t.String({ description: "Flow ID is the flow's ID.\n\nin: query" })),
    link: t.Optional(
      t.String({
        description:
          'Link this provider\n\nEither this or `unlink` must be set.\n\ntype: string\nin: body',
      }),
    ),
    method: t.String({
      description: 'Method\n\nShould be set to saml when trying to update a profile.',
    }),
    traits: t.Optional(t.Object({}, { description: "The identity's traits\n\nin: body" })),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    unlink: t.Optional(
      t.String({
        description:
          'Unlink this provider\n\nEither this or `link` must be set.\n\ntype: string\nin: body',
      }),
    ),
  },
  { description: 'Update settings flow using SAML' },
)

export const UpdateSettingsFlowWithTotpMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description:
        'Method\n\nShould be set to "totp" when trying to add, update, or remove a totp pairing.',
    }),
    totp_code: t.Optional(
      t.String({ description: 'ValidationTOTP must contain a valid TOTP based on the' }),
    ),
    totp_unlink: t.Optional(
      t.Boolean({
        description:
          'UnlinkTOTP if true will remove the TOTP pairing,\neffectively removing the credential. This can be used\nto set up a new TOTP device.',
      }),
    ),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Settings Flow with TOTP Method' },
)

export const UpdateSettingsFlowWithWebAuthnMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description:
        'Method\n\nShould be set to "webauthn" when trying to add, update, or remove a webAuthn pairing.',
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
    webauthn_register: t.Optional(
      t.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
    webauthn_register_displayname: t.Optional(
      t.String({
        description:
          'Name of the WebAuthn Security Key to be Added\n\nA human-readable name for the security key which will be added.',
      }),
    ),
    webauthn_remove: t.Optional(
      t.String({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
  },
  { description: 'Update Settings Flow with WebAuthn Method' },
)

export const UpdateSettingsFlowWithLookupMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    lookup_secret_confirm: t.Optional(
      t.Boolean({ description: 'If set to true will save the regenerated lookup secrets' }),
    ),
    lookup_secret_disable: t.Optional(t.Boolean({ description: 'Disables this method if true.' })),
    lookup_secret_regenerate: t.Optional(
      t.Boolean({ description: 'If set to true will regenerate the lookup secrets' }),
    ),
    lookup_secret_reveal: t.Optional(
      t.Boolean({ description: 'If set to true will reveal the lookup secrets' }),
    ),
    method: t.String({
      description:
        'Method\n\nShould be set to "lookup" when trying to add, update, or remove a lookup pairing.',
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Settings Flow with Lookup Method' },
)

export const UpdateSettingsFlowWithPasskeyMethodSchema = t.Object(
  {
    csrf_token: t.Optional(t.String({ description: 'CSRFToken is the anti-CSRF token' })),
    method: t.String({
      description:
        'Method\n\nShould be set to "passkey" when trying to add, update, or remove a webAuthn pairing.',
    }),
    passkey_remove: t.Optional(
      t.String({
        description:
          'Remove a WebAuthn Security Key\n\nThis must contain the ID of the WebAuthN connection.',
      }),
    ),
    passkey_settings_register: t.Optional(
      t.String({
        description:
          'Register a WebAuthn Security Key\n\nIt is expected that the JSON returned by the WebAuthn registration process\nis included here.',
      }),
    ),
  },
  { description: 'Update Settings Flow with Passkey Method' },
)

export const UpdateSettingsFlowBodySchema = t.Union(
  [
    UpdateSettingsFlowWithPasswordMethodSchema,
    UpdateSettingsFlowWithProfileMethodSchema,
    UpdateSettingsFlowWithOidcMethodSchema,
    UpdateSettingsFlowWithSamlMethodSchema,
    UpdateSettingsFlowWithTotpMethodSchema,
    UpdateSettingsFlowWithWebAuthnMethodSchema,
    UpdateSettingsFlowWithLookupMethodSchema,
    UpdateSettingsFlowWithPasskeyMethodSchema,
  ],
  { description: 'Update Settings Flow Request Body' },
)

export const UpdateVerificationFlowWithLinkMethodSchema = t.Object(
  {
    csrf_token: t.Optional(
      t.String({
        description: 'Sending the anti-csrf token is only required for browser login flows.',
      }),
    ),
    email: t.String({
      description:
        'Email to Verify\n\nNeeds to be set when initiating the flow. If the email is a registered\nverification email, a verification link will be sent. If the email is not known,\na email with details on what happened will be sent instead.\n\nformat: email',
    }),
    method: t.UnionEnum(['link', 'code'], {
      description:
        'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
      default: undefined,
    }),
    transient_payload: t.Optional(
      t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
    ),
  },
  { description: 'Update Verification Flow with Link Method' },
)

export const UpdateVerificationFlowWithCodeMethodSchema = t.Object({
  code: t.Optional(
    t.String({
      description:
        'Code from the recovery email\n\nIf you want to submit a code, use this field, but make sure to _not_ include the email field, as well.',
    }),
  ),
  csrf_token: t.Optional(
    t.String({
      description: 'Sending the anti-csrf token is only required for browser login flows.',
    }),
  ),
  email: t.Optional(
    t.String({
      description:
        'The email address or phone number to verify\n\nIf the provided address belongs to a valid account, a verification email or SMS will be sent.\n\nIf you want to notify the email address if the account does not exist, see\nthe [notify_unknown_recipients flag](https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation#attempted-verification-notifications)\n\nIf a code was already sent, including this field in the payload will invalidate the sent code and re-send a new code.',
    }),
  ),
  method: t.UnionEnum(['link', 'code'], {
    description:
      'Method is the method that should be used for this verification flow\n\nAllowed values are `link` and `code`.\nlink VerificationStrategyLink\ncode VerificationStrategyCode',
    default: undefined,
  }),
  transient_payload: t.Optional(
    t.Object({}, { description: 'Transient data to pass along to any webhooks' }),
  ),
})

export const UpdateVerificationFlowBodySchema = t.Union(
  [UpdateVerificationFlowWithLinkMethodSchema, UpdateVerificationFlowWithCodeMethodSchema],
  { description: 'Update Verification Flow Request Body' },
)

export const VerificationFlowSchema = t.Object(
  {
    active: t.Optional(
      t.String({
        description:
          'Active, if set, contains the registration method that is being used. It is initially\nnot set.',
      }),
    ),
    expires_at: t.Optional(
      t.Date({
        description:
          'ExpiresAt is the time (UTC) when the request expires. If the user still wishes to verify the address,\na new request has to be initiated.',
      }),
    ),
    id: t.String({
      format: 'uuid',
      description:
        "ID represents the request's unique ID. When performing the verification flow, this\nrepresents the id in the verify ui's query parameter: http://<selfservice.flows.verification.ui_url>?request=<id>\n\ntype: string\nformat: uuid",
    }),
    issued_at: t.Optional(
      t.Date({ description: 'IssuedAt is the time (UTC) when the request occurred.' }),
    ),
    request_url: t.Optional(
      t.String({
        description:
          "RequestURL is the initial URL that was requested from Ory Kratos. It can be used\nto forward information contained in the URL's path or query for example.",
      }),
    ),
    return_to: t.Optional(
      t.String({ description: 'ReturnTo contains the requested return_to URL.' }),
    ),
    state: t.Unknown(),
    transient_payload: t.Optional(
      t.Object(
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
    title: 'A Verification Flow',
    description:
      'Used to verify an out-of-band communication\nchannel such as an email address or a phone number.\n\nFor more information head over to: https://www.ory.com/docs/kratos/self-service/flows/verify-email-account-activation',
  },
)

export const VerificationFlowStateSchema = t.UnionEnum(
  ['choose_method', 'sent_email', 'passed_challenge'],
  {
    title: 'Verification flow state (experimental)',
    description:
      'The experimental state represents the state of a verification flow. This field is EXPERIMENTAL and subject to change!',
    default: undefined,
  },
)

export const VersionSchema = t.Object({
  version: t.Optional(t.String({ description: "Version is the service's version." })),
})

export const WebAuthnJavaScriptSchema = t.String()
