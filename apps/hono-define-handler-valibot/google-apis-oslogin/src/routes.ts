import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const PosixAccountSchema = v.pipe(
  v.partial(
    v.object({
      accountId: v.pipe(
        v.string(),
        v.description('Output only. A POSIX account identifier.'),
        v.metadata({ readOnly: true }),
      ),
      gecos: v.pipe(
        v.string(),
        v.description('The GECOS (user information) entry for this account.'),
      ),
      gid: v.pipe(v.string(), v.description('The default group ID.')),
      homeDirectory: v.pipe(
        v.string(),
        v.description('The path to the home directory for this account.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The canonical resource name.'),
        v.metadata({ readOnly: true }),
      ),
      operatingSystemType: v.pipe(
        v.picklist(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS']),
        v.description('The operating system type where this account applies.'),
      ),
      primary: v.pipe(
        v.boolean(),
        v.description('Only one POSIX account can be marked as primary.'),
      ),
      shell: v.pipe(v.string(), v.description('The path to the logic shell for this account.')),
      systemId: v.pipe(
        v.string(),
        v.description(
          'System identifier for which account the username or uid applies to. By default, the empty value is used.',
        ),
      ),
      uid: v.pipe(v.string(), v.description('The user ID.')),
      username: v.pipe(v.string(), v.description('The username of the POSIX account.')),
    }),
  ),
  v.description('The POSIX account information associated with a Google account.'),
)

export type PosixAccount = v.InferOutput<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = v.pipe(
  v.partial(
    v.object({ appId: v.pipe(v.string(), v.description('Application ID for the U2F protocol.')) }),
  ),
  v.description('Security key information specific to the U2F protocol.'),
)

export type UniversalTwoFactor = v.InferOutput<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = v.pipe(
  v.partial(
    v.object({
      rpId: v.pipe(v.string(), v.description('Relying party ID for Web Authentication.')),
    }),
  ),
  v.description('Security key information specific to the Web Authentication protocol.'),
)

export type WebAuthn = v.InferOutput<typeof WebAuthnSchema>

export const SecurityKeySchema = v.pipe(
  v.partial(
    v.object({
      privateKey: v.pipe(
        v.string(),
        v.description('Hardware-backed private key text in SSH format.'),
      ),
      publicKey: v.pipe(
        v.string(),
        v.description(
          'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
        ),
      ),
      universalTwoFactor: v.pipe(UniversalTwoFactorSchema, v.description('The U2F protocol type.')),
      webAuthn: v.pipe(WebAuthnSchema, v.description('The Web Authentication protocol type.')),
    }),
  ),
  v.description('The credential information for a Google registered security key.'),
)

export type SecurityKey = v.InferOutput<typeof SecurityKeySchema>

export const SshPublicKeySchema = v.pipe(
  v.partial(
    v.object({
      expirationTimeUsec: v.pipe(
        v.string(),
        v.description('An expiration time in microseconds since epoch.'),
      ),
      fingerprint: v.pipe(
        v.string(),
        v.description('Output only. The SHA-256 fingerprint of the SSH public key.'),
        v.metadata({ readOnly: true }),
      ),
      key: v.pipe(
        v.string(),
        v.description('Public key text in SSH format, defined by RFC4253 section 6.6.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('Output only. The canonical resource name.'),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description('The SSH public key information associated with a Google account.'),
)

export type SshPublicKey = v.InferOutput<typeof SshPublicKeySchema>

export const LoginProfileSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Required. A unique user ID.')),
      posixAccounts: v.pipe(
        v.array(PosixAccountSchema),
        v.description('The list of POSIX accounts associated with the user.'),
      ),
      securityKeys: v.pipe(
        v.array(SecurityKeySchema),
        v.description('The registered security key credentials for a user.'),
      ),
      sshPublicKeys: v.pipe(
        v.record(v.string(), SshPublicKeySchema),
        v.description('A map from SSH public key fingerprint to the associated key object.'),
      ),
    }),
  ),
  v.description(
    'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
  ),
)

export type LoginProfile = v.InferOutput<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = v.pipe(
  v.partial(
    v.object({
      details: v.pipe(v.string(), v.description('Detailed information about import results.')),
      loginProfile: v.pipe(
        LoginProfileSchema,
        v.description('The login profile information for the user.'),
      ),
    }),
  ),
  v.description('A response message for importing an SSH public key.'),
)

export type ImportSshPublicKeyResponse = v.InferOutput<typeof ImportSshPublicKeyResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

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
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SshPublicKeySchema,
})

export const deleteV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV1betaNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      updateMask: v.string(),
    }),
  ),
  json: SshPublicKeySchema,
  response: SshPublicKeySchema,
})

export const getV1betaNameLoginProfileHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      projectId: v.string(),
      systemId: v.string(),
      view: v.picklist(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']),
    }),
  ),
  response: LoginProfileSchema,
})

export const postV1betaParentSshPublicKeysHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SshPublicKeySchema,
  response: SshPublicKeySchema,
})

export const postV1betaParentImportSshPublicKeyHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      projectId: v.string(),
      view: v.picklist(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']),
    }),
  ),
  json: SshPublicKeySchema,
  response: ImportSshPublicKeyResponseSchema,
})
