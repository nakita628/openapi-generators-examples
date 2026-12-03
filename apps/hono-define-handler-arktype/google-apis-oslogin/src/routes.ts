import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const PosixAccountSchema = type({
  'accountId?': type('string').describe('Output only. A POSIX account identifier.'),
  'gecos?': type('string').describe('The GECOS (user information) entry for this account.'),
  'gid?': type('string').describe('The default group ID.'),
  'homeDirectory?': type('string').describe('The path to the home directory for this account.'),
  'name?': type('string').describe('Output only. The canonical resource name.'),
  'operatingSystemType?': type(
    "'OPERATING_SYSTEM_TYPE_UNSPECIFIED' | 'LINUX' | 'WINDOWS'",
  ).describe('The operating system type where this account applies.'),
  'primary?': type('boolean').describe('Only one POSIX account can be marked as primary.'),
  'shell?': type('string').describe('The path to the logic shell for this account.'),
  'systemId?': type('string').describe(
    'System identifier for which account the username or uid applies to. By default, the empty value is used.',
  ),
  'uid?': type('string').describe('The user ID.'),
  'username?': type('string').describe('The username of the POSIX account.'),
}).describe('The POSIX account information associated with a Google account.')

export type PosixAccount = typeof PosixAccountSchema.infer

export const UniversalTwoFactorSchema = type({
  'appId?': type('string').describe('Application ID for the U2F protocol.'),
}).describe('Security key information specific to the U2F protocol.')

export type UniversalTwoFactor = typeof UniversalTwoFactorSchema.infer

export const WebAuthnSchema = type({
  'rpId?': type('string').describe('Relying party ID for Web Authentication.'),
}).describe('Security key information specific to the Web Authentication protocol.')

export type WebAuthn = typeof WebAuthnSchema.infer

export const SecurityKeySchema = type({
  'privateKey?': type('string').describe('Hardware-backed private key text in SSH format.'),
  'publicKey?': type('string').describe(
    'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
  ),
  'universalTwoFactor?': UniversalTwoFactorSchema.describe('The U2F protocol type.'),
  'webAuthn?': WebAuthnSchema.describe('The Web Authentication protocol type.'),
}).describe('The credential information for a Google registered security key.')

export type SecurityKey = typeof SecurityKeySchema.infer

export const SshPublicKeySchema = type({
  'expirationTimeUsec?': type('string').describe('An expiration time in microseconds since epoch.'),
  'fingerprint?': type('string').describe(
    'Output only. The SHA-256 fingerprint of the SSH public key.',
  ),
  'key?': type('string').describe('Public key text in SSH format, defined by RFC4253 section 6.6.'),
  'name?': type('string').describe('Output only. The canonical resource name.'),
}).describe('The SSH public key information associated with a Google account.')

export type SshPublicKey = typeof SshPublicKeySchema.infer

export const LoginProfileSchema = type({
  'name?': type('string').describe('Required. A unique user ID.'),
  'posixAccounts?': type(PosixAccountSchema)
    .array()
    .describe('The list of POSIX accounts associated with the user.'),
  'securityKeys?': type(SecurityKeySchema)
    .array()
    .describe('The registered security key credentials for a user.'),
  'sshPublicKeys?': type({ '[string]': SshPublicKeySchema }).describe(
    'A map from SSH public key fingerprint to the associated key object.',
  ),
}).describe(
  'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
)

export type LoginProfile = typeof LoginProfileSchema.infer

export const ImportSshPublicKeyResponseSchema = type({
  'details?': type('string').describe('Detailed information about import results.'),
  'loginProfile?': LoginProfileSchema.describe('The login profile information for the user.'),
}).describe('A response message for importing an SSH public key.')

export type ImportSshPublicKeyResponse = typeof ImportSshPublicKeyResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/compute':
          'View and manage your Google Compute Engine resources',
        'https://www.googleapis.com/auth/compute.readonly':
          'View your Google Compute Engine resources',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/cloud-platform.read-only':
          'View your data across Google Cloud services and see the email address of your Google Account',
        'https://www.googleapis.com/auth/compute':
          'View and manage your Google Compute Engine resources',
        'https://www.googleapis.com/auth/compute.readonly':
          'View your Google Compute Engine resources',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SshPublicKeySchema['~standard'] },
})

export const deleteV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV1betaNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': SshPublicKeySchema['~standard'] },
  response: { '~standard': SshPublicKeySchema['~standard'] },
})

export const getV1betaNameLoginProfileHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'projectId?': 'string',
      'systemId?': 'string',
      'view?': "'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'",
    })['~standard'],
  },
  response: { '~standard': LoginProfileSchema['~standard'] },
})

export const postV1betaParentSshPublicKeysHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SshPublicKeySchema['~standard'] },
  response: { '~standard': SshPublicKeySchema['~standard'] },
})

export const postV1betaParentImportSshPublicKeyHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'projectId?': 'string',
      'view?': "'LOGIN_PROFILE_VIEW_UNSPECIFIED' | 'BASIC' | 'SECURITY_KEY'",
    })['~standard'],
  },
  json: { '~standard': SshPublicKeySchema['~standard'] },
  response: { '~standard': ImportSshPublicKeyResponseSchema['~standard'] },
})
