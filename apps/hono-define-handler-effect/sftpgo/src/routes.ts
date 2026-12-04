import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PermissionSchema = Schema.Literals([
  '*',
  'list',
  'download',
  'upload',
  'overwrite',
  'delete',
  'delete_files',
  'delete_dirs',
  'rename',
  'rename_files',
  'rename_dirs',
  'create_dirs',
  'create_symlinks',
  'chmod',
  'chown',
  'chtimes',
  'copy',
]).annotate({
  description:
    'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
})

export type Permission = Schema.Schema.Type<typeof PermissionSchema>

export const AdminPermissionsSchema = Schema.Literals([
  '*',
  'add_users',
  'edit_users',
  'del_users',
  'view_users',
  'view_conns',
  'close_conns',
  'view_status',
  'manage_folders',
  'manage_groups',
  'quota_scans',
  'manage_defender',
  'view_defender',
  'view_events',
  'disable_mfa',
]).annotate({
  description:
    'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
})

export type AdminPermissions = Schema.Schema.Type<typeof AdminPermissionsSchema>

export const FsProvidersSchema = Schema.Literals([0, 1, 2, 3, 4, 5, 6]).annotate({
  description:
    'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
})

export type FsProviders = Schema.Schema.Type<typeof FsProvidersSchema>

export const EventActionTypesSchema = Schema.Literals([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15,
]).annotate({
  description:
    'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
})

export type EventActionTypes = Schema.Schema.Type<typeof EventActionTypesSchema>

export const FilesystemActionTypesSchema = Schema.Literals([1, 2, 3, 4, 5, 6]).annotate({
  description:
    'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
})

export type FilesystemActionTypes = Schema.Schema.Type<typeof FilesystemActionTypesSchema>

export const EventTriggerTypesSchema = Schema.Literals([1, 2, 3, 4, 5, 6, 7]).annotate({
  description:
    'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
})

export type EventTriggerTypes = Schema.Schema.Type<typeof EventTriggerTypesSchema>

export const LoginMethodsSchema = Schema.Literals([
  'publickey',
  'password',
  'password-over-SSH',
  'keyboard-interactive',
  'publickey+password',
  'publickey+keyboard-interactive',
  'TLSCertificate',
  'TLSCertificate+password',
]).annotate({
  description:
    'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
})

export type LoginMethods = Schema.Schema.Type<typeof LoginMethodsSchema>

export const SupportedProtocolsSchema = Schema.Literals(['SSH', 'FTP', 'DAV', 'HTTP']).annotate({
  description:
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
})

export type SupportedProtocols = Schema.Schema.Type<typeof SupportedProtocolsSchema>

export const MFAProtocolsSchema = Schema.Literals(['SSH', 'FTP', 'HTTP']).annotate({
  description:
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
})

export type MFAProtocols = Schema.Schema.Type<typeof MFAProtocolsSchema>

export const EventProtocolsSchema = Schema.Literals([
  'SSH',
  'SFTP',
  'SCP',
  'FTP',
  'DAV',
  'HTTP',
  'HTTPShare',
  'DataRetention',
  'EventAction',
  'OIDC',
]).annotate({
  description:
    'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
})

export type EventProtocols = Schema.Schema.Type<typeof EventProtocolsSchema>

export const WebClientOptionsSchema = Schema.Literals([
  'publickey-change-disabled',
  'tls-cert-change-disabled',
  'write-disabled',
  'mfa-disabled',
  'password-change-disabled',
  'api-key-auth-change-disabled',
  'info-change-disabled',
  'shares-disabled',
  'password-reset-disabled',
  'shares-without-password-disabled',
]).annotate({
  description:
    'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
})

export type WebClientOptions = Schema.Schema.Type<typeof WebClientOptionsSchema>

export const APIKeyScopeSchema = Schema.Literals([1, 2]).annotate({
  description:
    'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
})

export type APIKeyScope = Schema.Schema.Type<typeof APIKeyScopeSchema>

export const ShareScopeSchema = Schema.Literals([1, 2]).annotate({
  description: 'Options:\n  * `1` - read scope\n  * `2` - write scope\n',
})

export type ShareScope = Schema.Schema.Type<typeof ShareScopeSchema>

export const TOTPHMacAlgoSchema = Schema.Literals(['sha1', 'sha256', 'sha512']).annotate({
  description: 'Supported HMAC algorithms for Time-based one time passwords',
})

export type TOTPHMacAlgo = Schema.Schema.Type<typeof TOTPHMacAlgoSchema>

export const UserTypeSchema = Schema.Literals(['', 'LDAPUser', 'OSUser']).annotate({
  description:
    'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
})

export type UserType = Schema.Schema.Type<typeof UserTypeSchema>

export const DumpDataScopesSchema = Schema.Literals([
  'users',
  'folders',
  'groups',
  'admins',
  'api_keys',
  'shares',
  'actions',
  'rules',
  'roles',
  'ip_lists',
  'configs',
])

export type DumpDataScopes = Schema.Schema.Type<typeof DumpDataScopesSchema>

export const LogEventTypeSchema = Schema.Literals([1, 2, 3, 4, 5]).annotate({
  description:
    'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
})

export type LogEventType = Schema.Schema.Type<typeof LogEventTypeSchema>

export const FsEventStatusSchema = Schema.Literals([1, 2, 3]).annotate({
  description:
    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
})

export type FsEventStatus = Schema.Schema.Type<typeof FsEventStatusSchema>

export const FsEventActionSchema = Schema.Literals([
  'download',
  'upload',
  'first-upload',
  'first-download',
  'delete',
  'rename',
  'mkdir',
  'rmdir',
  'ssh_cmd',
])

export type FsEventAction = Schema.Schema.Type<typeof FsEventActionSchema>

export const ProviderEventActionSchema = Schema.Literals(['add', 'update', 'delete'])

export type ProviderEventAction = Schema.Schema.Type<typeof ProviderEventActionSchema>

export const ProviderEventObjectTypeSchema = Schema.Literals([
  'user',
  'folder',
  'group',
  'admin',
  'api_key',
  'share',
  'event_action',
  'event_rule',
  'role',
])

export type ProviderEventObjectType = Schema.Schema.Type<typeof ProviderEventObjectTypeSchema>

export const SSHAuthenticationsSchema = Schema.Literals([
  'publickey',
  'password',
  'keyboard-interactive',
  'publickey+password',
  'publickey+keyboard-interactive',
])

export type SSHAuthentications = Schema.Schema.Type<typeof SSHAuthenticationsSchema>

export const TLSVersionsSchema = Schema.Literals([12, 13]).annotate({
  description: 'TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n',
})

export type TLSVersions = Schema.Schema.Type<typeof TLSVersionsSchema>

export const IPListTypeSchema = Schema.Literals([1, 2, 3]).annotate({
  description:
    'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
})

export type IPListType = Schema.Schema.Type<typeof IPListTypeSchema>

export const IPListModeSchema = Schema.Literals([1, 2]).annotate({
  description:
    'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
})

export type IPListMode = Schema.Schema.Type<typeof IPListModeSchema>

export const TOTPConfigSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(Schema.String),
  algo: Schema.optionalKey(TOTPHMacAlgoSchema),
})

export type TOTPConfig = Schema.Schema.Type<typeof TOTPConfigSchema>

export const SecretSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'Plain',
      'AES-256-GCM',
      'Secretbox',
      'GCP',
      'AWS',
      'VaultTransit',
      'AzureKeyVault',
      'Redacted',
    ]).annotate({
      description:
        'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
    }),
  ),
  payload: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  additional_data: Schema.optionalKey(Schema.String),
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 means encrypted using a master key',
    }),
  ),
}).annotate({
  description:
    'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
})

export type Secret = Schema.Schema.Type<typeof SecretSchema>

export const RecoveryCodeSchema = Schema.Struct({
  secret: Schema.optionalKey(SecretSchema),
  used: Schema.optionalKey(Schema.Boolean),
}).annotate({
  description:
    'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
})

export type RecoveryCode = Schema.Schema.Type<typeof RecoveryCodeSchema>

export const BaseTOTPConfigSchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  config_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
    }),
  ),
  secret: Schema.optionalKey(SecretSchema),
})

export type BaseTOTPConfig = Schema.Schema.Type<typeof BaseTOTPConfigSchema>

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export type AdminTOTPConfig = Schema.Schema.Type<typeof AdminTOTPConfigSchema>

export const UserTOTPConfigSchema = (() => {
  const M0 = BaseTOTPConfigSchema
  const M1 = Schema.Struct({
    protocols: Schema.optionalKey(
      Schema.Array(MFAProtocolsSchema).annotate({
        description:
          'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserTOTPConfig = Schema.Schema.Type<typeof UserTOTPConfigSchema>

export const PatternsFilterSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
    }),
  ),
  allowed_patterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
      jsonSchemaExamples: [['*.jpg', 'a*b?.png']],
    }),
  ),
  denied_patterns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of, case insensitive, denied shell like patterns',
      jsonSchemaExamples: [['*.zip']],
    }),
  ),
  deny_policy: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
    }),
  ),
})

export type PatternsFilter = Schema.Schema.Type<typeof PatternsFilterSchema>

export const HooksFilterSchema = Schema.Struct({
  external_auth_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the external auth hook, if defined, will not be executed',
      jsonSchemaExamples: [false],
    }),
  ),
  pre_login_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the pre-login hook, if defined, will not be executed',
      jsonSchemaExamples: [false],
    }),
  ),
  check_password_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'If true, the check password hook, if defined, will not be executed',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'User specific hook overrides' })

export type HooksFilter = Schema.Schema.Type<typeof HooksFilterSchema>

export const BandwidthLimitSchema = Schema.Struct({
  sources: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
    }),
  ),
  upload_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
})

export type BandwidthLimit = Schema.Schema.Type<typeof BandwidthLimitSchema>

export const TimePeriodSchema = Schema.Struct({
  day_of_week: Schema.optionalKey(
    Schema.Literals([0, 1, 2, 3, 4, 5, 6]).annotate({
      description: 'Day of week, 0 Sunday, 6 Saturday',
    }),
  ),
  from: Schema.optionalKey(Schema.String.annotate({ description: 'Start time in HH:MM format' })),
  to: Schema.optionalKey(Schema.String.annotate({ description: 'End time in HH:MM format' })),
})

export type TimePeriod = Schema.Schema.Type<typeof TimePeriodSchema>

export const BaseUserFiltersSchema = Schema.Struct({
  allowed_ip: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
      jsonSchemaExamples: [['192.0.2.0/24', '2001:db8::/32']],
    }),
  ),
  denied_ip: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
      jsonSchemaExamples: [['172.16.0.0/16']],
    }),
  ),
  denied_login_methods: Schema.optionalKey(
    Schema.Array(LoginMethodsSchema).annotate({
      description: 'if null or empty any available login method is allowed',
    }),
  ),
  denied_protocols: Schema.optionalKey(
    Schema.Array(SupportedProtocolsSchema).annotate({
      description: 'if null or empty any available protocol is allowed',
    }),
  ),
  file_patterns: Schema.optionalKey(
    Schema.Array(PatternsFilterSchema).annotate({
      description:
        'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
    }),
  ),
  max_upload_file_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
      }),
  ),
  tls_username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
    }),
  ),
  hooks: Schema.optionalKey(HooksFilterSchema),
  disable_fs_checks: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
      jsonSchemaExamples: [false],
    }),
  ),
  web_client: Schema.optionalKey(
    Schema.Array(WebClientOptionsSchema).annotate({
      description: 'WebClient/user REST API related configuration options',
    }),
  ),
  allow_api_key_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'API key authentication allows to impersonate this user with an API key',
    }),
  ),
  user_type: Schema.optionalKey(UserTypeSchema),
  bandwidth_limits: Schema.optionalKey(Schema.Array(BandwidthLimitSchema)),
  external_auth_cache_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
    }),
  ),
  start_directory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
    }),
  ),
  two_factor_protocols: Schema.optionalKey(
    Schema.Array(MFAProtocolsSchema).annotate({
      description: 'Defines protocols that require two factor authentication',
    }),
  ),
  ftp_security: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
    }),
  ),
  is_anonymous: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
    }),
  ),
  default_shares_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
    }),
  ),
  max_shares_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
    }),
  ),
  password_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The password expires after the defined number of days. 0 means no expiration',
    }),
  ),
  password_strength: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
    }),
  ),
  access_time: Schema.optionalKey(Schema.Array(TimePeriodSchema)),
}).annotate({ description: 'Additional user options' })

export type BaseUserFilters = Schema.Schema.Type<typeof BaseUserFiltersSchema>

export const UserFiltersSchema = (() => {
  const M0 = BaseUserFiltersSchema
  const M1 = Schema.Struct({
    require_password_change: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'User must change password from WebClient/REST API at next login',
      }),
    ),
    totp_config: Schema.optionalKey(UserTOTPConfigSchema),
    recovery_codes: Schema.optionalKey(Schema.Array(RecoveryCodeSchema)),
    tls_certs: Schema.optionalKey(Schema.Array(Schema.String)),
    additional_emails: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type UserFilters = Schema.Schema.Type<typeof UserFiltersSchema>

export const S3ConfigSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  region: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  access_key: Schema.optionalKey(Schema.String),
  access_secret: Schema.optionalKey(SecretSchema),
  sse_customer_key: Schema.optionalKey(
    SecretSchema.annotate({
      description:
        'Customer-provided key for S3 server-side encryption (SSE-C). This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Keep a safe backup: if this key is lost, objects encrypted with it cannot be decrypted, by SFTPGo or by AWS.',
    }),
  ),
  role_arn: Schema.optionalKey(
    Schema.String.annotate({ description: 'Optional IAM Role ARN to assume' }),
  ),
  session_token: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
    }),
  ),
  endpoint: Schema.optionalKey(Schema.String.annotate({ description: 'optional endpoint' })),
  storage_class: Schema.optionalKey(Schema.String),
  acl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
    }),
  ),
  upload_part_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
    }),
  ),
  upload_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
    }),
  ),
  upload_part_max_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
    }),
  ),
  download_part_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
    }),
  ),
  download_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
    }),
  ),
  download_part_max_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
    }),
  ),
  force_path_style: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
    }),
  ),
  key_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
      jsonSchemaExamples: ['folder/subfolder/'],
    }),
  ),
}).annotate({ description: 'S3 Compatible Object Storage configuration details' })

export type S3Config = Schema.Schema.Type<typeof S3ConfigSchema>

export const GCSConfigSchema = Schema.Struct({
  bucket: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
    ),
  ),
  credentials: Schema.optionalKey(SecretSchema),
  automatic_credentials: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
    }),
  ),
  storage_class: Schema.optionalKey(Schema.String),
  acl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
    }),
  ),
  key_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
      jsonSchemaExamples: ['folder/subfolder/'],
    }),
  ),
  upload_part_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
    }),
  ),
  upload_part_max_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
    }),
  ),
}).annotate({
  description:
    'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
})

export type GCSConfig = Schema.Schema.Type<typeof GCSConfigSchema>

export const AzureBlobFsConfigSchema = Schema.Struct({
  container: Schema.optionalKey(Schema.String),
  account_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Storage Account Name, leave blank to use SAS URL' }),
  ),
  account_key: Schema.optionalKey(SecretSchema),
  sas_url: Schema.optionalKey(SecretSchema),
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
    }),
  ),
  upload_part_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
    }),
  ),
  upload_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
    }),
  ),
  download_part_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
    }),
  ),
  download_concurrency: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
    }),
  ),
  access_tier: Schema.optionalKey(Schema.Literals(['', 'Archive', 'Hot', 'Cool'])),
  key_prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
      jsonSchemaExamples: ['folder/subfolder/'],
    }),
  ),
  use_emulator: Schema.optionalKey(Schema.Boolean),
}).annotate({ description: 'Azure Blob Storage configuration details' })

export type AzureBlobFsConfig = Schema.Schema.Type<typeof AzureBlobFsConfigSchema>

export const OSFsConfigSchema = Schema.Struct({
  read_buffer_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
  write_buffer_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
})

export type OSFsConfig = Schema.Schema.Type<typeof OSFsConfigSchema>

export const CryptFsConfigSchema = Schema.Struct({
  passphrase: Schema.optionalKey(
    SecretSchema.annotate({
      description:
        'Master passphrase used to derive the per-file encryption keys. This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value, since the confidentiality of the stored data depends on its strength. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Store it safely and back it up: if it is lost, the encrypted files are permanently unrecoverable.',
    }),
  ),
  read_buffer_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
  write_buffer_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
}).annotate({ description: 'Crypt filesystem configuration details' })

export type CryptFsConfig = Schema.Schema.Type<typeof CryptFsConfigSchema>

export const SFTPFsConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({ description: 'remote SFTP endpoint as host:port' }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'you can specify a password or private key or both. In the latter case the private key will be tried first.',
    }),
  ),
  password: Schema.optionalKey(SecretSchema),
  private_key: Schema.optionalKey(SecretSchema),
  key_passphrase: Schema.optionalKey(SecretSchema),
  fingerprints: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
    }),
  ),
  disable_concurrent_reads: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
    }),
  ),
  buffer_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(16),
    ).annotate({
      description:
        'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
      jsonSchemaExamples: [2],
    }),
  ),
  equality_check_mode: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
    }),
  ),
})

export type SFTPFsConfig = Schema.Schema.Type<typeof SFTPFsConfigSchema>

export const HTTPFsConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
    }),
  ),
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(SecretSchema),
  api_key: Schema.optionalKey(SecretSchema),
  skip_tls_verify: Schema.optionalKey(Schema.Boolean),
  equality_check_mode: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
    }),
  ),
})

export type HTTPFsConfig = Schema.Schema.Type<typeof HTTPFsConfigSchema>

export const FilesystemConfigSchema = Schema.Struct({
  provider: Schema.optionalKey(FsProvidersSchema),
  osconfig: Schema.optionalKey(OSFsConfigSchema),
  s3config: Schema.optionalKey(S3ConfigSchema),
  gcsconfig: Schema.optionalKey(GCSConfigSchema),
  azblobconfig: Schema.optionalKey(AzureBlobFsConfigSchema),
  cryptconfig: Schema.optionalKey(CryptFsConfigSchema),
  sftpconfig: Schema.optionalKey(SFTPFsConfigSchema),
  httpconfig: Schema.optionalKey(HTTPFsConfigSchema),
}).annotate({ description: 'Storage filesystem details' })

export type FilesystemConfig = Schema.Schema.Type<typeof FilesystemConfigSchema>

export const BaseVirtualFolderSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'unique name for this virtual folder' }),
  ),
  mapped_path: Schema.optionalKey(
    Schema.String.annotate({ description: 'absolute filesystem path to use as virtual folder' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  used_quota_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  used_quota_files: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_quota_update: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Last quota update as unix timestamp in milliseconds' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of usernames associated with this virtual folder',
    }),
  ),
  filesystem: Schema.optionalKey(FilesystemConfigSchema),
}).annotate({
  description:
    'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
})

export type BaseVirtualFolder = Schema.Schema.Type<typeof BaseVirtualFolderSchema>

export const VirtualFolderSchema = (() => {
  const M0 = BaseVirtualFolderSchema
  const M1 = Schema.Struct({
    virtual_path: Schema.String,
    quota_size: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({
          description:
            'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        }),
    ),
    quota_files: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      }),
    ),
    subpath: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 191, {
          expected: 'a string of at most 191 characters',
        }),
      ).annotate({
        description:
          'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({
  description:
    'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
})

export type VirtualFolder = Schema.Schema.Type<typeof VirtualFolderSchema>

export const GroupMappingSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
  type: Schema.optionalKey(
    Schema.Literals([1, 2, 3]).annotate({
      description:
        'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
    }),
  ),
})

export type GroupMapping = Schema.Schema.Type<typeof GroupMappingSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  status: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username is unique' })),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'optional description, for example the user full name' }),
  ),
  expiration_date: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
      }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
    }),
  ),
  public_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        jsonSchemaExamples: [
          'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
        ],
      }),
    ).annotate({ description: 'Public keys in OpenSSH format.' }),
  ),
  has_password: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether the password is set' }),
  ),
  home_dir: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
    }),
  ),
  virtual_folders: Schema.optionalKey(
    Schema.Array(VirtualFolderSchema).annotate({
      description: 'mapping between virtual SFTPGo paths and virtual folders',
    }),
  ),
  uid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
    }),
  ),
  gid: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt32(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(2147483647),
    ).annotate({
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
    }),
  ),
  max_sessions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    }),
  ),
  quota_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      }),
  ),
  quota_files: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    }),
  ),
  permissions: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
      .check(
        Schema.makeFilter((input) => Object.keys(input).length >= 1),
        Schema.makeFilter((input) =>
          Object.values(input).every((value) =>
            Schema.is(
              Schema.toEncoded(Schema.Array(PermissionSchema).check(Schema.isMinLength(1))),
            )(value),
          ),
        ),
      )
      .annotate({
        description:
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        jsonSchemaExamples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
      }),
  ),
  used_quota_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  used_quota_files: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  last_quota_update: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'Last quota update as unix timestamp in milliseconds' }),
  ),
  upload_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  upload_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit',
    }),
  ),
  download_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit',
    }),
  ),
  total_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
    }),
  ),
  used_upload_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Uploaded size, as bytes, since the last reset',
    }),
  ),
  used_download_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Downloaded size, as bytes, since the last reset',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  last_login: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
  ),
  first_download: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'first download time as unix timestamp in milliseconds' }),
  ),
  first_upload: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'first upload time as unix timestamp in milliseconds' }),
  ),
  last_password_change: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last password change time as unix timestamp in milliseconds' }),
  ),
  filters: Schema.optionalKey(UserFiltersSchema),
  filesystem: Schema.optionalKey(FilesystemConfigSchema),
  additional_info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free form text field for external systems' }),
  ),
  groups: Schema.optionalKey(Schema.Array(GroupMappingSchema)),
  oidc_custom_fields: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
    }),
  ),
  role: Schema.optionalKey(Schema.String),
})

export type User = Schema.Schema.Type<typeof UserSchema>

export const AdminPreferencesSchema = Schema.Struct({
  hide_user_page_sections: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
    }),
  ),
  default_users_expiration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the default expiration for newly created users as number of days. 0 means no expiration',
    }),
  ),
})

export type AdminPreferences = Schema.Schema.Type<typeof AdminPreferencesSchema>

export const AdminFiltersSchema = Schema.Struct({
  allow_list: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
      jsonSchemaExamples: [['192.0.2.0/24', '2001:db8::/32']],
    }),
  ),
  allow_api_key_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'API key auth allows to impersonate this administrator with an API key',
    }),
  ),
  require_two_factor: Schema.optionalKey(Schema.Boolean),
  require_password_change: Schema.optionalKey(Schema.Boolean),
  totp_config: Schema.optionalKey(AdminTOTPConfigSchema),
  recovery_codes: Schema.optionalKey(Schema.Array(RecoveryCodeSchema)),
  preferences: Schema.optionalKey(AdminPreferencesSchema),
})

export type AdminFilters = Schema.Schema.Type<typeof AdminFiltersSchema>

export const AdminGroupMappingOptionsSchema = Schema.Struct({
  add_to_users_as: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
    }),
  ),
})

export type AdminGroupMappingOptions = Schema.Schema.Type<typeof AdminGroupMappingOptionsSchema>

export const AdminGroupMappingSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'group name' })),
  options: Schema.optionalKey(AdminGroupMappingOptionsSchema),
})

export type AdminGroupMapping = Schema.Schema.Type<typeof AdminGroupMappingSchema>

export const AdminSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  status: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ description: 'username is unique' })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'optional description, for example the admin full name',
    }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Admin password. For security reasons this field is omitted when you search/get admins',
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  permissions: Schema.optionalKey(Schema.Array(AdminPermissionsSchema)),
  filters: Schema.optionalKey(AdminFiltersSchema),
  additional_info: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free form text field' }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(AdminGroupMappingSchema).annotate({
      description:
        'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
      }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  last_login: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
  ),
  role: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
    }),
  ),
})

export type Admin = Schema.Schema.Type<typeof AdminSchema>

export const AdminProfileSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  description: Schema.optionalKey(Schema.String),
  allow_api_key_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
    }),
  ),
})

export type AdminProfile = Schema.Schema.Type<typeof AdminProfileSchema>

export const UserProfileSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  ),
  description: Schema.optionalKey(Schema.String),
  allow_api_key_auth: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
    }),
  ),
  public_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Public keys in OpenSSH format',
        jsonSchemaExamples: [
          'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
        ],
      }),
    ),
  ),
})

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const APIKeySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'unique key identifier' })),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'User friendly key name' })),
  key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
    }),
  ),
  scope: Schema.optionalKey(APIKeyScopeSchema),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  last_use_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'expiration time as unix timestamp in milliseconds' }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  user: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
    }),
  ),
  admin: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
    }),
  ),
})

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const QuotaUsageSchema = Schema.Struct({
  used_quota_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  used_quota_files: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
})

export type QuotaUsage = Schema.Schema.Type<typeof QuotaUsageSchema>

export const TransferQuotaUsageSchema = Schema.Struct({
  used_upload_data_transfer: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The value must be specified as bytes' }),
  ),
  used_download_data_transfer: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'The value must be specified as bytes' }),
  ),
})

export type TransferQuotaUsage = Schema.Schema.Type<typeof TransferQuotaUsageSchema>

export const TransferSchema = Schema.Struct({
  operation_type: Schema.optionalKey(
    Schema.Literals(['upload', 'download']).annotate({
      description: 'Operations:\n  * `upload`\n  * `download`\n',
    }),
  ),
  path: Schema.optionalKey(
    Schema.String.annotate({ description: 'file path for the upload/download' }),
  ),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'start time as unix timestamp in milliseconds' }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'bytes transferred' }),
  ),
})

export type Transfer = Schema.Schema.Type<typeof TransferSchema>

export const ConnectionStatusSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String.annotate({ description: 'connected username' })),
  connection_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'unique connection identifier' }),
  ),
  client_version: Schema.optionalKey(Schema.String.annotate({ description: 'client version' })),
  remote_address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Remote address for the connected client' }),
  ),
  connection_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'connection time as unix timestamp in milliseconds' }),
  ),
  command: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last SSH/FTP command or WebDAV method' }),
  ),
  last_activity: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last client activity as unix timestamp in milliseconds' }),
  ),
  protocol: Schema.optionalKey(Schema.Literals(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV'])),
  active_transfers: Schema.optionalKey(Schema.Array(TransferSchema)),
  node: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Node identifier, omitted for single node installations',
    }),
  ),
})

export type ConnectionStatus = Schema.Schema.Type<typeof ConnectionStatusSchema>

export const FolderRetentionSchema = Schema.Struct({
  path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
      jsonSchemaExamples: ['/'],
    }),
  ),
  retention: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
      jsonSchemaExamples: [24],
    }),
  ),
  delete_empty_dirs: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'if enabled, empty directories will be deleted' }),
  ),
})

export type FolderRetention = Schema.Schema.Type<typeof FolderRetentionSchema>

export const RetentionCheckSchema = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'username to which the retention check refers' }),
  ),
  folders: Schema.optionalKey(Schema.Array(FolderRetentionSchema)),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'check start time as unix timestamp in milliseconds' }),
  ),
})

export type RetentionCheck = Schema.Schema.Type<typeof RetentionCheckSchema>

export const QuotaScanSchema = Schema.Struct({
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'username to which the quota scan refers' }),
  ),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'scan start time as unix timestamp in milliseconds' }),
  ),
})

export type QuotaScan = Schema.Schema.Type<typeof QuotaScanSchema>

export const FolderQuotaScanSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'folder name to which the quota scan refers' }),
  ),
  start_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'scan start time as unix timestamp in milliseconds' }),
  ),
})

export type FolderQuotaScan = Schema.Schema.Type<typeof FolderQuotaScanSchema>

export const DefenderEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
    }),
  ),
  ban_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
    }),
  ),
})

export type DefenderEntry = Schema.Schema.Type<typeof DefenderEntrySchema>

export const SSHHostKeySchema = Schema.Struct({
  path: Schema.optionalKey(Schema.String),
  fingerprint: Schema.optionalKey(Schema.String),
  algorithms: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SSHHostKey = Schema.Schema.Type<typeof SSHHostKeySchema>

export const SSHBindingSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'TCP address the server listen on' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the port used for serving requests',
    }),
  ),
  apply_proxy_config: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'apply the proxy configuration, if any' }),
  ),
})

export type SSHBinding = Schema.Schema.Type<typeof SSHBindingSchema>

export const WebDAVBindingSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'TCP address the server listen on' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the port used for serving requests',
    }),
  ),
  enable_https: Schema.optionalKey(Schema.Boolean),
  min_tls_version: Schema.optionalKey(TLSVersionsSchema),
  client_auth_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '1 means that client certificate authentication is required in addition to HTTP basic authentication',
    }),
  ),
  tls_cipher_suites: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    }),
  ),
  prefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
    }),
  ),
  proxy_allowed: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of IP addresses and IP ranges allowed to set proxy headers',
    }),
  ),
})

export type WebDAVBinding = Schema.Schema.Type<typeof WebDAVBindingSchema>

export const PassiveIPOverrideSchema = Schema.Struct({
  networks: Schema.optionalKey(Schema.Array(Schema.String)),
  ip: Schema.optionalKey(Schema.String),
})

export type PassiveIPOverride = Schema.Schema.Type<typeof PassiveIPOverrideSchema>

export const FTPDBindingSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'TCP address the server listen on' }),
  ),
  port: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'the port used for serving requests',
    }),
  ),
  apply_proxy_config: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'apply the proxy configuration, if any' }),
  ),
  tls_mode: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
    }),
  ),
  min_tls_version: Schema.optionalKey(TLSVersionsSchema),
  force_passive_ip: Schema.optionalKey(
    Schema.String.annotate({ description: 'External IP address for passive connections' }),
  ),
  passive_ip_overrides: Schema.optionalKey(Schema.Array(PassiveIPOverrideSchema)),
  client_auth_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '1 means that client certificate authentication is required in addition to FTP authentication',
    }),
  ),
  tls_cipher_suites: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    }),
  ),
  passive_connections_security: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
    }),
  ),
  active_connections_security: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
    }),
  ),
  ignore_ascii_transfer_type: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
    }),
  ),
  debug: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If enabled any FTP command will be logged' }),
  ),
})

export type FTPDBinding = Schema.Schema.Type<typeof FTPDBindingSchema>

export const SSHServiceStatusSchema = Schema.Struct({
  is_active: Schema.optionalKey(Schema.Boolean),
  bindings: Schema.optionalKey(Schema.NullOr(Schema.Array(SSHBindingSchema))),
  host_keys: Schema.optionalKey(Schema.NullOr(Schema.Array(SSHHostKeySchema))),
  ssh_commands: Schema.optionalKey(Schema.Array(Schema.String)),
  authentications: Schema.optionalKey(Schema.Array(SSHAuthenticationsSchema)),
  public_key_algorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  macs: Schema.optionalKey(Schema.Array(Schema.String)),
  kex_algorithms: Schema.optionalKey(Schema.Array(Schema.String)),
  ciphers: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type SSHServiceStatus = Schema.Schema.Type<typeof SSHServiceStatusSchema>

export const FTPPassivePortRangeSchema = Schema.Struct({
  start: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  end: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type FTPPassivePortRange = Schema.Schema.Type<typeof FTPPassivePortRangeSchema>

export const FTPServiceStatusSchema = Schema.Struct({
  is_active: Schema.optionalKey(Schema.Boolean),
  bindings: Schema.optionalKey(Schema.NullOr(Schema.Array(FTPDBindingSchema))),
  passive_port_range: Schema.optionalKey(FTPPassivePortRangeSchema),
})

export type FTPServiceStatus = Schema.Schema.Type<typeof FTPServiceStatusSchema>

export const WebDAVServiceStatusSchema = Schema.Struct({
  is_active: Schema.optionalKey(Schema.Boolean),
  bindings: Schema.optionalKey(Schema.NullOr(Schema.Array(WebDAVBindingSchema))),
})

export type WebDAVServiceStatus = Schema.Schema.Type<typeof WebDAVServiceStatusSchema>

export const DataProviderStatusSchema = Schema.Struct({
  is_active: Schema.optionalKey(Schema.Boolean),
  driver: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
})

export type DataProviderStatus = Schema.Schema.Type<typeof DataProviderStatusSchema>

export const MFAStatusSchema = Schema.Struct({
  is_active: Schema.optionalKey(Schema.Boolean),
  totp_configs: Schema.optionalKey(Schema.Array(TOTPConfigSchema)),
})

export type MFAStatus = Schema.Schema.Type<typeof MFAStatusSchema>

export const ServicesStatusSchema = Schema.Struct({
  ssh: Schema.optionalKey(SSHServiceStatusSchema),
  ftp: Schema.optionalKey(FTPServiceStatusSchema),
  webdav: Schema.optionalKey(WebDAVServiceStatusSchema),
  data_provider: Schema.optionalKey(DataProviderStatusSchema),
  defender: Schema.optionalKey(Schema.Struct({ is_active: Schema.optionalKey(Schema.Boolean) })),
  mfa: Schema.optionalKey(MFAStatusSchema),
  allow_list: Schema.optionalKey(Schema.Struct({ is_active: Schema.optionalKey(Schema.Boolean) })),
  rate_limiters: Schema.optionalKey(
    Schema.Struct({
      is_active: Schema.optionalKey(Schema.Boolean),
      protocols: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['SSH'] })),
      ),
    }),
  ),
})

export type ServicesStatus = Schema.Schema.Type<typeof ServicesStatusSchema>

export const ShareSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'auto-generated unique share identifier' }),
  ),
  name: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  scope: Schema.optionalKey(ShareScopeSchema),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
      jsonSchemaExamples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']],
    }),
  ),
  username: Schema.optionalKey(Schema.String),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  last_use_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last use time as unix timestamp in milliseconds' }),
  ),
  expires_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
      }),
  ),
  password: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
    }),
  ),
  max_tokens: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'maximum allowed access tokens. 0 means no limit',
    }),
  ),
  used_tokens: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  allow_from: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
      jsonSchemaExamples: [['192.0.2.0/24', '2001:db8::/32']],
    }),
  ),
})

export type Share = Schema.Schema.Type<typeof ShareSchema>

export const GroupUserSettingsSchema = Schema.Struct({
  home_dir: Schema.optionalKey(Schema.String),
  max_sessions: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    }),
  ),
  quota_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  quota_files: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  permissions: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)])
      .check(
        Schema.makeFilter((input) => Object.keys(input).length >= 1),
        Schema.makeFilter((input) =>
          Object.values(input).every((value) =>
            Schema.is(
              Schema.toEncoded(Schema.Array(PermissionSchema).check(Schema.isMinLength(1))),
            )(value),
          ),
        ),
      )
      .annotate({
        description:
          'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
        jsonSchemaExamples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
      }),
  ),
  upload_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  upload_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum data transfer allowed for uploads as MB',
    }),
  ),
  download_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum data transfer allowed for downloads as MB',
    }),
  ),
  total_data_transfer: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum total data transfer as MB',
    }),
  ),
  expires_in: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Account expiration in number of days from creation. 0 means no expiration',
    }),
  ),
  filters: Schema.optionalKey(BaseUserFiltersSchema),
  filesystem: Schema.optionalKey(FilesystemConfigSchema),
})

export type GroupUserSettings = Schema.Schema.Type<typeof GroupUserSettingsSchema>

export const RoleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name is unique' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of usernames associated with this group',
    }),
  ),
  admins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of admins usernames associated with this group',
    }),
  ),
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const GroupSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'name is unique' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in milliseconds' }),
  ),
  user_settings: Schema.optionalKey(GroupUserSettingsSchema),
  virtual_folders: Schema.optionalKey(
    Schema.Array(VirtualFolderSchema).annotate({
      description: 'mapping between virtual SFTPGo paths and folders',
    }),
  ),
  users: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of usernames associated with this group',
    }),
  ),
  admins: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of admins usernames associated with this group',
    }),
  ),
})

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const KeyValueSchema = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type KeyValue = Schema.Schema.Type<typeof KeyValueSchema>

export const HTTPPartSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(
    Schema.Array(KeyValueSchema).annotate({
      description:
        'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
    }),
  ),
  filepath: Schema.optionalKey(
    Schema.String.annotate({ description: 'path to the file to be sent as an attachment' }),
  ),
  body: Schema.optionalKey(Schema.String),
})

export type HTTPPart = Schema.Schema.Type<typeof HTTPPartSchema>

export const EventActionHTTPConfigSchema = Schema.Struct({
  endpoint: Schema.optionalKey(
    Schema.String.annotate({
      description: 'HTTP endpoint',
      jsonSchemaExamples: ['https://example.com'],
    }),
  ),
  username: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(SecretSchema),
  headers: Schema.optionalKey(
    Schema.Array(KeyValueSchema).annotate({ description: 'headers to add' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(180),
    ).annotate({ description: 'Ignored for multipart requests with files as attachments' }),
  ),
  skip_tls_verify: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
    }),
  ),
  method: Schema.optionalKey(Schema.Literals(['GET', 'POST', 'PUT', 'DELETE'])),
  query_parameters: Schema.optionalKey(Schema.Array(KeyValueSchema)),
  body: Schema.optionalKey(Schema.String.annotate({ description: 'HTTP POST/PUT body' })),
  parts: Schema.optionalKey(
    Schema.Array(HTTPPartSchema).annotate({
      description:
        'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
    }),
  ),
})

export type EventActionHTTPConfig = Schema.Schema.Type<typeof EventActionHTTPConfigSchema>

export const EventActionCommandConfigSchema = Schema.Struct({
  cmd: Schema.optionalKey(
    Schema.String.annotate({ description: 'absolute path to the command to execute' }),
  ),
  args: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'command line arguments' }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(120),
    ),
  ),
  env_vars: Schema.optionalKey(Schema.Array(KeyValueSchema)),
})

export type EventActionCommandConfig = Schema.Schema.Type<typeof EventActionCommandConfigSchema>

export const EventActionEmailConfigSchema = Schema.Struct({
  recipients: Schema.optionalKey(Schema.Array(Schema.String)),
  bcc: Schema.optionalKey(Schema.Array(Schema.String)),
  subject: Schema.optionalKey(Schema.String),
  body: Schema.optionalKey(Schema.String),
  content_type: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'Content type:\n  * `0` text/plain\n  * `1` text/html\n',
    }),
  ),
  attachments: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of file paths to attach. The total size is limited to 10 MB',
    }),
  ),
})

export type EventActionEmailConfig = Schema.Schema.Type<typeof EventActionEmailConfigSchema>

export const EventActionDataRetentionConfigSchema = Schema.Struct({
  folders: Schema.optionalKey(Schema.Array(FolderRetentionSchema)),
})

export type EventActionDataRetentionConfig = Schema.Schema.Type<
  typeof EventActionDataRetentionConfigSchema
>

export const RenameConfigSchema = (() => {
  const M0 = KeyValueSchema
  const M1 = Schema.Struct({
    update_modtime: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type RenameConfig = Schema.Schema.Type<typeof RenameConfigSchema>

export const EventActionFsCompressSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Full path to the (zip) archive to create. The parent dir must exist',
    }),
  ),
  paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'paths to add the archive' }),
  ),
})

export type EventActionFsCompress = Schema.Schema.Type<typeof EventActionFsCompressSchema>

export const EventActionFilesystemConfigSchema = Schema.Struct({
  type: Schema.optionalKey(FilesystemActionTypesSchema),
  renames: Schema.optionalKey(Schema.Array(RenameConfigSchema)),
  mkdirs: Schema.optionalKey(Schema.Array(Schema.String)),
  deletes: Schema.optionalKey(Schema.Array(Schema.String)),
  exist: Schema.optionalKey(Schema.Array(Schema.String)),
  copy: Schema.optionalKey(Schema.Array(KeyValueSchema)),
  compress: Schema.optionalKey(EventActionFsCompressSchema),
})

export type EventActionFilesystemConfig = Schema.Schema.Type<
  typeof EventActionFilesystemConfigSchema
>

export const EventActionPasswordExpirationSchema = Schema.Struct({
  threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
    }),
  ),
})

export type EventActionPasswordExpiration = Schema.Schema.Type<
  typeof EventActionPasswordExpirationSchema
>

export const EventActionUserInactivitySchema = Schema.Struct({
  disable_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Inactivity threshold, in days, before disabling the account',
    }),
  ),
  delete_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Inactivity threshold, in days, before deleting the account',
    }),
  ),
})

export type EventActionUserInactivity = Schema.Schema.Type<typeof EventActionUserInactivitySchema>

export const EventActionIDPAccountCheckSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
    }),
  ),
  template_user: Schema.optionalKey(
    Schema.String.annotate({ description: 'SFTPGo user template in JSON format' }),
  ),
  template_admin: Schema.optionalKey(
    Schema.String.annotate({ description: 'SFTPGo admin template in JSON format' }),
  ),
})

export type EventActionIDPAccountCheck = Schema.Schema.Type<typeof EventActionIDPAccountCheckSchema>

export const BaseEventActionOptionsSchema = Schema.Struct({
  http_config: Schema.optionalKey(EventActionHTTPConfigSchema),
  cmd_config: Schema.optionalKey(EventActionCommandConfigSchema),
  email_config: Schema.optionalKey(EventActionEmailConfigSchema),
  retention_config: Schema.optionalKey(EventActionDataRetentionConfigSchema),
  fs_config: Schema.optionalKey(EventActionFilesystemConfigSchema),
  pwd_expiration_config: Schema.optionalKey(EventActionPasswordExpirationSchema),
  user_inactivity_config: Schema.optionalKey(EventActionUserInactivitySchema),
  idp_config: Schema.optionalKey(EventActionIDPAccountCheckSchema),
})

export type BaseEventActionOptions = Schema.Schema.Type<typeof BaseEventActionOptionsSchema>

export const BaseEventActionSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'unique name' })),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  type: Schema.optionalKey(EventActionTypesSchema),
  options: Schema.optionalKey(BaseEventActionOptionsSchema),
  rules: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'list of event rules names associated with this action',
    }),
  ),
})

export type BaseEventAction = Schema.Schema.Type<typeof BaseEventActionSchema>

export const EventActionOptionsSchema = Schema.Struct({
  is_failure_action: Schema.optionalKey(Schema.Boolean),
  stop_on_failure: Schema.optionalKey(Schema.Boolean),
  execute_sync: Schema.optionalKey(Schema.Boolean),
})

export type EventActionOptions = Schema.Schema.Type<typeof EventActionOptionsSchema>

export const EventActionSchema = (() => {
  const M0 = BaseEventActionSchema
  const M1 = Schema.Struct({
    order: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'execution order' }),
    ),
    relation_options: Schema.optionalKey(EventActionOptionsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventAction = Schema.Schema.Type<typeof EventActionSchema>

export const ScheduleSchema = Schema.Struct({
  hour: Schema.optionalKey(Schema.String),
  day_of_week: Schema.optionalKey(Schema.String),
  day_of_month: Schema.optionalKey(Schema.String),
  month: Schema.optionalKey(Schema.String),
})

export type Schedule = Schema.Schema.Type<typeof ScheduleSchema>

export const ConditionPatternSchema = Schema.Struct({
  pattern: Schema.optionalKey(Schema.String),
  inverse_match: Schema.optionalKey(Schema.Boolean),
})

export type ConditionPattern = Schema.Schema.Type<typeof ConditionPatternSchema>

export const ConditionOptionsSchema = Schema.Struct({
  names: Schema.optionalKey(Schema.Array(ConditionPatternSchema)),
  group_names: Schema.optionalKey(Schema.Array(ConditionPatternSchema)),
  role_names: Schema.optionalKey(Schema.Array(ConditionPatternSchema)),
  fs_paths: Schema.optionalKey(
    Schema.Array(ConditionPatternSchema).annotate({
      description:
        'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
    }),
  ),
  protocols: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV', 'HTTP', 'HTTPShare', 'OIDC']),
    ),
  ),
  provider_objects: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['user', 'group', 'admin', 'api_key', 'share', 'event_action', 'event_rule']),
    ),
  ),
  min_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  max_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  event_statuses: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([1, 2, 3]).annotate({
        description: 'Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n',
      }),
    ),
  ),
  concurrent_execution: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'allow concurrent execution from multiple nodes' }),
  ),
})

export type ConditionOptions = Schema.Schema.Type<typeof ConditionOptionsSchema>

export const EventConditionsSchema = Schema.Struct({
  fs_events: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'upload',
        'download',
        'delete',
        'rename',
        'mkdir',
        'rmdir',
        'copy',
        'ssh_cmd',
        'pre-upload',
        'pre-download',
        'pre-delete',
        'first-upload',
        'first-download',
      ]),
    ),
  ),
  provider_events: Schema.optionalKey(Schema.Array(Schema.Literals(['add', 'update', 'delete']))),
  schedules: Schema.optionalKey(Schema.Array(ScheduleSchema)),
  idp_login_event: Schema.optionalKey(
    Schema.Literals([0, 1, 2]).annotate({
      description:
        'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
    }),
  ),
  options: Schema.optionalKey(ConditionOptionsSchema),
})

export type EventConditions = Schema.Schema.Type<typeof EventConditionsSchema>

export const BaseEventRuleSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1))),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'unique name' })),
  status: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description: 'status:\n  * `0` disabled\n  * `1` enabled\n',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in millisecond' }),
  ),
  trigger: Schema.optionalKey(EventTriggerTypesSchema),
  conditions: Schema.optionalKey(EventConditionsSchema),
})

export type BaseEventRule = Schema.Schema.Type<typeof BaseEventRuleSchema>

export const EventRuleSchema = (() => {
  const M0 = BaseEventRuleSchema
  const M1 = Schema.Struct({ actions: Schema.optionalKey(Schema.Array(EventActionSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventRule = Schema.Schema.Type<typeof EventRuleSchema>

export const BackupDataSchema = Schema.Struct({
  users: Schema.optionalKey(Schema.Array(UserSchema)),
  folders: Schema.optionalKey(Schema.Array(BaseVirtualFolderSchema)),
  groups: Schema.optionalKey(Schema.Array(GroupSchema)),
  admins: Schema.optionalKey(Schema.Array(AdminSchema)),
  api_keys: Schema.optionalKey(Schema.Array(APIKeySchema)),
  shares: Schema.optionalKey(Schema.Array(ShareSchema)),
  event_actions: Schema.optionalKey(Schema.Array(EventActionSchema)),
  event_rules: Schema.optionalKey(Schema.Array(EventRuleSchema)),
  roles: Schema.optionalKey(Schema.Array(RoleSchema)),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type BackupData = Schema.Schema.Type<typeof BackupDataSchema>

export const PwdChangeSchema = Schema.Struct({
  current_password: Schema.optionalKey(Schema.String),
  new_password: Schema.optionalKey(Schema.String),
})

export type PwdChange = Schema.Schema.Type<typeof PwdChangeSchema>

export const DirEntrySchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
    }),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'file size, omitted for folders and non regular files' }),
  ),
  mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
    }),
  ),
  last_modified: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type DirEntry = Schema.Schema.Type<typeof DirEntrySchema>

export const FsEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'unix timestamp in nanoseconds' }),
  ),
  action: Schema.optionalKey(FsEventActionSchema),
  username: Schema.optionalKey(Schema.String),
  fs_path: Schema.optionalKey(Schema.String),
  fs_target_path: Schema.optionalKey(Schema.String),
  virtual_path: Schema.optionalKey(Schema.String),
  virtual_target_path: Schema.optionalKey(Schema.String),
  ssh_cmd: Schema.optionalKey(Schema.String),
  file_size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  elapsed: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'elapsed time as milliseconds' }),
  ),
  status: Schema.optionalKey(FsEventStatusSchema),
  protocol: Schema.optionalKey(EventProtocolsSchema),
  ip: Schema.optionalKey(Schema.String),
  session_id: Schema.optionalKey(Schema.String),
  fs_provider: Schema.optionalKey(FsProvidersSchema),
  bucket: Schema.optionalKey(Schema.String),
  endpoint: Schema.optionalKey(Schema.String),
  open_flags: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  instance_id: Schema.optionalKey(Schema.String),
})

export type FsEvent = Schema.Schema.Type<typeof FsEventSchema>

export const ProviderEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'unix timestamp in nanoseconds' }),
  ),
  action: Schema.optionalKey(ProviderEventActionSchema),
  username: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  object_type: Schema.optionalKey(ProviderEventObjectTypeSchema),
  object_name: Schema.optionalKey(Schema.String),
  object_data: Schema.optionalKey(
    Schema.String.annotate({
      description: 'base64 of the JSON serialized object with sensitive fields removed',
    }),
  ),
  role: Schema.optionalKey(Schema.String),
  instance_id: Schema.optionalKey(Schema.String),
})

export type ProviderEvent = Schema.Schema.Type<typeof ProviderEventSchema>

export const LogEventSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'unix timestamp in nanoseconds' }),
  ),
  event: Schema.optionalKey(LogEventTypeSchema),
  protocol: Schema.optionalKey(EventProtocolsSchema),
  username: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  instance_id: Schema.optionalKey(Schema.String),
})

export type LogEvent = Schema.Schema.Type<typeof LogEventSchema>

export const EventActionMinimalSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  order: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'execution order' }),
  ),
  relation_options: Schema.optionalKey(EventActionOptionsSchema),
})

export type EventActionMinimal = Schema.Schema.Type<typeof EventActionMinimalSchema>

export const EventRuleMinimalSchema = (() => {
  const M0 = BaseEventRuleSchema
  const M1 = Schema.Struct({ actions: Schema.optionalKey(Schema.Array(EventActionMinimalSchema)) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EventRuleMinimal = Schema.Schema.Type<typeof EventRuleMinimalSchema>

export const IPListEntrySchema = Schema.Struct({
  ipornet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
    }),
  ),
  description: Schema.optionalKey(Schema.String.annotate({ description: 'optional description' })),
  type: Schema.optionalKey(IPListTypeSchema),
  mode: Schema.optionalKey(IPListModeSchema),
  protocols: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'creation time as unix timestamp in milliseconds' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'last update time as unix timestamp in millisecond' }),
  ),
})

export type IPListEntry = Schema.Schema.Type<typeof IPListEntrySchema>

export const ApiResponseSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ description: 'message, can be empty' })),
  error: Schema.optionalKey(Schema.String.annotate({ description: 'error description if any' })),
})

export type ApiResponse = Schema.Schema.Type<typeof ApiResponseSchema>

export const VersionInfoSchema = Schema.Struct({
  version: Schema.optionalKey(Schema.String),
  build_date: Schema.optionalKey(Schema.String),
  commit_hash: Schema.optionalKey(Schema.String),
  features: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
    }),
  ),
})

export type VersionInfo = Schema.Schema.Type<typeof VersionInfoSchema>

export const TokenSchema = Schema.Struct({
  access_token: Schema.optionalKey(Schema.String),
  expires_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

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
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const NotFoundResponse = {
  description: 'Not Found',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const ConflictResponse = {
  description: 'Conflict',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const RequestEntityTooLargeResponse = {
  description: 'Request Entity Too Large, max allowed size exceeded',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const InternalServerErrorResponse = {
  description: 'Internal Server Error',
  content: { 'application/json': { schema: ApiResponseSchema } },
}
export const DefaultResponseResponse = {
  description: 'Unexpected Error',
  content: { 'application/json': { schema: ApiResponseSchema } },
}

export const getHealthzHandler = defineHandler({})

export const getSharesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      compress: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postSharesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      filenames: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.instanceOf(File)).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getSharesIdFilesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const getSharesIdDirsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(DirEntrySchema)),
})

export const postSharesIdFileNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, fileName: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sftpgo-mtime': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sftpgo-otp': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-sftpgo-otp': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getUserLogoutHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putUserChangepwdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PwdChangeSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(UserProfileSchema),
})

export const putUserProfileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserProfileSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUser2faRecoverycodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RecoveryCodeSchema)),
})

export const postUser2faRecoverycodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getUserTotpConfigsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TOTPConfigSchema)),
})

export const postUserTotpGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'name of the configuration to use to generate the secret',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(Schema.String),
      secret: Schema.optionalKey(Schema.String),
      qr_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'QR code png encoded as BASE64' }),
      ),
    }),
  ),
})

export const postUserTotpValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'name of the configuration to use to validate the passcode',
        }),
      ),
      passcode: Schema.optionalKey(Schema.String.annotate({ description: 'passcode to validate' })),
      secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret to use to validate the passcode' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUserTotpSaveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(UserTOTPConfigSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserSharesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ShareSchema)),
})

export const postUserSharesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ShareSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserSharesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ShareSchema),
})

export const putUserSharesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(ShareSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteUserSharesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUserFileActionsCopyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUserFileActionsMoveHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserDirsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(DirEntrySchema)),
})

export const postUserDirsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      mkdir_parents: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteUserDirsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const patchUserDirsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUserFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
})

export const postUserFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.optionalKey(Schema.String),
      mkdir_parents: Schema.optionalKey(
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
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      filenames: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.instanceOf(File)).check(Schema.isMinLength(1), Schema.isUnique()),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteUserFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const patchUserFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUserFilesUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      path: Schema.String,
      mkdir_parents: Schema.optionalKey(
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
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-sftpgo-mtime': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const patchUserFilesMetadataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      modification_time: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'File modification time as unix timestamp in milliseconds',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUserStreamzipHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Absolute file or folder path' })),
  ),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(VersionInfoSchema),
})

export const putAdminChangepwdHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PwdChangeSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getAdminProfileHandler = defineHandler({
  response: Schema.toStandardSchemaV1(AdminProfileSchema),
})

export const putAdminProfileHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminProfileSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getAdmin2faRecoverycodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RecoveryCodeSchema)),
})

export const postAdmin2faRecoverycodesHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getAdminTotpConfigsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TOTPConfigSchema)),
})

export const postAdminTotpGenerateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'name of the configuration to use to generate the secret',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(Schema.String),
      issuer: Schema.optionalKey(Schema.String),
      secret: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
      qr_code: Schema.optionalKey(
        Schema.String.annotate({ description: 'QR code png encoded as BASE64' }),
      ),
    }),
  ),
})

export const postAdminTotpValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      config_name: Schema.optionalKey(
        Schema.String.annotate({
          description: 'name of the configuration to use to validate the passcode',
        }),
      ),
      passcode: Schema.optionalKey(Schema.String.annotate({ description: 'passcode to validate' })),
      secret: Schema.optionalKey(
        Schema.String.annotate({ description: 'secret to use to validate the passcode' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postAdminTotpSaveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminTOTPConfigSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getConnectionsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(ConnectionStatusSchema)),
})

export const deleteConnectionsConnectionIDHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ connectionID: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getIplistsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(IPListEntrySchema)),
})

export const postIplistsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
    }),
  ),
  json: Schema.toStandardSchemaV1(IPListEntrySchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getIplistsTypeIpornetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
      ipornet: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(IPListEntrySchema),
})

export const putIplistsTypeIpornetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
      ipornet: Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(IPListEntrySchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteIplistsTypeIpornetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
        .annotate({
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
      ipornet: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getDefenderHostsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(DefenderEntrySchema)),
})

export const getDefenderHostsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(DefenderEntrySchema),
})

export const deleteDefenderHostsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getRetentionUsersChecksHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(RetentionCheckSchema)),
})

export const getQuotasUsersScansHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(QuotaScanSchema)),
})

export const postQuotasUsersUsernameScanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putQuotasUsersUsernameUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.optionalKey(
        Schema.Literals(['add', 'reset']).annotate({
          description:
            'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
          jsonSchemaExamples: ['reset'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotaUsageSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putQuotasUsersUsernameTransferUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.optionalKey(
        Schema.Literals(['add', 'reset']).annotate({
          description:
            'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
          jsonSchemaExamples: ['reset'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(TransferQuotaUsageSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getQuotasFoldersScansHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(FolderQuotaScanSchema)),
})

export const postQuotasFoldersNameScanHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putQuotasFoldersNameUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.optionalKey(
        Schema.Literals(['add', 'reset']).annotate({
          description:
            'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
          jsonSchemaExamples: ['reset'],
        }),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(QuotaUsageSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BaseVirtualFolderSchema)),
})

export const postFoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BaseVirtualFolderSchema),
  response: Schema.toStandardSchemaV1(BaseVirtualFolderSchema),
})

export const getFoldersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseVirtualFolderSchema),
})

export const putFoldersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(BaseVirtualFolderSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteFoldersNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(GroupSchema)),
})

export const postGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const getGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GroupSchema),
})

export const putGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(GroupSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteGroupsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RoleSchema)),
})

export const postRolesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const getRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(RoleSchema),
})

export const putRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(RoleSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteRolesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getEventactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BaseEventActionSchema)),
})

export const postEventactionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BaseEventActionSchema),
  response: Schema.toStandardSchemaV1(BaseEventActionSchema),
})

export const getEventactionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BaseEventActionSchema),
})

export const putEventactionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(BaseEventActionSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteEventactionsNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getEventrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventRuleSchema)),
})

export const postEventrulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(EventRuleMinimalSchema),
  response: Schema.toStandardSchemaV1(EventRuleSchema),
})

export const getEventrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EventRuleSchema),
})

export const putEventrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  json: Schema.toStandardSchemaV1(EventRuleMinimalSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteEventrulesNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postEventrulesRunNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getEventsFsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      end_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      actions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(FsEventActionSchema)),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      ssh_cmd: Schema.optionalKey(Schema.String),
      fs_provider: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3, 4, 5, 6])))
          .annotate({
            description:
              'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
          }),
      ),
      bucket: Schema.optionalKey(Schema.String),
      endpoint: Schema.optionalKey(Schema.String),
      protocols: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(EventProtocolsSchema)),
        ),
      ),
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
                .annotate({
                  description:
                    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
                }),
            ),
          ),
        ),
      ),
      instance_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      from_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      csv_export: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(FsEventSchema)),
})

export const getEventsProviderHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      end_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      actions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ProviderEventActionSchema)),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      object_name: Schema.optionalKey(Schema.String),
      object_types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ProviderEventObjectTypeSchema)),
        ),
      ),
      instance_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      from_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      csv_export: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      omit_object_data: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProviderEventSchema)),
})

export const getEventsLogsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      end_timestamp: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(0n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0n))),
      events: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3, 4, 5])))
                .annotate({
                  description:
                    'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
                }),
            ),
          ),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
      ip: Schema.optionalKey(Schema.String),
      protocols: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(EventProtocolsSchema)),
        ),
      ),
      instance_ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      from_id: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      csv_export: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['DESC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LogEventSchema)),
})

export const getApikeysHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(APIKeySchema)),
})

export const postApikeysHandler = defineHandler({
  json: Schema.toStandardSchemaV1(APIKeySchema),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      mesage: Schema.optionalKey(
        Schema.String.annotate({
          jsonSchemaExamples: [
            'API key created. This is the only time the API key is visible, please save it.',
          ],
        }),
      ),
      key: Schema.optionalKey(Schema.String.annotate({ description: 'generated API key' })),
    }),
  ),
})

export const getApikeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(APIKeySchema),
})

export const putApikeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(APIKeySchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteApikeysIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getAdminsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AdminSchema)),
})

export const postAdminsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AdminSchema),
  response: Schema.toStandardSchemaV1(AdminSchema),
})

export const getAdminsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(AdminSchema),
})

export const putAdminsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(AdminSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteAdminsUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putAdminsUsername2faDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postAdminsUsernameForgotPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postAdminsUsernameResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      order: Schema.optionalKey(
        Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(UserSchema)),
})

export const postUsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const getUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      confidential_data: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const putUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      disconnect: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const deleteUsersUsernameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const putUsersUsername2faDisableHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUsersUsernameForgotPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postUsersUsernameResetPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ username: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.optionalKey(Schema.String),
      password: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ServicesStatusSchema),
})

export const getDumpdataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'output-file': Schema.optionalKey(Schema.String),
      'output-data': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      indent: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1]))),
      ),
      scopes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(DumpDataScopesSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([ApiResponseSchema, BackupDataSchema])),
})

export const getLoaddataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'scan-quota': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2]))),
      ),
      mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2]))),
      ),
      'input-file': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})

export const postLoaddataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'scan-quota': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2]))),
      ),
      mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2]))),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(BackupDataSchema),
  response: Schema.toStandardSchemaV1(ApiResponseSchema),
})
