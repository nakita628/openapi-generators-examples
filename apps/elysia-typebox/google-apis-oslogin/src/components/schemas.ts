import { t } from 'elysia'

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const PosixAccountSchema = t.Object(
  {
    accountId: t.ReadonlyOptional(
      t.String({ description: 'Output only. A POSIX account identifier.', readOnly: true }),
    ),
    gecos: t.Optional(
      t.String({ description: 'The GECOS (user information) entry for this account.' }),
    ),
    gid: t.Optional(t.String({ description: 'The default group ID.' })),
    homeDirectory: t.Optional(
      t.String({ description: 'The path to the home directory for this account.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The canonical resource name.', readOnly: true }),
    ),
    operatingSystemType: t.Optional(
      t.UnionEnum(['OPERATING_SYSTEM_TYPE_UNSPECIFIED', 'LINUX', 'WINDOWS'], {
        description: 'The operating system type where this account applies.',
        default: undefined,
      }),
    ),
    primary: t.Optional(
      t.Boolean({ description: 'Only one POSIX account can be marked as primary.' }),
    ),
    shell: t.Optional(t.String({ description: 'The path to the logic shell for this account.' })),
    systemId: t.Optional(
      t.String({
        description:
          'System identifier for which account the username or uid applies to. By default, the empty value is used.',
      }),
    ),
    uid: t.Optional(t.String({ description: 'The user ID.' })),
    username: t.Optional(t.String({ description: 'The username of the POSIX account.' })),
  },
  { description: 'The POSIX account information associated with a Google account.' },
)

export const UniversalTwoFactorSchema = t.Object(
  { appId: t.Optional(t.String({ description: 'Application ID for the U2F protocol.' })) },
  { description: 'Security key information specific to the U2F protocol.' },
)

export const WebAuthnSchema = t.Object(
  { rpId: t.Optional(t.String({ description: 'Relying party ID for Web Authentication.' })) },
  { description: 'Security key information specific to the Web Authentication protocol.' },
)

export const SecurityKeySchema = t.Object(
  {
    privateKey: t.Optional(
      t.String({ description: 'Hardware-backed private key text in SSH format.' }),
    ),
    publicKey: t.Optional(
      t.String({
        description:
          'Public key text in SSH format, defined by [RFC4253]("https://www.ietf.org/rfc/rfc4253.txt") section 6.6.',
      }),
    ),
    universalTwoFactor: t.Optional(UniversalTwoFactorSchema),
    webAuthn: t.Optional(WebAuthnSchema),
  },
  { description: 'The credential information for a Google registered security key.' },
)

export const SshPublicKeySchema = t.Object(
  {
    expirationTimeUsec: t.Optional(
      t.String({ description: 'An expiration time in microseconds since epoch.' }),
    ),
    fingerprint: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The SHA-256 fingerprint of the SSH public key.',
        readOnly: true,
      }),
    ),
    key: t.Optional(
      t.String({ description: 'Public key text in SSH format, defined by RFC4253 section 6.6.' }),
    ),
    name: t.ReadonlyOptional(
      t.String({ description: 'Output only. The canonical resource name.', readOnly: true }),
    ),
  },
  { description: 'The SSH public key information associated with a Google account.' },
)

export const LoginProfileSchema = t.Object(
  {
    name: t.Optional(t.String({ description: 'Required. A unique user ID.' })),
    posixAccounts: t.Optional(
      t.Array(PosixAccountSchema, {
        description: 'The list of POSIX accounts associated with the user.',
      }),
    ),
    securityKeys: t.Optional(
      t.Array(SecurityKeySchema, {
        description: 'The registered security key credentials for a user.',
      }),
    ),
    sshPublicKeys: t.Optional(
      t.Record(t.String(), SshPublicKeySchema, {
        description: 'A map from SSH public key fingerprint to the associated key object.',
      }),
    ),
  },
  {
    description:
      'The user profile information used for logging in to a virtual machine on Google Compute Engine.',
  },
)

export const ImportSshPublicKeyResponseSchema = t.Object(
  {
    details: t.Optional(t.String({ description: 'Detailed information about import results.' })),
    loginProfile: t.Optional(LoginProfileSchema),
  },
  { description: 'A response message for importing an SSH public key.' },
)
