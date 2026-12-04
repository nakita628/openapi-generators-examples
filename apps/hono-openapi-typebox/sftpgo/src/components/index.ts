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

export const PermissionSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('list'),
    Type.Literal('download'),
    Type.Literal('upload'),
    Type.Literal('overwrite'),
    Type.Literal('delete'),
    Type.Literal('delete_files'),
    Type.Literal('delete_dirs'),
    Type.Literal('rename'),
    Type.Literal('rename_files'),
    Type.Literal('rename_dirs'),
    Type.Literal('create_dirs'),
    Type.Literal('create_symlinks'),
    Type.Literal('chmod'),
    Type.Literal('chown'),
    Type.Literal('chtimes'),
    Type.Literal('copy'),
  ],
  {
    ref: 'Permission',
    description:
      'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
  },
)

export type Permission = Static<typeof PermissionSchema>

export const AdminPermissionsSchema = Type.Union(
  [
    Type.Literal('*'),
    Type.Literal('add_users'),
    Type.Literal('edit_users'),
    Type.Literal('del_users'),
    Type.Literal('view_users'),
    Type.Literal('view_conns'),
    Type.Literal('close_conns'),
    Type.Literal('view_status'),
    Type.Literal('manage_folders'),
    Type.Literal('manage_groups'),
    Type.Literal('quota_scans'),
    Type.Literal('manage_defender'),
    Type.Literal('view_defender'),
    Type.Literal('view_events'),
    Type.Literal('disable_mfa'),
  ],
  {
    ref: 'AdminPermissions',
    description:
      'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
  },
)

export type AdminPermissions = Static<typeof AdminPermissionsSchema>

export const FsProvidersSchema = Type.Union(
  [
    Type.Literal(0),
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'FsProviders',
    description:
      'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
  },
)

export type FsProviders = Static<typeof FsProvidersSchema>

export const EventActionTypesSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
    Type.Literal(8),
    Type.Literal(9),
    Type.Literal(11),
    Type.Literal(12),
    Type.Literal(13),
    Type.Literal(14),
    Type.Literal(15),
  ],
  {
    ref: 'EventActionTypes',
    description:
      'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
  },
)

export type EventActionTypes = Static<typeof EventActionTypesSchema>

export const FilesystemActionTypesSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
  ],
  {
    ref: 'FilesystemActionTypes',
    description:
      'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
  },
)

export type FilesystemActionTypes = Static<typeof FilesystemActionTypesSchema>

export const EventTriggerTypesSchema = Type.Union(
  [
    Type.Literal(1),
    Type.Literal(2),
    Type.Literal(3),
    Type.Literal(4),
    Type.Literal(5),
    Type.Literal(6),
    Type.Literal(7),
  ],
  {
    ref: 'EventTriggerTypes',
    description:
      'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
  },
)

export type EventTriggerTypes = Static<typeof EventTriggerTypesSchema>

export const LoginMethodsSchema = Type.Union(
  [
    Type.Literal('publickey'),
    Type.Literal('password'),
    Type.Literal('password-over-SSH'),
    Type.Literal('keyboard-interactive'),
    Type.Literal('publickey+password'),
    Type.Literal('publickey+keyboard-interactive'),
    Type.Literal('TLSCertificate'),
    Type.Literal('TLSCertificate+password'),
  ],
  {
    ref: 'LoginMethods',
    description:
      'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
  },
)

export type LoginMethods = Static<typeof LoginMethodsSchema>

export const SupportedProtocolsSchema = Type.Union(
  [Type.Literal('SSH'), Type.Literal('FTP'), Type.Literal('DAV'), Type.Literal('HTTP')],
  {
    ref: 'SupportedProtocols',
    description:
      'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
  },
)

export type SupportedProtocols = Static<typeof SupportedProtocolsSchema>

export const MFAProtocolsSchema = Type.Union(
  [Type.Literal('SSH'), Type.Literal('FTP'), Type.Literal('HTTP')],
  {
    ref: 'MFAProtocols',
    description:
      'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
  },
)

export type MFAProtocols = Static<typeof MFAProtocolsSchema>

export const EventProtocolsSchema = Type.Union(
  [
    Type.Literal('SSH'),
    Type.Literal('SFTP'),
    Type.Literal('SCP'),
    Type.Literal('FTP'),
    Type.Literal('DAV'),
    Type.Literal('HTTP'),
    Type.Literal('HTTPShare'),
    Type.Literal('DataRetention'),
    Type.Literal('EventAction'),
    Type.Literal('OIDC'),
  ],
  {
    ref: 'EventProtocols',
    description:
      'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
  },
)

export type EventProtocols = Static<typeof EventProtocolsSchema>

export const WebClientOptionsSchema = Type.Union(
  [
    Type.Literal('publickey-change-disabled'),
    Type.Literal('tls-cert-change-disabled'),
    Type.Literal('write-disabled'),
    Type.Literal('mfa-disabled'),
    Type.Literal('password-change-disabled'),
    Type.Literal('api-key-auth-change-disabled'),
    Type.Literal('info-change-disabled'),
    Type.Literal('shares-disabled'),
    Type.Literal('password-reset-disabled'),
    Type.Literal('shares-without-password-disabled'),
  ],
  {
    ref: 'WebClientOptions',
    description:
      'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
  },
)

export type WebClientOptions = Static<typeof WebClientOptionsSchema>

export const APIKeyScopeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'APIKeyScope',
  description:
    'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
})

export type APIKeyScope = Static<typeof APIKeyScopeSchema>

export const ShareScopeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'ShareScope',
  description: 'Options:\n  * `1` - read scope\n  * `2` - write scope\n',
})

export type ShareScope = Static<typeof ShareScopeSchema>

export const TOTPHMacAlgoSchema = Type.Union(
  [Type.Literal('sha1'), Type.Literal('sha256'), Type.Literal('sha512')],
  {
    ref: 'TOTPHMacAlgo',
    description: 'Supported HMAC algorithms for Time-based one time passwords',
  },
)

export type TOTPHMacAlgo = Static<typeof TOTPHMacAlgoSchema>

export const UserTypeSchema = Type.Union(
  [Type.Literal(''), Type.Literal('LDAPUser'), Type.Literal('OSUser')],
  {
    ref: 'UserType',
    description:
      'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
  },
)

export type UserType = Static<typeof UserTypeSchema>

export const DumpDataScopesSchema = Type.Union(
  [
    Type.Literal('users'),
    Type.Literal('folders'),
    Type.Literal('groups'),
    Type.Literal('admins'),
    Type.Literal('api_keys'),
    Type.Literal('shares'),
    Type.Literal('actions'),
    Type.Literal('rules'),
    Type.Literal('roles'),
    Type.Literal('ip_lists'),
    Type.Literal('configs'),
  ],
  { ref: 'DumpDataScopes' },
)

export type DumpDataScopes = Static<typeof DumpDataScopesSchema>

export const LogEventTypeSchema = Type.Union(
  [Type.Literal(1), Type.Literal(2), Type.Literal(3), Type.Literal(4), Type.Literal(5)],
  {
    ref: 'LogEventType',
    description:
      'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
  },
)

export type LogEventType = Static<typeof LogEventTypeSchema>

export const FsEventStatusSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'FsEventStatus',
  description:
    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
})

export type FsEventStatus = Static<typeof FsEventStatusSchema>

export const FsEventActionSchema = Type.Union(
  [
    Type.Literal('download'),
    Type.Literal('upload'),
    Type.Literal('first-upload'),
    Type.Literal('first-download'),
    Type.Literal('delete'),
    Type.Literal('rename'),
    Type.Literal('mkdir'),
    Type.Literal('rmdir'),
    Type.Literal('ssh_cmd'),
  ],
  { ref: 'FsEventAction' },
)

export type FsEventAction = Static<typeof FsEventActionSchema>

export const ProviderEventActionSchema = Type.Union(
  [Type.Literal('add'), Type.Literal('update'), Type.Literal('delete')],
  { ref: 'ProviderEventAction' },
)

export type ProviderEventAction = Static<typeof ProviderEventActionSchema>

export const ProviderEventObjectTypeSchema = Type.Union(
  [
    Type.Literal('user'),
    Type.Literal('folder'),
    Type.Literal('group'),
    Type.Literal('admin'),
    Type.Literal('api_key'),
    Type.Literal('share'),
    Type.Literal('event_action'),
    Type.Literal('event_rule'),
    Type.Literal('role'),
  ],
  { ref: 'ProviderEventObjectType' },
)

export type ProviderEventObjectType = Static<typeof ProviderEventObjectTypeSchema>

export const SSHAuthenticationsSchema = Type.Union(
  [
    Type.Literal('publickey'),
    Type.Literal('password'),
    Type.Literal('keyboard-interactive'),
    Type.Literal('publickey+password'),
    Type.Literal('publickey+keyboard-interactive'),
  ],
  { ref: 'SSHAuthentications' },
)

export type SSHAuthentications = Static<typeof SSHAuthenticationsSchema>

export const TLSVersionsSchema = Type.Union([Type.Literal(12), Type.Literal(13)], {
  ref: 'TLSVersions',
  description: 'TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n',
})

export type TLSVersions = Static<typeof TLSVersionsSchema>

export const IPListTypeSchema = Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
  ref: 'IPListType',
  description:
    'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
})

export type IPListType = Static<typeof IPListTypeSchema>

export const IPListModeSchema = Type.Union([Type.Literal(1), Type.Literal(2)], {
  ref: 'IPListMode',
  description:
    'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
})

export type IPListMode = Static<typeof IPListModeSchema>

export const TOTPConfigSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    issuer: Type.Optional(Type.String()),
    algo: Type.Optional(TOTPHMacAlgoSchema),
  },
  { ref: 'TOTPConfig' },
)

export type TOTPConfig = Static<typeof TOTPConfigSchema>

export const SecretSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Plain'),
          Type.Literal('AES-256-GCM'),
          Type.Literal('Secretbox'),
          Type.Literal('GCP'),
          Type.Literal('AWS'),
          Type.Literal('VaultTransit'),
          Type.Literal('AzureKeyVault'),
          Type.Literal('Redacted'),
        ],
        {
          description:
            'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
        },
      ),
    ),
    payload: Type.Optional(Type.String()),
    key: Type.Optional(Type.String()),
    additional_data: Type.Optional(Type.String()),
    mode: Type.Optional(Type.Integer({ description: '1 means encrypted using a master key' })),
  },
  {
    ref: 'Secret',
    description:
      'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
  },
)

export type Secret = Static<typeof SecretSchema>

export const RecoveryCodeSchema = Type.Object(
  { secret: Type.Optional(SecretSchema), used: Type.Optional(Type.Boolean()) },
  {
    ref: 'RecoveryCode',
    description:
      'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
  },
)

export type RecoveryCode = Static<typeof RecoveryCodeSchema>

export const BaseTOTPConfigSchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    config_name: Type.Optional(
      Type.String({
        description:
          'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
      }),
    ),
    secret: Type.Optional(SecretSchema),
  },
  { ref: 'BaseTOTPConfig' },
)

export type BaseTOTPConfig = Static<typeof BaseTOTPConfigSchema>

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export type AdminTOTPConfig = Static<typeof AdminTOTPConfigSchema>

export const UserTOTPConfigSchema = Type.Intersect(
  [
    BaseTOTPConfigSchema,
    Type.Object({
      protocols: Type.Optional(
        Type.Array(MFAProtocolsSchema, {
          description:
            'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
        }),
      ),
    }),
  ],
  { ref: 'UserTOTPConfig' },
)

export type UserTOTPConfig = Static<typeof UserTOTPConfigSchema>

export const PatternsFilterSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
      }),
    ),
    allowed_patterns: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
        examples: [['*.jpg', 'a*b?.png']],
      }),
    ),
    denied_patterns: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of, case insensitive, denied shell like patterns',
        examples: [['*.zip']],
      }),
    ),
    deny_policy: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
      }),
    ),
  },
  { ref: 'PatternsFilter' },
)

export type PatternsFilter = Static<typeof PatternsFilterSchema>

export const HooksFilterSchema = Type.Object(
  {
    external_auth_disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, the external auth hook, if defined, will not be executed',
        examples: [false],
      }),
    ),
    pre_login_disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, the pre-login hook, if defined, will not be executed',
        examples: [false],
      }),
    ),
    check_password_disabled: Type.Optional(
      Type.Boolean({
        description: 'If true, the check password hook, if defined, will not be executed',
        examples: [false],
      }),
    ),
  },
  { ref: 'HooksFilter', description: 'User specific hook overrides' },
)

export type HooksFilter = Static<typeof HooksFilterSchema>

export const BandwidthLimitSchema = Type.Object(
  {
    sources: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
      }),
    ),
    upload_bandwidth: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
    download_bandwidth: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
  },
  { ref: 'BandwidthLimit' },
)

export type BandwidthLimit = Static<typeof BandwidthLimitSchema>

export const TimePeriodSchema = Type.Object(
  {
    day_of_week: Type.Optional(
      Type.Union(
        [
          Type.Literal(0),
          Type.Literal(1),
          Type.Literal(2),
          Type.Literal(3),
          Type.Literal(4),
          Type.Literal(5),
          Type.Literal(6),
        ],
        { description: 'Day of week, 0 Sunday, 6 Saturday' },
      ),
    ),
    from: Type.Optional(Type.String({ description: 'Start time in HH:MM format' })),
    to: Type.Optional(Type.String({ description: 'End time in HH:MM format' })),
  },
  { ref: 'TimePeriod' },
)

export type TimePeriod = Static<typeof TimePeriodSchema>

export const BaseUserFiltersSchema = Type.Object(
  {
    allowed_ip: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
        examples: [['192.0.2.0/24', '2001:db8::/32']],
      }),
    ),
    denied_ip: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
        examples: [['172.16.0.0/16']],
      }),
    ),
    denied_login_methods: Type.Optional(
      Type.Array(LoginMethodsSchema, {
        description: 'if null or empty any available login method is allowed',
      }),
    ),
    denied_protocols: Type.Optional(
      Type.Array(SupportedProtocolsSchema, {
        description: 'if null or empty any available protocol is allowed',
      }),
    ),
    file_patterns: Type.Optional(
      Type.Array(PatternsFilterSchema, {
        description:
          'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
      }),
    ),
    max_upload_file_size: Type.Optional(
      Type.Integer({
        description:
          'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
      }),
    ),
    tls_username: Type.Optional(
      Type.String({
        description:
          'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
      }),
    ),
    hooks: Type.Optional(HooksFilterSchema),
    disable_fs_checks: Type.Optional(
      Type.Boolean({
        description:
          "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
        examples: [false],
      }),
    ),
    web_client: Type.Optional(
      Type.Array(WebClientOptionsSchema, {
        description: 'WebClient/user REST API related configuration options',
      }),
    ),
    allow_api_key_auth: Type.Optional(
      Type.Boolean({
        description: 'API key authentication allows to impersonate this user with an API key',
      }),
    ),
    user_type: Type.Optional(UserTypeSchema),
    bandwidth_limits: Type.Optional(Type.Array(BandwidthLimitSchema)),
    external_auth_cache_time: Type.Optional(
      Type.Integer({
        description:
          'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
      }),
    ),
    start_directory: Type.Optional(
      Type.String({
        description:
          'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
      }),
    ),
    two_factor_protocols: Type.Optional(
      Type.Array(MFAProtocolsSchema, {
        description: 'Defines protocols that require two factor authentication',
      }),
    ),
    ftp_security: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
      }),
    ),
    is_anonymous: Type.Optional(
      Type.Boolean({
        description:
          'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
      }),
    ),
    default_shares_expiration: Type.Optional(
      Type.Integer({
        description:
          'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
      }),
    ),
    max_shares_expiration: Type.Optional(
      Type.Integer({
        description:
          'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
      }),
    ),
    password_expiration: Type.Optional(
      Type.Integer({
        description: 'The password expires after the defined number of days. 0 means no expiration',
      }),
    ),
    password_strength: Type.Optional(
      Type.Integer({
        description:
          'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
      }),
    ),
    access_time: Type.Optional(Type.Array(TimePeriodSchema)),
  },
  { ref: 'BaseUserFilters', description: 'Additional user options' },
)

export type BaseUserFilters = Static<typeof BaseUserFiltersSchema>

export const UserFiltersSchema = Type.Intersect(
  [
    BaseUserFiltersSchema,
    Type.Object({
      require_password_change: Type.Optional(
        Type.Boolean({
          description: 'User must change password from WebClient/REST API at next login',
        }),
      ),
      totp_config: Type.Optional(UserTOTPConfigSchema),
      recovery_codes: Type.Optional(Type.Array(RecoveryCodeSchema)),
      tls_certs: Type.Optional(Type.Array(Type.String())),
      additional_emails: Type.Optional(Type.Array(Type.String({ format: 'email' }))),
    }),
  ],
  { ref: 'UserFilters' },
)

export type UserFilters = Static<typeof UserFiltersSchema>

export const S3ConfigSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ minLength: 1 })),
    region: Type.Optional(Type.String({ minLength: 1 })),
    access_key: Type.Optional(Type.String()),
    access_secret: Type.Optional(SecretSchema),
    sse_customer_key: Type.Optional(SecretSchema),
    role_arn: Type.Optional(Type.String({ description: 'Optional IAM Role ARN to assume' })),
    session_token: Type.Optional(
      Type.String({
        description:
          'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
      }),
    ),
    endpoint: Type.Optional(Type.String({ description: 'optional endpoint' })),
    storage_class: Type.Optional(Type.String()),
    acl: Type.Optional(
      Type.String({
        description:
          'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
      }),
    ),
    upload_part_size: Type.Optional(
      Type.Integer({
        description:
          'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
      }),
    ),
    upload_concurrency: Type.Optional(
      Type.Integer({
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    upload_part_max_time: Type.Optional(
      Type.Integer({
        description:
          'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
      }),
    ),
    download_part_size: Type.Optional(
      Type.Integer({
        description:
          'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
      }),
    ),
    download_concurrency: Type.Optional(
      Type.Integer({
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
      }),
    ),
    download_part_max_time: Type.Optional(
      Type.Integer({
        description:
          'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
      }),
    ),
    force_path_style: Type.Optional(
      Type.Boolean({
        description:
          'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
      }),
    ),
    key_prefix: Type.Optional(
      Type.String({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        examples: ['folder/subfolder/'],
      }),
    ),
  },
  { ref: 'S3Config', description: 'S3 Compatible Object Storage configuration details' },
)

export type S3Config = Static<typeof S3ConfigSchema>

export const GCSConfigSchema = Type.Object(
  {
    bucket: Type.Optional(Type.String({ minLength: 1 })),
    credentials: Type.Optional(SecretSchema),
    automatic_credentials: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
      }),
    ),
    storage_class: Type.Optional(Type.String()),
    acl: Type.Optional(
      Type.String({
        description:
          'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
      }),
    ),
    key_prefix: Type.Optional(
      Type.String({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        examples: ['folder/subfolder/'],
      }),
    ),
    upload_part_size: Type.Optional(
      Type.Integer({
        description:
          'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
      }),
    ),
    upload_part_max_time: Type.Optional(
      Type.Integer({
        description:
          'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
      }),
    ),
  },
  {
    ref: 'GCSConfig',
    description:
      'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
  },
)

export type GCSConfig = Static<typeof GCSConfigSchema>

export const AzureBlobFsConfigSchema = Type.Object(
  {
    container: Type.Optional(Type.String()),
    account_name: Type.Optional(
      Type.String({ description: 'Storage Account Name, leave blank to use SAS URL' }),
    ),
    account_key: Type.Optional(SecretSchema),
    sas_url: Type.Optional(SecretSchema),
    endpoint: Type.Optional(
      Type.String({
        description:
          'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
      }),
    ),
    upload_part_size: Type.Optional(
      Type.Integer({
        description:
          'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
      }),
    ),
    upload_concurrency: Type.Optional(
      Type.Integer({
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    download_part_size: Type.Optional(
      Type.Integer({
        description:
          'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
      }),
    ),
    download_concurrency: Type.Optional(
      Type.Integer({
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    access_tier: Type.Optional(
      Type.Union([
        Type.Literal(''),
        Type.Literal('Archive'),
        Type.Literal('Hot'),
        Type.Literal('Cool'),
      ]),
    ),
    key_prefix: Type.Optional(
      Type.String({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
        examples: ['folder/subfolder/'],
      }),
    ),
    use_emulator: Type.Optional(Type.Boolean()),
  },
  { ref: 'AzureBlobFsConfig', description: 'Azure Blob Storage configuration details' },
)

export type AzureBlobFsConfig = Static<typeof AzureBlobFsConfigSchema>

export const OSFsConfigSchema = Type.Object(
  {
    read_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
    write_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
  },
  { ref: 'OSFsConfig' },
)

export type OSFsConfig = Static<typeof OSFsConfigSchema>

export const CryptFsConfigSchema = Type.Object(
  {
    passphrase: Type.Optional(SecretSchema),
    read_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
    write_buffer_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
  },
  { ref: 'CryptFsConfig', description: 'Crypt filesystem configuration details' },
)

export type CryptFsConfig = Static<typeof CryptFsConfigSchema>

export const SFTPFsConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(Type.String({ description: 'remote SFTP endpoint as host:port' })),
    username: Type.Optional(
      Type.String({
        description:
          'you can specify a password or private key or both. In the latter case the private key will be tried first.',
      }),
    ),
    password: Type.Optional(SecretSchema),
    private_key: Type.Optional(SecretSchema),
    key_passphrase: Type.Optional(SecretSchema),
    fingerprints: Type.Optional(
      Type.Array(Type.String(), {
        description:
          "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
      }),
    ),
    disable_concurrent_reads: Type.Optional(
      Type.Boolean({
        description:
          'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
      }),
    ),
    buffer_size: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 16,
        description:
          'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
        examples: [2],
      }),
    ),
    equality_check_mode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      }),
    ),
  },
  { ref: 'SFTPFsConfig' },
)

export type SFTPFsConfig = Static<typeof SFTPFsConfigSchema>

export const HTTPFsConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({
        description:
          'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
      }),
    ),
    username: Type.Optional(Type.String()),
    password: Type.Optional(SecretSchema),
    api_key: Type.Optional(SecretSchema),
    skip_tls_verify: Type.Optional(Type.Boolean()),
    equality_check_mode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      }),
    ),
  },
  { ref: 'HTTPFsConfig' },
)

export type HTTPFsConfig = Static<typeof HTTPFsConfigSchema>

export const FilesystemConfigSchema = Type.Object(
  {
    provider: Type.Optional(FsProvidersSchema),
    osconfig: Type.Optional(OSFsConfigSchema),
    s3config: Type.Optional(S3ConfigSchema),
    gcsconfig: Type.Optional(GCSConfigSchema),
    azblobconfig: Type.Optional(AzureBlobFsConfigSchema),
    cryptconfig: Type.Optional(CryptFsConfigSchema),
    sftpconfig: Type.Optional(SFTPFsConfigSchema),
    httpconfig: Type.Optional(HTTPFsConfigSchema),
  },
  { ref: 'FilesystemConfig', description: 'Storage filesystem details' },
)

export type FilesystemConfig = Static<typeof FilesystemConfigSchema>

export const BaseVirtualFolderSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    name: Type.Optional(Type.String({ description: 'unique name for this virtual folder' })),
    mapped_path: Type.Optional(
      Type.String({ description: 'absolute filesystem path to use as virtual folder' }),
    ),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    used_quota_size: Type.Optional(Type.Integer()),
    used_quota_files: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    last_quota_update: Type.Optional(
      Type.Integer({ description: 'Last quota update as unix timestamp in milliseconds' }),
    ),
    users: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of usernames associated with this virtual folder',
      }),
    ),
    filesystem: Type.Optional(FilesystemConfigSchema),
  },
  {
    ref: 'BaseVirtualFolder',
    description:
      'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
  },
)

export type BaseVirtualFolder = Static<typeof BaseVirtualFolderSchema>

export const VirtualFolderSchema = Type.Intersect(
  [
    BaseVirtualFolderSchema,
    Type.Object({
      virtual_path: Type.String(),
      quota_size: Type.Optional(
        Type.Integer({
          description:
            'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        }),
      ),
      quota_files: Type.Optional(
        Type.Integer({
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        }),
      ),
      subpath: Type.Optional(
        Type.String({
          maxLength: 191,
          description:
            'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
        }),
      ),
    }),
  ],
  {
    ref: 'VirtualFolder',
    description:
      'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
  },
)

export type VirtualFolder = Static<typeof VirtualFolderSchema>

export const GroupMappingSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'group name' })),
    type: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
        description:
          'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
      }),
    ),
  },
  { ref: 'GroupMapping' },
)

export type GroupMapping = Static<typeof GroupMappingSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'username is unique' })),
    email: Type.Optional(Type.String({ format: 'email' })),
    description: Type.Optional(
      Type.String({ description: 'optional description, for example the user full name' }),
    ),
    expiration_date: Type.Optional(
      Type.Integer({
        description:
          'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
      }),
    ),
    public_keys: Type.Optional(
      Type.Array(
        Type.String({
          examples: [
            'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
          ],
        }),
        { description: 'Public keys in OpenSSH format.' },
      ),
    ),
    has_password: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the password is set' }),
    ),
    home_dir: Type.Optional(
      Type.String({
        description:
          'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
      }),
    ),
    virtual_folders: Type.Optional(
      Type.Array(VirtualFolderSchema, {
        description: 'mapping between virtual SFTPGo paths and virtual folders',
      }),
    ),
    uid: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
      }),
    ),
    gid: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
      }),
    ),
    max_sessions: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      }),
    ),
    quota_size: Type.Optional(
      Type.Integer({
        description:
          'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      }),
    ),
    quota_files: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      }),
    ),
    permissions: Type.Optional(
      Type.Record(Type.String(), Type.Array(PermissionSchema, { minItems: 1 }), {
        minProperties: 1,
        description:
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
      }),
    ),
    used_quota_size: Type.Optional(Type.Integer()),
    used_quota_files: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    last_quota_update: Type.Optional(
      Type.Integer({ description: 'Last quota update as unix timestamp in milliseconds' }),
    ),
    upload_bandwidth: Type.Optional(
      Type.Integer({
        description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
    download_bandwidth: Type.Optional(
      Type.Integer({
        description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
    upload_data_transfer: Type.Optional(
      Type.Integer({
        description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit',
      }),
    ),
    download_data_transfer: Type.Optional(
      Type.Integer({
        description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit',
      }),
    ),
    total_data_transfer: Type.Optional(
      Type.Integer({
        description:
          'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
      }),
    ),
    used_upload_data_transfer: Type.Optional(
      Type.Integer({ description: 'Uploaded size, as bytes, since the last reset' }),
    ),
    used_download_data_transfer: Type.Optional(
      Type.Integer({ description: 'Downloaded size, as bytes, since the last reset' }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description:
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
    ),
    first_download: Type.Optional(
      Type.Integer({ description: 'first download time as unix timestamp in milliseconds' }),
    ),
    first_upload: Type.Optional(
      Type.Integer({ description: 'first upload time as unix timestamp in milliseconds' }),
    ),
    last_password_change: Type.Optional(
      Type.Integer({ description: 'last password change time as unix timestamp in milliseconds' }),
    ),
    filters: Type.Optional(UserFiltersSchema),
    filesystem: Type.Optional(FilesystemConfigSchema),
    additional_info: Type.Optional(
      Type.String({ description: 'Free form text field for external systems' }),
    ),
    groups: Type.Optional(Type.Array(GroupMappingSchema)),
    oidc_custom_fields: Type.Optional(
      Type.Any({
        description:
          'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
      }),
    ),
    role: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const AdminPreferencesSchema = Type.Object(
  {
    hide_user_page_sections: Type.Optional(
      Type.Integer({
        description:
          'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
      }),
    ),
    default_users_expiration: Type.Optional(
      Type.Integer({
        description:
          'Defines the default expiration for newly created users as number of days. 0 means no expiration',
      }),
    ),
  },
  { ref: 'AdminPreferences' },
)

export type AdminPreferences = Static<typeof AdminPreferencesSchema>

export const AdminFiltersSchema = Type.Object(
  {
    allow_list: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
        examples: [['192.0.2.0/24', '2001:db8::/32']],
      }),
    ),
    allow_api_key_auth: Type.Optional(
      Type.Boolean({
        description: 'API key auth allows to impersonate this administrator with an API key',
      }),
    ),
    require_two_factor: Type.Optional(Type.Boolean()),
    require_password_change: Type.Optional(Type.Boolean()),
    totp_config: Type.Optional(AdminTOTPConfigSchema),
    recovery_codes: Type.Optional(Type.Array(RecoveryCodeSchema)),
    preferences: Type.Optional(AdminPreferencesSchema),
  },
  { ref: 'AdminFilters' },
)

export type AdminFilters = Static<typeof AdminFiltersSchema>

export const AdminGroupMappingOptionsSchema = Type.Object(
  {
    add_to_users_as: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
      }),
    ),
  },
  { ref: 'AdminGroupMappingOptions' },
)

export type AdminGroupMappingOptions = Static<typeof AdminGroupMappingOptionsSchema>

export const AdminGroupMappingSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'group name' })),
    options: Type.Optional(AdminGroupMappingOptionsSchema),
  },
  { ref: 'AdminGroupMapping' },
)

export type AdminGroupMapping = Static<typeof AdminGroupMappingSchema>

export const AdminSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      }),
    ),
    username: Type.Optional(Type.String({ description: 'username is unique' })),
    description: Type.Optional(
      Type.String({ description: 'optional description, for example the admin full name' }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'Admin password. For security reasons this field is omitted when you search/get admins',
      }),
    ),
    email: Type.Optional(Type.String({ format: 'email' })),
    permissions: Type.Optional(Type.Array(AdminPermissionsSchema)),
    filters: Type.Optional(AdminFiltersSchema),
    additional_info: Type.Optional(Type.String({ description: 'Free form text field' })),
    groups: Type.Optional(
      Type.Array(AdminGroupMappingSchema, {
        description:
          'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({
        description:
          'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
      }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    last_login: Type.Optional(
      Type.Integer({
        description:
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
    ),
    role: Type.Optional(
      Type.String({
        description:
          'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
      }),
    ),
  },
  { ref: 'Admin' },
)

export type Admin = Static<typeof AdminSchema>

export const AdminProfileSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    description: Type.Optional(Type.String()),
    allow_api_key_auth: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
      }),
    ),
  },
  { ref: 'AdminProfile' },
)

export type AdminProfile = Static<typeof AdminProfileSchema>

export const UserProfileSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ format: 'email' })),
    description: Type.Optional(Type.String()),
    allow_api_key_auth: Type.Optional(
      Type.Boolean({
        description:
          'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
      }),
    ),
    public_keys: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Public keys in OpenSSH format',
          examples: [
            'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
          ],
        }),
      ),
    ),
  },
  { ref: 'UserProfile' },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const APIKeySchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'unique key identifier' })),
    name: Type.Optional(Type.String({ description: 'User friendly key name' })),
    key: Type.Optional(
      Type.String({
        description:
          'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
      }),
    ),
    scope: Type.Optional(APIKeyScopeSchema),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    last_use_at: Type.Optional(
      Type.Integer({
        description:
          'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
    ),
    expires_at: Type.Optional(
      Type.Integer({ description: 'expiration time as unix timestamp in milliseconds' }),
    ),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    user: Type.Optional(
      Type.String({
        description:
          'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
      }),
    ),
    admin: Type.Optional(
      Type.String({
        description:
          'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
      }),
    ),
  },
  { ref: 'APIKey' },
)

export type APIKey = Static<typeof APIKeySchema>

export const QuotaUsageSchema = Type.Object(
  {
    used_quota_size: Type.Optional(Type.Integer()),
    used_quota_files: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
  },
  { ref: 'QuotaUsage' },
)

export type QuotaUsage = Static<typeof QuotaUsageSchema>

export const TransferQuotaUsageSchema = Type.Object(
  {
    used_upload_data_transfer: Type.Optional(
      Type.Integer({ description: 'The value must be specified as bytes' }),
    ),
    used_download_data_transfer: Type.Optional(
      Type.Integer({ description: 'The value must be specified as bytes' }),
    ),
  },
  { ref: 'TransferQuotaUsage' },
)

export type TransferQuotaUsage = Static<typeof TransferQuotaUsageSchema>

export const TransferSchema = Type.Object(
  {
    operation_type: Type.Optional(
      Type.Union([Type.Literal('upload'), Type.Literal('download')], {
        description: 'Operations:\n  * `upload`\n  * `download`\n',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'file path for the upload/download' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'start time as unix timestamp in milliseconds' }),
    ),
    size: Type.Optional(Type.Integer({ description: 'bytes transferred' })),
  },
  { ref: 'Transfer' },
)

export type Transfer = Static<typeof TransferSchema>

export const ConnectionStatusSchema = Type.Object(
  {
    username: Type.Optional(Type.String({ description: 'connected username' })),
    connection_id: Type.Optional(Type.String({ description: 'unique connection identifier' })),
    client_version: Type.Optional(Type.String({ description: 'client version' })),
    remote_address: Type.Optional(
      Type.String({ description: 'Remote address for the connected client' }),
    ),
    connection_time: Type.Optional(
      Type.Integer({ description: 'connection time as unix timestamp in milliseconds' }),
    ),
    command: Type.Optional(Type.String({ description: 'Last SSH/FTP command or WebDAV method' })),
    last_activity: Type.Optional(
      Type.Integer({ description: 'last client activity as unix timestamp in milliseconds' }),
    ),
    protocol: Type.Optional(
      Type.Union([
        Type.Literal('SFTP'),
        Type.Literal('SCP'),
        Type.Literal('SSH'),
        Type.Literal('FTP'),
        Type.Literal('DAV'),
      ]),
    ),
    active_transfers: Type.Optional(Type.Array(TransferSchema)),
    node: Type.Optional(
      Type.String({ description: 'Node identifier, omitted for single node installations' }),
    ),
  },
  { ref: 'ConnectionStatus' },
)

export type ConnectionStatus = Static<typeof ConnectionStatusSchema>

export const FolderRetentionSchema = Type.Object(
  {
    path: Type.Optional(
      Type.String({
        description:
          'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
        examples: ['/'],
      }),
    ),
    retention: Type.Optional(
      Type.Integer({
        description:
          'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
        examples: [24],
      }),
    ),
    delete_empty_dirs: Type.Optional(
      Type.Boolean({ description: 'if enabled, empty directories will be deleted' }),
    ),
  },
  { ref: 'FolderRetention' },
)

export type FolderRetention = Static<typeof FolderRetentionSchema>

export const RetentionCheckSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({ description: 'username to which the retention check refers' }),
    ),
    folders: Type.Optional(Type.Array(FolderRetentionSchema)),
    start_time: Type.Optional(
      Type.Integer({ description: 'check start time as unix timestamp in milliseconds' }),
    ),
  },
  { ref: 'RetentionCheck' },
)

export type RetentionCheck = Static<typeof RetentionCheckSchema>

export const QuotaScanSchema = Type.Object(
  {
    username: Type.Optional(
      Type.String({ description: 'username to which the quota scan refers' }),
    ),
    start_time: Type.Optional(
      Type.Integer({ description: 'scan start time as unix timestamp in milliseconds' }),
    ),
  },
  { ref: 'QuotaScan' },
)

export type QuotaScan = Static<typeof QuotaScanSchema>

export const FolderQuotaScanSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'folder name to which the quota scan refers' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'scan start time as unix timestamp in milliseconds' }),
    ),
  },
  { ref: 'FolderQuotaScan' },
)

export type FolderQuotaScan = Static<typeof FolderQuotaScanSchema>

export const DefenderEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    score: Type.Optional(
      Type.Integer({
        description:
          'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
      }),
    ),
    ban_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
      }),
    ),
  },
  { ref: 'DefenderEntry' },
)

export type DefenderEntry = Static<typeof DefenderEntrySchema>

export const SSHHostKeySchema = Type.Object(
  {
    path: Type.Optional(Type.String()),
    fingerprint: Type.Optional(Type.String()),
    algorithms: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SSHHostKey' },
)

export type SSHHostKey = Static<typeof SSHHostKeySchema>

export const SSHBindingSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'TCP address the server listen on' })),
    port: Type.Optional(Type.Integer({ description: 'the port used for serving requests' })),
    apply_proxy_config: Type.Optional(
      Type.Boolean({ description: 'apply the proxy configuration, if any' }),
    ),
  },
  { ref: 'SSHBinding' },
)

export type SSHBinding = Static<typeof SSHBindingSchema>

export const WebDAVBindingSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'TCP address the server listen on' })),
    port: Type.Optional(Type.Integer({ description: 'the port used for serving requests' })),
    enable_https: Type.Optional(Type.Boolean()),
    min_tls_version: Type.Optional(TLSVersionsSchema),
    client_auth_type: Type.Optional(
      Type.Integer({
        description:
          '1 means that client certificate authentication is required in addition to HTTP basic authentication',
      }),
    ),
    tls_cipher_suites: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description:
          'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
      }),
    ),
    proxy_allowed: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of IP addresses and IP ranges allowed to set proxy headers',
      }),
    ),
  },
  { ref: 'WebDAVBinding' },
)

export type WebDAVBinding = Static<typeof WebDAVBindingSchema>

export const PassiveIPOverrideSchema = Type.Object(
  { networks: Type.Optional(Type.Array(Type.String())), ip: Type.Optional(Type.String()) },
  { ref: 'PassiveIPOverride' },
)

export type PassiveIPOverride = Static<typeof PassiveIPOverrideSchema>

export const FTPDBindingSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'TCP address the server listen on' })),
    port: Type.Optional(Type.Integer({ description: 'the port used for serving requests' })),
    apply_proxy_config: Type.Optional(
      Type.Boolean({ description: 'apply the proxy configuration, if any' }),
    ),
    tls_mode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
      }),
    ),
    min_tls_version: Type.Optional(TLSVersionsSchema),
    force_passive_ip: Type.Optional(
      Type.String({ description: 'External IP address for passive connections' }),
    ),
    passive_ip_overrides: Type.Optional(Type.Array(PassiveIPOverrideSchema)),
    client_auth_type: Type.Optional(
      Type.Integer({
        description:
          '1 means that client certificate authentication is required in addition to FTP authentication',
      }),
    ),
    tls_cipher_suites: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
      }),
    ),
    passive_connections_security: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      }),
    ),
    active_connections_security: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      }),
    ),
    ignore_ascii_transfer_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
      }),
    ),
    debug: Type.Optional(
      Type.Boolean({ description: 'If enabled any FTP command will be logged' }),
    ),
  },
  { ref: 'FTPDBinding' },
)

export type FTPDBinding = Static<typeof FTPDBindingSchema>

export const SSHServiceStatusSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Boolean()),
    bindings: Type.Optional(Type.Union([Type.Array(SSHBindingSchema), Type.Null()])),
    host_keys: Type.Optional(Type.Union([Type.Array(SSHHostKeySchema), Type.Null()])),
    ssh_commands: Type.Optional(Type.Array(Type.String())),
    authentications: Type.Optional(Type.Array(SSHAuthenticationsSchema)),
    public_key_algorithms: Type.Optional(Type.Array(Type.String())),
    macs: Type.Optional(Type.Array(Type.String())),
    kex_algorithms: Type.Optional(Type.Array(Type.String())),
    ciphers: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SSHServiceStatus' },
)

export type SSHServiceStatus = Static<typeof SSHServiceStatusSchema>

export const FTPPassivePortRangeSchema = Type.Object(
  { start: Type.Optional(Type.Integer()), end: Type.Optional(Type.Integer()) },
  { ref: 'FTPPassivePortRange' },
)

export type FTPPassivePortRange = Static<typeof FTPPassivePortRangeSchema>

export const FTPServiceStatusSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Boolean()),
    bindings: Type.Optional(Type.Union([Type.Array(FTPDBindingSchema), Type.Null()])),
    passive_port_range: Type.Optional(FTPPassivePortRangeSchema),
  },
  { ref: 'FTPServiceStatus' },
)

export type FTPServiceStatus = Static<typeof FTPServiceStatusSchema>

export const WebDAVServiceStatusSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Boolean()),
    bindings: Type.Optional(Type.Union([Type.Array(WebDAVBindingSchema), Type.Null()])),
  },
  { ref: 'WebDAVServiceStatus' },
)

export type WebDAVServiceStatus = Static<typeof WebDAVServiceStatusSchema>

export const DataProviderStatusSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Boolean()),
    driver: Type.Optional(Type.String()),
    error: Type.Optional(Type.String()),
  },
  { ref: 'DataProviderStatus' },
)

export type DataProviderStatus = Static<typeof DataProviderStatusSchema>

export const MFAStatusSchema = Type.Object(
  {
    is_active: Type.Optional(Type.Boolean()),
    totp_configs: Type.Optional(Type.Array(TOTPConfigSchema)),
  },
  { ref: 'MFAStatus' },
)

export type MFAStatus = Static<typeof MFAStatusSchema>

export const ServicesStatusSchema = Type.Object(
  {
    ssh: Type.Optional(SSHServiceStatusSchema),
    ftp: Type.Optional(FTPServiceStatusSchema),
    webdav: Type.Optional(WebDAVServiceStatusSchema),
    data_provider: Type.Optional(DataProviderStatusSchema),
    defender: Type.Optional(Type.Object({ is_active: Type.Optional(Type.Boolean()) })),
    mfa: Type.Optional(MFAStatusSchema),
    allow_list: Type.Optional(Type.Object({ is_active: Type.Optional(Type.Boolean()) })),
    rate_limiters: Type.Optional(
      Type.Object({
        is_active: Type.Optional(Type.Boolean()),
        protocols: Type.Optional(Type.Array(Type.String({ examples: ['SSH'] }))),
      }),
    ),
  },
  { ref: 'ServicesStatus' },
)

export type ServicesStatus = Static<typeof ServicesStatusSchema>

export const ShareSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'auto-generated unique share identifier' })),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    scope: Type.Optional(ShareScopeSchema),
    paths: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
        examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']],
      }),
    ),
    username: Type.Optional(Type.String()),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    last_use_at: Type.Optional(
      Type.Integer({ description: 'last use time as unix timestamp in milliseconds' }),
    ),
    expires_at: Type.Optional(
      Type.Integer({
        description:
          'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
      }),
    ),
    password: Type.Optional(
      Type.String({
        description:
          'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
      }),
    ),
    max_tokens: Type.Optional(
      Type.Integer({ description: 'maximum allowed access tokens. 0 means no limit' }),
    ),
    used_tokens: Type.Optional(Type.Integer()),
    allow_from: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
        examples: [['192.0.2.0/24', '2001:db8::/32']],
      }),
    ),
  },
  { ref: 'Share' },
)

export type Share = Static<typeof ShareSchema>

export const GroupUserSettingsSchema = Type.Object(
  {
    home_dir: Type.Optional(Type.String()),
    max_sessions: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      }),
    ),
    quota_size: Type.Optional(Type.Integer()),
    quota_files: Type.Optional(Type.Integer({ minimum: -2147483648, maximum: 2147483647 })),
    permissions: Type.Optional(
      Type.Record(Type.String(), Type.Array(PermissionSchema, { minItems: 1 }), {
        minProperties: 1,
        description:
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
      }),
    ),
    upload_bandwidth: Type.Optional(
      Type.Integer({
        description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
    download_bandwidth: Type.Optional(
      Type.Integer({
        description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
      }),
    ),
    upload_data_transfer: Type.Optional(
      Type.Integer({ description: 'Maximum data transfer allowed for uploads as MB' }),
    ),
    download_data_transfer: Type.Optional(
      Type.Integer({ description: 'Maximum data transfer allowed for downloads as MB' }),
    ),
    total_data_transfer: Type.Optional(
      Type.Integer({ description: 'Maximum total data transfer as MB' }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'Account expiration in number of days from creation. 0 means no expiration',
      }),
    ),
    filters: Type.Optional(BaseUserFiltersSchema),
    filesystem: Type.Optional(FilesystemConfigSchema),
  },
  { ref: 'GroupUserSettings' },
)

export type GroupUserSettings = Static<typeof GroupUserSettingsSchema>

export const RoleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    name: Type.Optional(Type.String({ description: 'name is unique' })),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    users: Type.Optional(
      Type.Array(Type.String(), { description: 'list of usernames associated with this group' }),
    ),
    admins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of admins usernames associated with this group',
      }),
    ),
  },
  { ref: 'Role' },
)

export type Role = Static<typeof RoleSchema>

export const GroupSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    name: Type.Optional(Type.String({ description: 'name is unique' })),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in milliseconds' }),
    ),
    user_settings: Type.Optional(GroupUserSettingsSchema),
    virtual_folders: Type.Optional(
      Type.Array(VirtualFolderSchema, {
        description: 'mapping between virtual SFTPGo paths and folders',
      }),
    ),
    users: Type.Optional(
      Type.Array(Type.String(), { description: 'list of usernames associated with this group' }),
    ),
    admins: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of admins usernames associated with this group',
      }),
    ),
  },
  { ref: 'Group' },
)

export type Group = Static<typeof GroupSchema>

export const KeyValueSchema = Type.Object(
  { key: Type.Optional(Type.String()), value: Type.Optional(Type.String()) },
  { ref: 'KeyValue' },
)

export type KeyValue = Static<typeof KeyValueSchema>

export const HTTPPartSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    headers: Type.Optional(
      Type.Array(KeyValueSchema, {
        description:
          'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
      }),
    ),
    filepath: Type.Optional(
      Type.String({ description: 'path to the file to be sent as an attachment' }),
    ),
    body: Type.Optional(Type.String()),
  },
  { ref: 'HTTPPart' },
)

export type HTTPPart = Static<typeof HTTPPartSchema>

export const EventActionHTTPConfigSchema = Type.Object(
  {
    endpoint: Type.Optional(
      Type.String({ description: 'HTTP endpoint', examples: ['https://example.com'] }),
    ),
    username: Type.Optional(Type.String()),
    password: Type.Optional(SecretSchema),
    headers: Type.Optional(Type.Array(KeyValueSchema, { description: 'headers to add' })),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 180,
        description: 'Ignored for multipart requests with files as attachments',
      }),
    ),
    skip_tls_verify: Type.Optional(
      Type.Boolean({
        description:
          'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
      }),
    ),
    method: Type.Optional(
      Type.Union([
        Type.Literal('GET'),
        Type.Literal('POST'),
        Type.Literal('PUT'),
        Type.Literal('DELETE'),
      ]),
    ),
    query_parameters: Type.Optional(Type.Array(KeyValueSchema)),
    body: Type.Optional(Type.String({ description: 'HTTP POST/PUT body' })),
    parts: Type.Optional(
      Type.Array(HTTPPartSchema, {
        description:
          'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
      }),
    ),
  },
  { ref: 'EventActionHTTPConfig' },
)

export type EventActionHTTPConfig = Static<typeof EventActionHTTPConfigSchema>

export const EventActionCommandConfigSchema = Type.Object(
  {
    cmd: Type.Optional(Type.String({ description: 'absolute path to the command to execute' })),
    args: Type.Optional(Type.Array(Type.String(), { description: 'command line arguments' })),
    timeout: Type.Optional(Type.Integer({ minimum: 1, maximum: 120 })),
    env_vars: Type.Optional(Type.Array(KeyValueSchema)),
  },
  { ref: 'EventActionCommandConfig' },
)

export type EventActionCommandConfig = Static<typeof EventActionCommandConfigSchema>

export const EventActionEmailConfigSchema = Type.Object(
  {
    recipients: Type.Optional(Type.Array(Type.String())),
    bcc: Type.Optional(Type.Array(Type.String())),
    subject: Type.Optional(Type.String()),
    body: Type.Optional(Type.String()),
    content_type: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Content type:\n  * `0` text/plain\n  * `1` text/html\n',
      }),
    ),
    attachments: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of file paths to attach. The total size is limited to 10 MB',
      }),
    ),
  },
  { ref: 'EventActionEmailConfig' },
)

export type EventActionEmailConfig = Static<typeof EventActionEmailConfigSchema>

export const EventActionDataRetentionConfigSchema = Type.Object(
  { folders: Type.Optional(Type.Array(FolderRetentionSchema)) },
  { ref: 'EventActionDataRetentionConfig' },
)

export type EventActionDataRetentionConfig = Static<typeof EventActionDataRetentionConfigSchema>

export const RenameConfigSchema = Type.Intersect(
  [
    KeyValueSchema,
    Type.Object({
      update_modtime: Type.Optional(
        Type.Boolean({
          description:
            'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
        }),
      ),
    }),
  ],
  { ref: 'RenameConfig' },
)

export type RenameConfig = Static<typeof RenameConfigSchema>

export const EventActionFsCompressSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description: 'Full path to the (zip) archive to create. The parent dir must exist',
      }),
    ),
    paths: Type.Optional(Type.Array(Type.String(), { description: 'paths to add the archive' })),
  },
  { ref: 'EventActionFsCompress' },
)

export type EventActionFsCompress = Static<typeof EventActionFsCompressSchema>

export const EventActionFilesystemConfigSchema = Type.Object(
  {
    type: Type.Optional(FilesystemActionTypesSchema),
    renames: Type.Optional(Type.Array(RenameConfigSchema)),
    mkdirs: Type.Optional(Type.Array(Type.String())),
    deletes: Type.Optional(Type.Array(Type.String())),
    exist: Type.Optional(Type.Array(Type.String())),
    copy: Type.Optional(Type.Array(KeyValueSchema)),
    compress: Type.Optional(EventActionFsCompressSchema),
  },
  { ref: 'EventActionFilesystemConfig' },
)

export type EventActionFilesystemConfig = Static<typeof EventActionFilesystemConfigSchema>

export const EventActionPasswordExpirationSchema = Type.Object(
  {
    threshold: Type.Optional(
      Type.Integer({
        description:
          'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
      }),
    ),
  },
  { ref: 'EventActionPasswordExpiration' },
)

export type EventActionPasswordExpiration = Static<typeof EventActionPasswordExpirationSchema>

export const EventActionUserInactivitySchema = Type.Object(
  {
    disable_threshold: Type.Optional(
      Type.Integer({ description: 'Inactivity threshold, in days, before disabling the account' }),
    ),
    delete_threshold: Type.Optional(
      Type.Integer({ description: 'Inactivity threshold, in days, before deleting the account' }),
    ),
  },
  { ref: 'EventActionUserInactivity' },
)

export type EventActionUserInactivity = Static<typeof EventActionUserInactivitySchema>

export const EventActionIDPAccountCheckSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
      }),
    ),
    template_user: Type.Optional(
      Type.String({ description: 'SFTPGo user template in JSON format' }),
    ),
    template_admin: Type.Optional(
      Type.String({ description: 'SFTPGo admin template in JSON format' }),
    ),
  },
  { ref: 'EventActionIDPAccountCheck' },
)

export type EventActionIDPAccountCheck = Static<typeof EventActionIDPAccountCheckSchema>

export const BaseEventActionOptionsSchema = Type.Object(
  {
    http_config: Type.Optional(EventActionHTTPConfigSchema),
    cmd_config: Type.Optional(EventActionCommandConfigSchema),
    email_config: Type.Optional(EventActionEmailConfigSchema),
    retention_config: Type.Optional(EventActionDataRetentionConfigSchema),
    fs_config: Type.Optional(EventActionFilesystemConfigSchema),
    pwd_expiration_config: Type.Optional(EventActionPasswordExpirationSchema),
    user_inactivity_config: Type.Optional(EventActionUserInactivitySchema),
    idp_config: Type.Optional(EventActionIDPAccountCheckSchema),
  },
  { ref: 'BaseEventActionOptions' },
)

export type BaseEventActionOptions = Static<typeof BaseEventActionOptionsSchema>

export const BaseEventActionSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    name: Type.Optional(Type.String({ description: 'unique name' })),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    type: Type.Optional(EventActionTypesSchema),
    options: Type.Optional(BaseEventActionOptionsSchema),
    rules: Type.Optional(
      Type.Array(Type.String(), {
        description: 'list of event rules names associated with this action',
      }),
    ),
  },
  { ref: 'BaseEventAction' },
)

export type BaseEventAction = Static<typeof BaseEventActionSchema>

export const EventActionOptionsSchema = Type.Object(
  {
    is_failure_action: Type.Optional(Type.Boolean()),
    stop_on_failure: Type.Optional(Type.Boolean()),
    execute_sync: Type.Optional(Type.Boolean()),
  },
  { ref: 'EventActionOptions' },
)

export type EventActionOptions = Static<typeof EventActionOptionsSchema>

export const EventActionSchema = Type.Intersect(
  [
    BaseEventActionSchema,
    Type.Object({
      order: Type.Optional(Type.Integer({ description: 'execution order' })),
      relation_options: Type.Optional(EventActionOptionsSchema),
    }),
  ],
  { ref: 'EventAction' },
)

export type EventAction = Static<typeof EventActionSchema>

export const ScheduleSchema = Type.Object(
  {
    hour: Type.Optional(Type.String()),
    day_of_week: Type.Optional(Type.String()),
    day_of_month: Type.Optional(Type.String()),
    month: Type.Optional(Type.String()),
  },
  { ref: 'Schedule' },
)

export type Schedule = Static<typeof ScheduleSchema>

export const ConditionPatternSchema = Type.Object(
  { pattern: Type.Optional(Type.String()), inverse_match: Type.Optional(Type.Boolean()) },
  { ref: 'ConditionPattern' },
)

export type ConditionPattern = Static<typeof ConditionPatternSchema>

export const ConditionOptionsSchema = Type.Object(
  {
    names: Type.Optional(Type.Array(ConditionPatternSchema)),
    group_names: Type.Optional(Type.Array(ConditionPatternSchema)),
    role_names: Type.Optional(Type.Array(ConditionPatternSchema)),
    fs_paths: Type.Optional(
      Type.Array(ConditionPatternSchema, {
        description:
          'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
      }),
    ),
    protocols: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('SFTP'),
          Type.Literal('SCP'),
          Type.Literal('SSH'),
          Type.Literal('FTP'),
          Type.Literal('DAV'),
          Type.Literal('HTTP'),
          Type.Literal('HTTPShare'),
          Type.Literal('OIDC'),
        ]),
      ),
    ),
    provider_objects: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('user'),
          Type.Literal('group'),
          Type.Literal('admin'),
          Type.Literal('api_key'),
          Type.Literal('share'),
          Type.Literal('event_action'),
          Type.Literal('event_rule'),
        ]),
      ),
    ),
    min_size: Type.Optional(Type.Integer()),
    max_size: Type.Optional(Type.Integer()),
    event_statuses: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal(1), Type.Literal(2), Type.Literal(3)], {
          description: 'Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n',
        }),
      ),
    ),
    concurrent_execution: Type.Optional(
      Type.Boolean({ description: 'allow concurrent execution from multiple nodes' }),
    ),
  },
  { ref: 'ConditionOptions' },
)

export type ConditionOptions = Static<typeof ConditionOptionsSchema>

export const EventConditionsSchema = Type.Object(
  {
    fs_events: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('upload'),
          Type.Literal('download'),
          Type.Literal('delete'),
          Type.Literal('rename'),
          Type.Literal('mkdir'),
          Type.Literal('rmdir'),
          Type.Literal('copy'),
          Type.Literal('ssh_cmd'),
          Type.Literal('pre-upload'),
          Type.Literal('pre-download'),
          Type.Literal('pre-delete'),
          Type.Literal('first-upload'),
          Type.Literal('first-download'),
        ]),
      ),
    ),
    provider_events: Type.Optional(
      Type.Array(Type.Union([Type.Literal('add'), Type.Literal('update'), Type.Literal('delete')])),
    ),
    schedules: Type.Optional(Type.Array(ScheduleSchema)),
    idp_login_event: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)], {
        description:
          'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
      }),
    ),
    options: Type.Optional(ConditionOptionsSchema),
  },
  { ref: 'EventConditions' },
)

export type EventConditions = Static<typeof EventConditionsSchema>

export const BaseEventRuleSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ minimum: 1, maximum: 2147483647 })),
    name: Type.Optional(Type.String({ description: 'unique name' })),
    status: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'status:\n  * `0` disabled\n  * `1` enabled\n',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in millisecond' }),
    ),
    trigger: Type.Optional(EventTriggerTypesSchema),
    conditions: Type.Optional(EventConditionsSchema),
  },
  { ref: 'BaseEventRule' },
)

export type BaseEventRule = Static<typeof BaseEventRuleSchema>

export const EventRuleSchema = Type.Intersect(
  [BaseEventRuleSchema, Type.Object({ actions: Type.Optional(Type.Array(EventActionSchema)) })],
  { ref: 'EventRule' },
)

export type EventRule = Static<typeof EventRuleSchema>

export const BackupDataSchema = Type.Object(
  {
    users: Type.Optional(Type.Array(UserSchema)),
    folders: Type.Optional(Type.Array(BaseVirtualFolderSchema)),
    groups: Type.Optional(Type.Array(GroupSchema)),
    admins: Type.Optional(Type.Array(AdminSchema)),
    api_keys: Type.Optional(Type.Array(APIKeySchema)),
    shares: Type.Optional(Type.Array(ShareSchema)),
    event_actions: Type.Optional(Type.Array(EventActionSchema)),
    event_rules: Type.Optional(Type.Array(EventRuleSchema)),
    roles: Type.Optional(Type.Array(RoleSchema)),
    version: Type.Optional(Type.Integer()),
  },
  { ref: 'BackupData' },
)

export type BackupData = Static<typeof BackupDataSchema>

export const PwdChangeSchema = Type.Object(
  { current_password: Type.Optional(Type.String()), new_password: Type.Optional(Type.String()) },
  { ref: 'PwdChange' },
)

export type PwdChange = Static<typeof PwdChangeSchema>

export const DirEntrySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
      }),
    ),
    size: Type.Optional(
      Type.Integer({ description: 'file size, omitted for folders and non regular files' }),
    ),
    mode: Type.Optional(
      Type.Integer({
        description:
          "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
      }),
    ),
    last_modified: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'DirEntry' },
)

export type DirEntry = Static<typeof DirEntrySchema>

export const FsEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer({ description: 'unix timestamp in nanoseconds' })),
    action: Type.Optional(FsEventActionSchema),
    username: Type.Optional(Type.String()),
    fs_path: Type.Optional(Type.String()),
    fs_target_path: Type.Optional(Type.String()),
    virtual_path: Type.Optional(Type.String()),
    virtual_target_path: Type.Optional(Type.String()),
    ssh_cmd: Type.Optional(Type.String()),
    file_size: Type.Optional(Type.Integer()),
    elapsed: Type.Optional(Type.Integer({ description: 'elapsed time as milliseconds' })),
    status: Type.Optional(FsEventStatusSchema),
    protocol: Type.Optional(EventProtocolsSchema),
    ip: Type.Optional(Type.String()),
    session_id: Type.Optional(Type.String()),
    fs_provider: Type.Optional(FsProvidersSchema),
    bucket: Type.Optional(Type.String()),
    endpoint: Type.Optional(Type.String()),
    open_flags: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    instance_id: Type.Optional(Type.String()),
  },
  { ref: 'FsEvent' },
)

export type FsEvent = Static<typeof FsEventSchema>

export const ProviderEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer({ description: 'unix timestamp in nanoseconds' })),
    action: Type.Optional(ProviderEventActionSchema),
    username: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    object_type: Type.Optional(ProviderEventObjectTypeSchema),
    object_name: Type.Optional(Type.String()),
    object_data: Type.Optional(
      Type.String({
        description: 'base64 of the JSON serialized object with sensitive fields removed',
      }),
    ),
    role: Type.Optional(Type.String()),
    instance_id: Type.Optional(Type.String()),
  },
  { ref: 'ProviderEvent' },
)

export type ProviderEvent = Static<typeof ProviderEventSchema>

export const LogEventSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer({ description: 'unix timestamp in nanoseconds' })),
    event: Type.Optional(LogEventTypeSchema),
    protocol: Type.Optional(EventProtocolsSchema),
    username: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    instance_id: Type.Optional(Type.String()),
  },
  { ref: 'LogEvent' },
)

export type LogEvent = Static<typeof LogEventSchema>

export const EventActionMinimalSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    order: Type.Optional(Type.Integer({ description: 'execution order' })),
    relation_options: Type.Optional(EventActionOptionsSchema),
  },
  { ref: 'EventActionMinimal' },
)

export type EventActionMinimal = Static<typeof EventActionMinimalSchema>

export const EventRuleMinimalSchema = Type.Intersect(
  [
    BaseEventRuleSchema,
    Type.Object({ actions: Type.Optional(Type.Array(EventActionMinimalSchema)) }),
  ],
  { ref: 'EventRuleMinimal' },
)

export type EventRuleMinimal = Static<typeof EventRuleMinimalSchema>

export const IPListEntrySchema = Type.Object(
  {
    ipornet: Type.Optional(
      Type.String({
        description:
          'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'optional description' })),
    type: Type.Optional(IPListTypeSchema),
    mode: Type.Optional(IPListModeSchema),
    protocols: Type.Optional(
      Type.Integer({
        description:
          'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
      }),
    ),
    created_at: Type.Optional(
      Type.Integer({ description: 'creation time as unix timestamp in milliseconds' }),
    ),
    updated_at: Type.Optional(
      Type.Integer({ description: 'last update time as unix timestamp in millisecond' }),
    ),
  },
  { ref: 'IPListEntry' },
)

export type IPListEntry = Static<typeof IPListEntrySchema>

export const ApiResponseSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ description: 'message, can be empty' })),
    error: Type.Optional(Type.String({ description: 'error description if any' })),
  },
  { ref: 'ApiResponse' },
)

export type ApiResponse = Static<typeof ApiResponseSchema>

export const VersionInfoSchema = Type.Object(
  {
    version: Type.Optional(Type.String()),
    build_date: Type.Optional(Type.String()),
    commit_hash: Type.Optional(Type.String()),
    features: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
      }),
    ),
  },
  { ref: 'VersionInfo' },
)

export type VersionInfo = Static<typeof VersionInfoSchema>

export const TokenSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String()),
    expires_at: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const APIKeyAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-SFTPGO-API-KEY',
  description:
    'API key to use for authentication. API key authentication is intrinsically less secure than using a short lived JWT token. You should prefer API key authentication only for machine-to-machine communications in trusted environments. If no admin/user is associated to the provided key you need to add ".username" at the end of the key. For example if your API key is "6ajKLwswLccVBGpZGv596G.ySAXc8vtp9hMiwAuaLtzof" and you want to impersonate the admin with username "myadmin" you have to use "6ajKLwswLccVBGpZGv596G.ySAXc8vtp9hMiwAuaLtzof.myadmin" as API key. When using API key authentication you cannot manage API keys, update the impersonated admin, change password or public keys for the impersonated user.',
}

export const BadRequestResponse = {
  description: 'Bad Request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const RequestEntityTooLargeResponse = {
  description: 'Request Entity Too Large, max allowed size exceeded',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const InternalServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
export const DefaultResponseResponse = {
  description: 'Unexpected Error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ApiResponseSchema)) } },
}
