import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PermissionSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
  ),
)

export type Permission = v.InferOutput<typeof PermissionSchema>

export const AdminPermissionsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
  ),
)

export type AdminPermissions = v.InferOutput<typeof AdminPermissionsSchema>

export const FsProvidersSchema = v.pipe(
  v.union([
    v.literal(0),
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
  ]),
  v.description(
    'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
  ),
)

export type FsProviders = v.InferOutput<typeof FsProvidersSchema>

export const EventActionTypesSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
    v.literal(8),
    v.literal(9),
    v.literal(11),
    v.literal(12),
    v.literal(13),
    v.literal(14),
    v.literal(15),
  ]),
  v.description(
    'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
  ),
)

export type EventActionTypes = v.InferOutput<typeof EventActionTypesSchema>

export const FilesystemActionTypesSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5), v.literal(6)]),
  v.description(
    'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
  ),
)

export type FilesystemActionTypes = v.InferOutput<typeof FilesystemActionTypesSchema>

export const EventTriggerTypesSchema = v.pipe(
  v.union([
    v.literal(1),
    v.literal(2),
    v.literal(3),
    v.literal(4),
    v.literal(5),
    v.literal(6),
    v.literal(7),
  ]),
  v.description(
    'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
  ),
)

export type EventTriggerTypes = v.InferOutput<typeof EventTriggerTypesSchema>

export const LoginMethodsSchema = v.pipe(
  v.picklist([
    'publickey',
    'password',
    'password-over-SSH',
    'keyboard-interactive',
    'publickey+password',
    'publickey+keyboard-interactive',
    'TLSCertificate',
    'TLSCertificate+password',
  ]),
  v.description(
    'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
  ),
)

export type LoginMethods = v.InferOutput<typeof LoginMethodsSchema>

export const SupportedProtocolsSchema = v.pipe(
  v.picklist(['SSH', 'FTP', 'DAV', 'HTTP']),
  v.description(
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
  ),
)

export type SupportedProtocols = v.InferOutput<typeof SupportedProtocolsSchema>

export const MFAProtocolsSchema = v.pipe(
  v.picklist(['SSH', 'FTP', 'HTTP']),
  v.description(
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
  ),
)

export type MFAProtocols = v.InferOutput<typeof MFAProtocolsSchema>

export const EventProtocolsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
  ),
)

export type EventProtocols = v.InferOutput<typeof EventProtocolsSchema>

export const WebClientOptionsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description(
    'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
  ),
)

export type WebClientOptions = v.InferOutput<typeof WebClientOptionsSchema>

export const APIKeyScopeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description(
    'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
  ),
)

export type APIKeyScope = v.InferOutput<typeof APIKeyScopeSchema>

export const ShareScopeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description('Options:\n  * `1` - read scope\n  * `2` - write scope\n'),
)

export type ShareScope = v.InferOutput<typeof ShareScopeSchema>

export const TOTPHMacAlgoSchema = v.pipe(
  v.picklist(['sha1', 'sha256', 'sha512']),
  v.description('Supported HMAC algorithms for Time-based one time passwords'),
)

export type TOTPHMacAlgo = v.InferOutput<typeof TOTPHMacAlgoSchema>

export const UserTypeSchema = v.pipe(
  v.picklist(['', 'LDAPUser', 'OSUser']),
  v.description(
    'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
  ),
)

export type UserType = v.InferOutput<typeof UserTypeSchema>

export const DumpDataScopesSchema = v.picklist([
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

export type DumpDataScopes = v.InferOutput<typeof DumpDataScopesSchema>

export const LogEventTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
  v.description(
    'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
  ),
)

export type LogEventType = v.InferOutput<typeof LogEventTypeSchema>

export const FsEventStatusSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
  ),
)

export type FsEventStatus = v.InferOutput<typeof FsEventStatusSchema>

export const FsEventActionSchema = v.picklist([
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

export type FsEventAction = v.InferOutput<typeof FsEventActionSchema>

export const ProviderEventActionSchema = v.picklist(['add', 'update', 'delete'])

export type ProviderEventAction = v.InferOutput<typeof ProviderEventActionSchema>

export const ProviderEventObjectTypeSchema = v.picklist([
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

export type ProviderEventObjectType = v.InferOutput<typeof ProviderEventObjectTypeSchema>

export const SSHAuthenticationsSchema = v.picklist([
  'publickey',
  'password',
  'keyboard-interactive',
  'publickey+password',
  'publickey+keyboard-interactive',
])

export type SSHAuthentications = v.InferOutput<typeof SSHAuthenticationsSchema>

export const TLSVersionsSchema = v.pipe(
  v.union([v.literal(12), v.literal(13)]),
  v.description('TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n'),
)

export type TLSVersions = v.InferOutput<typeof TLSVersionsSchema>

export const IPListTypeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2), v.literal(3)]),
  v.description(
    'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
  ),
)

export type IPListType = v.InferOutput<typeof IPListTypeSchema>

export const IPListModeSchema = v.pipe(
  v.union([v.literal(1), v.literal(2)]),
  v.description(
    'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
  ),
)

export type IPListMode = v.InferOutput<typeof IPListModeSchema>

export const TOTPConfigSchema = v.partial(
  v.object({ name: v.string(), issuer: v.string(), algo: TOTPHMacAlgoSchema }),
)

export type TOTPConfig = v.InferOutput<typeof TOTPConfigSchema>

export const SecretSchema = v.pipe(
  v.partial(
    v.object({
      status: v.pipe(
        v.picklist([
          'Plain',
          'AES-256-GCM',
          'Secretbox',
          'GCP',
          'AWS',
          'VaultTransit',
          'AzureKeyVault',
          'Redacted',
        ]),
        v.description(
          'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
        ),
      ),
      payload: v.string(),
      key: v.string(),
      additional_data: v.string(),
      mode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 means encrypted using a master key'),
      ),
    }),
  ),
  v.description(
    'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
  ),
)

export type Secret = v.InferOutput<typeof SecretSchema>

export const RecoveryCodeSchema = v.pipe(
  v.partial(v.object({ secret: SecretSchema, used: v.boolean() })),
  v.description(
    'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
  ),
)

export type RecoveryCode = v.InferOutput<typeof RecoveryCodeSchema>

export const BaseTOTPConfigSchema = v.partial(
  v.object({
    enabled: v.boolean(),
    config_name: v.pipe(
      v.string(),
      v.description(
        'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
      ),
    ),
    secret: SecretSchema,
  }),
)

export type BaseTOTPConfig = v.InferOutput<typeof BaseTOTPConfigSchema>

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export type AdminTOTPConfig = v.InferOutput<typeof AdminTOTPConfigSchema>

export const UserTOTPConfigSchema = v.intersect([
  BaseTOTPConfigSchema,
  v.partial(
    v.object({
      protocols: v.pipe(
        v.array(MFAProtocolsSchema),
        v.description(
          'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
        ),
      ),
    }),
  ),
])

export type UserTOTPConfig = v.InferOutput<typeof UserTOTPConfigSchema>

export const PatternsFilterSchema = v.partial(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
      ),
    ),
    allowed_patterns: v.pipe(
      v.array(v.string()),
      v.description(
        'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
      ),
      v.metadata({ examples: [['*.jpg', 'a*b?.png']] }),
    ),
    denied_patterns: v.pipe(
      v.array(v.string()),
      v.description('list of, case insensitive, denied shell like patterns'),
      v.metadata({ examples: [['*.zip']] }),
    ),
    deny_policy: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
      ),
    ),
  }),
)

export type PatternsFilter = v.InferOutput<typeof PatternsFilterSchema>

export const HooksFilterSchema = v.pipe(
  v.partial(
    v.object({
      external_auth_disabled: v.pipe(
        v.boolean(),
        v.description('If true, the external auth hook, if defined, will not be executed'),
        v.metadata({ examples: [false] }),
      ),
      pre_login_disabled: v.pipe(
        v.boolean(),
        v.description('If true, the pre-login hook, if defined, will not be executed'),
        v.metadata({ examples: [false] }),
      ),
      check_password_disabled: v.pipe(
        v.boolean(),
        v.description('If true, the check password hook, if defined, will not be executed'),
        v.metadata({ examples: [false] }),
      ),
    }),
  ),
  v.description('User specific hook overrides'),
)

export type HooksFilter = v.InferOutput<typeof HooksFilterSchema>

export const BandwidthLimitSchema = v.partial(
  v.object({
    sources: v.pipe(
      v.array(v.string()),
      v.description(
        'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
      ),
    ),
    upload_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
    ),
    download_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
    ),
  }),
)

export type BandwidthLimit = v.InferOutput<typeof BandwidthLimitSchema>

export const TimePeriodSchema = v.partial(
  v.object({
    day_of_week: v.pipe(
      v.union([
        v.literal(0),
        v.literal(1),
        v.literal(2),
        v.literal(3),
        v.literal(4),
        v.literal(5),
        v.literal(6),
      ]),
      v.description('Day of week, 0 Sunday, 6 Saturday'),
    ),
    from: v.pipe(v.string(), v.description('Start time in HH:MM format')),
    to: v.pipe(v.string(), v.description('End time in HH:MM format')),
  }),
)

export type TimePeriod = v.InferOutput<typeof TimePeriodSchema>

export const BaseUserFiltersSchema = v.pipe(
  v.partial(
    v.object({
      allowed_ip: v.pipe(
        v.array(v.string()),
        v.description(
          'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
        ),
        v.metadata({ examples: [['192.0.2.0/24', '2001:db8::/32']] }),
      ),
      denied_ip: v.pipe(
        v.array(v.string()),
        v.description(
          'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
        ),
        v.metadata({ examples: [['172.16.0.0/16']] }),
      ),
      denied_login_methods: v.pipe(
        v.array(LoginMethodsSchema),
        v.description('if null or empty any available login method is allowed'),
      ),
      denied_protocols: v.pipe(
        v.array(SupportedProtocolsSchema),
        v.description('if null or empty any available protocol is allowed'),
      ),
      file_patterns: v.pipe(
        v.array(PatternsFilterSchema),
        v.description(
          'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
        ),
      ),
      max_upload_file_size: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
        ),
      ),
      tls_username: v.pipe(
        v.string(),
        v.description(
          'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
        ),
      ),
      hooks: HooksFilterSchema,
      disable_fs_checks: v.pipe(
        v.boolean(),
        v.description(
          "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
        ),
        v.metadata({ examples: [false] }),
      ),
      web_client: v.pipe(
        v.array(WebClientOptionsSchema),
        v.description('WebClient/user REST API related configuration options'),
      ),
      allow_api_key_auth: v.pipe(
        v.boolean(),
        v.description('API key authentication allows to impersonate this user with an API key'),
      ),
      user_type: UserTypeSchema,
      bandwidth_limits: v.array(BandwidthLimitSchema),
      external_auth_cache_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
        ),
      ),
      start_directory: v.pipe(
        v.string(),
        v.description(
          'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
        ),
      ),
      two_factor_protocols: v.pipe(
        v.array(MFAProtocolsSchema),
        v.description('Defines protocols that require two factor authentication'),
      ),
      ftp_security: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
        ),
      ),
      is_anonymous: v.pipe(
        v.boolean(),
        v.description(
          'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
        ),
      ),
      default_shares_expiration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
        ),
      ),
      max_shares_expiration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
        ),
      ),
      password_expiration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The password expires after the defined number of days. 0 means no expiration',
        ),
      ),
      password_strength: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
        ),
      ),
      access_time: v.array(TimePeriodSchema),
    }),
  ),
  v.description('Additional user options'),
)

export type BaseUserFilters = v.InferOutput<typeof BaseUserFiltersSchema>

export const UserFiltersSchema = v.intersect([
  BaseUserFiltersSchema,
  v.partial(
    v.object({
      require_password_change: v.pipe(
        v.boolean(),
        v.description('User must change password from WebClient/REST API at next login'),
      ),
      totp_config: UserTOTPConfigSchema,
      recovery_codes: v.array(RecoveryCodeSchema),
      tls_certs: v.array(v.string()),
      additional_emails: v.array(v.pipe(v.string(), v.email())),
    }),
  ),
])

export type UserFilters = v.InferOutput<typeof UserFiltersSchema>

export const S3ConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.minCodePoints(1)),
      region: v.pipe(v.string(), v.minCodePoints(1)),
      access_key: v.string(),
      access_secret: SecretSchema,
      sse_customer_key: v.pipe(
        SecretSchema,
        v.description(
          'Customer-provided key for S3 server-side encryption (SSE-C). This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Keep a safe backup: if this key is lost, objects encrypted with it cannot be decrypted, by SFTPGo or by AWS.',
        ),
      ),
      role_arn: v.pipe(v.string(), v.description('Optional IAM Role ARN to assume')),
      session_token: v.pipe(
        v.string(),
        v.description(
          'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
        ),
      ),
      endpoint: v.pipe(v.string(), v.description('optional endpoint')),
      storage_class: v.string(),
      acl: v.pipe(
        v.string(),
        v.description(
          'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
        ),
      ),
      upload_part_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
        ),
      ),
      upload_concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
        ),
      ),
      upload_part_max_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
        ),
      ),
      download_part_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
        ),
      ),
      download_concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
        ),
      ),
      download_part_max_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
        ),
      ),
      force_path_style: v.pipe(
        v.boolean(),
        v.description(
          'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
        ),
      ),
      key_prefix: v.pipe(
        v.string(),
        v.description(
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        ),
        v.metadata({ examples: ['folder/subfolder/'] }),
      ),
    }),
  ),
  v.description('S3 Compatible Object Storage configuration details'),
)

export type S3Config = v.InferOutput<typeof S3ConfigSchema>

export const GCSConfigSchema = v.pipe(
  v.partial(
    v.object({
      bucket: v.pipe(v.string(), v.minCodePoints(1)),
      credentials: SecretSchema,
      automatic_credentials: v.pipe(
        v.union([v.literal(0), v.literal(1)]),
        v.description(
          "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
        ),
      ),
      storage_class: v.string(),
      acl: v.pipe(
        v.string(),
        v.description(
          'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
        ),
      ),
      key_prefix: v.pipe(
        v.string(),
        v.description(
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
        ),
        v.metadata({ examples: ['folder/subfolder/'] }),
      ),
      upload_part_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
        ),
      ),
      upload_part_max_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
        ),
      ),
    }),
  ),
  v.description(
    'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
  ),
)

export type GCSConfig = v.InferOutput<typeof GCSConfigSchema>

export const AzureBlobFsConfigSchema = v.pipe(
  v.partial(
    v.object({
      container: v.string(),
      account_name: v.pipe(
        v.string(),
        v.description('Storage Account Name, leave blank to use SAS URL'),
      ),
      account_key: SecretSchema,
      sas_url: SecretSchema,
      endpoint: v.pipe(
        v.string(),
        v.description(
          'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
        ),
      ),
      upload_part_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
        ),
      ),
      upload_concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
        ),
      ),
      download_part_size: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
        ),
      ),
      download_concurrency: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
        ),
      ),
      access_tier: v.picklist(['', 'Archive', 'Hot', 'Cool']),
      key_prefix: v.pipe(
        v.string(),
        v.description(
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
        ),
        v.metadata({ examples: ['folder/subfolder/'] }),
      ),
      use_emulator: v.boolean(),
    }),
  ),
  v.description('Azure Blob Storage configuration details'),
)

export type AzureBlobFsConfig = v.InferOutput<typeof AzureBlobFsConfigSchema>

export const OSFsConfigSchema = v.partial(
  v.object({
    read_buffer_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description(
        "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
      ),
    ),
    write_buffer_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
      v.description(
        "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
      ),
    ),
  }),
)

export type OSFsConfig = v.InferOutput<typeof OSFsConfigSchema>

export const CryptFsConfigSchema = v.pipe(
  v.partial(
    v.object({
      passphrase: v.pipe(
        SecretSchema,
        v.description(
          'Master passphrase used to derive the per-file encryption keys. This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value, since the confidentiality of the stored data depends on its strength. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Store it safely and back it up: if it is lost, the encrypted files are permanently unrecoverable.',
        ),
      ),
      read_buffer_size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
        v.description(
          "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
        ),
      ),
      write_buffer_size: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(10)),
        v.description(
          "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
        ),
      ),
    }),
  ),
  v.description('Crypt filesystem configuration details'),
)

export type CryptFsConfig = v.InferOutput<typeof CryptFsConfigSchema>

export const SFTPFsConfigSchema = v.partial(
  v.object({
    endpoint: v.pipe(v.string(), v.description('remote SFTP endpoint as host:port')),
    username: v.pipe(
      v.string(),
      v.description(
        'you can specify a password or private key or both. In the latter case the private key will be tried first.',
      ),
    ),
    password: SecretSchema,
    private_key: SecretSchema,
    key_passphrase: SecretSchema,
    fingerprints: v.pipe(
      v.array(v.string()),
      v.description(
        "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
      ),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
      ),
    ),
    disable_concurrent_reads: v.pipe(
      v.boolean(),
      v.description(
        'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
      ),
    ),
    buffer_size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(16)),
      v.description(
        'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
      ),
      v.metadata({ examples: [2] }),
    ),
    equality_check_mode: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      ),
    ),
  }),
)

export type SFTPFsConfig = v.InferOutput<typeof SFTPFsConfigSchema>

export const HTTPFsConfigSchema = v.partial(
  v.object({
    endpoint: v.pipe(
      v.string(),
      v.description(
        'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
      ),
    ),
    username: v.string(),
    password: SecretSchema,
    api_key: SecretSchema,
    skip_tls_verify: v.boolean(),
    equality_check_mode: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      ),
    ),
  }),
)

export type HTTPFsConfig = v.InferOutput<typeof HTTPFsConfigSchema>

export const FilesystemConfigSchema = v.pipe(
  v.partial(
    v.object({
      provider: FsProvidersSchema,
      osconfig: OSFsConfigSchema,
      s3config: S3ConfigSchema,
      gcsconfig: GCSConfigSchema,
      azblobconfig: AzureBlobFsConfigSchema,
      cryptconfig: CryptFsConfigSchema,
      sftpconfig: SFTPFsConfigSchema,
      httpconfig: HTTPFsConfigSchema,
    }),
  ),
  v.description('Storage filesystem details'),
)

export type FilesystemConfig = v.InferOutput<typeof FilesystemConfigSchema>

export const BaseVirtualFolderSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
      ),
      name: v.pipe(v.string(), v.description('unique name for this virtual folder')),
      mapped_path: v.pipe(
        v.string(),
        v.description('absolute filesystem path to use as virtual folder'),
      ),
      description: v.pipe(v.string(), v.description('optional description')),
      used_quota_size: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      used_quota_files: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      last_quota_update: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('Last quota update as unix timestamp in milliseconds'),
      ),
      users: v.pipe(
        v.array(v.string()),
        v.description('list of usernames associated with this virtual folder'),
      ),
      filesystem: FilesystemConfigSchema,
    }),
  ),
  v.description(
    'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
  ),
)

export type BaseVirtualFolder = v.InferOutput<typeof BaseVirtualFolderSchema>

export const VirtualFolderSchema = v.pipe(
  v.intersect([
    BaseVirtualFolderSchema,
    v.object({
      virtual_path: v.string(),
      quota_size: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      quota_files: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
          ),
        ),
      ),
      subpath: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(191)),
          v.description(
            'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
          ),
        ),
      ),
    }),
  ]),
  v.description(
    'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
  ),
)

export type VirtualFolder = v.InferOutput<typeof VirtualFolderSchema>

export const GroupMappingSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('group name')),
    type: v.pipe(
      v.union([v.literal(1), v.literal(2), v.literal(3)]),
      v.description(
        'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
      ),
    ),
  }),
)

export type GroupMapping = v.InferOutput<typeof GroupMappingSchema>

export const UserSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    status: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      ),
    ),
    username: v.pipe(v.string(), v.description('username is unique')),
    email: v.pipe(v.string(), v.email()),
    description: v.pipe(
      v.string(),
      v.description('optional description, for example the user full name'),
    ),
    expiration_date: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
      ),
    ),
    public_keys: v.pipe(
      v.array(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
            ],
          }),
        ),
      ),
      v.description('Public keys in OpenSSH format.'),
    ),
    has_password: v.pipe(v.boolean(), v.description('Indicates whether the password is set')),
    home_dir: v.pipe(
      v.string(),
      v.description(
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
      ),
    ),
    virtual_folders: v.pipe(
      v.array(VirtualFolderSchema),
      v.description('mapping between virtual SFTPGo paths and virtual folders'),
    ),
    uid: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
      ),
    ),
    gid: v.pipe(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(2147483647),
      ),
      v.description(
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
      ),
    ),
    max_sessions: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      ),
    ),
    quota_size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      ),
    ),
    quota_files: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      ),
    ),
    permissions: v.pipe(
      v.pipe(
        v.partial(v.looseObject({})),
        v.check((input) => Object.keys(input).length >= 1),
        v.check((input) =>
          Object.values(input).every(
            (value) =>
              v.safeParse(v.pipe(v.array(PermissionSchema), v.minLength(1)), value).success,
          ),
        ),
      ),
      v.description(
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
      ),
      v.metadata({ examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }] }),
    ),
    used_quota_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    used_quota_files: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
    last_quota_update: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('Last quota update as unix timestamp in milliseconds'),
    ),
    upload_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
    ),
    download_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
    ),
    upload_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum data transfer allowed for uploads as MB. 0 means no limit'),
    ),
    download_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum data transfer allowed for downloads as MB. 0 means no limit'),
    ),
    total_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
      ),
    ),
    used_upload_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Uploaded size, as bytes, since the last reset'),
    ),
    used_download_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Downloaded size, as bytes, since the last reset'),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    last_login: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      ),
    ),
    first_download: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('first download time as unix timestamp in milliseconds'),
    ),
    first_upload: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('first upload time as unix timestamp in milliseconds'),
    ),
    last_password_change: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last password change time as unix timestamp in milliseconds'),
    ),
    filters: UserFiltersSchema,
    filesystem: FilesystemConfigSchema,
    additional_info: v.pipe(v.string(), v.description('Free form text field for external systems')),
    groups: v.array(GroupMappingSchema),
    oidc_custom_fields: v.pipe(
      v.looseObject({}),
      v.description(
        'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
      ),
    ),
    role: v.string(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AdminPreferencesSchema = v.partial(
  v.object({
    hide_user_page_sections: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
      ),
    ),
    default_users_expiration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Defines the default expiration for newly created users as number of days. 0 means no expiration',
      ),
    ),
  }),
)

export type AdminPreferences = v.InferOutput<typeof AdminPreferencesSchema>

export const AdminFiltersSchema = v.partial(
  v.object({
    allow_list: v.pipe(
      v.array(v.string()),
      v.description(
        'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
      ),
      v.metadata({ examples: [['192.0.2.0/24', '2001:db8::/32']] }),
    ),
    allow_api_key_auth: v.pipe(
      v.boolean(),
      v.description('API key auth allows to impersonate this administrator with an API key'),
    ),
    require_two_factor: v.boolean(),
    require_password_change: v.boolean(),
    totp_config: AdminTOTPConfigSchema,
    recovery_codes: v.array(RecoveryCodeSchema),
    preferences: AdminPreferencesSchema,
  }),
)

export type AdminFilters = v.InferOutput<typeof AdminFiltersSchema>

export const AdminGroupMappingOptionsSchema = v.partial(
  v.object({
    add_to_users_as: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.description(
        "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
      ),
    ),
  }),
)

export type AdminGroupMappingOptions = v.InferOutput<typeof AdminGroupMappingOptionsSchema>

export const AdminGroupMappingSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('group name')),
    options: AdminGroupMappingOptionsSchema,
  }),
)

export type AdminGroupMapping = v.InferOutput<typeof AdminGroupMappingSchema>

export const AdminSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    status: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      ),
    ),
    username: v.pipe(v.string(), v.description('username is unique')),
    description: v.pipe(
      v.string(),
      v.description('optional description, for example the admin full name'),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'Admin password. For security reasons this field is omitted when you search/get admins',
      ),
    ),
    email: v.pipe(v.string(), v.email()),
    permissions: v.array(AdminPermissionsSchema),
    filters: AdminFiltersSchema,
    additional_info: v.pipe(v.string(), v.description('Free form text field')),
    groups: v.pipe(
      v.array(AdminGroupMappingSchema),
      v.description(
        'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
      ),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    last_login: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      ),
    ),
    role: v.pipe(
      v.string(),
      v.description(
        'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
      ),
    ),
  }),
)

export type Admin = v.InferOutput<typeof AdminSchema>

export const AdminProfileSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.email()),
    description: v.string(),
    allow_api_key_auth: v.pipe(
      v.boolean(),
      v.description(
        'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
      ),
    ),
  }),
)

export type AdminProfile = v.InferOutput<typeof AdminProfileSchema>

export const UserProfileSchema = v.partial(
  v.object({
    email: v.pipe(v.string(), v.email()),
    description: v.string(),
    allow_api_key_auth: v.pipe(
      v.boolean(),
      v.description(
        'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
      ),
    ),
    public_keys: v.array(
      v.pipe(
        v.string(),
        v.description('Public keys in OpenSSH format'),
        v.metadata({
          examples: [
            'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
          ],
        }),
      ),
    ),
  }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const APIKeySchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('unique key identifier')),
    name: v.pipe(v.string(), v.description('User friendly key name')),
    key: v.pipe(
      v.string(),
      v.description(
        'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
      ),
    ),
    scope: APIKeyScopeSchema,
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    last_use_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
      ),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('expiration time as unix timestamp in milliseconds'),
    ),
    description: v.pipe(v.string(), v.description('optional description')),
    user: v.pipe(
      v.string(),
      v.description(
        'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
      ),
    ),
    admin: v.pipe(
      v.string(),
      v.description(
        'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
      ),
    ),
  }),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const QuotaUsageSchema = v.partial(
  v.object({
    used_quota_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    used_quota_files: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
    ),
  }),
)

export type QuotaUsage = v.InferOutput<typeof QuotaUsageSchema>

export const TransferQuotaUsageSchema = v.partial(
  v.object({
    used_upload_data_transfer: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value must be specified as bytes'),
    ),
    used_download_data_transfer: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The value must be specified as bytes'),
    ),
  }),
)

export type TransferQuotaUsage = v.InferOutput<typeof TransferQuotaUsageSchema>

export const TransferSchema = v.partial(
  v.object({
    operation_type: v.pipe(
      v.picklist(['upload', 'download']),
      v.description('Operations:\n  * `upload`\n  * `download`\n'),
    ),
    path: v.pipe(v.string(), v.description('file path for the upload/download')),
    start_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('start time as unix timestamp in milliseconds'),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('bytes transferred'),
    ),
  }),
)

export type Transfer = v.InferOutput<typeof TransferSchema>

export const ConnectionStatusSchema = v.partial(
  v.object({
    username: v.pipe(v.string(), v.description('connected username')),
    connection_id: v.pipe(v.string(), v.description('unique connection identifier')),
    client_version: v.pipe(v.string(), v.description('client version')),
    remote_address: v.pipe(v.string(), v.description('Remote address for the connected client')),
    connection_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('connection time as unix timestamp in milliseconds'),
    ),
    command: v.pipe(v.string(), v.description('Last SSH/FTP command or WebDAV method')),
    last_activity: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last client activity as unix timestamp in milliseconds'),
    ),
    protocol: v.picklist(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV']),
    active_transfers: v.array(TransferSchema),
    node: v.pipe(
      v.string(),
      v.description('Node identifier, omitted for single node installations'),
    ),
  }),
)

export type ConnectionStatus = v.InferOutput<typeof ConnectionStatusSchema>

export const FolderRetentionSchema = v.partial(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
      ),
      v.metadata({ examples: ['/'] }),
    ),
    retention: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
      ),
      v.metadata({ examples: [24] }),
    ),
    delete_empty_dirs: v.pipe(
      v.boolean(),
      v.description('if enabled, empty directories will be deleted'),
    ),
  }),
)

export type FolderRetention = v.InferOutput<typeof FolderRetentionSchema>

export const RetentionCheckSchema = v.partial(
  v.object({
    username: v.pipe(v.string(), v.description('username to which the retention check refers')),
    folders: v.array(FolderRetentionSchema),
    start_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('check start time as unix timestamp in milliseconds'),
    ),
  }),
)

export type RetentionCheck = v.InferOutput<typeof RetentionCheckSchema>

export const QuotaScanSchema = v.partial(
  v.object({
    username: v.pipe(v.string(), v.description('username to which the quota scan refers')),
    start_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('scan start time as unix timestamp in milliseconds'),
    ),
  }),
)

export type QuotaScan = v.InferOutput<typeof QuotaScanSchema>

export const FolderQuotaScanSchema = v.partial(
  v.object({
    name: v.pipe(v.string(), v.description('folder name to which the quota scan refers')),
    start_time: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('scan start time as unix timestamp in milliseconds'),
    ),
  }),
)

export type FolderQuotaScan = v.InferOutput<typeof FolderQuotaScanSchema>

export const DefenderEntrySchema = v.partial(
  v.object({
    id: v.string(),
    ip: v.string(),
    score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
      ),
    ),
    ban_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
      ),
    ),
  }),
)

export type DefenderEntry = v.InferOutput<typeof DefenderEntrySchema>

export const SSHHostKeySchema = v.partial(
  v.object({ path: v.string(), fingerprint: v.string(), algorithms: v.array(v.string()) }),
)

export type SSHHostKey = v.InferOutput<typeof SSHHostKeySchema>

export const SSHBindingSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('TCP address the server listen on')),
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the port used for serving requests'),
    ),
    apply_proxy_config: v.pipe(v.boolean(), v.description('apply the proxy configuration, if any')),
  }),
)

export type SSHBinding = v.InferOutput<typeof SSHBindingSchema>

export const WebDAVBindingSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('TCP address the server listen on')),
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the port used for serving requests'),
    ),
    enable_https: v.boolean(),
    min_tls_version: TLSVersionsSchema,
    client_auth_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '1 means that client certificate authentication is required in addition to HTTP basic authentication',
      ),
    ),
    tls_cipher_suites: v.pipe(
      v.array(v.string()),
      v.description(
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
      ),
    ),
    prefix: v.pipe(
      v.string(),
      v.description(
        'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
      ),
    ),
    proxy_allowed: v.pipe(
      v.array(v.string()),
      v.description('List of IP addresses and IP ranges allowed to set proxy headers'),
    ),
  }),
)

export type WebDAVBinding = v.InferOutput<typeof WebDAVBindingSchema>

export const PassiveIPOverrideSchema = v.partial(
  v.object({ networks: v.array(v.string()), ip: v.string() }),
)

export type PassiveIPOverride = v.InferOutput<typeof PassiveIPOverrideSchema>

export const FTPDBindingSchema = v.partial(
  v.object({
    address: v.pipe(v.string(), v.description('TCP address the server listen on')),
    port: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('the port used for serving requests'),
    ),
    apply_proxy_config: v.pipe(v.boolean(), v.description('apply the proxy configuration, if any')),
    tls_mode: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.description(
        'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
      ),
    ),
    min_tls_version: TLSVersionsSchema,
    force_passive_ip: v.pipe(
      v.string(),
      v.description('External IP address for passive connections'),
    ),
    passive_ip_overrides: v.array(PassiveIPOverrideSchema),
    client_auth_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        '1 means that client certificate authentication is required in addition to FTP authentication',
      ),
    ),
    tls_cipher_suites: v.pipe(
      v.array(v.string()),
      v.description(
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
      ),
    ),
    passive_connections_security: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      ),
    ),
    active_connections_security: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      ),
    ),
    ignore_ascii_transfer_type: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
      ),
    ),
    debug: v.pipe(v.boolean(), v.description('If enabled any FTP command will be logged')),
  }),
)

export type FTPDBinding = v.InferOutput<typeof FTPDBindingSchema>

export const SSHServiceStatusSchema = v.partial(
  v.object({
    is_active: v.boolean(),
    bindings: v.nullable(v.array(SSHBindingSchema)),
    host_keys: v.nullable(v.array(SSHHostKeySchema)),
    ssh_commands: v.array(v.string()),
    authentications: v.array(SSHAuthenticationsSchema),
    public_key_algorithms: v.array(v.string()),
    macs: v.array(v.string()),
    kex_algorithms: v.array(v.string()),
    ciphers: v.array(v.string()),
  }),
)

export type SSHServiceStatus = v.InferOutput<typeof SSHServiceStatusSchema>

export const FTPPassivePortRangeSchema = v.partial(
  v.object({ start: v.pipe(v.number(), v.integer()), end: v.pipe(v.number(), v.integer()) }),
)

export type FTPPassivePortRange = v.InferOutput<typeof FTPPassivePortRangeSchema>

export const FTPServiceStatusSchema = v.partial(
  v.object({
    is_active: v.boolean(),
    bindings: v.nullable(v.array(FTPDBindingSchema)),
    passive_port_range: FTPPassivePortRangeSchema,
  }),
)

export type FTPServiceStatus = v.InferOutput<typeof FTPServiceStatusSchema>

export const WebDAVServiceStatusSchema = v.partial(
  v.object({ is_active: v.boolean(), bindings: v.nullable(v.array(WebDAVBindingSchema)) }),
)

export type WebDAVServiceStatus = v.InferOutput<typeof WebDAVServiceStatusSchema>

export const DataProviderStatusSchema = v.partial(
  v.object({ is_active: v.boolean(), driver: v.string(), error: v.string() }),
)

export type DataProviderStatus = v.InferOutput<typeof DataProviderStatusSchema>

export const MFAStatusSchema = v.partial(
  v.object({ is_active: v.boolean(), totp_configs: v.array(TOTPConfigSchema) }),
)

export type MFAStatus = v.InferOutput<typeof MFAStatusSchema>

export const ServicesStatusSchema = v.partial(
  v.object({
    ssh: SSHServiceStatusSchema,
    ftp: FTPServiceStatusSchema,
    webdav: WebDAVServiceStatusSchema,
    data_provider: DataProviderStatusSchema,
    defender: v.partial(v.object({ is_active: v.boolean() })),
    mfa: MFAStatusSchema,
    allow_list: v.partial(v.object({ is_active: v.boolean() })),
    rate_limiters: v.partial(
      v.object({
        is_active: v.boolean(),
        protocols: v.array(v.pipe(v.string(), v.metadata({ examples: ['SSH'] }))),
      }),
    ),
  }),
)

export type ServicesStatus = v.InferOutput<typeof ServicesStatusSchema>

export const ShareSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.description('auto-generated unique share identifier')),
    name: v.string(),
    description: v.pipe(v.string(), v.description('optional description')),
    scope: ShareScopeSchema,
    paths: v.pipe(
      v.array(v.string()),
      v.description(
        'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
      ),
      v.metadata({ examples: [['/dir1', '/dir2/file.txt', '/dir3/subdir']] }),
    ),
    username: v.string(),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    last_use_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last use time as unix timestamp in milliseconds'),
    ),
    expires_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
      ),
    ),
    password: v.pipe(
      v.string(),
      v.description(
        'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
      ),
    ),
    max_tokens: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('maximum allowed access tokens. 0 means no limit'),
    ),
    used_tokens: v.pipe(v.number(), v.integer()),
    allow_from: v.pipe(
      v.array(v.string()),
      v.description(
        'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
      ),
      v.metadata({ examples: [['192.0.2.0/24', '2001:db8::/32']] }),
    ),
  }),
)

export type Share = v.InferOutput<typeof ShareSchema>

export const GroupUserSettingsSchema = v.partial(
  v.object({
    home_dir: v.string(),
    max_sessions: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
      ),
    ),
    quota_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    quota_files: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    permissions: v.pipe(
      v.pipe(
        v.partial(v.looseObject({})),
        v.check((input) => Object.keys(input).length >= 1),
        v.check((input) =>
          Object.values(input).every(
            (value) =>
              v.safeParse(v.pipe(v.array(PermissionSchema), v.minLength(1)), value).success,
          ),
        ),
      ),
      v.description(
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
      ),
      v.metadata({ examples: [{ '/': ['*'], '/somedir': ['list', 'download'] }] }),
    ),
    upload_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
    ),
    download_bandwidth: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
    ),
    upload_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum data transfer allowed for uploads as MB'),
    ),
    download_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum data transfer allowed for downloads as MB'),
    ),
    total_data_transfer: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Maximum total data transfer as MB'),
    ),
    expires_in: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Account expiration in number of days from creation. 0 means no expiration'),
    ),
    filters: BaseUserFiltersSchema,
    filesystem: FilesystemConfigSchema,
  }),
)

export type GroupUserSettings = v.InferOutput<typeof GroupUserSettingsSchema>

export const RoleSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    name: v.pipe(v.string(), v.description('name is unique')),
    description: v.pipe(v.string(), v.description('optional description')),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    users: v.pipe(
      v.array(v.string()),
      v.description('list of usernames associated with this group'),
    ),
    admins: v.pipe(
      v.array(v.string()),
      v.description('list of admins usernames associated with this group'),
    ),
  }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const GroupSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    name: v.pipe(v.string(), v.description('name is unique')),
    description: v.pipe(v.string(), v.description('optional description')),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in milliseconds'),
    ),
    user_settings: GroupUserSettingsSchema,
    virtual_folders: v.pipe(
      v.array(VirtualFolderSchema),
      v.description('mapping between virtual SFTPGo paths and folders'),
    ),
    users: v.pipe(
      v.array(v.string()),
      v.description('list of usernames associated with this group'),
    ),
    admins: v.pipe(
      v.array(v.string()),
      v.description('list of admins usernames associated with this group'),
    ),
  }),
)

export type Group = v.InferOutput<typeof GroupSchema>

export const KeyValueSchema = v.partial(v.object({ key: v.string(), value: v.string() }))

export type KeyValue = v.InferOutput<typeof KeyValueSchema>

export const HTTPPartSchema = v.partial(
  v.object({
    name: v.string(),
    headers: v.pipe(
      v.array(KeyValueSchema),
      v.description(
        'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
      ),
    ),
    filepath: v.pipe(v.string(), v.description('path to the file to be sent as an attachment')),
    body: v.string(),
  }),
)

export type HTTPPart = v.InferOutput<typeof HTTPPartSchema>

export const EventActionHTTPConfigSchema = v.partial(
  v.object({
    endpoint: v.pipe(
      v.string(),
      v.description('HTTP endpoint'),
      v.metadata({ examples: ['https://example.com'] }),
    ),
    username: v.string(),
    password: SecretSchema,
    headers: v.pipe(v.array(KeyValueSchema), v.description('headers to add')),
    timeout: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(180)),
      v.description('Ignored for multipart requests with files as attachments'),
    ),
    skip_tls_verify: v.pipe(
      v.boolean(),
      v.description(
        'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
      ),
    ),
    method: v.picklist(['GET', 'POST', 'PUT', 'DELETE']),
    query_parameters: v.array(KeyValueSchema),
    body: v.pipe(v.string(), v.description('HTTP POST/PUT body')),
    parts: v.pipe(
      v.array(HTTPPartSchema),
      v.description(
        'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
      ),
    ),
  }),
)

export type EventActionHTTPConfig = v.InferOutput<typeof EventActionHTTPConfigSchema>

export const EventActionCommandConfigSchema = v.partial(
  v.object({
    cmd: v.pipe(v.string(), v.description('absolute path to the command to execute')),
    args: v.pipe(v.array(v.string()), v.description('command line arguments')),
    timeout: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(120)),
    env_vars: v.array(KeyValueSchema),
  }),
)

export type EventActionCommandConfig = v.InferOutput<typeof EventActionCommandConfigSchema>

export const EventActionEmailConfigSchema = v.partial(
  v.object({
    recipients: v.array(v.string()),
    bcc: v.array(v.string()),
    subject: v.string(),
    body: v.string(),
    content_type: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description('Content type:\n  * `0` text/plain\n  * `1` text/html\n'),
    ),
    attachments: v.pipe(
      v.array(v.string()),
      v.description('list of file paths to attach. The total size is limited to 10 MB'),
    ),
  }),
)

export type EventActionEmailConfig = v.InferOutput<typeof EventActionEmailConfigSchema>

export const EventActionDataRetentionConfigSchema = v.partial(
  v.object({ folders: v.array(FolderRetentionSchema) }),
)

export type EventActionDataRetentionConfig = v.InferOutput<
  typeof EventActionDataRetentionConfigSchema
>

export const RenameConfigSchema = v.intersect([
  KeyValueSchema,
  v.partial(
    v.object({
      update_modtime: v.pipe(
        v.boolean(),
        v.description(
          'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
        ),
      ),
    }),
  ),
])

export type RenameConfig = v.InferOutput<typeof RenameConfigSchema>

export const EventActionFsCompressSchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('Full path to the (zip) archive to create. The parent dir must exist'),
    ),
    paths: v.pipe(v.array(v.string()), v.description('paths to add the archive')),
  }),
)

export type EventActionFsCompress = v.InferOutput<typeof EventActionFsCompressSchema>

export const EventActionFilesystemConfigSchema = v.partial(
  v.object({
    type: FilesystemActionTypesSchema,
    renames: v.array(RenameConfigSchema),
    mkdirs: v.array(v.string()),
    deletes: v.array(v.string()),
    exist: v.array(v.string()),
    copy: v.array(KeyValueSchema),
    compress: EventActionFsCompressSchema,
  }),
)

export type EventActionFilesystemConfig = v.InferOutput<typeof EventActionFilesystemConfigSchema>

export const EventActionPasswordExpirationSchema = v.partial(
  v.object({
    threshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
      ),
    ),
  }),
)

export type EventActionPasswordExpiration = v.InferOutput<
  typeof EventActionPasswordExpirationSchema
>

export const EventActionUserInactivitySchema = v.partial(
  v.object({
    disable_threshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Inactivity threshold, in days, before disabling the account'),
    ),
    delete_threshold: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Inactivity threshold, in days, before deleting the account'),
    ),
  }),
)

export type EventActionUserInactivity = v.InferOutput<typeof EventActionUserInactivitySchema>

export const EventActionIDPAccountCheckSchema = v.partial(
  v.object({
    mode: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description(
        "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
      ),
    ),
    template_user: v.pipe(v.string(), v.description('SFTPGo user template in JSON format')),
    template_admin: v.pipe(v.string(), v.description('SFTPGo admin template in JSON format')),
  }),
)

export type EventActionIDPAccountCheck = v.InferOutput<typeof EventActionIDPAccountCheckSchema>

export const BaseEventActionOptionsSchema = v.partial(
  v.object({
    http_config: EventActionHTTPConfigSchema,
    cmd_config: EventActionCommandConfigSchema,
    email_config: EventActionEmailConfigSchema,
    retention_config: EventActionDataRetentionConfigSchema,
    fs_config: EventActionFilesystemConfigSchema,
    pwd_expiration_config: EventActionPasswordExpirationSchema,
    user_inactivity_config: EventActionUserInactivitySchema,
    idp_config: EventActionIDPAccountCheckSchema,
  }),
)

export type BaseEventActionOptions = v.InferOutput<typeof BaseEventActionOptionsSchema>

export const BaseEventActionSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    name: v.pipe(v.string(), v.description('unique name')),
    description: v.pipe(v.string(), v.description('optional description')),
    type: EventActionTypesSchema,
    options: BaseEventActionOptionsSchema,
    rules: v.pipe(
      v.array(v.string()),
      v.description('list of event rules names associated with this action'),
    ),
  }),
)

export type BaseEventAction = v.InferOutput<typeof BaseEventActionSchema>

export const EventActionOptionsSchema = v.partial(
  v.object({
    is_failure_action: v.boolean(),
    stop_on_failure: v.boolean(),
    execute_sync: v.boolean(),
  }),
)

export type EventActionOptions = v.InferOutput<typeof EventActionOptionsSchema>

export const EventActionSchema = v.intersect([
  BaseEventActionSchema,
  v.partial(
    v.object({
      order: v.pipe(v.pipe(v.number(), v.integer()), v.description('execution order')),
      relation_options: EventActionOptionsSchema,
    }),
  ),
])

export type EventAction = v.InferOutput<typeof EventActionSchema>

export const ScheduleSchema = v.partial(
  v.object({
    hour: v.string(),
    day_of_week: v.string(),
    day_of_month: v.string(),
    month: v.string(),
  }),
)

export type Schedule = v.InferOutput<typeof ScheduleSchema>

export const ConditionPatternSchema = v.partial(
  v.object({ pattern: v.string(), inverse_match: v.boolean() }),
)

export type ConditionPattern = v.InferOutput<typeof ConditionPatternSchema>

export const ConditionOptionsSchema = v.partial(
  v.object({
    names: v.array(ConditionPatternSchema),
    group_names: v.array(ConditionPatternSchema),
    role_names: v.array(ConditionPatternSchema),
    fs_paths: v.pipe(
      v.array(ConditionPatternSchema),
      v.description(
        'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
      ),
    ),
    protocols: v.array(
      v.picklist(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV', 'HTTP', 'HTTPShare', 'OIDC']),
    ),
    provider_objects: v.array(
      v.picklist(['user', 'group', 'admin', 'api_key', 'share', 'event_action', 'event_rule']),
    ),
    min_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    max_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    event_statuses: v.array(
      v.pipe(
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
        v.description('Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n'),
      ),
    ),
    concurrent_execution: v.pipe(
      v.boolean(),
      v.description('allow concurrent execution from multiple nodes'),
    ),
  }),
)

export type ConditionOptions = v.InferOutput<typeof ConditionOptionsSchema>

export const EventConditionsSchema = v.partial(
  v.object({
    fs_events: v.array(
      v.picklist([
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
    provider_events: v.array(v.picklist(['add', 'update', 'delete'])),
    schedules: v.array(ScheduleSchema),
    idp_login_event: v.pipe(
      v.union([v.literal(0), v.literal(1), v.literal(2)]),
      v.description(
        'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
      ),
    ),
    options: ConditionOptionsSchema,
  }),
)

export type EventConditions = v.InferOutput<typeof EventConditionsSchema>

export const BaseEventRuleSchema = v.partial(
  v.object({
    id: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
    ),
    name: v.pipe(v.string(), v.description('unique name')),
    status: v.pipe(
      v.union([v.literal(0), v.literal(1)]),
      v.description('status:\n  * `0` disabled\n  * `1` enabled\n'),
    ),
    description: v.pipe(v.string(), v.description('optional description')),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in millisecond'),
    ),
    trigger: EventTriggerTypesSchema,
    conditions: EventConditionsSchema,
  }),
)

export type BaseEventRule = v.InferOutput<typeof BaseEventRuleSchema>

export const EventRuleSchema = v.intersect([
  BaseEventRuleSchema,
  v.partial(v.object({ actions: v.array(EventActionSchema) })),
])

export type EventRule = v.InferOutput<typeof EventRuleSchema>

export const BackupDataSchema = v.partial(
  v.object({
    users: v.array(UserSchema),
    folders: v.array(BaseVirtualFolderSchema),
    groups: v.array(GroupSchema),
    admins: v.array(AdminSchema),
    api_keys: v.array(APIKeySchema),
    shares: v.array(ShareSchema),
    event_actions: v.array(EventActionSchema),
    event_rules: v.array(EventRuleSchema),
    roles: v.array(RoleSchema),
    version: v.pipe(v.number(), v.integer()),
  }),
)

export type BackupData = v.InferOutput<typeof BackupDataSchema>

export const PwdChangeSchema = v.partial(
  v.object({ current_password: v.string(), new_password: v.string() }),
)

export type PwdChange = v.InferOutput<typeof PwdChangeSchema>

export const DirEntrySchema = v.partial(
  v.object({
    name: v.pipe(
      v.string(),
      v.description(
        'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
      ),
    ),
    size: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('file size, omitted for folders and non regular files'),
    ),
    mode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
      ),
    ),
    last_modified: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type DirEntry = v.InferOutput<typeof DirEntrySchema>

export const FsEventSchema = v.partial(
  v.object({
    id: v.string(),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('unix timestamp in nanoseconds'),
    ),
    action: FsEventActionSchema,
    username: v.string(),
    fs_path: v.string(),
    fs_target_path: v.string(),
    virtual_path: v.string(),
    virtual_target_path: v.string(),
    ssh_cmd: v.string(),
    file_size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    elapsed: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('elapsed time as milliseconds'),
    ),
    status: FsEventStatusSchema,
    protocol: EventProtocolsSchema,
    ip: v.string(),
    session_id: v.string(),
    fs_provider: FsProvidersSchema,
    bucket: v.string(),
    endpoint: v.string(),
    open_flags: v.string(),
    role: v.string(),
    instance_id: v.string(),
  }),
)

export type FsEvent = v.InferOutput<typeof FsEventSchema>

export const ProviderEventSchema = v.partial(
  v.object({
    id: v.string(),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('unix timestamp in nanoseconds'),
    ),
    action: ProviderEventActionSchema,
    username: v.string(),
    ip: v.string(),
    object_type: ProviderEventObjectTypeSchema,
    object_name: v.string(),
    object_data: v.pipe(
      v.string(),
      v.description('base64 of the JSON serialized object with sensitive fields removed'),
    ),
    role: v.string(),
    instance_id: v.string(),
  }),
)

export type ProviderEvent = v.InferOutput<typeof ProviderEventSchema>

export const LogEventSchema = v.partial(
  v.object({
    id: v.string(),
    timestamp: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('unix timestamp in nanoseconds'),
    ),
    event: LogEventTypeSchema,
    protocol: EventProtocolsSchema,
    username: v.string(),
    ip: v.string(),
    message: v.string(),
    role: v.string(),
    instance_id: v.string(),
  }),
)

export type LogEvent = v.InferOutput<typeof LogEventSchema>

export const EventActionMinimalSchema = v.partial(
  v.object({
    name: v.string(),
    order: v.pipe(v.pipe(v.number(), v.integer()), v.description('execution order')),
    relation_options: EventActionOptionsSchema,
  }),
)

export type EventActionMinimal = v.InferOutput<typeof EventActionMinimalSchema>

export const EventRuleMinimalSchema = v.intersect([
  BaseEventRuleSchema,
  v.partial(v.object({ actions: v.array(EventActionMinimalSchema) })),
])

export type EventRuleMinimal = v.InferOutput<typeof EventRuleMinimalSchema>

export const IPListEntrySchema = v.partial(
  v.object({
    ipornet: v.pipe(
      v.string(),
      v.description(
        'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
      ),
    ),
    description: v.pipe(v.string(), v.description('optional description')),
    type: IPListTypeSchema,
    mode: IPListModeSchema,
    protocols: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
      ),
    ),
    created_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('creation time as unix timestamp in milliseconds'),
    ),
    updated_at: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('last update time as unix timestamp in millisecond'),
    ),
  }),
)

export type IPListEntry = v.InferOutput<typeof IPListEntrySchema>

export const ApiResponseSchema = v.partial(
  v.object({
    message: v.pipe(v.string(), v.description('message, can be empty')),
    error: v.pipe(v.string(), v.description('error description if any')),
  }),
)

export type ApiResponse = v.InferOutput<typeof ApiResponseSchema>

export const VersionInfoSchema = v.partial(
  v.object({
    version: v.string(),
    build_date: v.string(),
    commit_hash: v.string(),
    features: v.pipe(
      v.array(v.string()),
      v.description(
        'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
      ),
    ),
  }),
)

export type VersionInfo = v.InferOutput<typeof VersionInfoSchema>

export const TokenSchema = v.partial(
  v.object({
    access_token: v.string(),
    expires_at: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Token = v.InferOutput<typeof TokenSchema>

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
  param: v.object({ id: v.string() }),
  query: v.object({
    compress: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'true',
      ),
      v.metadata({ default: true }),
    ),
  }),
})

export const postSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(
    v.object({
      filenames: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', format: 'binary' },
          minItems: 1,
          uniqueItems: true,
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.file()),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  response: ApiResponseSchema,
})

export const getSharesIdFilesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ path: v.string() }),
})

export const getSharesIdDirsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ path: v.string() })),
  response: v.array(DirEntrySchema),
})

export const postSharesIdFileNameHandler = defineHandler({
  param: v.object({ id: v.string(), fileName: v.string() }),
  header: v.partial(
    v.object({
      'x-sftpgo-mtime': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ApiResponseSchema,
})

export const getTokenHandler = defineHandler({
  header: v.partial(v.object({ 'x-sftpgo-otp': v.string() })),
  response: TokenSchema,
})

export const getLogoutHandler = defineHandler({ response: ApiResponseSchema })

export const getUserTokenHandler = defineHandler({
  header: v.partial(v.object({ 'x-sftpgo-otp': v.string() })),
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
  response: v.array(RecoveryCodeSchema),
})

export const postUser2faRecoverycodesHandler = defineHandler({ response: v.array(v.string()) })

export const getUserTotpConfigsHandler = defineHandler({ response: v.array(TOTPConfigSchema) })

export const postUserTotpGenerateHandler = defineHandler({
  json: v.partial(
    v.object({
      config_name: v.pipe(
        v.string(),
        v.description('name of the configuration to use to generate the secret'),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      config_name: v.string(),
      issuer: v.string(),
      secret: v.string(),
      qr_code: v.pipe(v.string(), v.description('QR code png encoded as BASE64')),
    }),
  ),
})

export const postUserTotpValidateHandler = defineHandler({
  json: v.partial(
    v.object({
      config_name: v.pipe(
        v.string(),
        v.description('name of the configuration to use to validate the passcode'),
      ),
      passcode: v.pipe(v.string(), v.description('passcode to validate')),
      secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
    }),
  ),
  response: ApiResponseSchema,
})

export const postUserTotpSaveHandler = defineHandler({
  json: UserTOTPConfigSchema,
  response: ApiResponseSchema,
})

export const getUserSharesHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(ShareSchema),
})

export const postUserSharesHandler = defineHandler({
  json: ShareSchema,
  response: ApiResponseSchema,
})

export const getUserSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ShareSchema,
})

export const putUserSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: ShareSchema,
  response: ApiResponseSchema,
})

export const deleteUserSharesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ApiResponseSchema,
})

export const postUserFileActionsCopyHandler = defineHandler({
  query: v.object({ path: v.string(), target: v.string() }),
  response: ApiResponseSchema,
})

export const postUserFileActionsMoveHandler = defineHandler({
  query: v.object({ path: v.string(), target: v.string() }),
  response: ApiResponseSchema,
})

export const getUserDirsHandler = defineHandler({
  query: v.partial(v.object({ path: v.string() })),
  response: v.array(DirEntrySchema),
})

export const postUserDirsHandler = defineHandler({
  query: v.object({
    path: v.string(),
    mkdir_parents: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
  }),
  response: ApiResponseSchema,
})

export const deleteUserDirsHandler = defineHandler({
  query: v.object({ path: v.string() }),
  response: ApiResponseSchema,
})

export const patchUserDirsHandler = defineHandler({
  query: v.object({ path: v.string(), target: v.string() }),
  response: ApiResponseSchema,
})

export const getUserFilesHandler = defineHandler({ query: v.object({ path: v.string() }) })

export const postUserFilesHandler = defineHandler({
  query: v.partial(
    v.object({
      path: v.string(),
      mkdir_parents: v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  form: v.partial(
    v.object({
      filenames: v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: { type: 'string', format: 'binary' },
          minItems: 1,
          uniqueItems: true,
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.file()),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  ),
  response: ApiResponseSchema,
})

export const deleteUserFilesHandler = defineHandler({
  query: v.object({ path: v.string() }),
  response: ApiResponseSchema,
})

export const patchUserFilesHandler = defineHandler({
  query: v.object({ path: v.string(), target: v.string() }),
  response: ApiResponseSchema,
})

export const postUserFilesUploadHandler = defineHandler({
  query: v.object({
    path: v.string(),
    mkdir_parents: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'boolean' }),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    ),
  }),
  header: v.partial(
    v.object({
      'x-sftpgo-mtime': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ApiResponseSchema,
})

export const patchUserFilesMetadataHandler = defineHandler({
  query: v.object({ path: v.string() }),
  json: v.partial(
    v.object({
      modification_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('File modification time as unix timestamp in milliseconds'),
      ),
    }),
  ),
  response: ApiResponseSchema,
})

export const postUserStreamzipHandler = defineHandler({
  json: v.array(v.pipe(v.string(), v.description('Absolute file or folder path'))),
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
  response: v.array(RecoveryCodeSchema),
})

export const postAdmin2faRecoverycodesHandler = defineHandler({ response: v.array(v.string()) })

export const getAdminTotpConfigsHandler = defineHandler({ response: v.array(TOTPConfigSchema) })

export const postAdminTotpGenerateHandler = defineHandler({
  json: v.partial(
    v.object({
      config_name: v.pipe(
        v.string(),
        v.description('name of the configuration to use to generate the secret'),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      config_name: v.string(),
      issuer: v.string(),
      secret: v.string(),
      url: v.string(),
      qr_code: v.pipe(v.string(), v.description('QR code png encoded as BASE64')),
    }),
  ),
})

export const postAdminTotpValidateHandler = defineHandler({
  json: v.partial(
    v.object({
      config_name: v.pipe(
        v.string(),
        v.description('name of the configuration to use to validate the passcode'),
      ),
      passcode: v.pipe(v.string(), v.description('passcode to validate')),
      secret: v.pipe(v.string(), v.description('secret to use to validate the passcode')),
    }),
  ),
  response: ApiResponseSchema,
})

export const postAdminTotpSaveHandler = defineHandler({
  json: AdminTOTPConfigSchema,
  response: ApiResponseSchema,
})

export const getConnectionsHandler = defineHandler({ response: v.array(ConnectionStatusSchema) })

export const deleteConnectionsConnectionIDHandler = defineHandler({
  param: v.object({ connectionID: v.string() }),
  response: ApiResponseSchema,
})

export const getIplistsTypeHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [1, 2, 3],
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description(
        'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      ),
    ),
  }),
  query: v.object({
    filter: v.optional(v.string()),
    from: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(IPListEntrySchema),
})

export const postIplistsTypeHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [1, 2, 3],
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description(
        'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      ),
    ),
  }),
  json: IPListEntrySchema,
  response: ApiResponseSchema,
})

export const getIplistsTypeIpornetHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [1, 2, 3],
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description(
        'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      ),
    ),
    ipornet: v.string(),
  }),
  response: IPListEntrySchema,
})

export const putIplistsTypeIpornetHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [1, 2, 3],
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description(
        'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      ),
    ),
    ipornet: v.string(),
  }),
  json: IPListEntrySchema,
  response: ApiResponseSchema,
})

export const deleteIplistsTypeIpornetHandler = defineHandler({
  param: v.object({
    type: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({
          type: 'integer',
          enum: [1, 2, 3],
          description:
            'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        }),
        v.transform((input) => Number(input)),
        v.union([v.literal(1), v.literal(2), v.literal(3)]),
      ),
      v.description(
        'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
      ),
    ),
    ipornet: v.string(),
  }),
  response: ApiResponseSchema,
})

export const getDefenderHostsHandler = defineHandler({ response: v.array(DefenderEntrySchema) })

export const getDefenderHostsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: DefenderEntrySchema,
})

export const deleteDefenderHostsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ApiResponseSchema,
})

export const getRetentionUsersChecksHandler = defineHandler({
  response: v.array(RetentionCheckSchema),
})

export const getQuotasUsersScansHandler = defineHandler({ response: v.array(QuotaScanSchema) })

export const postQuotasUsersUsernameScanHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const putQuotasUsersUsernameUsageHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['add', 'reset']),
        v.description(
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        ),
        v.metadata({ examples: ['reset'] }),
      ),
    }),
  ),
  json: QuotaUsageSchema,
  response: ApiResponseSchema,
})

export const putQuotasUsersUsernameTransferUsageHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['add', 'reset']),
        v.description(
          'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
        ),
        v.metadata({ examples: ['reset'] }),
      ),
    }),
  ),
  json: TransferQuotaUsageSchema,
  response: ApiResponseSchema,
})

export const getQuotasFoldersScansHandler = defineHandler({
  response: v.array(FolderQuotaScanSchema),
})

export const postQuotasFoldersNameScanHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const putQuotasFoldersNameUsageHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['add', 'reset']),
        v.description(
          'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
        ),
        v.metadata({ examples: ['reset'] }),
      ),
    }),
  ),
  json: QuotaUsageSchema,
  response: ApiResponseSchema,
})

export const getFoldersHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(BaseVirtualFolderSchema),
})

export const postFoldersHandler = defineHandler({
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: BaseVirtualFolderSchema,
  response: BaseVirtualFolderSchema,
})

export const getFoldersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: BaseVirtualFolderSchema,
})

export const putFoldersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: BaseVirtualFolderSchema,
  response: ApiResponseSchema,
})

export const deleteFoldersNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const getGroupsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(GroupSchema),
})

export const postGroupsHandler = defineHandler({
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: GroupSchema,
  response: GroupSchema,
})

export const getGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: GroupSchema,
})

export const putGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: GroupSchema,
  response: ApiResponseSchema,
})

export const deleteGroupsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const getRolesHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(RoleSchema),
})

export const postRolesHandler = defineHandler({ json: RoleSchema, response: RoleSchema })

export const getRolesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: RoleSchema,
})

export const putRolesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: RoleSchema,
  response: ApiResponseSchema,
})

export const deleteRolesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const getEventactionsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(BaseEventActionSchema),
})

export const postEventactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: BaseEventActionSchema,
  response: BaseEventActionSchema,
})

export const getEventactionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: BaseEventActionSchema,
})

export const putEventactionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: BaseEventActionSchema,
  response: ApiResponseSchema,
})

export const deleteEventactionsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const getEventrulesHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(EventRuleSchema),
})

export const postEventrulesHandler = defineHandler({
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: EventRuleMinimalSchema,
  response: EventRuleSchema,
})

export const getEventrulesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: EventRuleSchema,
})

export const putEventrulesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  json: EventRuleMinimalSchema,
  response: ApiResponseSchema,
})

export const deleteEventrulesNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const postEventrulesRunNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  response: ApiResponseSchema,
})

export const getEventsFsHandler = defineHandler({
  query: v.object({
    start_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    end_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    actions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(FsEventActionSchema),
      ),
    ),
    username: v.optional(v.string()),
    ip: v.optional(v.string()),
    ssh_cmd: v.optional(v.string()),
    fs_provider: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            enum: [0, 1, 2, 3, 4, 5, 6],
            description:
              'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
          }),
          v.transform((input) => Number(input)),
          v.union([
            v.literal(0),
            v.literal(1),
            v.literal(2),
            v.literal(3),
            v.literal(4),
            v.literal(5),
            v.literal(6),
          ]),
        ),
        v.description(
          'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
        ),
      ),
    ),
    bucket: v.optional(v.string()),
    endpoint: v.optional(v.string()),
    protocols: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EventProtocolsSchema),
      ),
    ),
    statuses: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'integer',
            enum: [1, 2, 3],
            description:
              'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [1, 2, 3],
                description:
                  'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
              }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3)]),
            ),
            v.description(
              'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
            ),
          ),
        ),
      ),
    ),
    instance_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    from_id: v.optional(v.string()),
    role: v.optional(v.string()),
    csv_export: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
  }),
  response: v.array(FsEventSchema),
})

export const getEventsProviderHandler = defineHandler({
  query: v.object({
    start_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    end_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    actions: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ProviderEventActionSchema),
      ),
    ),
    username: v.optional(v.string()),
    ip: v.optional(v.string()),
    object_name: v.optional(v.string()),
    object_types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(ProviderEventObjectTypeSchema),
      ),
    ),
    instance_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    from_id: v.optional(v.string()),
    role: v.optional(v.string()),
    csv_export: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    omit_object_data: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
  }),
  response: v.array(ProviderEventSchema),
})

export const getEventsLogsHandler = defineHandler({
  query: v.object({
    start_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    end_timestamp: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ type: 'integer', format: 'int64', minimum: 0 }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      '0',
    ),
    events: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({
          type: 'array',
          items: {
            type: 'integer',
            enum: [1, 2, 3, 4, 5],
            description:
              'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
          },
        }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [1, 2, 3, 4, 5],
                description:
                  'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
              }),
              v.transform((input) => Number(input)),
              v.union([v.literal(1), v.literal(2), v.literal(3), v.literal(4), v.literal(5)]),
            ),
            v.description(
              'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
            ),
          ),
        ),
      ),
    ),
    username: v.optional(v.string()),
    ip: v.optional(v.string()),
    protocols: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(EventProtocolsSchema),
      ),
    ),
    instance_ids: v.optional(
      v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'string' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    from_id: v.optional(v.string()),
    role: v.optional(v.string()),
    csv_export: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.metadata({ type: 'boolean' }),
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        'false',
      ),
      v.metadata({ default: false }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['DESC'] }))),
  }),
  response: v.array(LogEventSchema),
})

export const getApikeysHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(APIKeySchema),
})

export const postApikeysHandler = defineHandler({
  json: APIKeySchema,
  response: v.partial(
    v.object({
      mesage: v.pipe(
        v.string(),
        v.metadata({
          examples: [
            'API key created. This is the only time the API key is visible, please save it.',
          ],
        }),
      ),
      key: v.pipe(v.string(), v.description('generated API key')),
    }),
  ),
})

export const getApikeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: APIKeySchema,
})

export const putApikeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: APIKeySchema,
  response: ApiResponseSchema,
})

export const deleteApikeysIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ApiResponseSchema,
})

export const getAdminsHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(AdminSchema),
})

export const postAdminsHandler = defineHandler({ json: AdminSchema, response: AdminSchema })

export const getAdminsUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: AdminSchema,
})

export const putAdminsUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: AdminSchema,
  response: ApiResponseSchema,
})

export const deleteAdminsUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const putAdminsUsername2faDisableHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const postAdminsUsernameForgotPasswordHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const postAdminsUsernameResetPasswordHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: v.partial(v.object({ code: v.string(), password: v.string() })),
  response: ApiResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: v.object({
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
  }),
  response: v.array(UserSchema),
})

export const postUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  json: UserSchema,
  response: UserSchema,
})

export const getUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      confidential_data: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: UserSchema,
})

export const putUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  query: v.partial(
    v.object({
      disconnect: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
    }),
  ),
  json: UserSchema,
  response: ApiResponseSchema,
})

export const deleteUsersUsernameHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const putUsersUsername2faDisableHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const postUsersUsernameForgotPasswordHandler = defineHandler({
  param: v.object({ username: v.string() }),
  response: ApiResponseSchema,
})

export const postUsersUsernameResetPasswordHandler = defineHandler({
  param: v.object({ username: v.string() }),
  json: v.partial(v.object({ code: v.string(), password: v.string() })),
  response: ApiResponseSchema,
})

export const getStatusHandler = defineHandler({ response: ServicesStatusSchema })

export const getDumpdataHandler = defineHandler({
  query: v.partial(
    v.object({
      'output-file': v.string(),
      'output-data': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
      indent: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1)]),
      ),
      scopes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(DumpDataScopesSchema),
      ),
    }),
  ),
  response: v.union([ApiResponseSchema, BackupDataSchema]),
})

export const getLoaddataHandler = defineHandler({
  query: v.object({
    'scan-quota': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2)]),
      ),
    ),
    mode: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2)]),
      ),
    ),
    'input-file': v.string(),
  }),
  response: ApiResponseSchema,
})

export const postLoaddataHandler = defineHandler({
  query: v.partial(
    v.object({
      'scan-quota': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2)]),
      ),
      mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', enum: [0, 1, 2] }),
        v.transform((input) => Number(input)),
        v.union([v.literal(0), v.literal(1), v.literal(2)]),
      ),
    }),
  ),
  json: BackupDataSchema,
  response: ApiResponseSchema,
})
