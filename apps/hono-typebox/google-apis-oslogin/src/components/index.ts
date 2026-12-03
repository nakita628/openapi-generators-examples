import { Type, Codec, type Static } from 'typebox'

export const EmptySchema = Type.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const PosixAccountSchema = Type.Object(
  {
    accountId: Type.Optional(
      Type.String({ description: 'Output only. A POSIX account identifier.', readOnly: true }),
    ),
    gecos: Type.Optional(
      Type.String({ description: 'The GECOS (user information) entry for this account.' }),
    ),
    gid: Type.Optional(Type.String({ description: 'The default group ID.' })),
    homeDirectory: Type.Optional(
      Type.String({ description: 'The path to the home directory for this account.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The canonical resource name.', readOnly: true }),
    ),
    operatingSystemType: Type.Optional(
      Type.Union(
        [
          Type.Literal('OPERATING_SYSTEM_TYPE_UNSPECIFIED'),
          Type.Literal('LINUX'),
          Type.Literal('WINDOWS'),
        ],
        { description: 'The operating system type where this account applies.' },
      ),
    ),
    primary: Type.Optional(
      Type.Boolean({ description: 'Only one POSIX account can be marked as primary.' }),
    ),
    shell: Type.Optional(
      Type.String({ description: 'The path to the logic shell for this account.' }),
    ),
    systemId: Type.Optional(
      Type.String({
        description:
          'System identifier for which account the username or uid applies to. By default, the empty value is used.',
      }),
    ),
    uid: Type.Optional(Type.String({ description: 'The user ID.' })),
    username: Type.Optional(Type.String({ description: 'The username of the POSIX account.' })),
  },
  { description: 'The POSIX account information associated with a Google account.' },
)

export type PosixAccount = Static<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = Type.Object(
  { appId: Type.Optional(Type.String({ description: 'Application ID for the U2F protocol.' })) },
  { description: 'Security key information specific to the U2F protocol.' },
)

export type UniversalTwoFactor = Static<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = Type.Object(
  { rpId: Type.Optional(Type.String({ description: 'Relying party ID for Web Authentication.' })) },
  { description: 'Security key information specific to the Web Authentication protocol.' },
)

export type WebAuthn = Static<typeof WebAuthnSchema>

export const SecurityKeySchema = Type.Object(
  {
    privateKey: Type.Optional(
      Type.String({ description: 'Hardware-backed private key text in SSH format.' }),
    ),
    publicKey: Type.Optional(
      Type.String({
        description:
          'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
      }),
    ),
    universalTwoFactor: Type.Optional(UniversalTwoFactorSchema),
    webAuthn: Type.Optional(WebAuthnSchema),
  },
  { description: 'The credential information for a Google registered security key.' },
)

export type SecurityKey = Static<typeof SecurityKeySchema>

export const SshPublicKeySchema = Type.Object(
  {
    expirationTimeUsec: Type.Optional(
      Type.String({ description: 'An expiration time in microseconds since epoch.' }),
    ),
    fingerprint: Type.Optional(
      Type.String({
        description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
        readOnly: true,
      }),
    ),
    key: Type.Optional(
      Type.String({
        description: 'Public key text in SSH format, defined by RFC4253 section 6.6.',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Output only. The canonical resource name.', readOnly: true }),
    ),
  },
  { description: 'The SSH public key information associated with a Google account.' },
)

export type SshPublicKey = Static<typeof SshPublicKeySchema>

export const LoginProfileSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Required. A unique user ID.' })),
    posixAccounts: Type.Optional(
      Type.Array(PosixAccountSchema, {
        description: 'The list of POSIX accounts associated with the user.',
      }),
    ),
    securityKeys: Type.Optional(
      Type.Array(SecurityKeySchema, {
        description: 'The registered security key credentials for a user.',
      }),
    ),
    sshPublicKeys: Type.Optional(
      Type.Record(Type.String(), SshPublicKeySchema, {
        description: 'A map from SSH public key fingerprint to the associated key object.',
      }),
    ),
  },
  {
    description:
      'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
  },
)

export type LoginProfile = Static<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = Type.Object(
  {
    details: Type.Optional(
      Type.String({ description: 'Detailed information about import results.' }),
    ),
    loginProfile: Type.Optional(LoginProfileSchema),
  },
  { description: 'A response message for importing an SSH public key.' },
)

export type ImportSshPublicKeyResponse = Static<typeof ImportSshPublicKeyResponseSchema>

export const XgafvParamsSchema = Type.Union([Type.Literal('1'), Type.Literal('2')])
export const AccessTokenParamsSchema = Type.String()
export const AltParamsSchema = Type.Union([
  Type.Literal('json'),
  Type.Literal('media'),
  Type.Literal('proto'),
])
export const CallbackParamsSchema = Type.String()
export const FieldsParamsSchema = Type.String()
export const KeyParamsSchema = Type.String()
export const OauthTokenParamsSchema = Type.String()
export const PrettyPrintParamsSchema = Codec(
  Type.String({
    pattern:
      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
  }),
)
  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
  .Encode((value) => (value ? 'true' : 'false'))
export const QuotaUserParamsSchema = Type.String()
export const UploadTypeParamsSchema = Type.String()
export const UploadProtocolParamsSchema = Type.String()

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
