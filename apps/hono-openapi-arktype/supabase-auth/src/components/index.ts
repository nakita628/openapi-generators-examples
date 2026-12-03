import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GoTrueSecuritySchema = type({ 'captcha_token?': 'string' })
  .describe(
    'Use this property to pass a CAPTCHA token only if you have enabled CAPTCHA protection.\n',
  )
  .configure({ ref: 'GoTrueSecurity' })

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
}).configure({ ref: 'ErrorSchema' })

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
})
  .describe('Represents a MFA factor.')
  .configure({ ref: 'MFAFactorSchema' })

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
}).configure({ ref: 'IdentitySchema' })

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
})
  .describe('Object describing the user related to the issued access and refresh tokens.')
  .configure({ ref: 'UserSchema' })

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
}).configure({ ref: 'SAMLAttributeMappingSchema' })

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
}).configure({ ref: 'SSOProviderSchema' })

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
}).configure({ ref: 'AccessTokenResponseSchema' })

export type AccessTokenResponseSchema = typeof AccessTokenResponseSchemaSchema.infer

export const MFARecoveryCodesStatusSchemaSchema = type({
  'id?': type('string.uuid').describe("ID of the user's `recovery_code` factor."),
  'type?': type('string').describe('Always `recovery_code`.'),
  'total?': type('number.integer').describe('Number of codes in the current set.'),
  'remaining?': type('number.integer').describe(
    'Number of codes in the current set that have not been used yet.',
  ),
})
  .describe("Enrollment status of the user's MFA recovery codes. Never contains code values.")
  .configure({ ref: 'MFARecoveryCodesStatusSchema' })

export type MFARecoveryCodesStatusSchema = typeof MFARecoveryCodesStatusSchemaSchema.infer

export const MFARecoveryCodesSchemaSchema = type({
  'id?': type('string.uuid').describe("ID of the user's `recovery_code` factor."),
  'type?': type('string').describe('Always `recovery_code`.'),
  'friendly_name?': 'string',
  'total?': type('number.integer').describe('Number of codes in the set.'),
  'codes?': type('string[]').describe(
    'The plaintext single-use codes in canonical form (16 characters by default). Show them to the user once.\n',
  ),
})
  .describe(
    'A freshly generated set of MFA recovery codes. Returned only by `POST /factors/recovery-codes` and `POST /factors/recovery-codes/regenerate`; the codes cannot be retrieved afterwards.\n',
  )
  .configure({ ref: 'MFARecoveryCodesSchema' })

export type MFARecoveryCodesSchema = typeof MFARecoveryCodesSchemaSchema.infer

export const TOTPPhoneChallengeResponseSchema = type({
  id: type('string.uuid').describe('ID of the challenge.'),
  type: type("'totp' | 'phone'").describe('Type of the challenge.'),
  expires_at: type('number.integer').describe(
    'UNIX seconds of the timestamp past which the challenge should not be verified.',
  ),
}).configure({ ref: 'TOTPPhoneChallengeResponse' })

export type TOTPPhoneChallengeResponse = typeof TOTPPhoneChallengeResponseSchema.infer

export const PublicKeyCredentialDescriptorSchema = type({
  type: type("'public-key'").describe('Credential type'),
  id: type('string.base64.url').describe('Credential ID'),
  'transports?': type("'usb' | 'nfc' | 'ble' | 'internal' | 'hybrid'")
    .array()
    .describe('Supported transports for this credential'),
}).configure({ ref: 'PublicKeyCredentialDescriptor' })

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
})
  .describe('PublicKeyCredentialCreationOptions for WebAuthn registration')
  .configure({ ref: 'CredentialCreationOptions' })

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
})
  .describe('PublicKeyCredentialRequestOptions for WebAuthn authentication')
  .configure({ ref: 'CredentialRequestOptions' })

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
}).configure({ ref: 'WebAuthnChallengeResponse' })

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
})
  .describe('Represents an OAuth 2.1 client')
  .configure({ ref: 'OAuthClientSchema' })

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
})
  .describe('Represents a custom OAuth 2.0 or OIDC provider configuration')
  .configure({ ref: 'CustomOAuthProviderSchema' })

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
      schema: resolver(type('string.url')),
    },
  },
}
export const OAuthAuthorizeRedirectResponseResponse = {
  description: "HTTP Redirect to the OAuth identity provider's authorization URL.\n",
  headers: {
    Location: {
      description:
        'URL to which the user agent should redirect (or open in a browser for mobile apps).\n',
      schema: resolver(type('string.url')),
    },
  },
}
export const RateLimitResponseResponse = {
  description: 'HTTP Too Many Requests response, when a rate limiter has been breached.\n',
  content: {
    'application/json': {
      schema: resolver(
        type({
          'code?': 'number.integer',
          'msg?': type('string').describe(
            'A basic message describing the rate limit breach. Do not use as an error code identifier.',
          ),
        }),
      ),
    },
  },
}
export const BadRequestResponseResponse = {
  description:
    'HTTP Bad Request response. Can occur if the passed in JSON cannot be unmarshalled properly or when CAPTCHA verification was not successful. In certain cases can also occur when features are disabled on the server (e.g. sign ups). It may also mean that the operation failed due to some constraint not being met (such a user already exists for example).\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const UnauthorizedResponseResponse = {
  description: 'HTTP Unauthorized response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const ForbiddenResponseResponse = {
  description: 'HTTP Forbidden response.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const InternalServerErrorResponseResponse = {
  description: 'HTTP Internal Server Error.\n',
  content: { 'application/json': { schema: resolver(ErrorSchemaSchema) } },
}
export const AccessRefreshTokenRedirectResponseResponse = {
  description:
    'HTTP See Other redirect response where `Location` is a specially formatted URL that includes an `access_token`, `refresh_token`, `expires_in` as URL query encoded values in the URL fragment (anything after `#`). These values are encoded in the fragment as this value is only visible to the browser handling the redirect and is not sent to the server.\n',
  headers: { Location: { schema: resolver(type('string.url')) } },
}
