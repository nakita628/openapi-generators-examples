import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PermissionSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
  })

export type Permission = z.infer<typeof PermissionSchema>

export const AdminPermissionsSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
  })

export type AdminPermissions = z.infer<typeof AdminPermissionsSchema>

export const FsProvidersSchema = z
  .union([
    z.literal(0),
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
  ])
  .meta({
    description:
      'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
  })

export type FsProviders = z.infer<typeof FsProvidersSchema>

export const EventActionTypesSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
    z.literal(8),
    z.literal(9),
    z.literal(11),
    z.literal(12),
    z.literal(13),
    z.literal(14),
    z.literal(15),
  ])
  .meta({
    description:
      'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
  })

export type EventActionTypes = z.infer<typeof EventActionTypesSchema>

export const FilesystemActionTypesSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5), z.literal(6)])
  .meta({
    description:
      'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
  })

export type FilesystemActionTypes = z.infer<typeof FilesystemActionTypesSchema>

export const EventTriggerTypesSchema = z
  .union([
    z.literal(1),
    z.literal(2),
    z.literal(3),
    z.literal(4),
    z.literal(5),
    z.literal(6),
    z.literal(7),
  ])
  .meta({
    description:
      'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
  })

export type EventTriggerTypes = z.infer<typeof EventTriggerTypesSchema>

export const LoginMethodsSchema = z
  .enum([
    'publickey',
    'password',
    'password-over-SSH',
    'keyboard-interactive',
    'publickey+password',
    'publickey+keyboard-interactive',
    'TLSCertificate',
    'TLSCertificate+password',
  ])
  .meta({
    description:
      'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
  })

export type LoginMethods = z.infer<typeof LoginMethodsSchema>

export const SupportedProtocolsSchema = z
  .enum(['SSH', 'FTP', 'DAV', 'HTTP'])
  .meta({
    description:
      'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
  })

export type SupportedProtocols = z.infer<typeof SupportedProtocolsSchema>

export const MFAProtocolsSchema = z
  .enum(['SSH', 'FTP', 'HTTP'])
  .meta({
    description:
      'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
  })

export type MFAProtocols = z.infer<typeof MFAProtocolsSchema>

export const EventProtocolsSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
  })

export type EventProtocols = z.infer<typeof EventProtocolsSchema>

export const WebClientOptionsSchema = z
  .enum([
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
  ])
  .meta({
    description:
      'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
  })

export type WebClientOptions = z.infer<typeof WebClientOptionsSchema>

export const APIKeyScopeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({
    description:
      'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
  })

export type APIKeyScope = z.infer<typeof APIKeyScopeSchema>

export const ShareScopeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({ description: 'Options:\n  * `1` - read scope\n  * `2` - write scope\n' })

export type ShareScope = z.infer<typeof ShareScopeSchema>

export const TOTPHMacAlgoSchema = z
  .enum(['sha1', 'sha256', 'sha512'])
  .meta({ description: 'Supported HMAC algorithms for Time-based one time passwords' })

export type TOTPHMacAlgo = z.infer<typeof TOTPHMacAlgoSchema>

export const UserTypeSchema = z
  .enum(['', 'LDAPUser', 'OSUser'])
  .meta({
    description:
      'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
  })

export type UserType = z.infer<typeof UserTypeSchema>

export const DumpDataScopesSchema = z.enum([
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

export type DumpDataScopes = z.infer<typeof DumpDataScopesSchema>

export const LogEventTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)])
  .meta({
    description:
      'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
  })

export type LogEventType = z.infer<typeof LogEventTypeSchema>

export const FsEventStatusSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
  })

export type FsEventStatus = z.infer<typeof FsEventStatusSchema>

export const FsEventActionSchema = z.enum([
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

export type FsEventAction = z.infer<typeof FsEventActionSchema>

export const ProviderEventActionSchema = z.enum(['add', 'update', 'delete'])

export type ProviderEventAction = z.infer<typeof ProviderEventActionSchema>

export const ProviderEventObjectTypeSchema = z.enum([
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

export type ProviderEventObjectType = z.infer<typeof ProviderEventObjectTypeSchema>

export const SSHAuthenticationsSchema = z.enum([
  'publickey',
  'password',
  'keyboard-interactive',
  'publickey+password',
  'publickey+keyboard-interactive',
])

export type SSHAuthentications = z.infer<typeof SSHAuthenticationsSchema>

export const TLSVersionsSchema = z
  .union([z.literal(12), z.literal(13)])
  .meta({ description: 'TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n' })

export type TLSVersions = z.infer<typeof TLSVersionsSchema>

export const IPListTypeSchema = z
  .union([z.literal(1), z.literal(2), z.literal(3)])
  .meta({
    description:
      'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
  })

export type IPListType = z.infer<typeof IPListTypeSchema>

export const IPListModeSchema = z
  .union([z.literal(1), z.literal(2)])
  .meta({
    description:
      'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
  })

export type IPListMode = z.infer<typeof IPListModeSchema>

export const TOTPConfigSchema = z.object({
  name: z.string().exactOptional(),
  issuer: z.string().exactOptional(),
  algo: TOTPHMacAlgoSchema.exactOptional(),
})

export type TOTPConfig = z.infer<typeof TOTPConfigSchema>

export const SecretSchema = z
  .object({
    status: z
      .enum([
        'Plain',
        'AES-256-GCM',
        'Secretbox',
        'GCP',
        'AWS',
        'VaultTransit',
        'AzureKeyVault',
        'Redacted',
      ])
      .meta({
        description:
          'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
      })
      .exactOptional(),
    payload: z.string().exactOptional(),
    key: z.string().exactOptional(),
    additional_data: z.string().exactOptional(),
    mode: z.int().meta({ description: '1 means encrypted using a master key' }).exactOptional(),
  })
  .meta({
    description:
      'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
  })

export type Secret = z.infer<typeof SecretSchema>

export const RecoveryCodeSchema = z
  .object({ secret: SecretSchema.exactOptional(), used: z.boolean().exactOptional() })
  .meta({
    description:
      'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
  })

export type RecoveryCode = z.infer<typeof RecoveryCodeSchema>

export const BaseTOTPConfigSchema = z.object({
  enabled: z.boolean().exactOptional(),
  config_name: z
    .string()
    .meta({
      description:
        'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
    })
    .exactOptional(),
  secret: SecretSchema.exactOptional(),
})

export type BaseTOTPConfig = z.infer<typeof BaseTOTPConfigSchema>

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export type AdminTOTPConfig = z.infer<typeof AdminTOTPConfigSchema>

export const UserTOTPConfigSchema = z.intersection(
  BaseTOTPConfigSchema,
  z.object({
    protocols: z
      .array(MFAProtocolsSchema)
      .meta({
        description:
          'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
      })
      .exactOptional(),
  }),
)

export type UserTOTPConfig = z.infer<typeof UserTOTPConfigSchema>

export const PatternsFilterSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
    })
    .exactOptional(),
  allowed_patterns: z
    .array(z.string())
    .meta({
      description:
        'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
      examples: [['*.jpg', 'a*b?.png']],
    })
    .exactOptional(),
  denied_patterns: z
    .array(z.string())
    .meta({
      description: 'list of, case insensitive, denied shell like patterns',
      examples: [['*.zip']],
    })
    .exactOptional(),
  deny_policy: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
    })
    .exactOptional(),
})

export type PatternsFilter = z.infer<typeof PatternsFilterSchema>

export const HooksFilterSchema = z
  .object({
    external_auth_disabled: z
      .boolean()
      .meta({
        description: 'If true, the external auth hook, if defined, will not be executed',
        examples: [false],
      })
      .exactOptional(),
    pre_login_disabled: z
      .boolean()
      .meta({
        description: 'If true, the pre-login hook, if defined, will not be executed',
        examples: [false],
      })
      .exactOptional(),
    check_password_disabled: z
      .boolean()
      .meta({
        description: 'If true, the check password hook, if defined, will not be executed',
        examples: [false],
      })
      .exactOptional(),
  })
  .meta({ description: 'User specific hook overrides' })

export type HooksFilter = z.infer<typeof HooksFilterSchema>

export const BandwidthLimitSchema = z.object({
  sources: z
    .array(z.string())
    .meta({
      description:
        'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
    })
    .exactOptional(),
  upload_bandwidth: z
    .int32()
    .meta({ description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
  download_bandwidth: z
    .int32()
    .meta({ description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
})

export type BandwidthLimit = z.infer<typeof BandwidthLimitSchema>

export const TimePeriodSchema = z.object({
  day_of_week: z
    .union([
      z.literal(0),
      z.literal(1),
      z.literal(2),
      z.literal(3),
      z.literal(4),
      z.literal(5),
      z.literal(6),
    ])
    .meta({ description: 'Day of week, 0 Sunday, 6 Saturday' })
    .exactOptional(),
  from: z.string().meta({ description: 'Start time in HH:MM format' }).exactOptional(),
  to: z.string().meta({ description: 'End time in HH:MM format' }).exactOptional(),
})

export type TimePeriod = z.infer<typeof TimePeriodSchema>

export const BaseUserFiltersSchema = z
  .object({
    allowed_ip: z
      .array(z.string())
      .meta({
        description:
          'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
        examples: [['192.0.2.0/24', '2001:db8::/32']],
      })
      .exactOptional(),
    denied_ip: z
      .array(z.string())
      .meta({
        description:
          'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
        examples: [['172.16.0.0/16']],
      })
      .exactOptional(),
    denied_login_methods: z
      .array(LoginMethodsSchema)
      .meta({ description: 'if null or empty any available login method is allowed' })
      .exactOptional(),
    denied_protocols: z
      .array(SupportedProtocolsSchema)
      .meta({ description: 'if null or empty any available protocol is allowed' })
      .exactOptional(),
    file_patterns: z
      .array(PatternsFilterSchema)
      .meta({
        description:
          'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
      })
      .exactOptional(),
    max_upload_file_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
      })
      .exactOptional(),
    tls_username: z
      .string()
      .meta({
        description:
          'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
      })
      .exactOptional(),
    hooks: HooksFilterSchema.exactOptional(),
    disable_fs_checks: z
      .boolean()
      .meta({
        description:
          "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
        examples: [false],
      })
      .exactOptional(),
    web_client: z
      .array(WebClientOptionsSchema)
      .meta({ description: 'WebClient/user REST API related configuration options' })
      .exactOptional(),
    allow_api_key_auth: z
      .boolean()
      .meta({
        description: 'API key authentication allows to impersonate this user with an API key',
      })
      .exactOptional(),
    user_type: UserTypeSchema.exactOptional(),
    bandwidth_limits: z.array(BandwidthLimitSchema).exactOptional(),
    external_auth_cache_time: z
      .int()
      .meta({
        description:
          'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
      })
      .exactOptional(),
    start_directory: z
      .string()
      .meta({
        description:
          'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
      })
      .exactOptional(),
    two_factor_protocols: z
      .array(MFAProtocolsSchema)
      .meta({ description: 'Defines protocols that require two factor authentication' })
      .exactOptional(),
    ftp_security: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
      })
      .exactOptional(),
    is_anonymous: z
      .boolean()
      .meta({
        description:
          'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
      })
      .exactOptional(),
    default_shares_expiration: z
      .int()
      .meta({
        description:
          'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
      })
      .exactOptional(),
    max_shares_expiration: z
      .int()
      .meta({
        description:
          'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
      })
      .exactOptional(),
    password_expiration: z
      .int()
      .meta({
        description: 'The password expires after the defined number of days. 0 means no expiration',
      })
      .exactOptional(),
    password_strength: z
      .int()
      .meta({
        description:
          'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
      })
      .exactOptional(),
    access_time: z.array(TimePeriodSchema).exactOptional(),
  })
  .meta({ description: 'Additional user options' })

export type BaseUserFilters = z.infer<typeof BaseUserFiltersSchema>

export const UserFiltersSchema = z.intersection(
  BaseUserFiltersSchema,
  z.object({
    require_password_change: z
      .boolean()
      .meta({ description: 'User must change password from WebClient/REST API at next login' })
      .exactOptional(),
    totp_config: UserTOTPConfigSchema.exactOptional(),
    recovery_codes: z.array(RecoveryCodeSchema).exactOptional(),
    tls_certs: z.array(z.string()).exactOptional(),
    additional_emails: z.array(z.email()).exactOptional(),
  }),
)

export type UserFilters = z.infer<typeof UserFiltersSchema>

export const S3ConfigSchema = z
  .object({
    bucket: z.string().min(1).exactOptional(),
    region: z.string().min(1).exactOptional(),
    access_key: z.string().exactOptional(),
    access_secret: SecretSchema.exactOptional(),
    sse_customer_key: SecretSchema.meta({
      description:
        'Customer-provided key for S3 server-side encryption (SSE-C). This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Keep a safe backup: if this key is lost, objects encrypted with it cannot be decrypted, by SFTPGo or by AWS.',
    }).exactOptional(),
    role_arn: z.string().meta({ description: 'Optional IAM Role ARN to assume' }).exactOptional(),
    session_token: z
      .string()
      .meta({
        description:
          'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
      })
      .exactOptional(),
    endpoint: z.string().meta({ description: 'optional endpoint' }).exactOptional(),
    storage_class: z.string().exactOptional(),
    acl: z
      .string()
      .meta({
        description:
          'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
      })
      .exactOptional(),
    upload_part_size: z
      .int()
      .meta({
        description:
          'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
      })
      .exactOptional(),
    upload_concurrency: z
      .int()
      .meta({
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      })
      .exactOptional(),
    upload_part_max_time: z
      .int()
      .meta({
        description:
          'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
      })
      .exactOptional(),
    download_part_size: z
      .int()
      .meta({
        description:
          'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
      })
      .exactOptional(),
    download_concurrency: z
      .int()
      .meta({
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
      })
      .exactOptional(),
    download_part_max_time: z
      .int()
      .meta({
        description:
          'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
      })
      .exactOptional(),
    force_path_style: z
      .boolean()
      .meta({
        description:
          'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
      })
      .exactOptional(),
    key_prefix: z
      .string()
      .meta({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        examples: ['folder/subfolder/'],
      })
      .exactOptional(),
  })
  .meta({ description: 'S3 Compatible Object Storage configuration details' })

export type S3Config = z.infer<typeof S3ConfigSchema>

export const GCSConfigSchema = z
  .object({
    bucket: z.string().min(1).exactOptional(),
    credentials: SecretSchema.exactOptional(),
    automatic_credentials: z
      .union([z.literal(0), z.literal(1)])
      .meta({
        description:
          "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
      })
      .exactOptional(),
    storage_class: z.string().exactOptional(),
    acl: z
      .string()
      .meta({
        description:
          'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
      })
      .exactOptional(),
    key_prefix: z
      .string()
      .meta({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        examples: ['folder/subfolder/'],
      })
      .exactOptional(),
    upload_part_size: z
      .int()
      .meta({
        description:
          'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
      })
      .exactOptional(),
    upload_part_max_time: z
      .int()
      .meta({
        description:
          'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
  })

export type GCSConfig = z.infer<typeof GCSConfigSchema>

export const AzureBlobFsConfigSchema = z
  .object({
    container: z.string().exactOptional(),
    account_name: z
      .string()
      .meta({ description: 'Storage Account Name, leave blank to use SAS URL' })
      .exactOptional(),
    account_key: SecretSchema.exactOptional(),
    sas_url: SecretSchema.exactOptional(),
    endpoint: z
      .string()
      .meta({
        description:
          'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
      })
      .exactOptional(),
    upload_part_size: z
      .int()
      .meta({
        description:
          'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
      })
      .exactOptional(),
    upload_concurrency: z
      .int()
      .meta({
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      })
      .exactOptional(),
    download_part_size: z
      .int()
      .meta({
        description:
          'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
      })
      .exactOptional(),
    download_concurrency: z
      .int()
      .meta({
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
      })
      .exactOptional(),
    access_tier: z.enum(['', 'Archive', 'Hot', 'Cool']).exactOptional(),
    key_prefix: z
      .string()
      .meta({
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
        examples: ['folder/subfolder/'],
      })
      .exactOptional(),
    use_emulator: z.boolean().exactOptional(),
  })
  .meta({ description: 'Azure Blob Storage configuration details' })

export type AzureBlobFsConfig = z.infer<typeof AzureBlobFsConfigSchema>

export const OSFsConfigSchema = z.object({
  read_buffer_size: z
    .int()
    .min(0)
    .max(10)
    .meta({
      description:
        "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
    })
    .exactOptional(),
  write_buffer_size: z
    .int()
    .min(0)
    .max(10)
    .meta({
      description:
        "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
    })
    .exactOptional(),
})

export type OSFsConfig = z.infer<typeof OSFsConfigSchema>

export const CryptFsConfigSchema = z
  .object({
    passphrase: SecretSchema.meta({
      description:
        'Master passphrase used to derive the per-file encryption keys. This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value, since the confidentiality of the stored data depends on its strength. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Store it safely and back it up: if it is lost, the encrypted files are permanently unrecoverable.',
    }).exactOptional(),
    read_buffer_size: z
      .int()
      .min(0)
      .max(10)
      .meta({
        description:
          "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
      })
      .exactOptional(),
    write_buffer_size: z
      .int()
      .min(0)
      .max(10)
      .meta({
        description:
          "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Crypt filesystem configuration details' })

export type CryptFsConfig = z.infer<typeof CryptFsConfigSchema>

export const SFTPFsConfigSchema = z.object({
  endpoint: z.string().meta({ description: 'remote SFTP endpoint as host:port' }).exactOptional(),
  username: z
    .string()
    .meta({
      description:
        'you can specify a password or private key or both. In the latter case the private key will be tried first.',
    })
    .exactOptional(),
  password: SecretSchema.exactOptional(),
  private_key: SecretSchema.exactOptional(),
  key_passphrase: SecretSchema.exactOptional(),
  fingerprints: z
    .array(z.string())
    .meta({
      description:
        "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
    })
    .exactOptional(),
  disable_concurrent_reads: z
    .boolean()
    .meta({
      description:
        'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
    })
    .exactOptional(),
  buffer_size: z
    .int()
    .min(0)
    .max(16)
    .meta({
      description:
        'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
      examples: [2],
    })
    .exactOptional(),
  equality_check_mode: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
    })
    .exactOptional(),
})

export type SFTPFsConfig = z.infer<typeof SFTPFsConfigSchema>

export const HTTPFsConfigSchema = z.object({
  endpoint: z
    .string()
    .meta({
      description:
        'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
    })
    .exactOptional(),
  username: z.string().exactOptional(),
  password: SecretSchema.exactOptional(),
  api_key: SecretSchema.exactOptional(),
  skip_tls_verify: z.boolean().exactOptional(),
  equality_check_mode: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
    })
    .exactOptional(),
})

export type HTTPFsConfig = z.infer<typeof HTTPFsConfigSchema>

export const FilesystemConfigSchema = z
  .object({
    provider: FsProvidersSchema.exactOptional(),
    osconfig: OSFsConfigSchema.exactOptional(),
    s3config: S3ConfigSchema.exactOptional(),
    gcsconfig: GCSConfigSchema.exactOptional(),
    azblobconfig: AzureBlobFsConfigSchema.exactOptional(),
    cryptconfig: CryptFsConfigSchema.exactOptional(),
    sftpconfig: SFTPFsConfigSchema.exactOptional(),
    httpconfig: HTTPFsConfigSchema.exactOptional(),
  })
  .meta({ description: 'Storage filesystem details' })

export type FilesystemConfig = z.infer<typeof FilesystemConfigSchema>

export const BaseVirtualFolderSchema = z
  .object({
    id: z.int32().min(1).exactOptional(),
    name: z.string().meta({ description: 'unique name for this virtual folder' }).exactOptional(),
    mapped_path: z
      .string()
      .meta({ description: 'absolute filesystem path to use as virtual folder' })
      .exactOptional(),
    description: z.string().meta({ description: 'optional description' }).exactOptional(),
    used_quota_size: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    used_quota_files: z.int32().exactOptional(),
    last_quota_update: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
      .exactOptional(),
    users: z
      .array(z.string())
      .meta({ description: 'list of usernames associated with this virtual folder' })
      .exactOptional(),
    filesystem: FilesystemConfigSchema.exactOptional(),
  })
  .meta({
    description:
      'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
  })

export type BaseVirtualFolder = z.infer<typeof BaseVirtualFolderSchema>

export const VirtualFolderSchema = z
  .intersection(
    BaseVirtualFolderSchema,
    z.object({
      virtual_path: z.string(),
      quota_size: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      quota_files: z
        .int32()
        .meta({
          description:
            'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        })
        .exactOptional(),
      subpath: z
        .string()
        .max(191)
        .meta({
          description:
            'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
        })
        .exactOptional(),
    }),
  )
  .meta({
    description:
      'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
  })

export type VirtualFolder = z.infer<typeof VirtualFolderSchema>

export const GroupMappingSchema = z.object({
  name: z.string().meta({ description: 'group name' }).exactOptional(),
  type: z
    .union([z.literal(1), z.literal(2), z.literal(3)])
    .meta({
      description:
        'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
    })
    .exactOptional(),
})

export type GroupMapping = z.infer<typeof GroupMappingSchema>

export const UserSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  status: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
    })
    .exactOptional(),
  username: z.string().meta({ description: 'username is unique' }).exactOptional(),
  email: z.email().exactOptional(),
  description: z
    .string()
    .meta({ description: 'optional description, for example the user full name' })
    .exactOptional(),
  expiration_date: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
    })
    .exactOptional(),
  public_keys: z
    .array(
      z
        .string()
        .meta({
          examples: [
            'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
          ],
        }),
    )
    .meta({ description: 'Public keys in OpenSSH format.' })
    .exactOptional(),
  has_password: z
    .boolean()
    .meta({ description: 'Indicates whether the password is set' })
    .exactOptional(),
  home_dir: z
    .string()
    .meta({
      description:
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
    })
    .exactOptional(),
  virtual_folders: z
    .array(VirtualFolderSchema)
    .meta({ description: 'mapping between virtual SFTPGo paths and virtual folders' })
    .exactOptional(),
  uid: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
    })
    .exactOptional(),
  gid: z
    .int32()
    .min(0)
    .max(2147483647)
    .meta({
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
    })
    .exactOptional(),
  max_sessions: z
    .int32()
    .meta({
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    })
    .exactOptional(),
  quota_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    })
    .exactOptional(),
  quota_files: z
    .int32()
    .meta({
      description:
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    })
    .exactOptional(),
  permissions: z
    .looseObject({})
    .refine((val) => Object.keys(val).length >= 1)
    .refine((val) =>
      Object.values(val).every(
        (value) => z.array(PermissionSchema).min(1).safeParse(value).success,
      ),
    )
    .meta({
      description:
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
      examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
    })
    .exactOptional(),
  used_quota_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  used_quota_files: z.int32().exactOptional(),
  last_quota_update: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'Last quota update as unix timestamp in milliseconds' })
    .exactOptional(),
  upload_bandwidth: z
    .int()
    .meta({ description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
  download_bandwidth: z
    .int()
    .meta({ description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
  upload_data_transfer: z
    .int()
    .meta({ description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit' })
    .exactOptional(),
  download_data_transfer: z
    .int()
    .meta({ description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit' })
    .exactOptional(),
  total_data_transfer: z
    .int()
    .meta({
      description:
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
    })
    .exactOptional(),
  used_upload_data_transfer: z
    .int()
    .meta({ description: 'Uploaded size, as bytes, since the last reset' })
    .exactOptional(),
  used_download_data_transfer: z
    .int()
    .meta({ description: 'Downloaded size, as bytes, since the last reset' })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
    })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  last_login: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    })
    .exactOptional(),
  first_download: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'first download time as unix timestamp in milliseconds' })
    .exactOptional(),
  first_upload: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'first upload time as unix timestamp in milliseconds' })
    .exactOptional(),
  last_password_change: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last password change time as unix timestamp in milliseconds' })
    .exactOptional(),
  filters: UserFiltersSchema.exactOptional(),
  filesystem: FilesystemConfigSchema.exactOptional(),
  additional_info: z
    .string()
    .meta({ description: 'Free form text field for external systems' })
    .exactOptional(),
  groups: z.array(GroupMappingSchema).exactOptional(),
  oidc_custom_fields: z
    .looseObject({})
    .meta({
      description:
        'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
    })
    .exactOptional(),
  role: z.string().exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AdminPreferencesSchema = z.object({
  hide_user_page_sections: z
    .int()
    .meta({
      description:
        'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
    })
    .exactOptional(),
  default_users_expiration: z
    .int()
    .meta({
      description:
        'Defines the default expiration for newly created users as number of days. 0 means no expiration',
    })
    .exactOptional(),
})

export type AdminPreferences = z.infer<typeof AdminPreferencesSchema>

export const AdminFiltersSchema = z.object({
  allow_list: z
    .array(z.string())
    .meta({
      description:
        'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
      examples: [['192.0.2.0/24', '2001:db8::/32']],
    })
    .exactOptional(),
  allow_api_key_auth: z
    .boolean()
    .meta({ description: 'API key auth allows to impersonate this administrator with an API key' })
    .exactOptional(),
  require_two_factor: z.boolean().exactOptional(),
  require_password_change: z.boolean().exactOptional(),
  totp_config: AdminTOTPConfigSchema.exactOptional(),
  recovery_codes: z.array(RecoveryCodeSchema).exactOptional(),
  preferences: AdminPreferencesSchema.exactOptional(),
})

export type AdminFilters = z.infer<typeof AdminFiltersSchema>

export const AdminGroupMappingOptionsSchema = z.object({
  add_to_users_as: z
    .union([z.literal(0), z.literal(1), z.literal(2)])
    .meta({
      description:
        "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
    })
    .exactOptional(),
})

export type AdminGroupMappingOptions = z.infer<typeof AdminGroupMappingOptionsSchema>

export const AdminGroupMappingSchema = z.object({
  name: z.string().meta({ description: 'group name' }).exactOptional(),
  options: AdminGroupMappingOptionsSchema.exactOptional(),
})

export type AdminGroupMapping = z.infer<typeof AdminGroupMappingSchema>

export const AdminSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  status: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
    })
    .exactOptional(),
  username: z.string().meta({ description: 'username is unique' }).exactOptional(),
  description: z
    .string()
    .meta({ description: 'optional description, for example the admin full name' })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'Admin password. For security reasons this field is omitted when you search/get admins',
    })
    .exactOptional(),
  email: z.email().exactOptional(),
  permissions: z.array(AdminPermissionsSchema).exactOptional(),
  filters: AdminFiltersSchema.exactOptional(),
  additional_info: z.string().meta({ description: 'Free form text field' }).exactOptional(),
  groups: z
    .array(AdminGroupMappingSchema)
    .meta({
      description:
        'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
    })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
    })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  last_login: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    })
    .exactOptional(),
  role: z
    .string()
    .meta({
      description:
        'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
    })
    .exactOptional(),
})

export type Admin = z.infer<typeof AdminSchema>

export const AdminProfileSchema = z.object({
  email: z.email().exactOptional(),
  description: z.string().exactOptional(),
  allow_api_key_auth: z
    .boolean()
    .meta({
      description:
        'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
    })
    .exactOptional(),
})

export type AdminProfile = z.infer<typeof AdminProfileSchema>

export const UserProfileSchema = z.object({
  email: z.email().exactOptional(),
  description: z.string().exactOptional(),
  allow_api_key_auth: z
    .boolean()
    .meta({
      description:
        'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
    })
    .exactOptional(),
  public_keys: z
    .array(
      z
        .string()
        .meta({
          description: 'Public keys in OpenSSH format',
          examples: [
            'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
          ],
        }),
    )
    .exactOptional(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

export const APIKeySchema = z.object({
  id: z.string().meta({ description: 'unique key identifier' }).exactOptional(),
  name: z.string().meta({ description: 'User friendly key name' }).exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
    })
    .exactOptional(),
  scope: APIKeyScopeSchema.exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  last_use_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    })
    .exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'expiration time as unix timestamp in milliseconds' })
    .exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  user: z
    .string()
    .meta({
      description:
        'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
    })
    .exactOptional(),
  admin: z
    .string()
    .meta({
      description:
        'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
    })
    .exactOptional(),
})

export type APIKey = z.infer<typeof APIKeySchema>

export const QuotaUsageSchema = z.object({
  used_quota_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  used_quota_files: z.int32().exactOptional(),
})

export type QuotaUsage = z.infer<typeof QuotaUsageSchema>

export const TransferQuotaUsageSchema = z.object({
  used_upload_data_transfer: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value must be specified as bytes' })
    .exactOptional(),
  used_download_data_transfer: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'The value must be specified as bytes' })
    .exactOptional(),
})

export type TransferQuotaUsage = z.infer<typeof TransferQuotaUsageSchema>

export const TransferSchema = z.object({
  operation_type: z
    .enum(['upload', 'download'])
    .meta({ description: 'Operations:\n  * `upload`\n  * `download`\n' })
    .exactOptional(),
  path: z.string().meta({ description: 'file path for the upload/download' }).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'start time as unix timestamp in milliseconds' })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'bytes transferred' })
    .exactOptional(),
})

export type Transfer = z.infer<typeof TransferSchema>

export const ConnectionStatusSchema = z.object({
  username: z.string().meta({ description: 'connected username' }).exactOptional(),
  connection_id: z.string().meta({ description: 'unique connection identifier' }).exactOptional(),
  client_version: z.string().meta({ description: 'client version' }).exactOptional(),
  remote_address: z
    .string()
    .meta({ description: 'Remote address for the connected client' })
    .exactOptional(),
  connection_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'connection time as unix timestamp in milliseconds' })
    .exactOptional(),
  command: z
    .string()
    .meta({ description: 'Last SSH/FTP command or WebDAV method' })
    .exactOptional(),
  last_activity: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last client activity as unix timestamp in milliseconds' })
    .exactOptional(),
  protocol: z.enum(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV']).exactOptional(),
  active_transfers: z.array(TransferSchema).exactOptional(),
  node: z
    .string()
    .meta({ description: 'Node identifier, omitted for single node installations' })
    .exactOptional(),
})

export type ConnectionStatus = z.infer<typeof ConnectionStatusSchema>

export const FolderRetentionSchema = z.object({
  path: z
    .string()
    .meta({
      description:
        'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
      examples: ['/'],
    })
    .exactOptional(),
  retention: z
    .int()
    .meta({
      description:
        'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
      examples: [24],
    })
    .exactOptional(),
  delete_empty_dirs: z
    .boolean()
    .meta({ description: 'if enabled, empty directories will be deleted' })
    .exactOptional(),
})

export type FolderRetention = z.infer<typeof FolderRetentionSchema>

export const RetentionCheckSchema = z.object({
  username: z
    .string()
    .meta({ description: 'username to which the retention check refers' })
    .exactOptional(),
  folders: z.array(FolderRetentionSchema).exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'check start time as unix timestamp in milliseconds' })
    .exactOptional(),
})

export type RetentionCheck = z.infer<typeof RetentionCheckSchema>

export const QuotaScanSchema = z.object({
  username: z
    .string()
    .meta({ description: 'username to which the quota scan refers' })
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'scan start time as unix timestamp in milliseconds' })
    .exactOptional(),
})

export type QuotaScan = z.infer<typeof QuotaScanSchema>

export const FolderQuotaScanSchema = z.object({
  name: z
    .string()
    .meta({ description: 'folder name to which the quota scan refers' })
    .exactOptional(),
  start_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'scan start time as unix timestamp in milliseconds' })
    .exactOptional(),
})

export type FolderQuotaScan = z.infer<typeof FolderQuotaScanSchema>

export const DefenderEntrySchema = z.object({
  id: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  score: z
    .int()
    .meta({
      description:
        'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
    })
    .exactOptional(),
  ban_time: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
    })
    .exactOptional(),
})

export type DefenderEntry = z.infer<typeof DefenderEntrySchema>

export const SSHHostKeySchema = z.object({
  path: z.string().exactOptional(),
  fingerprint: z.string().exactOptional(),
  algorithms: z.array(z.string()).exactOptional(),
})

export type SSHHostKey = z.infer<typeof SSHHostKeySchema>

export const SSHBindingSchema = z.object({
  address: z.string().meta({ description: 'TCP address the server listen on' }).exactOptional(),
  port: z.int().meta({ description: 'the port used for serving requests' }).exactOptional(),
  apply_proxy_config: z
    .boolean()
    .meta({ description: 'apply the proxy configuration, if any' })
    .exactOptional(),
})

export type SSHBinding = z.infer<typeof SSHBindingSchema>

export const WebDAVBindingSchema = z.object({
  address: z.string().meta({ description: 'TCP address the server listen on' }).exactOptional(),
  port: z.int().meta({ description: 'the port used for serving requests' }).exactOptional(),
  enable_https: z.boolean().exactOptional(),
  min_tls_version: TLSVersionsSchema.exactOptional(),
  client_auth_type: z
    .int()
    .meta({
      description:
        '1 means that client certificate authentication is required in addition to HTTP basic authentication',
    })
    .exactOptional(),
  tls_cipher_suites: z
    .array(z.string())
    .meta({
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    })
    .exactOptional(),
  prefix: z
    .string()
    .meta({
      description:
        'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
    })
    .exactOptional(),
  proxy_allowed: z
    .array(z.string())
    .meta({ description: 'List of IP addresses and IP ranges allowed to set proxy headers' })
    .exactOptional(),
})

export type WebDAVBinding = z.infer<typeof WebDAVBindingSchema>

export const PassiveIPOverrideSchema = z.object({
  networks: z.array(z.string()).exactOptional(),
  ip: z.string().exactOptional(),
})

export type PassiveIPOverride = z.infer<typeof PassiveIPOverrideSchema>

export const FTPDBindingSchema = z.object({
  address: z.string().meta({ description: 'TCP address the server listen on' }).exactOptional(),
  port: z.int().meta({ description: 'the port used for serving requests' }).exactOptional(),
  apply_proxy_config: z
    .boolean()
    .meta({ description: 'apply the proxy configuration, if any' })
    .exactOptional(),
  tls_mode: z
    .union([z.literal(0), z.literal(1), z.literal(2)])
    .meta({
      description:
        'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
    })
    .exactOptional(),
  min_tls_version: TLSVersionsSchema.exactOptional(),
  force_passive_ip: z
    .string()
    .meta({ description: 'External IP address for passive connections' })
    .exactOptional(),
  passive_ip_overrides: z.array(PassiveIPOverrideSchema).exactOptional(),
  client_auth_type: z
    .int()
    .meta({
      description:
        '1 means that client certificate authentication is required in addition to FTP authentication',
    })
    .exactOptional(),
  tls_cipher_suites: z
    .array(z.string())
    .meta({
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    })
    .exactOptional(),
  passive_connections_security: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
    })
    .exactOptional(),
  active_connections_security: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
    })
    .exactOptional(),
  ignore_ascii_transfer_type: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
    })
    .exactOptional(),
  debug: z
    .boolean()
    .meta({ description: 'If enabled any FTP command will be logged' })
    .exactOptional(),
})

export type FTPDBinding = z.infer<typeof FTPDBindingSchema>

export const SSHServiceStatusSchema = z.object({
  is_active: z.boolean().exactOptional(),
  bindings: z.array(SSHBindingSchema).nullable().exactOptional(),
  host_keys: z.array(SSHHostKeySchema).nullable().exactOptional(),
  ssh_commands: z.array(z.string()).exactOptional(),
  authentications: z.array(SSHAuthenticationsSchema).exactOptional(),
  public_key_algorithms: z.array(z.string()).exactOptional(),
  macs: z.array(z.string()).exactOptional(),
  kex_algorithms: z.array(z.string()).exactOptional(),
  ciphers: z.array(z.string()).exactOptional(),
})

export type SSHServiceStatus = z.infer<typeof SSHServiceStatusSchema>

export const FTPPassivePortRangeSchema = z.object({
  start: z.int().exactOptional(),
  end: z.int().exactOptional(),
})

export type FTPPassivePortRange = z.infer<typeof FTPPassivePortRangeSchema>

export const FTPServiceStatusSchema = z.object({
  is_active: z.boolean().exactOptional(),
  bindings: z.array(FTPDBindingSchema).nullable().exactOptional(),
  passive_port_range: FTPPassivePortRangeSchema.exactOptional(),
})

export type FTPServiceStatus = z.infer<typeof FTPServiceStatusSchema>

export const WebDAVServiceStatusSchema = z.object({
  is_active: z.boolean().exactOptional(),
  bindings: z.array(WebDAVBindingSchema).nullable().exactOptional(),
})

export type WebDAVServiceStatus = z.infer<typeof WebDAVServiceStatusSchema>

export const DataProviderStatusSchema = z.object({
  is_active: z.boolean().exactOptional(),
  driver: z.string().exactOptional(),
  error: z.string().exactOptional(),
})

export type DataProviderStatus = z.infer<typeof DataProviderStatusSchema>

export const MFAStatusSchema = z.object({
  is_active: z.boolean().exactOptional(),
  totp_configs: z.array(TOTPConfigSchema).exactOptional(),
})

export type MFAStatus = z.infer<typeof MFAStatusSchema>

export const ServicesStatusSchema = z.object({
  ssh: SSHServiceStatusSchema.exactOptional(),
  ftp: FTPServiceStatusSchema.exactOptional(),
  webdav: WebDAVServiceStatusSchema.exactOptional(),
  data_provider: DataProviderStatusSchema.exactOptional(),
  defender: z.object({ is_active: z.boolean().exactOptional() }).exactOptional(),
  mfa: MFAStatusSchema.exactOptional(),
  allow_list: z.object({ is_active: z.boolean().exactOptional() }).exactOptional(),
  rate_limiters: z
    .object({
      is_active: z.boolean().exactOptional(),
      protocols: z.array(z.string().meta({ examples: ['SSH'] })).exactOptional(),
    })
    .exactOptional(),
})

export type ServicesStatus = z.infer<typeof ServicesStatusSchema>

export const ShareSchema = z.object({
  id: z.string().meta({ description: 'auto-generated unique share identifier' }).exactOptional(),
  name: z.string().exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  scope: ShareScopeSchema.exactOptional(),
  paths: z
    .array(z.string())
    .meta({
      description:
        'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
      examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']],
    })
    .exactOptional(),
  username: z.string().exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  last_use_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last use time as unix timestamp in milliseconds' })
    .exactOptional(),
  expires_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
    })
    .exactOptional(),
  password: z
    .string()
    .meta({
      description:
        'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
    })
    .exactOptional(),
  max_tokens: z
    .int()
    .meta({ description: 'maximum allowed access tokens. 0 means no limit' })
    .exactOptional(),
  used_tokens: z.int().exactOptional(),
  allow_from: z
    .array(z.string())
    .meta({
      description:
        'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
      examples: [['192.0.2.0/24', '2001:db8::/32']],
    })
    .exactOptional(),
})

export type Share = z.infer<typeof ShareSchema>

export const GroupUserSettingsSchema = z.object({
  home_dir: z.string().exactOptional(),
  max_sessions: z
    .int32()
    .meta({
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    })
    .exactOptional(),
  quota_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  quota_files: z.int32().exactOptional(),
  permissions: z
    .looseObject({})
    .refine((val) => Object.keys(val).length >= 1)
    .refine((val) =>
      Object.values(val).every(
        (value) => z.array(PermissionSchema).min(1).safeParse(value).success,
      ),
    )
    .meta({
      description:
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
      examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }],
    })
    .exactOptional(),
  upload_bandwidth: z
    .int()
    .meta({ description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
  download_bandwidth: z
    .int()
    .meta({ description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited' })
    .exactOptional(),
  upload_data_transfer: z
    .int()
    .meta({ description: 'Maximum data transfer allowed for uploads as MB' })
    .exactOptional(),
  download_data_transfer: z
    .int()
    .meta({ description: 'Maximum data transfer allowed for downloads as MB' })
    .exactOptional(),
  total_data_transfer: z
    .int()
    .meta({ description: 'Maximum total data transfer as MB' })
    .exactOptional(),
  expires_in: z
    .int()
    .meta({
      description: 'Account expiration in number of days from creation. 0 means no expiration',
    })
    .exactOptional(),
  filters: BaseUserFiltersSchema.exactOptional(),
  filesystem: FilesystemConfigSchema.exactOptional(),
})

export type GroupUserSettings = z.infer<typeof GroupUserSettingsSchema>

export const RoleSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  name: z.string().meta({ description: 'name is unique' }).exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  users: z
    .array(z.string())
    .meta({ description: 'list of usernames associated with this group' })
    .exactOptional(),
  admins: z
    .array(z.string())
    .meta({ description: 'list of admins usernames associated with this group' })
    .exactOptional(),
})

export type Role = z.infer<typeof RoleSchema>

export const GroupSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  name: z.string().meta({ description: 'name is unique' }).exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in milliseconds' })
    .exactOptional(),
  user_settings: GroupUserSettingsSchema.exactOptional(),
  virtual_folders: z
    .array(VirtualFolderSchema)
    .meta({ description: 'mapping between virtual SFTPGo paths and folders' })
    .exactOptional(),
  users: z
    .array(z.string())
    .meta({ description: 'list of usernames associated with this group' })
    .exactOptional(),
  admins: z
    .array(z.string())
    .meta({ description: 'list of admins usernames associated with this group' })
    .exactOptional(),
})

export type Group = z.infer<typeof GroupSchema>

export const KeyValueSchema = z.object({
  key: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type KeyValue = z.infer<typeof KeyValueSchema>

export const HTTPPartSchema = z.object({
  name: z.string().exactOptional(),
  headers: z
    .array(KeyValueSchema)
    .meta({
      description:
        'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
    })
    .exactOptional(),
  filepath: z
    .string()
    .meta({ description: 'path to the file to be sent as an attachment' })
    .exactOptional(),
  body: z.string().exactOptional(),
})

export type HTTPPart = z.infer<typeof HTTPPartSchema>

export const EventActionHTTPConfigSchema = z.object({
  endpoint: z
    .string()
    .meta({ description: 'HTTP endpoint', examples: ['https://example.com'] })
    .exactOptional(),
  username: z.string().exactOptional(),
  password: SecretSchema.exactOptional(),
  headers: z.array(KeyValueSchema).meta({ description: 'headers to add' }).exactOptional(),
  timeout: z
    .int()
    .min(1)
    .max(180)
    .meta({ description: 'Ignored for multipart requests with files as attachments' })
    .exactOptional(),
  skip_tls_verify: z
    .boolean()
    .meta({
      description:
        'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
    })
    .exactOptional(),
  method: z.enum(['GET', 'POST', 'PUT', 'DELETE']).exactOptional(),
  query_parameters: z.array(KeyValueSchema).exactOptional(),
  body: z.string().meta({ description: 'HTTP POST/PUT body' }).exactOptional(),
  parts: z
    .array(HTTPPartSchema)
    .meta({
      description:
        'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
    })
    .exactOptional(),
})

export type EventActionHTTPConfig = z.infer<typeof EventActionHTTPConfigSchema>

export const EventActionCommandConfigSchema = z.object({
  cmd: z.string().meta({ description: 'absolute path to the command to execute' }).exactOptional(),
  args: z.array(z.string()).meta({ description: 'command line arguments' }).exactOptional(),
  timeout: z.int().min(1).max(120).exactOptional(),
  env_vars: z.array(KeyValueSchema).exactOptional(),
})

export type EventActionCommandConfig = z.infer<typeof EventActionCommandConfigSchema>

export const EventActionEmailConfigSchema = z.object({
  recipients: z.array(z.string()).exactOptional(),
  bcc: z.array(z.string()).exactOptional(),
  subject: z.string().exactOptional(),
  body: z.string().exactOptional(),
  content_type: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'Content type:\n  * `0` text/plain\n  * `1` text/html\n' })
    .exactOptional(),
  attachments: z
    .array(z.string())
    .meta({ description: 'list of file paths to attach. The total size is limited to 10 MB' })
    .exactOptional(),
})

export type EventActionEmailConfig = z.infer<typeof EventActionEmailConfigSchema>

export const EventActionDataRetentionConfigSchema = z.object({
  folders: z.array(FolderRetentionSchema).exactOptional(),
})

export type EventActionDataRetentionConfig = z.infer<typeof EventActionDataRetentionConfigSchema>

export const RenameConfigSchema = z.intersection(
  KeyValueSchema,
  z.object({
    update_modtime: z
      .boolean()
      .meta({
        description:
          'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
      })
      .exactOptional(),
  }),
)

export type RenameConfig = z.infer<typeof RenameConfigSchema>

export const EventActionFsCompressSchema = z.object({
  name: z
    .string()
    .meta({ description: 'Full path to the (zip) archive to create. The parent dir must exist' })
    .exactOptional(),
  paths: z.array(z.string()).meta({ description: 'paths to add the archive' }).exactOptional(),
})

export type EventActionFsCompress = z.infer<typeof EventActionFsCompressSchema>

export const EventActionFilesystemConfigSchema = z.object({
  type: FilesystemActionTypesSchema.exactOptional(),
  renames: z.array(RenameConfigSchema).exactOptional(),
  mkdirs: z.array(z.string()).exactOptional(),
  deletes: z.array(z.string()).exactOptional(),
  exist: z.array(z.string()).exactOptional(),
  copy: z.array(KeyValueSchema).exactOptional(),
  compress: EventActionFsCompressSchema.exactOptional(),
})

export type EventActionFilesystemConfig = z.infer<typeof EventActionFilesystemConfigSchema>

export const EventActionPasswordExpirationSchema = z.object({
  threshold: z
    .int()
    .meta({
      description:
        'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
    })
    .exactOptional(),
})

export type EventActionPasswordExpiration = z.infer<typeof EventActionPasswordExpirationSchema>

export const EventActionUserInactivitySchema = z.object({
  disable_threshold: z
    .int()
    .meta({ description: 'Inactivity threshold, in days, before disabling the account' })
    .exactOptional(),
  delete_threshold: z
    .int()
    .meta({ description: 'Inactivity threshold, in days, before deleting the account' })
    .exactOptional(),
})

export type EventActionUserInactivity = z.infer<typeof EventActionUserInactivitySchema>

export const EventActionIDPAccountCheckSchema = z.object({
  mode: z
    .union([z.literal(0), z.literal(1)])
    .meta({
      description:
        "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
    })
    .exactOptional(),
  template_user: z
    .string()
    .meta({ description: 'SFTPGo user template in JSON format' })
    .exactOptional(),
  template_admin: z
    .string()
    .meta({ description: 'SFTPGo admin template in JSON format' })
    .exactOptional(),
})

export type EventActionIDPAccountCheck = z.infer<typeof EventActionIDPAccountCheckSchema>

export const BaseEventActionOptionsSchema = z.object({
  http_config: EventActionHTTPConfigSchema.exactOptional(),
  cmd_config: EventActionCommandConfigSchema.exactOptional(),
  email_config: EventActionEmailConfigSchema.exactOptional(),
  retention_config: EventActionDataRetentionConfigSchema.exactOptional(),
  fs_config: EventActionFilesystemConfigSchema.exactOptional(),
  pwd_expiration_config: EventActionPasswordExpirationSchema.exactOptional(),
  user_inactivity_config: EventActionUserInactivitySchema.exactOptional(),
  idp_config: EventActionIDPAccountCheckSchema.exactOptional(),
})

export type BaseEventActionOptions = z.infer<typeof BaseEventActionOptionsSchema>

export const BaseEventActionSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  name: z.string().meta({ description: 'unique name' }).exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  type: EventActionTypesSchema.exactOptional(),
  options: BaseEventActionOptionsSchema.exactOptional(),
  rules: z
    .array(z.string())
    .meta({ description: 'list of event rules names associated with this action' })
    .exactOptional(),
})

export type BaseEventAction = z.infer<typeof BaseEventActionSchema>

export const EventActionOptionsSchema = z.object({
  is_failure_action: z.boolean().exactOptional(),
  stop_on_failure: z.boolean().exactOptional(),
  execute_sync: z.boolean().exactOptional(),
})

export type EventActionOptions = z.infer<typeof EventActionOptionsSchema>

export const EventActionSchema = z.intersection(
  BaseEventActionSchema,
  z.object({
    order: z.int().meta({ description: 'execution order' }).exactOptional(),
    relation_options: EventActionOptionsSchema.exactOptional(),
  }),
)

export type EventAction = z.infer<typeof EventActionSchema>

export const ScheduleSchema = z.object({
  hour: z.string().exactOptional(),
  day_of_week: z.string().exactOptional(),
  day_of_month: z.string().exactOptional(),
  month: z.string().exactOptional(),
})

export type Schedule = z.infer<typeof ScheduleSchema>

export const ConditionPatternSchema = z.object({
  pattern: z.string().exactOptional(),
  inverse_match: z.boolean().exactOptional(),
})

export type ConditionPattern = z.infer<typeof ConditionPatternSchema>

export const ConditionOptionsSchema = z.object({
  names: z.array(ConditionPatternSchema).exactOptional(),
  group_names: z.array(ConditionPatternSchema).exactOptional(),
  role_names: z.array(ConditionPatternSchema).exactOptional(),
  fs_paths: z
    .array(ConditionPatternSchema)
    .meta({
      description:
        'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
    })
    .exactOptional(),
  protocols: z
    .array(z.enum(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV', 'HTTP', 'HTTPShare', 'OIDC']))
    .exactOptional(),
  provider_objects: z
    .array(z.enum(['user', 'group', 'admin', 'api_key', 'share', 'event_action', 'event_rule']))
    .exactOptional(),
  min_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  max_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  event_statuses: z
    .array(
      z
        .union([z.literal(1), z.literal(2), z.literal(3)])
        .meta({
          description: 'Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n',
        }),
    )
    .exactOptional(),
  concurrent_execution: z
    .boolean()
    .meta({ description: 'allow concurrent execution from multiple nodes' })
    .exactOptional(),
})

export type ConditionOptions = z.infer<typeof ConditionOptionsSchema>

export const EventConditionsSchema = z.object({
  fs_events: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  provider_events: z.array(z.enum(['add', 'update', 'delete'])).exactOptional(),
  schedules: z.array(ScheduleSchema).exactOptional(),
  idp_login_event: z
    .union([z.literal(0), z.literal(1), z.literal(2)])
    .meta({
      description:
        'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
    })
    .exactOptional(),
  options: ConditionOptionsSchema.exactOptional(),
})

export type EventConditions = z.infer<typeof EventConditionsSchema>

export const BaseEventRuleSchema = z.object({
  id: z.int32().min(1).exactOptional(),
  name: z.string().meta({ description: 'unique name' }).exactOptional(),
  status: z
    .union([z.literal(0), z.literal(1)])
    .meta({ description: 'status:\n  * `0` disabled\n  * `1` enabled\n' })
    .exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in millisecond' })
    .exactOptional(),
  trigger: EventTriggerTypesSchema.exactOptional(),
  conditions: EventConditionsSchema.exactOptional(),
})

export type BaseEventRule = z.infer<typeof BaseEventRuleSchema>

export const EventRuleSchema = z.intersection(
  BaseEventRuleSchema,
  z.object({ actions: z.array(EventActionSchema).exactOptional() }),
)

export type EventRule = z.infer<typeof EventRuleSchema>

export const BackupDataSchema = z.object({
  users: z.array(UserSchema).exactOptional(),
  folders: z.array(BaseVirtualFolderSchema).exactOptional(),
  groups: z.array(GroupSchema).exactOptional(),
  admins: z.array(AdminSchema).exactOptional(),
  api_keys: z.array(APIKeySchema).exactOptional(),
  shares: z.array(ShareSchema).exactOptional(),
  event_actions: z.array(EventActionSchema).exactOptional(),
  event_rules: z.array(EventRuleSchema).exactOptional(),
  roles: z.array(RoleSchema).exactOptional(),
  version: z.int().exactOptional(),
})

export type BackupData = z.infer<typeof BackupDataSchema>

export const PwdChangeSchema = z.object({
  current_password: z.string().exactOptional(),
  new_password: z.string().exactOptional(),
})

export type PwdChange = z.infer<typeof PwdChangeSchema>

export const DirEntrySchema = z.object({
  name: z
    .string()
    .meta({
      description:
        'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
    })
    .exactOptional(),
  size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'file size, omitted for folders and non regular files' })
    .exactOptional(),
  mode: z
    .int()
    .meta({
      description:
        "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
    })
    .exactOptional(),
  last_modified: z.iso.datetime({ offset: true }).exactOptional(),
})

export type DirEntry = z.infer<typeof DirEntrySchema>

export const FsEventSchema = z.object({
  id: z.string().exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'unix timestamp in nanoseconds' })
    .exactOptional(),
  action: FsEventActionSchema.exactOptional(),
  username: z.string().exactOptional(),
  fs_path: z.string().exactOptional(),
  fs_target_path: z.string().exactOptional(),
  virtual_path: z.string().exactOptional(),
  virtual_target_path: z.string().exactOptional(),
  ssh_cmd: z.string().exactOptional(),
  file_size: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
  elapsed: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'elapsed time as milliseconds' })
    .exactOptional(),
  status: FsEventStatusSchema.exactOptional(),
  protocol: EventProtocolsSchema.exactOptional(),
  ip: z.string().exactOptional(),
  session_id: z.string().exactOptional(),
  fs_provider: FsProvidersSchema.exactOptional(),
  bucket: z.string().exactOptional(),
  endpoint: z.string().exactOptional(),
  open_flags: z.string().exactOptional(),
  role: z.string().exactOptional(),
  instance_id: z.string().exactOptional(),
})

export type FsEvent = z.infer<typeof FsEventSchema>

export const ProviderEventSchema = z.object({
  id: z.string().exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'unix timestamp in nanoseconds' })
    .exactOptional(),
  action: ProviderEventActionSchema.exactOptional(),
  username: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  object_type: ProviderEventObjectTypeSchema.exactOptional(),
  object_name: z.string().exactOptional(),
  object_data: z
    .string()
    .meta({ description: 'base64 of the JSON serialized object with sensitive fields removed' })
    .exactOptional(),
  role: z.string().exactOptional(),
  instance_id: z.string().exactOptional(),
})

export type ProviderEvent = z.infer<typeof ProviderEventSchema>

export const LogEventSchema = z.object({
  id: z.string().exactOptional(),
  timestamp: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'unix timestamp in nanoseconds' })
    .exactOptional(),
  event: LogEventTypeSchema.exactOptional(),
  protocol: EventProtocolsSchema.exactOptional(),
  username: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  message: z.string().exactOptional(),
  role: z.string().exactOptional(),
  instance_id: z.string().exactOptional(),
})

export type LogEvent = z.infer<typeof LogEventSchema>

export const EventActionMinimalSchema = z.object({
  name: z.string().exactOptional(),
  order: z.int().meta({ description: 'execution order' }).exactOptional(),
  relation_options: EventActionOptionsSchema.exactOptional(),
})

export type EventActionMinimal = z.infer<typeof EventActionMinimalSchema>

export const EventRuleMinimalSchema = z.intersection(
  BaseEventRuleSchema,
  z.object({ actions: z.array(EventActionMinimalSchema).exactOptional() }),
)

export type EventRuleMinimal = z.infer<typeof EventRuleMinimalSchema>

export const IPListEntrySchema = z.object({
  ipornet: z
    .string()
    .meta({
      description:
        'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
    })
    .exactOptional(),
  description: z.string().meta({ description: 'optional description' }).exactOptional(),
  type: IPListTypeSchema.exactOptional(),
  mode: IPListModeSchema.exactOptional(),
  protocols: z
    .int()
    .meta({
      description:
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
    })
    .exactOptional(),
  created_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'creation time as unix timestamp in milliseconds' })
    .exactOptional(),
  updated_at: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'last update time as unix timestamp in millisecond' })
    .exactOptional(),
})

export type IPListEntry = z.infer<typeof IPListEntrySchema>

export const ApiResponseSchema = z.object({
  message: z.string().meta({ description: 'message, can be empty' }).exactOptional(),
  error: z.string().meta({ description: 'error description if any' }).exactOptional(),
})

export type ApiResponse = z.infer<typeof ApiResponseSchema>

export const VersionInfoSchema = z.object({
  version: z.string().exactOptional(),
  build_date: z.string().exactOptional(),
  commit_hash: z.string().exactOptional(),
  features: z
    .array(z.string())
    .meta({
      description:
        'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
    })
    .exactOptional(),
})

export type VersionInfo = z.infer<typeof VersionInfoSchema>

export const TokenSchema = z.object({
  access_token: z.string().exactOptional(),
  expires_at: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Token = z.infer<typeof TokenSchema>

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
  param: z.object({ id: z.string() }),
  query: z.object({ compress: z.stringbool().default(true).exactOptional() }),
})

export const postSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({
    filenames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.file())
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const getSharesIdFilesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ path: z.string() }),
})

export const getSharesIdDirsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ path: z.string().exactOptional() }),
  response: z.array(DirEntrySchema),
})

export const postSharesIdFileNameHandler = defineHandler({
  param: z.object({ id: z.string(), fileName: z.string() }),
  header: z.object({
    'x-sftpgo-mtime': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const getTokenHandler = defineHandler({
  header: z.object({ 'x-sftpgo-otp': z.string().exactOptional() }),
  response: TokenSchema,
})

export const getLogoutHandler = defineHandler({ response: ApiResponseSchema })

export const getUserTokenHandler = defineHandler({
  header: z.object({ 'x-sftpgo-otp': z.string().exactOptional() }),
  response: TokenSchema,
})

export const getUserLogoutHandler = defineHandler({ response: ApiResponseSchema })

export const putUserChangepwdHandler = defineHandler({
  json: PwdChangeSchema,
  response: ApiResponseSchema,
})

export const getUserProfileHandler = defineHandler({ response: UserProfileSchema })

export const putUserProfileHandler = defineHandler({
  json: UserProfileSchema,
  response: ApiResponseSchema,
})

export const getUser2faRecoverycodesHandler = defineHandler({
  response: z.array(RecoveryCodeSchema),
})

export const postUser2faRecoverycodesHandler = defineHandler({ response: z.array(z.string()) })

export const getUserTotpConfigsHandler = defineHandler({ response: z.array(TOTPConfigSchema) })

export const postUserTotpGenerateHandler = defineHandler({
  json: z.object({
    config_name: z
      .string()
      .meta({ description: 'name of the configuration to use to generate the secret' })
      .exactOptional(),
  }),
  response: z.object({
    config_name: z.string().exactOptional(),
    issuer: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
  }),
})

export const postUserTotpValidateHandler = defineHandler({
  json: z.object({
    config_name: z
      .string()
      .meta({ description: 'name of the configuration to use to validate the passcode' })
      .exactOptional(),
    passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
    secret: z
      .string()
      .meta({ description: 'secret to use to validate the passcode' })
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const postUserTotpSaveHandler = defineHandler({
  json: UserTOTPConfigSchema,
  response: ApiResponseSchema,
})

export const getUserSharesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(ShareSchema),
})

export const postUserSharesHandler = defineHandler({
  json: ShareSchema,
  response: ApiResponseSchema,
})

export const getUserSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ShareSchema,
})

export const putUserSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: ShareSchema,
  response: ApiResponseSchema,
})

export const deleteUserSharesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ApiResponseSchema,
})

export const postUserFileActionsCopyHandler = defineHandler({
  query: z.object({ path: z.string(), target: z.string() }),
  response: ApiResponseSchema,
})

export const postUserFileActionsMoveHandler = defineHandler({
  query: z.object({ path: z.string(), target: z.string() }),
  response: ApiResponseSchema,
})

export const getUserDirsHandler = defineHandler({
  query: z.object({ path: z.string().exactOptional() }),
  response: z.array(DirEntrySchema),
})

export const postUserDirsHandler = defineHandler({
  query: z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
  response: ApiResponseSchema,
})

export const deleteUserDirsHandler = defineHandler({
  query: z.object({ path: z.string() }),
  response: ApiResponseSchema,
})

export const patchUserDirsHandler = defineHandler({
  query: z.object({ path: z.string(), target: z.string() }),
  response: ApiResponseSchema,
})

export const getUserFilesHandler = defineHandler({ query: z.object({ path: z.string() }) })

export const postUserFilesHandler = defineHandler({
  query: z.object({
    path: z.string().exactOptional(),
    mkdir_parents: z.stringbool().exactOptional(),
  }),
  form: z.object({
    filenames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.file())
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const deleteUserFilesHandler = defineHandler({
  query: z.object({ path: z.string() }),
  response: ApiResponseSchema,
})

export const patchUserFilesHandler = defineHandler({
  query: z.object({ path: z.string(), target: z.string() }),
  response: ApiResponseSchema,
})

export const postUserFilesUploadHandler = defineHandler({
  query: z.object({ path: z.string(), mkdir_parents: z.stringbool().exactOptional() }),
  header: z.object({
    'x-sftpgo-mtime': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const patchUserFilesMetadataHandler = defineHandler({
  query: z.object({ path: z.string() }),
  json: z.object({
    modification_time: z
      .int()
      .meta({ description: 'File modification time as unix timestamp in milliseconds' })
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const postUserStreamzipHandler = defineHandler({
  json: z.array(z.string().meta({ description: 'Absolute file or folder path' })),
})

export const getVersionHandler = defineHandler({ response: VersionInfoSchema })

export const putAdminChangepwdHandler = defineHandler({
  json: PwdChangeSchema,
  response: ApiResponseSchema,
})

export const getAdminProfileHandler = defineHandler({ response: AdminProfileSchema })

export const putAdminProfileHandler = defineHandler({
  json: AdminProfileSchema,
  response: ApiResponseSchema,
})

export const getAdmin2faRecoverycodesHandler = defineHandler({
  response: z.array(RecoveryCodeSchema),
})

export const postAdmin2faRecoverycodesHandler = defineHandler({ response: z.array(z.string()) })

export const getAdminTotpConfigsHandler = defineHandler({ response: z.array(TOTPConfigSchema) })

export const postAdminTotpGenerateHandler = defineHandler({
  json: z.object({
    config_name: z
      .string()
      .meta({ description: 'name of the configuration to use to generate the secret' })
      .exactOptional(),
  }),
  response: z.object({
    config_name: z.string().exactOptional(),
    issuer: z.string().exactOptional(),
    secret: z.string().exactOptional(),
    url: z.string().exactOptional(),
    qr_code: z.string().meta({ description: 'QR code png encoded as BASE64' }).exactOptional(),
  }),
})

export const postAdminTotpValidateHandler = defineHandler({
  json: z.object({
    config_name: z
      .string()
      .meta({ description: 'name of the configuration to use to validate the passcode' })
      .exactOptional(),
    passcode: z.string().meta({ description: 'passcode to validate' }).exactOptional(),
    secret: z
      .string()
      .meta({ description: 'secret to use to validate the passcode' })
      .exactOptional(),
  }),
  response: ApiResponseSchema,
})

export const postAdminTotpSaveHandler = defineHandler({
  json: AdminTOTPConfigSchema,
  response: ApiResponseSchema,
})

export const getConnectionsHandler = defineHandler({ response: z.array(ConnectionStatusSchema) })

export const deleteConnectionsConnectionIDHandler = defineHandler({
  param: z.object({ connectionID: z.string() }),
  response: ApiResponseSchema,
})

export const getIplistsTypeHandler = defineHandler({
  param: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      }),
  }),
  query: z.object({
    filter: z.string().exactOptional(),
    from: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(IPListEntrySchema),
})

export const postIplistsTypeHandler = defineHandler({
  param: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      }),
  }),
  json: IPListEntrySchema,
  response: ApiResponseSchema,
})

export const getIplistsTypeIpornetHandler = defineHandler({
  param: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      }),
    ipornet: z.string(),
  }),
  response: IPListEntrySchema,
})

export const putIplistsTypeIpornetHandler = defineHandler({
  param: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      }),
    ipornet: z.string(),
  }),
  json: IPListEntrySchema,
  response: ApiResponseSchema,
})

export const deleteIplistsTypeIpornetHandler = defineHandler({
  param: z.object({
    type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(1), z.literal(2), z.literal(3)]),
      )
      .meta({
        description:
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      }),
    ipornet: z.string(),
  }),
  response: ApiResponseSchema,
})

export const getDefenderHostsHandler = defineHandler({ response: z.array(DefenderEntrySchema) })

export const getDefenderHostsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: DefenderEntrySchema,
})

export const deleteDefenderHostsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ApiResponseSchema,
})

export const getRetentionUsersChecksHandler = defineHandler({
  response: z.array(RetentionCheckSchema),
})

export const getQuotasUsersScansHandler = defineHandler({ response: z.array(QuotaScanSchema) })

export const postQuotasUsersUsernameScanHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const putQuotasUsersUsernameUsageHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    mode: z
      .enum(['add', 'reset'])
      .meta({
        description:
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        examples: ['reset'],
      })
      .exactOptional(),
  }),
  json: QuotaUsageSchema,
  response: ApiResponseSchema,
})

export const putQuotasUsersUsernameTransferUsageHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    mode: z
      .enum(['add', 'reset'])
      .meta({
        description:
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        examples: ['reset'],
      })
      .exactOptional(),
  }),
  json: TransferQuotaUsageSchema,
  response: ApiResponseSchema,
})

export const getQuotasFoldersScansHandler = defineHandler({
  response: z.array(FolderQuotaScanSchema),
})

export const postQuotasFoldersNameScanHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const putQuotasFoldersNameUsageHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    mode: z
      .enum(['add', 'reset'])
      .meta({
        description:
          'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
        examples: ['reset'],
      })
      .exactOptional(),
  }),
  json: QuotaUsageSchema,
  response: ApiResponseSchema,
})

export const getFoldersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(BaseVirtualFolderSchema),
})

export const postFoldersHandler = defineHandler({
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: BaseVirtualFolderSchema,
  response: BaseVirtualFolderSchema,
})

export const getFoldersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: BaseVirtualFolderSchema,
})

export const putFoldersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: BaseVirtualFolderSchema,
  response: ApiResponseSchema,
})

export const deleteFoldersNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const getGroupsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(GroupSchema),
})

export const postGroupsHandler = defineHandler({
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: GroupSchema,
  response: GroupSchema,
})

export const getGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: GroupSchema,
})

export const putGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: GroupSchema,
  response: ApiResponseSchema,
})

export const deleteGroupsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const getRolesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(RoleSchema),
})

export const postRolesHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getRolesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: RoleSchema,
})

export const putRolesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: RoleSchema,
  response: ApiResponseSchema,
})

export const deleteRolesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const getEventactionsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(BaseEventActionSchema),
})

export const postEventactionsHandler = defineHandler({
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: BaseEventActionSchema,
  response: BaseEventActionSchema,
})

export const getEventactionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: BaseEventActionSchema,
})

export const putEventactionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: BaseEventActionSchema,
  response: ApiResponseSchema,
})

export const deleteEventactionsNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const getEventrulesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(EventRuleSchema),
})

export const postEventrulesHandler = defineHandler({
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: EventRuleMinimalSchema,
  response: EventRuleSchema,
})

export const getEventrulesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: EventRuleSchema,
})

export const putEventrulesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  json: EventRuleMinimalSchema,
  response: ApiResponseSchema,
})

export const deleteEventrulesNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const postEventrulesRunNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  response: ApiResponseSchema,
})

export const getEventsFsHandler = defineHandler({
  query: z.object({
    start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    actions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(FsEventActionSchema),
      )
      .exactOptional(),
    username: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    ssh_cmd: z.string().exactOptional(),
    fs_provider: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([
          z.literal(0),
          z.literal(1),
          z.literal(2),
          z.literal(3),
          z.literal(4),
          z.literal(5),
          z.literal(6),
        ]),
      )
      .meta({
        description:
          'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
      })
      .exactOptional(),
    bucket: z.string().exactOptional(),
    endpoint: z.string().exactOptional(),
    protocols: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EventProtocolsSchema),
      )
      .exactOptional(),
    statuses: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3)]),
            )
            .meta({
              description:
                'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
            }),
        ),
      )
      .exactOptional(),
    instance_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    from_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    csv_export: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['DESC'] })
      .exactOptional(),
  }),
  response: z.array(FsEventSchema),
})

export const getEventsProviderHandler = defineHandler({
  query: z.object({
    start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    actions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProviderEventActionSchema),
      )
      .exactOptional(),
    username: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    object_name: z.string().exactOptional(),
    object_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(ProviderEventObjectTypeSchema),
      )
      .exactOptional(),
    instance_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    from_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    csv_export: z.stringbool().default(false).exactOptional(),
    omit_object_data: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['DESC'] })
      .exactOptional(),
  }),
  response: z.array(ProviderEventSchema),
})

export const getEventsLogsHandler = defineHandler({
  query: z.object({
    start_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    end_timestamp: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
    events: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.union([z.literal(1), z.literal(2), z.literal(3), z.literal(4), z.literal(5)]),
            )
            .meta({
              description:
                'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
            }),
        ),
      )
      .exactOptional(),
    username: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    protocols: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(EventProtocolsSchema),
      )
      .exactOptional(),
    instance_ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    from_id: z.string().exactOptional(),
    role: z.string().exactOptional(),
    csv_export: z.stringbool().default(false).exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['DESC'] })
      .exactOptional(),
  }),
  response: z.array(LogEventSchema),
})

export const getApikeysHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(APIKeySchema),
})

export const postApikeysHandler = defineHandler({
  json: APIKeySchema,
  response: z.object({
    mesage: z
      .string()
      .meta({
        examples: [
          'API key created. This is the only time the API key is visible, please save it.',
        ],
      })
      .exactOptional(),
    key: z.string().meta({ description: 'generated API key' }).exactOptional(),
  }),
})

export const getApikeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: APIKeySchema,
})

export const putApikeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: APIKeySchema,
  response: ApiResponseSchema,
})

export const deleteApikeysIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ApiResponseSchema,
})

export const getAdminsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(AdminSchema),
})

export const postAdminsHandler = defineHandler({ json: AdminSchema, response: AdminSchema })

export const getAdminsUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: AdminSchema,
})

export const putAdminsUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: AdminSchema,
  response: ApiResponseSchema,
})

export const deleteAdminsUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const putAdminsUsername2faDisableHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const postAdminsUsernameForgotPasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const postAdminsUsernameResetPasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: z.object({ code: z.string().exactOptional(), password: z.string().exactOptional() }),
  response: ApiResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(100)
      .exactOptional(),
    order: z
      .enum(['ASC', 'DESC'])
      .meta({ examples: ['ASC'] })
      .exactOptional(),
  }),
  response: z.array(UserSchema),
})

export const postUsersHandler = defineHandler({
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  json: UserSchema,
  response: UserSchema,
})

export const getUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    confidential_data: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: UserSchema,
})

export const putUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  query: z.object({
    disconnect: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
  }),
  json: UserSchema,
  response: ApiResponseSchema,
})

export const deleteUsersUsernameHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const putUsersUsername2faDisableHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const postUsersUsernameForgotPasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  response: ApiResponseSchema,
})

export const postUsersUsernameResetPasswordHandler = defineHandler({
  param: z.object({ username: z.string() }),
  json: z.object({ code: z.string().exactOptional(), password: z.string().exactOptional() }),
  response: ApiResponseSchema,
})

export const getStatusHandler = defineHandler({ response: ServicesStatusSchema })

export const getDumpdataHandler = defineHandler({
  query: z.object({
    'output-file': z.string().exactOptional(),
    'output-data': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
    indent: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1)]),
      )
      .exactOptional(),
    scopes: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(DumpDataScopesSchema),
      )
      .exactOptional(),
  }),
  response: z.xor([ApiResponseSchema, BackupDataSchema]),
})

export const getLoaddataHandler = defineHandler({
  query: z.object({
    'scan-quota': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    'input-file': z.string(),
  }),
  response: ApiResponseSchema,
})

export const postLoaddataHandler = defineHandler({
  query: z.object({
    'scan-quota': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
    mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.union([z.literal(0), z.literal(1), z.literal(2)]),
      )
      .exactOptional(),
  }),
  json: BackupDataSchema,
  response: ApiResponseSchema,
})
