import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const GoTrueSecuritySchema = type({ 'captcha_token?': 'string' }).describe(
  'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
)

export type GoTrueSecurity = typeof GoTrueSecuritySchema.infer

export const ErrorSchemaSchema = type({
  'error?': type('string').describe(
    'Certain responses will contain this property with the provided values.\n\nUsually one of these:\n  - invalid_request\n  - unauthorized_client\n  - access_denied\n  - server_error\n  - temporarily_unavailable\n  - unsupported_otp_type',
  ),
  'error_description?': type('string').describe(
    'Certain responses that have an `error` property may have this property which describes the error.\n',
  ),
  'code?': type('number.integer').describe(
    'The HTTP status code. Usually missing if `error` is present.\n',
  ),
  'msg?': type('string').describe(
    'A basic message describing the problem with the request. Usually missing if `error` is present.\n',
  ),
  'error_code?': type('string').describe(
    'A short code used to describe the class of error encountered.\n',
  ),
  'weak_password?': type({
    'reasons?': type("'length' | 'characters' | 'pwned'").array(),
  }).describe(
    'Only returned on the `/signup` endpoint if the password used is too weak. Inspect the `reasons` and `msg` property to identify the causes.\n',
  ),
})

export type ErrorSchema = typeof ErrorSchemaSchema.infer

export const MFAFactorSchemaSchema = type({
  'id?': 'string.uuid',
  'status?': type('string').describe('Usually one of:\n- verified\n- unverified'),
  'friendly_name?': 'string',
  'factor_type?': type('string').describe(
    'Usually one of:\n- totp\n- phone\n- webauthn\n- recovery_code',
  ),
  'webauthn_credential?': 'string',
  'phone?': 'string | null',
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_challenged_at?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
}).describe('Represents a MFA factor.')

export type MFAFactorSchema = typeof MFAFactorSchemaSchema.infer

export const IdentitySchemaSchema = type({
  'identity_id?': 'string.uuid',
  'id?': 'string.uuid',
  'user_id?': 'string.uuid',
  'identity_data?': type({}),
  'provider?': 'string',
  'last_sign_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'email?': 'string.email',
})

export type IdentitySchema = typeof IdentitySchemaSchema.infer

export const UserSchemaSchema = type({
  'id?': 'string.uuid',
  'aud?': 'string',
  'role?': 'string',
  'email?': type('string').describe(
    "User's primary contact email. In most cases you can uniquely identify a user by their email address, but not in all cases.",
  ),
  'email_confirmed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'phone?': type('string').describe(
    "User's primary contact phone number. In most cases you can uniquely identify a user by their phone number, but not in all cases.",
  ),
  'phone_confirmed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'confirmation_sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'confirmed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'recovery_sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'new_email?': 'string.email',
  'email_change_sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'new_phone?': 'string',
  'phone_change_sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'reauthentication_sent_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'last_sign_in_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'app_metadata?': type({}),
  'user_metadata?': type({}),
  'factors?': type(MFAFactorSchemaSchema).array(),
  'identities?': type(IdentitySchemaSchema).array(),
  'banned_until?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'is_anonymous?': 'boolean',
}).describe('Object describing the user related to the issued access and refresh tokens.')

export type UserSchema = typeof UserSchemaSchema.infer

export const SAMLAttributeMappingSchemaSchema = type({
  'keys?': type({}).narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        !new RegExp('.+').test(key) ||
        type({
          'name?': 'string',
          'names?': 'string[]',
          'default?': type(type(type('string').or('number')).or('boolean')).or(type({})),
        }).allows(value),
    ),
  ),
})

export type SAMLAttributeMappingSchema = typeof SAMLAttributeMappingSchemaSchema.infer

export const SSOProviderSchemaSchema = type({
  'id?': 'string.uuid',
  'sso_domains?': type(
    type({
      'domain?': type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ),
    }),
  ).array(),
  'saml?': type({
    'entity_id?': 'string',
    'metadata_xml?': 'string',
    'metadata_url?': 'string',
    'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
    'dedicated_scope?': type('boolean').describe(
      "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
    ),
  }),
})

export type SSOProviderSchema = typeof SSOProviderSchemaSchema.infer

export const AccessTokenResponseSchemaSchema = type({
  'access_token?': type('string').describe('A valid JWT that will expire in `expires_in` seconds.'),
  'refresh_token?': type('string').describe(
    'An opaque string that can be used once to obtain a new access and refresh token.',
  ),
  'token_type?': type('string').describe(
    'What type of token this is. Only `bearer` returned, may change in the future.',
  ),
  'expires_in?': type('number.integer').describe(
    'Number of seconds after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
  ),
  'expires_at?': type('number.integer').describe(
    'UNIX timestamp after which the `access_token` should be renewed by using the refresh token with the `refresh_token` grant type.',
  ),
  'weak_password?': type({
    'reasons?': type("'length' | 'characters' | 'pwned'").array(),
    'message?': 'string',
  }).describe(
    'Only returned on the `/token?grant_type=password` endpoint. When present, it indicates that the password used is weak. Inspect the `reasons` and/or `message` properties to identify why.',
  ),
  'user?': UserSchemaSchema,
})

export type AccessTokenResponseSchema = typeof AccessTokenResponseSchemaSchema.infer

export const MFARecoveryCodesStatusSchemaSchema = type({
  'id?': type('string.uuid').describe("ID of the user's `recovery_code` factor."),
  'type?': type('string').describe('Always `recovery_code`.'),
  'total?': type('number.integer').describe('Number of codes in the current set.'),
  'remaining?': type('number.integer').describe(
    'Number of codes in the current set that have not been used yet.',
  ),
}).describe("Enrollment status of the user's MFA recovery codes. Never contains code values.")

export type MFARecoveryCodesStatusSchema = typeof MFARecoveryCodesStatusSchemaSchema.infer

export const MFARecoveryCodesSchemaSchema = type({
  'id?': type('string.uuid').describe("ID of the user's `recovery_code` factor."),
  'type?': type('string').describe('Always `recovery_code`.'),
  'friendly_name?': 'string',
  'total?': type('number.integer').describe('Number of codes in the set.'),
  'codes?': type('string[]').describe(
    'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
  ),
}).describe(
  'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
)

export type MFARecoveryCodesSchema = typeof MFARecoveryCodesSchemaSchema.infer

export const TOTPPhoneChallengeResponseSchema = type({
  id: type('string.uuid').describe('ID of the challenge.'),
  type: type("'totp' | 'phone'").describe('Type of the challenge.'),
  expires_at: type('number.integer').describe(
    'UNIX seconds of the timestamp past which the challenge should not be verified.',
  ),
})

export type TOTPPhoneChallengeResponse = typeof TOTPPhoneChallengeResponseSchema.infer

export const PublicKeyCredentialDescriptorSchema = type({
  type: type("'public-key'").describe('Credential type'),
  id: type('string.base64.url').describe('Credential ID'),
  'transports?': type("'usb' | 'nfc' | 'ble' | 'internal' | 'hybrid'")
    .array()
    .describe('Supported transports for this credential'),
})

export type PublicKeyCredentialDescriptor = typeof PublicKeyCredentialDescriptorSchema.infer

export const CredentialCreationOptionsSchema = type({
  rp: type({
    id: type('string').describe('Relying Party ID (usually the domain)'),
    name: type('string').describe('Human-readable Relying Party name'),
  }),
  user: type({
    id: type('string.base64.url | string').describe(
      'User handle (opaque byte sequence, base64url encoded string or raw bytes)',
    ),
    name: type('string').describe('User account identifier (e.g., username or email)'),
    displayName: type('string').describe('Human-readable user display name'),
  }),
  challenge: type('string.base64.url').describe('A challenge to be signed by the authenticator'),
  pubKeyCredParams: type(
    type({
      type: "'public-key'",
      alg: type('number.integer').describe(
        'COSE algorithm identifier (e.g., -7 for ES256, -257 for RS256)',
      ),
    }),
  )
    .array()
    .describe('List of supported public key algorithms'),
  'timeout?': type('number.integer').describe(
    'Time (in milliseconds) that the caller is willing to wait for the call to complete',
  ),
  'excludeCredentials?': type(PublicKeyCredentialDescriptorSchema)
    .array()
    .describe('List of credentials to exclude (prevent re-registration)'),
  'authenticatorSelection?': type({
    'authenticatorAttachment?': type("'platform' | 'cross-platform'").describe(
      'Preferred authenticator type',
    ),
    'requireResidentKey?': type('boolean').describe(
      'Whether to require a resident key (deprecated, use residentKey)',
    ),
    'residentKey?': type("'required' | 'preferred' | 'discouraged'").describe(
      'Resident key requirement',
    ),
    'userVerification?': type("'required' | 'preferred' | 'discouraged'").describe(
      'User verification requirement',
    ),
  }),
  'attestation?': type("'none' | 'indirect' | 'direct' | 'enterprise'").describe(
    'Attestation conveyance preference',
  ),
  'attestationFormats?': type('string[]').describe('Preferred attestation statement formats'),
  'hints?': type("'security-key' | 'client-device' | 'hybrid'")
    .array()
    .describe('Hints for the browser about what types of authenticators to show'),
  'extensions?': type({}).describe('WebAuthn extensions to enable'),
}).describe('PublicKeyCredentialCreationOptions for WebAuthn registration')

export type CredentialCreationOptions = typeof CredentialCreationOptionsSchema.infer

export const CredentialRequestOptionsSchema = type({
  challenge: type('string.base64.url').describe('A challenge to be signed by the authenticator'),
  'timeout?': type('number.integer').describe(
    'Time (in milliseconds) that the caller is willing to wait for the call to complete',
  ),
  'rpId?': type('string').describe('Relying Party ID'),
  'allowCredentials?': type(PublicKeyCredentialDescriptorSchema)
    .array()
    .describe('List of acceptable credentials for authentication'),
  'userVerification?': type("'required' | 'preferred' | 'discouraged'").describe(
    'User verification requirement',
  ),
  'hints?': type("'security-key' | 'client-device' | 'hybrid'")
    .array()
    .describe('Hints for the browser about what types of authenticators to show'),
  'extensions?': type({}).describe('WebAuthn extensions to enable'),
}).describe('PublicKeyCredentialRequestOptions for WebAuthn authentication')

export type CredentialRequestOptions = typeof CredentialRequestOptionsSchema.infer

export const WebAuthnChallengeResponseSchema = type({
  id: type('string.uuid').describe('ID of the challenge.'),
  type: type("'webauthn'").describe('Type of the challenge.'),
  'expires_at?': type('number.integer').describe(
    'UNIX seconds of the timestamp past which the challenge should not be verified.',
  ),
  webauthn: type(
    type({
      type: type("'create'").describe('Credential creation operation'),
      credential_options: type({ publicKey: CredentialCreationOptionsSchema }),
    }),
  ).or(
    type({
      type: type("'request'").describe('Credential request operation'),
      credential_options: type({ publicKey: CredentialRequestOptionsSchema }),
    }),
  ),
})

export type WebAuthnChallengeResponse = typeof WebAuthnChallengeResponseSchema.infer

export const OAuthClientSchemaSchema = type({
  'client_id?': type('string').describe('Unique client identifier'),
  'client_name?': type('string').describe('Human-readable name of the client application'),
  'client_secret?': type('string').describe(
    'Client secret for confidential clients (only returned on registration/regeneration)',
  ),
  'client_type?': type("'public' | 'confidential'").describe('Type of the client'),
  'token_endpoint_auth_method?': type(
    "'none' | 'client_secret_basic' | 'client_secret_post'",
  ).describe('Authentication method for the token endpoint'),
  'registration_type?': type("'dynamic' | 'manual'").describe('Registration type of the client'),
  'client_uri?': type('string.url').describe("URL of the client application's homepage"),
  'logo_uri?': type('string.url').describe("URL of the client application's logo"),
  'redirect_uris?': type('string.url[]').describe('Array of redirect URIs used by the client'),
  'grant_types?': type("'authorization_code' | 'refresh_token'")
    .array()
    .describe('OAuth grant types the client is authorized to use'),
  'response_types?': type("'code'[]").describe('OAuth response types the client can use'),
  'scope?': type('string').describe('Space-separated list of scope values'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Represents an OAuth 2.1 client')

export type OAuthClientSchema = typeof OAuthClientSchemaSchema.infer

export const CustomOAuthProviderSchemaSchema = type({
  id: type('string.uuid').describe('Unique provider identifier'),
  provider_type: type("'oauth2' | 'oidc'").describe('Type of OAuth provider'),
  identifier: type('string')
    .and(/^custom:[a-zA-Z0-9_-]+$/)
    .describe("Unique identifier for the provider (must start with 'custom:' prefix)"),
  name: type('string').describe('Human-readable name of the provider'),
  client_id: type('string').describe('OAuth client ID'),
  'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
    "How the server authenticates to the provider's token endpoint. The client secret itself is never returned.",
  ),
  'client_assertion_audience?': type('string').describe(
    'Override for the aud claim of client assertions. Omitted when not set.',
  ),
  'acceptable_client_ids?': type('string[]').describe(
    'Additional acceptable client IDs for token validation',
  ),
  'scopes?': type('string[]').describe(
    "OAuth scopes to request (OIDC providers will automatically include 'openid')",
  ),
  'pkce_enabled?': type('boolean').describe(
    'Whether PKCE (Proof Key for Code Exchange) is enabled',
  ),
  'attribute_mapping?': type('unknown').describe('Maps provider claims to user attributes'),
  'custom_claims_allowlist?': type('string[]').describe(
    "Raw IdP claim keys copied verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
  ),
  'authorization_params?': type({ '[string]': 'string' }).describe(
    'Additional parameters to include in authorization requests as string key-value pairs (cannot override reserved OAuth parameters)',
  ),
  'enabled?': type('boolean').describe('Whether the provider is enabled'),
  'email_optional?': type('boolean').describe(
    'Whether email is optional for users from this provider',
  ),
  'issuer?': type('string.url').describe('OIDC issuer URL (required for OIDC providers)'),
  'discovery_url?': type('string.url').describe(
    'OIDC discovery URL (optional, defaults to {issuer}/.well-known/openid-configuration)',
  ),
  'skip_nonce_check?': type('boolean').describe(
    'Skip nonce validation for OIDC (not recommended for production)',
  ),
  'authorization_url?': type('string.url').describe(
    'OAuth 2.0 authorization endpoint (required for OAuth2 providers)',
  ),
  'token_url?': type('string.url').describe(
    'OAuth 2.0 token endpoint (required for OAuth2 providers)',
  ),
  'userinfo_url?': type('string.url').describe(
    'OAuth 2.0 userinfo endpoint (required for OAuth2 providers)',
  ),
  'jwks_uri?': type('string.url').describe(
    'JWKS URI for token validation (optional for OAuth2 providers)',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).describe('Represents a custom OAuth 2.0 or OIDC provider configuration')

export type CustomOAuthProviderSchema = typeof CustomOAuthProviderSchemaSchema.infer

export const UserAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'An access token in the form of a JWT issued by this server.\n',
}
export const AdminAuthSecurityScheme = {
  type: 'http',
  scheme: 'bearer',
  description: 'A special admin JWT.\n',
}
export const APIKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'apikey',
  description:
    'When deployed on Supabase, this server requires an `apikey` header containing a valid Supabase-issued API key to call any endpoint.\n',
}

export const OAuthCallbackRedirectResponseResponse = {
  description:
    'HTTP Redirect to a URL containing the `error` and `error_description` query parameters which should be shown to the user requesting the OAuth sign-in flow.\n',
  headers: {
    Location: {
      description: 'URL containing the `error` and `error_description` query parameters.\n',
      schema: type('string.url'),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: type('string.url'),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: type({
        'code?': 'number.integer',
        'msg?': type('string').describe(
          'A basic message describing the rate limit breach. Do not use as an error code identifier.',
        ),
      }),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: ErrorSchemaSchema } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: { Location: { schema: type('string.url') } },
}

export const postTokenHandler = defineHandler({
  query: {
    '~standard': type({
      grant_type: "'password' | 'refresh_token' | 'id_token' | 'pkce' | 'web3'",
    })['~standard'],
  },
  json: {
    '~standard': type({
      'refresh_token?': 'string',
      'password?': 'string',
      'email?': 'string.email',
      'phone?': 'string',
      'id_token?': 'string',
      'access_token?': type('string').describe(
        'Provide only when `grant_type` is `id_token` and the provided ID token requires the presence of an access token to be accepted (usually by having an `at_hash` claim).',
      ),
      'nonce?': 'string',
      'provider?': "'google' | 'apple' | 'azure' | 'facebook' | 'keycloak'",
      'client_id?': 'string',
      'issuer?': type('string').describe(
        'If `provider` is `azure` then you can specify any Azure OIDC issuer string here, which will be used for verification.',
      ),
      'gotrue_meta_security?': GoTrueSecuritySchema,
      'auth_code?': 'string.uuid',
      'code_verifier?': 'string',
      'message?': type('string').describe(
        'Signed message for Web3 authentication following the Sign in with Solana (SIWS) or Sign in with Ethereum (SIWE) standard. Must include: `Issued At`, `URI`, `Version`.\n',
      ),
      'signature?': type('string').describe(
        'The signature of the message for Web3 authentication. \nFor Solana: Base64 or Base64-URL encoded. \nFor Ethereum: hexadecimal string with 0x prefix.\n',
      ),
      'chain?': type("'solana' | 'ethereum'").describe(
        'What blockchain is the Web3 message and signature for.',
      ),
    }).describe(
      'For the refresh token flow, supply only `refresh_token`.\nFor the email/phone with password flow, supply `email`, `phone` and `password` with an optional `gotrue_meta_security`.\nFor the OIDC ID token flow, supply `id_token`, `nonce`, `provider`, `client_id`, `issuer` with an optional `gotrue_meta_security`.\nFor the Web3 flow, supply `message`, `signature`, and `chain`.',
    )['~standard'],
  },
  response: { '~standard': AccessTokenResponseSchemaSchema['~standard'] },
})

export const postLogoutHandler = defineHandler({
  query: { '~standard': type({ 'scope?': "'global' | 'local' | 'others'" })['~standard'] },
})

export const getVerifyHandler = defineHandler({
  query: {
    '~standard': type({
      token: 'string',
      type: "'signup' | 'invite' | 'recovery' | 'magiclink' | 'email_change'",
      'redirect_to?': 'string.url',
    })['~standard'],
  },
})

export const postVerifyHandler = defineHandler({
  json: {
    '~standard': type({
      'type?':
        "'signup' | 'recovery' | 'invite' | 'magiclink' | 'email_change' | 'sms' | 'phone_change'",
      'token?': 'string',
      'token_hash?': type('string').describe(
        'The hashed value of token. Applicable only if used with `type` and nothing else.\n',
      ),
      'email?': type('string.email').describe(
        'Applicable only if `type` is with regards to an email address.\n',
      ),
      'phone?': type('string').describe(
        'Applicable only if `type` is with regards to an phone number.\n',
      ),
      'redirect_to?': type('string.url').describe(
        '(Optional) URL to redirect back into the app on after verification completes successfully. If not specified will use the "Site URL" configuration option. If not allowed per the allow list it will use the "Site URL" configuration option.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': AccessTokenResponseSchemaSchema['~standard'] },
})

export const getAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'invite_token?': 'string',
      'redirect_to?': 'string.url',
      'code_challenge_method?': "'plain' | 's256'",
    })['~standard'],
  },
})

export const postSignupHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'password?': 'string',
      'data?': type({}),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: {
    '~standard': type(AccessTokenResponseSchemaSchema).or(UserSchemaSchema)['~standard'],
  },
})

export const postRecoverHandler = defineHandler({
  json: {
    '~standard': type({
      email: 'string.email',
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postResendHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': type('string.email').describe(
        'Applicable only if `type` is with regards to an email address.\n',
      ),
      'phone?': type('string').describe(
        'Applicable only if `type` is with regards to an phone number.\n',
      ),
      'type?': "'signup' | 'email_change' | 'sms' | 'phone_change'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message_id?': type('string').describe(
        'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      ),
    })['~standard'],
  },
})

export const postMagiclinkHandler = defineHandler({
  json: {
    '~standard': type({
      email: 'string.email',
      'data?': type({}),
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postOtpHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string.email',
      'phone?': 'string',
      'channel?': "'sms' | 'whatsapp'",
      'create_user?': 'boolean',
      'data?': type({}),
      'code_challenge_method?': "'s256' | 'plain'",
      'code_challenge?': 'string',
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message_id?': type('string').describe(
        'Unique ID of the message as reported by the SMS sending provider. Useful for tracking deliverability problems.',
      ),
    })['~standard'],
  },
})

export const getUserHandler = defineHandler({
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const putUserHandler = defineHandler({
  json: {
    '~standard': type({
      'email?': 'string.email',
      'phone?': 'string',
      'password?': 'string',
      'nonce?': 'string',
      'data?': type({}),
      'app_metadata?': type({}),
      'channel?': "'sms' | 'whatsapp'",
    })['~standard'],
  },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const getUserIdentitiesAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      provider: type('string').and(/^[a-zA-Z0-9]+$/),
      scopes: type('string').and(/[^ ]+( +[^ ]+)*/),
      'redirect_to?': 'string.url',
      'code_challenge_method?': "'plain' | 's256'",
    })['~standard'],
  },
})

export const deleteUserIdentitiesIdentityIdHandler = defineHandler({
  param: { '~standard': type({ identityId: 'string.uuid' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getUserOauthGrantsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        'client?': type({
          'id?': type('string.uuid').describe('Unique client identifier'),
          'name?': type('string').describe('Human-readable name of the client application'),
          'uri?': type('string.url').describe("URL of the client application's homepage"),
          'logo_uri?': type('string.url').describe("URL of the client application's logo"),
        }).describe('OAuth client details'),
        'scopes?': type('string[]').describe('List of scopes granted to this client'),
        'granted_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Timestamp when grant was authorized'),
      }),
    ).array()['~standard'],
  },
})

export const deleteUserOauthGrantsHandler = defineHandler({
  query: { '~standard': type({ client_id: 'string.uuid' })['~standard'] },
})

export const postReauthenticateHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const postFactorsHandler = defineHandler({
  json: {
    '~standard': type({
      factor_type: "'totp' | 'phone' | 'webauthn'",
      'friendly_name?': 'string',
      'issuer?': 'string.url',
      'phone?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': 'string',
      'type?': "'totp' | 'phone' | 'webauthn'",
      'totp?': type({ 'qr_code?': 'string', 'secret?': 'string', 'uri?': 'string' }),
      'phone?': 'string',
    })['~standard'],
  },
})

export const postFactorsFactorIdChallengeHandler = defineHandler({
  param: { '~standard': type({ factorId: 'string.uuid' })['~standard'] },
  json: { '~standard': type({ 'channel?': "'sms' | 'whatsapp'" })['~standard'] },
  response: {
    '~standard': type(TOTPPhoneChallengeResponseSchema).or(WebAuthnChallengeResponseSchema)[
      '~standard'
    ],
  },
})

export const postFactorsFactorIdVerifyHandler = defineHandler({
  param: { '~standard': type({ factorId: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      challenge_id: 'string.uuid',
      'code?': 'string',
      'webauthn?': type({
        type: type("'create' | 'request'").describe('Type of WebAuthn operation'),
        credential_response: type({}).describe('WebAuthn credential response from the client'),
      }),
    })['~standard'],
  },
  response: { '~standard': AccessTokenResponseSchemaSchema['~standard'] },
})

export const deleteFactorsFactorIdHandler = defineHandler({
  param: { '~standard': type({ factorId: 'string.uuid' })['~standard'] },
  response: { '~standard': type({ 'id?': 'string.uuid' })['~standard'] },
})

export const getFactorsRecoveryCodesHandler = defineHandler({
  response: { '~standard': MFARecoveryCodesStatusSchemaSchema['~standard'] },
})

export const postFactorsRecoveryCodesHandler = defineHandler({
  json: {
    '~standard': type({
      'friendly_name?': type('string').describe(
        "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
      ),
    })['~standard'],
  },
  response: { '~standard': MFARecoveryCodesSchemaSchema['~standard'] },
})

export const deleteFactorsRecoveryCodesHandler = defineHandler({
  response: { '~standard': type({ 'id?': 'string.uuid' })['~standard'] },
})

export const postFactorsRecoveryCodesVerifyHandler = defineHandler({
  json: {
    '~standard': type({
      code: type('string').describe(
        'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
      ),
    })['~standard'],
  },
  response: { '~standard': AccessTokenResponseSchemaSchema['~standard'] },
})

export const postFactorsRecoveryCodesRegenerateHandler = defineHandler({
  response: { '~standard': MFARecoveryCodesSchemaSchema['~standard'] },
})

export const getCallbackHandler = defineHandler({})

export const postCallbackHandler = defineHandler({})

export const postSsoHandler = defineHandler({
  json: {
    '~standard': type({
      'domain?': type(
        /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
      ).describe('Email address domain used to identify the SSO provider.'),
      'provider_id?': 'string.uuid',
      'redirect_to?': 'string.url',
      'skip_http_redirect?': type('boolean').describe(
        'Set to `true` if the response to this request should not be a HTTP 303 redirect -- useful for browser-based applications.',
      ),
      'code_challenge?': 'string',
      'code_challenge_method?': "'plain' | 's256'",
      'gotrue_meta_security?': GoTrueSecuritySchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'url?': 'string.url' })['~standard'] },
})

export const getSamlMetadataHandler = defineHandler({
  query: {
    '~standard': type({
      'download?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postSamlAcsHandler = defineHandler({
  query: {
    '~standard': type({
      'RelayState?': type(
        type('string.url').describe(
          'URL to take the user to after the ACS has been verified. Often sent by Identity Provider initiated login requests.',
        ),
      ).or(
        type('string.uuid').describe(
          'UUID of the SAML Relay State stored in the database, used to identify the Service Provider initiated login request.',
        ),
      ),
      'SAMLArt?': 'string',
      'SAMLResponse?': 'string',
    })['~standard'],
  },
})

export const postInviteHandler = defineHandler({
  json: { '~standard': type({ email: 'string', 'data?': type({}) })['~standard'] },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const postAdminGenerateLinkHandler = defineHandler({
  json: {
    '~standard': type({
      type: "'magiclink' | 'signup' | 'recovery' | 'email_change_current' | 'email_change_new'",
      email: 'string.email',
      'new_email?': 'string.email',
      'password?': 'string',
      'data?': type({}),
      'redirect_to?': 'string.url',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'action_link?': 'string.url',
      'email_otp?': 'string',
      'hashed_token?': 'string',
      'verification_type?': 'string',
      'redirect_to?': 'string.url',
      '+': 'delete',
    })['~standard'],
  },
})

export const getAdminAuditHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'id?': 'string.uuid',
        'payload?': type({
          'actor_id?': 'string',
          'actor_via_sso?': type('boolean').describe(
            'Whether the actor used a SSO protocol (like SAML 2.0 or OIDC) to authenticate.',
          ),
          'actor_username?': 'string',
          'actor_name?': 'string',
          'traits?': type({}),
          'action?': type('string').describe(
            'Usually one of these values:\n- login\n- logout\n- invite_accepted\n- user_signedup\n- user_invited\n- user_deleted\n- user_modified\n- user_recovery_requested\n- user_reauthenticate_requested\n- user_confirmation_requested\n- user_repeated_signup\n- user_updated_password\n- token_revoked\n- token_refreshed\n- factor_in_progress\n- factor_unenrolled\n- challenge_created\n- verification_attempted\n- factor_deleted\n- factor_updated\n- identity_linked\n- identity_unlinked\n- passkey_created\n- passkey_updated\n- passkey_deleted\n- recovery_codes_generated\n- recovery_codes_verified\n- recovery_codes_regenerated\n- recovery_codes_deleted',
          ),
          'log_type?': type('string').describe(
            'Usually one of these values:\n- account\n- team\n- token\n- user\n- factor',
          ),
        }),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ip_address?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const getAdminUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'aud?': 'string', 'users?': type(UserSchemaSchema).array() })['~standard'],
  },
})

export const getAdminUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const putAdminUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  json: { '~standard': UserSchemaSchema['~standard'] },
  response: { '~standard': UserSchemaSchema['~standard'] },
})

export const deleteAdminUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'should_soft_delete?': type('boolean').describe(
        'Soft delete the user instead of permanently deleting their account.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ '+': 'reject' })['~standard'] },
})

export const getAdminUsersUserIdFactorsHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  response: { '~standard': type(MFAFactorSchemaSchema).array()['~standard'] },
})

export const putAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid', factorId: 'string.uuid' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': MFAFactorSchemaSchema['~standard'] },
})

export const deleteAdminUsersUserIdFactorsFactorIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid', factorId: 'string.uuid' })['~standard'] },
  response: { '~standard': MFAFactorSchemaSchema['~standard'] },
})

export const getAdminSsoProvidersHandler = defineHandler({
  response: { '~standard': type({ 'items?': type(SSOProviderSchemaSchema).array() })['~standard'] },
})

export const postAdminSsoProvidersHandler = defineHandler({
  json: {
    '~standard': type({
      type: "'saml'",
      'metadata_url?': 'string.url',
      'metadata_xml?': 'string',
      'domains?': type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      ).array(),
      'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
      'dedicated_scope?': type('boolean').describe(
        "When `true`, this provider's SAML ACS URL and entity ID are scoped to its own provider ID instead of the ones shared by all SAML providers in this project. The same signing key is still used. This cannot be changed once the provider is created.\n",
      ),
    })['~standard'],
  },
  response: { '~standard': SSOProviderSchemaSchema['~standard'] },
})

export const getAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: { '~standard': type({ ssoProviderId: 'string.uuid' })['~standard'] },
  response: { '~standard': SSOProviderSchemaSchema['~standard'] },
})

export const putAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: { '~standard': type({ ssoProviderId: 'string.uuid' })['~standard'] },
  json: {
    '~standard': type({
      'metadata_url?': 'string.url',
      'metadata_xml?': 'string',
      'domains?': type(type('string').and(/[a-z0-9-]+([.][a-z0-9-]+)*/)).array(),
      'attribute_mapping?': SAMLAttributeMappingSchemaSchema,
    })['~standard'],
  },
  response: { '~standard': SSOProviderSchemaSchema['~standard'] },
})

export const deleteAdminSsoProvidersSsoProviderIdHandler = defineHandler({
  param: { '~standard': type({ ssoProviderId: 'string.uuid' })['~standard'] },
  response: { '~standard': SSOProviderSchemaSchema['~standard'] },
})

export const getAdminOauthClientsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  response: {
    '~standard': type({ 'clients?': type(OAuthClientSchemaSchema).array() })['~standard'],
  },
})

export const postAdminOauthClientsHandler = defineHandler({
  json: {
    '~standard': type({
      client_name: type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      redirect_uris: type('string.url[]').describe(
        'Array of redirect URIs used by the client (maximum 10)',
      ),
      'client_type?': type("'public' | 'confidential'").describe(
        "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      ),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      ),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client will use (defaults to both if not specified)'),
      'response_types?': type("'code'[]").describe('OAuth response types the client can use'),
      'scope?': type('string').describe('Space-separated list of scope values'),
    })['~standard'],
  },
  response: { '~standard': OAuthClientSchemaSchema['~standard'] },
})

export const getAdminOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  response: { '~standard': OAuthClientSchemaSchema['~standard'] },
})

export const putAdminOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'client_name?': type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      'redirect_uris?': type('string.url[]').describe('Array of redirect URIs used by the client'),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client is authorized to use'),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Must be compatible with the client's current client_type. Confidential clients can use 'client_secret_basic' or 'client_secret_post'. Public clients can only use 'none'.\n",
      ),
    })['~standard'],
  },
  response: { '~standard': OAuthClientSchemaSchema['~standard'] },
})

export const deleteAdminOauthClientsClientIdHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
})

export const postAdminOauthClientsClientIdRegenerateSecretHandler = defineHandler({
  param: { '~standard': type({ client_id: 'string' })['~standard'] },
  response: { '~standard': OAuthClientSchemaSchema['~standard'] },
})

export const getAdminCustomProvidersHandler = defineHandler({
  query: { '~standard': type({ 'type?': "'oauth2' | 'oidc'" })['~standard'] },
  response: {
    '~standard': type({ 'providers?': type(CustomOAuthProviderSchemaSchema).array() })['~standard'],
  },
})

export const postAdminCustomProvidersHandler = defineHandler({
  json: {
    '~standard': type({
      provider_type: type("'oauth2' | 'oidc'").describe('Type of OAuth provider'),
      identifier: type('string')
        .and(/^[a-zA-Z0-9_-]+$/)
        .describe(
          "Unique identifier (will be prefixed with 'custom:' automatically). Cannot use reserved provider names.",
        ),
      name: type('string').describe('Human-readable display name'),
      client_id: type('string').describe('OAuth client ID from the provider'),
      'client_secret?': type('string').describe(
        "OAuth client secret (will be encrypted at rest). Required when client_auth_method is 'client_secret', and must not be set when it is 'private_key_jwt'.",
      ),
      'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
        "How the server authenticates to the provider's token endpoint. 'private_key_jwt' sends a signed client assertion (RFC 7523) instead of a client secret. It is currently only available for OIDC providers, and only when client assertions are enabled on the server; otherwise the request is rejected with 400.\n",
      ),
      'client_assertion_audience?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "Overrides the aud claim of client assertions, which defaults to the provider's issuer. Only allowed with client_auth_method 'private_key_jwt'.",
        ),
      'acceptable_client_ids?': type('string[]').describe(
        'Additional acceptable client IDs for token validation',
      ),
      'scopes?': type('string[]').describe(
        "OAuth scopes to request (OIDC providers will automatically include 'openid')",
      ),
      'pkce_enabled?': type('boolean').describe('Enable PKCE (Proof Key for Code Exchange)'),
      'attribute_mapping?': type('unknown').describe(
        'Map provider claims to user attributes (cannot map to protected system fields)',
      ),
      'custom_claims_allowlist?': type('string[]').describe(
        "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      ),
      'authorization_params?': type({ '[string]': 'string' }).describe(
        'Additional authorization request parameters as string key-value pairs (cannot override reserved OAuth parameters)',
      ),
      'enabled?': type('boolean').describe('Whether the provider is enabled'),
      'email_optional?': type('boolean').describe(
        'Whether email is optional for users from this provider',
      ),
      'issuer?': type('string.url').describe('OIDC issuer URL (required for provider_type: oidc)'),
      'discovery_url?': type('string.url').describe(
        'OIDC discovery URL (optional for OIDC, defaults to {issuer}/.well-known/openid-configuration)',
      ),
      'skip_nonce_check?': type('boolean').describe(
        'Skip nonce validation for OIDC (not recommended for production)',
      ),
      'authorization_url?': type('string.url').describe(
        'OAuth 2.0 authorization endpoint (required for provider_type: oauth2)',
      ),
      'token_url?': type('string.url').describe(
        'OAuth 2.0 token endpoint (required for provider_type: oauth2)',
      ),
      'userinfo_url?': type('string.url').describe(
        'OAuth 2.0 userinfo endpoint (required for provider_type: oauth2)',
      ),
      'jwks_uri?': type('string.url').describe(
        'JWKS URI for token validation (optional for OAuth2)',
      ),
    })['~standard'],
  },
  response: { '~standard': CustomOAuthProviderSchemaSchema['~standard'] },
})

export const getAdminCustomProvidersIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })['~standard'],
  },
  response: { '~standard': CustomOAuthProviderSchemaSchema['~standard'] },
})

export const putAdminCustomProvidersIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('Human-readable display name'),
      'client_id?': type('string').describe('OAuth client ID'),
      'client_secret?': type('string').describe(
        "OAuth client secret (only provide if changing, will be encrypted). Required when switching client_auth_method to 'client_secret', and must not be set for 'private_key_jwt' providers.",
      ),
      'client_auth_method?': type("'client_secret' | 'private_key_jwt'").describe(
        "How the server authenticates to the provider's token endpoint. Switching to 'private_key_jwt' clears the stored client secret, and switching to 'client_secret' clears client_assertion_audience. 'private_key_jwt' is currently only available for OIDC providers, and only when client assertions are enabled on the server.\n",
      ),
      'client_assertion_audience?': type('string')
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          "Overrides the aud claim of client assertions. An empty string clears the override. Only allowed for 'private_key_jwt' providers.",
        ),
      'acceptable_client_ids?': type('string[]').describe('Additional acceptable client IDs'),
      'scopes?': type('string[]').describe('OAuth scopes to request'),
      'pkce_enabled?': type('boolean').describe('Enable PKCE'),
      'attribute_mapping?': type('unknown').describe('Map provider claims to user attributes'),
      'custom_claims_allowlist?': type('string[]').describe(
        "Raw IdP claim keys to copy verbatim into the user's custom_claims (e.g. groups, org_id). For OIDC providers these are read from the ID token claims (falling back to the userinfo response when no ID token is returned); for OAuth2 providers they are read from the userinfo response. Empty preserves no non-standard claims.",
      ),
      'authorization_params?': type({ '[string]': 'string' }).describe(
        'Additional authorization request parameters as string key-value pairs',
      ),
      'enabled?': type('boolean').describe('Whether the provider is enabled'),
      'email_optional?': type('boolean').describe('Whether email is optional'),
      'issuer?': type('string.url').describe('OIDC issuer URL (for OIDC providers)'),
      'discovery_url?': type('string.url').describe('OIDC discovery URL (for OIDC providers)'),
      'skip_nonce_check?': type('boolean').describe('Skip nonce validation for OIDC'),
      'authorization_url?': type('string.url').describe(
        'OAuth 2.0 authorization endpoint (for OAuth2 providers)',
      ),
      'token_url?': type('string.url').describe('OAuth 2.0 token endpoint (for OAuth2 providers)'),
      'userinfo_url?': type('string.url').describe(
        'OAuth 2.0 userinfo endpoint (for OAuth2 providers)',
      ),
      'jwks_uri?': type('string.url').describe(
        'JWKS URI for token validation (for OAuth2 providers)',
      ),
    })['~standard'],
  },
  response: { '~standard': CustomOAuthProviderSchemaSchema['~standard'] },
})

export const deleteAdminCustomProvidersIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ identifier: type('string').and(/^custom:[a-zA-Z0-9_-]+$/) })['~standard'],
  },
})

export const postOauthClientsRegisterHandler = defineHandler({
  json: {
    '~standard': type({
      client_name: type('string').describe('Human-readable name of the client application'),
      'client_uri?': type('string.url').describe("URL of the client application's homepage"),
      'logo_uri?': type('string.url').describe("URL of the client application's logo"),
      redirect_uris: type('string.url[]').describe(
        'Array of redirect URIs used by the client (maximum 10)',
      ),
      'client_type?': type("'public' | 'confidential'").describe(
        "Type of the client. Optional. If not provided, will be inferred from token_endpoint_auth_method or defaults to 'confidential'. Public clients are used for applications that cannot securely store credentials (e.g., SPAs, mobile apps). Confidential clients can securely store credentials (e.g., server-side applications).\n",
      ),
      'token_endpoint_auth_method?': type(
        "'none' | 'client_secret_basic' | 'client_secret_post'",
      ).describe(
        "Authentication method for the token endpoint. Optional. 'none' is for public clients, 'client_secret_basic' and 'client_secret_post' are for confidential clients. If provided, must be consistent with client_type. If not provided, will be inferred from client_type.\n",
      ),
      'grant_types?': type("'authorization_code' | 'refresh_token'")
        .array()
        .describe('OAuth grant types the client will use (defaults to both if not specified)'),
      'response_types?': type("'code'[]").describe('OAuth response types the client will use'),
      'scope?': type('string').describe('Space-separated list of scope values'),
    })['~standard'],
  },
  response: { '~standard': OAuthClientSchemaSchema['~standard'] },
})

export const postOauthTokenHandler = defineHandler({
  form: {
    '~standard': type({
      grant_type: type("'authorization_code' | 'refresh_token'").describe(
        'The grant type being used',
      ),
      'code?': type('string').describe(
        'Authorization code (required for authorization_code grant)',
      ),
      'redirect_uri?': type('string.url').describe(
        'Redirect URI (required for authorization_code grant)',
      ),
      'code_verifier?': type('string').describe(
        'PKCE code verifier (required for authorization_code grant)',
      ),
      'refresh_token?': type('string').describe('Refresh token (required for refresh_token grant)'),
      'client_id?': type('string').describe('OAuth client identifier'),
      'client_secret?': type('string').describe('OAuth client secret (for confidential clients)'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'access_token?': type('string').describe('The access token'),
      'token_type?': type('string').describe('Type of token issued'),
      'expires_in?': type('number.integer').describe('Lifetime in seconds of the access token'),
      'refresh_token?': type('string').describe('Refresh token (if applicable)'),
      'scope?': type('string').describe('Authorized scopes'),
    })['~standard'],
  },
})

export const getOauthAuthorizeHandler = defineHandler({
  query: {
    '~standard': type({
      response_type: "'code'",
      client_id: 'string',
      redirect_uri: 'string.url',
      'scope?': 'string',
      'state?': 'string',
      code_challenge: 'string',
      code_challenge_method: "'S256'",
    })['~standard'],
  },
})

export const getOauthAuthorizationsAuthorizationIdHandler = defineHandler({
  param: { '~standard': type({ authorization_id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      'authorization_id?': 'string',
      'redirect_uri?': 'string.url',
      'client?': type({
        'id?': 'string.uuid',
        'name?': 'string',
        'uri?': 'string.url',
        'logo_uri?': 'string.url',
      }),
      'user?': type({ 'id?': 'string.uuid', 'email?': 'string.email' }),
      'scope?': 'string',
    })['~standard'],
  },
})

export const postOauthAuthorizationsAuthorizationIdConsentHandler = defineHandler({
  param: { '~standard': type({ authorization_id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      action: type("'approve' | 'deny'").describe('Whether to approve or deny the authorization'),
    })['~standard'],
  },
  response: { '~standard': type({ 'redirect_url?': 'string.url' })['~standard'] },
})

export const getHealthHandler = defineHandler({
  response: {
    '~standard': type({ 'version?': 'string', 'name?': 'string', 'description?': 'string' })[
      '~standard'
    ],
  },
})

export const getSettingsHandler = defineHandler({
  response: {
    '~standard': type({
      'disable_signup?': type('boolean').describe(
        'Whether new accounts can be created. (Valid for all providers.)',
      ),
      'mailer_autoconfirm?': type('boolean').describe(
        'Whether new email addresses need to be confirmed before sign-in is possible.',
      ),
      'phone_autoconfirm?': type('boolean').describe(
        'Whether new phone numbers need to be confirmed before sign-in is possible.',
      ),
      'sms_provider?': type('string').describe(
        'Which SMS provider is being used to send messages to phone numbers.',
      ),
      'saml_enabled?': type('boolean').describe(
        'Whether SAML is enabled on this API server. Defaults to false.',
      ),
      'external?': type({})
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              !new RegExp('[a-zA-Z0-9]+').test(key) || type('boolean').allows(value),
          ),
        )
        .describe('Which external identity providers are enabled.'),
    })['~standard'],
  },
})
