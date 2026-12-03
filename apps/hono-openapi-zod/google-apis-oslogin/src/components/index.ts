import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })
  .meta({ ref: 'Empty' })

export type Empty = z.infer<typeof EmptySchema>

export const PosixAccountSchema = z
  .object({
    accountId: z
      .string()
      .meta({ description: 'Output only. A POSIX account identifier.', readOnly: true })
      .exactOptional(),
    gecos: z
      .string()
      .meta({ description: 'The GECOS (user information) entry for this account.' })
      .exactOptional(),
    gid: z.string().meta({ description: 'The default group ID.' }).exactOptional(),
    homeDirectory: z
      .string()
      .meta({ description: 'The path to the home directory for this account.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
      .exactOptional(),
    operatingSystemType: z
      .enum(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS'])
      .meta({ description: 'The operating system type where this account applies.' })
      .exactOptional(),
    primary: z
      .boolean()
      .meta({ description: 'Only one POSIX account can be marked as primary.' })
      .exactOptional(),
    shell: z
      .string()
      .meta({ description: 'The path to the logic shell for this account.' })
      .exactOptional(),
    systemId: z
      .string()
      .meta({
        description:
          'System identifier for which account the username or uid applies to. By default, the empty value is used.',
      })
      .exactOptional(),
    uid: z.string().meta({ description: 'The user ID.' }).exactOptional(),
    username: z
      .string()
      .meta({ description: 'The username of the POSIX account.' })
      .exactOptional(),
  })
  .meta({ description: 'The POSIX account information associated with a Google account.' })
  .meta({ ref: 'PosixAccount' })

export type PosixAccount = z.infer<typeof PosixAccountSchema>

export const UniversalTwoFactorSchema = z
  .object({
    appId: z.string().meta({ description: 'Application ID for the U2F protocol.' }).exactOptional(),
  })
  .meta({ description: 'Security key information specific to the U2F protocol.' })
  .meta({ ref: 'UniversalTwoFactor' })

export type UniversalTwoFactor = z.infer<typeof UniversalTwoFactorSchema>

export const WebAuthnSchema = z
  .object({
    rpId: z
      .string()
      .meta({ description: 'Relying party ID for Web Authentication.' })
      .exactOptional(),
  })
  .meta({ description: 'Security key information specific to the Web Authentication protocol.' })
  .meta({ ref: 'WebAuthn' })

export type WebAuthn = z.infer<typeof WebAuthnSchema>

export const SecurityKeySchema = z
  .object({
    privateKey: z
      .string()
      .meta({ description: 'Hardware-backed private key text in SSH format.' })
      .exactOptional(),
    publicKey: z
      .string()
      .meta({
        description:
          'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
      })
      .exactOptional(),
    universalTwoFactor: UniversalTwoFactorSchema.meta({
      description: 'The U2F protocol type.',
    }).exactOptional(),
    webAuthn: WebAuthnSchema.meta({
      description: 'The Web Authentication protocol type.',
    }).exactOptional(),
  })
  .meta({ description: 'The credential information for a Google registered security key.' })
  .meta({ ref: 'SecurityKey' })

export type SecurityKey = z.infer<typeof SecurityKeySchema>

export const SshPublicKeySchema = z
  .object({
    expirationTimeUsec: z
      .string()
      .meta({ description: 'An expiration time in microseconds since epoch.' })
      .exactOptional(),
    fingerprint: z
      .string()
      .meta({
        description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
        readOnly: true,
      })
      .exactOptional(),
    key: z
      .string()
      .meta({ description: 'Public key text in SSH format, defined by RFC4253 section 6.6.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'Output only. The canonical resource name.', readOnly: true })
      .exactOptional(),
  })
  .meta({ description: 'The SSH public key information associated with a Google account.' })
  .meta({ ref: 'SshPublicKey' })

export type SshPublicKey = z.infer<typeof SshPublicKeySchema>

export const LoginProfileSchema = z
  .object({
    name: z.string().meta({ description: 'Required. A unique user ID.' }).exactOptional(),
    posixAccounts: z
      .array(PosixAccountSchema)
      .meta({ description: 'The list of POSIX accounts associated with the user.' })
      .exactOptional(),
    securityKeys: z
      .array(SecurityKeySchema)
      .meta({ description: 'The registered security key credentials for a user.' })
      .exactOptional(),
    sshPublicKeys: z
      .record(z.string(), SshPublicKeySchema)
      .meta({ description: 'A map from SSH public key fingerprint to the associated key object.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
  })
  .meta({ ref: 'LoginProfile' })

export type LoginProfile = z.infer<typeof LoginProfileSchema>

export const ImportSshPublicKeyResponseSchema = z
  .object({
    details: z
      .string()
      .meta({ description: 'Detailed information about import results.' })
      .exactOptional(),
    loginProfile: LoginProfileSchema.meta({
      description: 'The login profile information for the user.',
    }).exactOptional(),
  })
  .meta({ description: 'A response message for importing an SSH public key.' })
  .meta({ ref: 'ImportSshPublicKeyResponse' })

export type ImportSshPublicKeyResponse = z.infer<typeof ImportSshPublicKeyResponseSchema>

export const XgafvParamsSchema = resolver(z.enum(['1', '2']))
export const AccessTokenParamsSchema = resolver(z.string())
export const AltParamsSchema = resolver(z.enum(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(z.string())
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UploadTypeParamsSchema = resolver(z.string())
export const UploadProtocolParamsSchema = resolver(z.string())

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
