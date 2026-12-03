import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const PosixAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. A POSIX account identifier.',
      readOnly: true,
    }),
  ),
  gecos: Schema.optionalKey(
    Schema.String.annotate({ description: 'The GECOS (user information) entry for this account.' }),
  ),
  gid: Schema.optionalKey(Schema.String.annotate({ description: 'The default group ID.' })),
  homeDirectory: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the home directory for this account.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The canonical resource name.',
      readOnly: true,
    }),
  ),
  operatingSystemType: Schema.optionalKey(
    Schema.Literals(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS']).annotate({
      description: 'The operating system type where this account applies.',
    }),
  ),
  primary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Only one POSIX account can be marked as primary.' }),
  ),
  shell: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path to the logic shell for this account.' }),
  ),
  systemId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'System identifier for which account the username or uid applies to. By default, the empty value is used.',
    }),
  ),
  uid: Schema.optionalKey(Schema.String.annotate({ description: 'The user ID.' })),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username of the POSIX account.' }),
  ),
}).annotate({ description: 'The POSIX account information associated with a Google account.' })

export type PosixAccount = Schema.Schema.Type<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = Schema.Struct({
  appId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Application ID for the U2F protocol.' }),
  ),
}).annotate({ description: 'Security key information specific to the U2F protocol.' })

export type UniversalTwoFactor = Schema.Schema.Type<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = Schema.Struct({
  rpId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Relying party ID for Web Authentication.' }),
  ),
}).annotate({
  description: 'Security key information specific to the Web Authentication protocol.',
})

export type WebAuthn = Schema.Schema.Type<typeof WebAuthnSchema>

export const SecurityKeySchema = Schema.Struct({
  privateKey: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hardware-backed private key text in SSH format.' }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
    }),
  ),
  universalTwoFactor: Schema.optionalKey(
    UniversalTwoFactorSchema.annotate({ description: 'The U2F protocol type.' }),
  ),
  webAuthn: Schema.optionalKey(
    WebAuthnSchema.annotate({ description: 'The Web Authentication protocol type.' }),
  ),
}).annotate({ description: 'The credential information for a Google registered security key.' })

export type SecurityKey = Schema.Schema.Type<typeof SecurityKeySchema>

export const SshPublicKeySchema = Schema.Struct({
  expirationTimeUsec: Schema.optionalKey(
    Schema.String.annotate({ description: 'An expiration time in microseconds since epoch.' }),
  ),
  fingerprint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
      readOnly: true,
    }),
  ),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Public key text in SSH format, defined by RFC4253 section 6.6.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The canonical resource name.',
      readOnly: true,
    }),
  ),
}).annotate({ description: 'The SSH public key information associated with a Google account.' })

export type SshPublicKey = Schema.Schema.Type<typeof SshPublicKeySchema>

export const LoginProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Required. A unique user ID.' })),
  posixAccounts: Schema.optionalKey(
    Schema.Array(PosixAccountSchema).annotate({
      description: 'The list of POSIX accounts associated with the user.',
    }),
  ),
  securityKeys: Schema.optionalKey(
    Schema.Array(SecurityKeySchema).annotate({
      description: 'The registered security key credentials for a user.',
    }),
  ),
  sshPublicKeys: Schema.optionalKey(
    Schema.Record(Schema.String, SshPublicKeySchema).annotate({
      description: 'A map from SSH public key fingerprint to the associated key object.',
    }),
  ),
}).annotate({
  description:
    'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
})

export type LoginProfile = Schema.Schema.Type<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.String.annotate({ description: 'Detailed information about import results.' }),
  ),
  loginProfile: Schema.optionalKey(
    LoginProfileSchema.annotate({ description: 'The login profile information for the user.' }),
  ),
}).annotate({ description: 'A response message for importing an SSH public key.' })

export type ImportSshPublicKeyResponse = Schema.Schema.Type<typeof ImportSshPublicKeyResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SshPublicKeySchema),
})

export const deleteV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV1betaNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SshPublicKeySchema),
  response: Schema.toStandardSchemaV1(SshPublicKeySchema),
})

export const getV1betaNameLoginProfileHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      systemId: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(LoginProfileSchema),
})

export const postV1betaParentSshPublicKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SshPublicKeySchema),
  response: Schema.toStandardSchemaV1(SshPublicKeySchema),
})

export const postV1betaParentImportSshPublicKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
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
      quotaUser: Schema.optionalKey(Schema.String),
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      view: Schema.optionalKey(
        Schema.Literals(['LOGIN_PROFILE_VIEW_UNSPECIFIED', 'BASIC', 'SECURITY_KEY']),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(SshPublicKeySchema),
  response: Schema.toStandardSchemaV1(ImportSshPublicKeyResponseSchema),
})
