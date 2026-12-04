import { t } from 'elysia'

export const PermissionSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
    default: undefined,
  },
)

export const AdminPermissionsSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
    default: undefined,
  },
)

export const FsProvidersSchema = t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
  description:
    'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
  default: undefined,
})

export const EventActionTypesSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15], {
  description:
    'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
  default: undefined,
})

export const FilesystemActionTypesSchema = t.UnionEnum([1, 2, 3, 4, 5, 6], {
  description:
    'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
  default: undefined,
})

export const EventTriggerTypesSchema = t.UnionEnum([1, 2, 3, 4, 5, 6, 7], {
  description:
    'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
  default: undefined,
})

export const LoginMethodsSchema = t.UnionEnum(
  [
    'publickey',
    'password',
    'password-over-SSH',
    'keyboard-interactive',
    'publickey+password',
    'publickey+keyboard-interactive',
    'TLSCertificate',
    'TLSCertificate+password',
  ],
  {
    description:
      'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
    default: undefined,
  },
)

export const SupportedProtocolsSchema = t.UnionEnum(['SSH', 'FTP', 'DAV', 'HTTP'], {
  description:
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
  default: undefined,
})

export const MFAProtocolsSchema = t.UnionEnum(['SSH', 'FTP', 'HTTP'], {
  description:
    'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
  default: undefined,
})

export const EventProtocolsSchema = t.UnionEnum(
  ['SSH', 'SFTP', 'SCP', 'FTP', 'DAV', 'HTTP', 'HTTPShare', 'DataRetention', 'EventAction', 'OIDC'],
  {
    description:
      'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
    default: undefined,
  },
)

export const WebClientOptionsSchema = t.UnionEnum(
  [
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
  ],
  {
    description:
      'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
    default: undefined,
  },
)

export const APIKeyScopeSchema = t.UnionEnum([1, 2], {
  description:
    'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
  default: undefined,
})

export const ShareScopeSchema = t.UnionEnum([1, 2], {
  description: 'Options:\n  * `1` - read scope\n  * `2` - write scope\n',
  default: undefined,
})

export const TOTPHMacAlgoSchema = t.UnionEnum(['sha1', 'sha256', 'sha512'], {
  description: 'Supported HMAC algorithms for Time-based one time passwords',
  default: undefined,
})

export const UserTypeSchema = t.UnionEnum(['', 'LDAPUser', 'OSUser'], {
  description:
    'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
  default: undefined,
})

export const DumpDataScopesSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const LogEventTypeSchema = t.UnionEnum([1, 2, 3, 4, 5], {
  description:
    'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
  default: undefined,
})

export const FsEventStatusSchema = t.UnionEnum([1, 2, 3], {
  description:
    'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
  default: undefined,
})

export const FsEventActionSchema = t.UnionEnum(
  [
    'download',
    'upload',
    'first-upload',
    'first-download',
    'delete',
    'rename',
    'mkdir',
    'rmdir',
    'ssh_cmd',
  ],
  { default: undefined },
)

export const ProviderEventActionSchema = t.UnionEnum(['add', 'update', 'delete'], {
  default: undefined,
})

export const ProviderEventObjectTypeSchema = t.UnionEnum(
  ['user', 'folder', 'group', 'admin', 'api_key', 'share', 'event_action', 'event_rule', 'role'],
  { default: undefined },
)

export const SSHAuthenticationsSchema = t.UnionEnum(
  [
    'publickey',
    'password',
    'keyboard-interactive',
    'publickey+password',
    'publickey+keyboard-interactive',
  ],
  { default: undefined },
)

export const TLSVersionsSchema = t.UnionEnum([12, 13], {
  description: 'TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n',
  default: undefined,
})

export const IPListTypeSchema = t.UnionEnum([1, 2, 3], {
  description:
    'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
  default: undefined,
})

export const IPListModeSchema = t.UnionEnum([1, 2], {
  description:
    'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
  default: undefined,
})

export const TOTPConfigSchema = t.Object({
  name: t.Optional(t.String()),
  issuer: t.Optional(t.String()),
  algo: t.Optional(TOTPHMacAlgoSchema),
})

export const SecretSchema = t.Object(
  {
    status: t.Optional(
      t.UnionEnum(
        [
          'Plain',
          'AES-256-GCM',
          'Secretbox',
          'GCP',
          'AWS',
          'VaultTransit',
          'AzureKeyVault',
          'Redacted',
        ],
        {
          description:
            'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
          default: undefined,
        },
      ),
    ),
    payload: t.Optional(t.String()),
    key: t.Optional(t.String()),
    additional_data: t.Optional(t.String()),
    mode: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: '1 means encrypted using a master key' }),
    ),
  },
  {
    description:
      'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
  },
)

export const RecoveryCodeSchema = t.Object(
  { secret: t.Optional(SecretSchema), used: t.Optional(t.Boolean()) },
  {
    description:
      'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
  },
)

export const BaseTOTPConfigSchema = t.Object({
  enabled: t.Optional(t.Boolean()),
  config_name: t.Optional(
    t.String({
      description:
        'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
    }),
  ),
  secret: t.Optional(SecretSchema),
})

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export const UserTOTPConfigSchema = t.Intersect([
  BaseTOTPConfigSchema,
  t.Object({
    protocols: t.Optional(
      t.Array(MFAProtocolsSchema, {
        description:
          'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
      }),
    ),
  }),
])

export const PatternsFilterSchema = t.Object({
  path: t.Optional(
    t.String({
      description:
        'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
    }),
  ),
  allowed_patterns: t.Optional(
    t.Array(t.String(), {
      example: ['*.jpg', 'a*b?.png'],
      description:
        'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
    }),
  ),
  denied_patterns: t.Optional(
    t.Array(t.String(), {
      example: ['*.zip'],
      description: 'list of, case insensitive, denied shell like patterns',
    }),
  ),
  deny_policy: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
      default: undefined,
    }),
  ),
})

export const HooksFilterSchema = t.Object(
  {
    external_auth_disabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'If true, the external auth hook, if defined, will not be executed',
      }),
    ),
    pre_login_disabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'If true, the pre-login hook, if defined, will not be executed',
      }),
    ),
    check_password_disabled: t.Optional(
      t.Boolean({
        example: false,
        description: 'If true, the check password hook, if defined, will not be executed',
      }),
    ),
  },
  { description: 'User specific hook overrides' },
)

export const BandwidthLimitSchema = t.Object({
  sources: t.Optional(
    t.Array(t.String(), {
      description:
        'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
    }),
  ),
  upload_bandwidth: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
})

export const TimePeriodSchema = t.Object({
  day_of_week: t.Optional(
    t.UnionEnum([0, 1, 2, 3, 4, 5, 6], {
      description: 'Day of week, 0 Sunday, 6 Saturday',
      default: undefined,
    }),
  ),
  from: t.Optional(t.String({ description: 'Start time in HH:MM format' })),
  to: t.Optional(t.String({ description: 'End time in HH:MM format' })),
})

export const BaseUserFiltersSchema = t.Object(
  {
    allowed_ip: t.Optional(
      t.Array(t.String(), {
        example: ['192.0.2.0/24', '2001:db8::/32'],
        description:
          'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
      }),
    ),
    denied_ip: t.Optional(
      t.Array(t.String(), {
        example: ['172.16.0.0/16'],
        description:
          'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
      }),
    ),
    denied_login_methods: t.Optional(
      t.Array(LoginMethodsSchema, {
        description: 'if null or empty any available login method is allowed',
      }),
    ),
    denied_protocols: t.Optional(
      t.Array(SupportedProtocolsSchema, {
        description: 'if null or empty any available protocol is allowed',
      }),
    ),
    file_patterns: t.Optional(
      t.Array(PatternsFilterSchema, {
        description:
          'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
      }),
    ),
    max_upload_file_size: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description:
          'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
      }),
    ),
    tls_username: t.Optional(
      t.String({
        description:
          'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
      }),
    ),
    hooks: t.Optional(HooksFilterSchema),
    disable_fs_checks: t.Optional(
      t.Boolean({
        example: false,
        description:
          "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
      }),
    ),
    web_client: t.Optional(
      t.Array(WebClientOptionsSchema, {
        description: 'WebClient/user REST API related configuration options',
      }),
    ),
    allow_api_key_auth: t.Optional(
      t.Boolean({
        description: 'API key authentication allows to impersonate this user with an API key',
      }),
    ),
    user_type: t.Optional(UserTypeSchema),
    bandwidth_limits: t.Optional(t.Array(BandwidthLimitSchema)),
    external_auth_cache_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
      }),
    ),
    start_directory: t.Optional(
      t.String({
        description:
          'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
      }),
    ),
    two_factor_protocols: t.Optional(
      t.Array(MFAProtocolsSchema, {
        description: 'Defines protocols that require two factor authentication',
      }),
    ),
    ftp_security: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
        default: undefined,
      }),
    ),
    is_anonymous: t.Optional(
      t.Boolean({
        description:
          'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
      }),
    ),
    default_shares_expiration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
      }),
    ),
    max_shares_expiration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
      }),
    ),
    password_expiration: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The password expires after the defined number of days. 0 means no expiration',
      }),
    ),
    password_strength: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
      }),
    ),
    access_time: t.Optional(t.Array(TimePeriodSchema)),
  },
  { description: 'Additional user options' },
)

export const UserFiltersSchema = t.Intersect([
  BaseUserFiltersSchema,
  t.Object({
    require_password_change: t.Optional(
      t.Boolean({ description: 'User must change password from WebClient/REST API at next login' }),
    ),
    totp_config: t.Optional(UserTOTPConfigSchema),
    recovery_codes: t.Optional(t.Array(RecoveryCodeSchema)),
    tls_certs: t.Optional(t.Array(t.String())),
    additional_emails: t.Optional(t.Array(t.String({ format: 'email' }))),
  }),
])

export const S3ConfigSchema = t.Object(
  {
    bucket: t.Optional(t.String({ minLength: 1 })),
    region: t.Optional(t.String({ minLength: 1 })),
    access_key: t.Optional(t.String()),
    access_secret: t.Optional(SecretSchema),
    sse_customer_key: t.Optional(SecretSchema),
    role_arn: t.Optional(t.String({ description: 'Optional IAM Role ARN to assume' })),
    session_token: t.Optional(
      t.String({
        description:
          'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
      }),
    ),
    endpoint: t.Optional(t.String({ description: 'optional endpoint' })),
    storage_class: t.Optional(t.String()),
    acl: t.Optional(
      t.String({
        description:
          'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
      }),
    ),
    upload_part_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
      }),
    ),
    upload_concurrency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    upload_part_max_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
      }),
    ),
    download_part_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
      }),
    ),
    download_concurrency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
      }),
    ),
    download_part_max_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
      }),
    ),
    force_path_style: t.Optional(
      t.Boolean({
        description:
          'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
      }),
    ),
    key_prefix: t.Optional(
      t.String({
        example: 'folder/subfolder/',
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
      }),
    ),
  },
  { description: 'S3 Compatible Object Storage configuration details' },
)

export const GCSConfigSchema = t.Object(
  {
    bucket: t.Optional(t.String({ minLength: 1 })),
    credentials: t.Optional(SecretSchema),
    automatic_credentials: t.Optional(
      t.UnionEnum([0, 1], {
        description:
          "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
        default: undefined,
      }),
    ),
    storage_class: t.Optional(t.String()),
    acl: t.Optional(
      t.String({
        description:
          'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
      }),
    ),
    key_prefix: t.Optional(
      t.String({
        example: 'folder/subfolder/',
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
      }),
    ),
    upload_part_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
      }),
    ),
    upload_part_max_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
      }),
    ),
  },
  {
    description:
      'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
  },
)

export const AzureBlobFsConfigSchema = t.Object(
  {
    container: t.Optional(t.String()),
    account_name: t.Optional(
      t.String({ description: 'Storage Account Name, leave blank to use SAS URL' }),
    ),
    account_key: t.Optional(SecretSchema),
    sas_url: t.Optional(SecretSchema),
    endpoint: t.Optional(
      t.String({
        description:
          'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
      }),
    ),
    upload_part_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
      }),
    ),
    upload_concurrency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    download_part_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
      }),
    ),
    download_concurrency: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
      }),
    ),
    access_tier: t.Optional(t.UnionEnum(['', 'Archive', 'Hot', 'Cool'], { default: undefined })),
    key_prefix: t.Optional(
      t.String({
        example: 'folder/subfolder/',
        description:
          'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
      }),
    ),
    use_emulator: t.Optional(t.Boolean()),
  },
  { description: 'Azure Blob Storage configuration details' },
)

export const OSFsConfigSchema = t.Object({
  read_buffer_size: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 10,
      description:
        "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
  write_buffer_size: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 10,
      description:
        "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
    }),
  ),
})

export const CryptFsConfigSchema = t.Object(
  {
    passphrase: t.Optional(SecretSchema),
    read_buffer_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
    write_buffer_size: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 10,
        description:
          "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
      }),
    ),
  },
  { description: 'Crypt filesystem configuration details' },
)

export const SFTPFsConfigSchema = t.Object({
  endpoint: t.Optional(t.String({ description: 'remote SFTP endpoint as host:port' })),
  username: t.Optional(
    t.String({
      description:
        'you can specify a password or private key or both. In the latter case the private key will be tried first.',
    }),
  ),
  password: t.Optional(SecretSchema),
  private_key: t.Optional(SecretSchema),
  key_passphrase: t.Optional(SecretSchema),
  fingerprints: t.Optional(
    t.Array(t.String(), {
      description:
        "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
    }),
  ),
  disable_concurrent_reads: t.Optional(
    t.Boolean({
      description:
        'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
    }),
  ),
  buffer_size: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 16,
      example: 2,
      description:
        'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
    }),
  ),
  equality_check_mode: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      default: undefined,
    }),
  ),
})

export const HTTPFsConfigSchema = t.Object({
  endpoint: t.Optional(
    t.String({
      description:
        'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
    }),
  ),
  username: t.Optional(t.String()),
  password: t.Optional(SecretSchema),
  api_key: t.Optional(SecretSchema),
  skip_tls_verify: t.Optional(t.Boolean()),
  equality_check_mode: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
      default: undefined,
    }),
  ),
})

export const FilesystemConfigSchema = t.Object(
  {
    provider: t.Optional(FsProvidersSchema),
    osconfig: t.Optional(OSFsConfigSchema),
    s3config: t.Optional(S3ConfigSchema),
    gcsconfig: t.Optional(GCSConfigSchema),
    azblobconfig: t.Optional(AzureBlobFsConfigSchema),
    cryptconfig: t.Optional(CryptFsConfigSchema),
    sftpconfig: t.Optional(SFTPFsConfigSchema),
    httpconfig: t.Optional(HTTPFsConfigSchema),
  },
  { description: 'Storage filesystem details' },
)

export const BaseVirtualFolderSchema = t.Object(
  {
    id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
    name: t.Optional(t.String({ description: 'unique name for this virtual folder' })),
    mapped_path: t.Optional(
      t.String({ description: 'absolute filesystem path to use as virtual folder' }),
    ),
    description: t.Optional(t.String({ description: 'optional description' })),
    used_quota_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    used_quota_files: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    last_quota_update: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'Last quota update as unix timestamp in milliseconds',
      }),
    ),
    users: t.Optional(
      t.Array(t.String(), { description: 'list of usernames associated with this virtual folder' }),
    ),
    filesystem: t.Optional(FilesystemConfigSchema),
  },
  {
    description:
      'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
  },
)

export const VirtualFolderSchema = t.Intersect(
  [
    BaseVirtualFolderSchema,
    t.Object({
      virtual_path: t.String(),
      quota_size: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        }),
      ),
      quota_files: t.Optional(
        t.Integer({
          format: 'int32',
          minimum: -2147483648,
          maximum: 2147483647,
          description:
            'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        }),
      ),
      subpath: t.Optional(
        t.String({
          maxLength: 191,
          description:
            'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
        }),
      ),
    }),
  ],
  {
    description:
      'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
  },
)

export const GroupMappingSchema = t.Object({
  name: t.Optional(t.String({ description: 'group name' })),
  type: t.Optional(
    t.UnionEnum([1, 2, 3], {
      description:
        'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
      default: undefined,
    }),
  ),
})

export const UserSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  status: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      default: undefined,
    }),
  ),
  username: t.Optional(t.String({ description: 'username is unique' })),
  email: t.Optional(t.String({ format: 'email' })),
  description: t.Optional(
    t.String({ description: 'optional description, for example the user full name' }),
  ),
  expiration_date: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
    }),
  ),
  password: t.Optional(
    t.String({
      description:
        'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
    }),
  ),
  public_keys: t.Optional(
    t.Array(
      t.String({
        example:
          'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
      }),
      { description: 'Public keys in OpenSSH format.' },
    ),
  ),
  has_password: t.Optional(t.Boolean({ description: 'Indicates whether the password is set' })),
  home_dir: t.Optional(
    t.String({
      description:
        'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
    }),
  ),
  virtual_folders: t.Optional(
    t.Array(VirtualFolderSchema, {
      description: 'mapping between virtual SFTPGo paths and virtual folders',
    }),
  ),
  uid: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
    }),
  ),
  gid: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: 0,
      maximum: 2147483647,
      description:
        'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
    }),
  ),
  max_sessions: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    }),
  ),
  quota_size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    }),
  ),
  quota_files: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    }),
  ),
  permissions: t.Optional(
    t.Record(t.String(), t.Array(PermissionSchema, { minItems: 1 }), {
      minProperties: 1,
      example: { '/': ['*'], '/somedir': ['list', 'download'] },
      description:
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
    }),
  ),
  used_quota_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  used_quota_files: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  last_quota_update: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'Last quota update as unix timestamp in milliseconds',
    }),
  ),
  upload_bandwidth: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  upload_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum data transfer allowed for uploads as MB. 0 means no limit',
    }),
  ),
  download_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum data transfer allowed for downloads as MB. 0 means no limit',
    }),
  ),
  total_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
    }),
  ),
  used_upload_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Uploaded size, as bytes, since the last reset',
    }),
  ),
  used_download_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Downloaded size, as bytes, since the last reset',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  last_login: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    }),
  ),
  first_download: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'first download time as unix timestamp in milliseconds',
    }),
  ),
  first_upload: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'first upload time as unix timestamp in milliseconds',
    }),
  ),
  last_password_change: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last password change time as unix timestamp in milliseconds',
    }),
  ),
  filters: t.Optional(UserFiltersSchema),
  filesystem: t.Optional(FilesystemConfigSchema),
  additional_info: t.Optional(
    t.String({ description: 'Free form text field for external systems' }),
  ),
  groups: t.Optional(t.Array(GroupMappingSchema)),
  oidc_custom_fields: t.Optional(
    t.Object(
      {},
      {
        description:
          'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
      },
    ),
  ),
  role: t.Optional(t.String()),
})

export const AdminPreferencesSchema = t.Object({
  hide_user_page_sections: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
    }),
  ),
  default_users_expiration: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Defines the default expiration for newly created users as number of days. 0 means no expiration',
    }),
  ),
})

export const AdminFiltersSchema = t.Object({
  allow_list: t.Optional(
    t.Array(t.String(), {
      example: ['192.0.2.0/24', '2001:db8::/32'],
      description:
        'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
    }),
  ),
  allow_api_key_auth: t.Optional(
    t.Boolean({
      description: 'API key auth allows to impersonate this administrator with an API key',
    }),
  ),
  require_two_factor: t.Optional(t.Boolean()),
  require_password_change: t.Optional(t.Boolean()),
  totp_config: t.Optional(AdminTOTPConfigSchema),
  recovery_codes: t.Optional(t.Array(RecoveryCodeSchema)),
  preferences: t.Optional(AdminPreferencesSchema),
})

export const AdminGroupMappingOptionsSchema = t.Object({
  add_to_users_as: t.Optional(
    t.UnionEnum([0, 1, 2], {
      description:
        "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
      default: undefined,
    }),
  ),
})

export const AdminGroupMappingSchema = t.Object({
  name: t.Optional(t.String({ description: 'group name' })),
  options: t.Optional(AdminGroupMappingOptionsSchema),
})

export const AdminSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  status: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
      default: undefined,
    }),
  ),
  username: t.Optional(t.String({ description: 'username is unique' })),
  description: t.Optional(
    t.String({ description: 'optional description, for example the admin full name' }),
  ),
  password: t.Optional(
    t.String({
      description:
        'Admin password. For security reasons this field is omitted when you search/get admins',
    }),
  ),
  email: t.Optional(t.String({ format: 'email' })),
  permissions: t.Optional(t.Array(AdminPermissionsSchema)),
  filters: t.Optional(AdminFiltersSchema),
  additional_info: t.Optional(t.String({ description: 'Free form text field' })),
  groups: t.Optional(
    t.Array(AdminGroupMappingSchema, {
      description:
        'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  last_login: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    }),
  ),
  role: t.Optional(
    t.String({
      description:
        'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
    }),
  ),
})

export const AdminProfileSchema = t.Object({
  email: t.Optional(t.String({ format: 'email' })),
  description: t.Optional(t.String()),
  allow_api_key_auth: t.Optional(
    t.Boolean({
      description:
        'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
    }),
  ),
})

export const UserProfileSchema = t.Object({
  email: t.Optional(t.String({ format: 'email' })),
  description: t.Optional(t.String()),
  allow_api_key_auth: t.Optional(
    t.Boolean({
      description:
        'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
    }),
  ),
  public_keys: t.Optional(
    t.Array(
      t.String({
        example:
          'ecdsa-sha2-nistp256 AAAAE2VjZHNhLXNoYTItbmlzdHAyNTYAAAAIbmlzdHAyNTYAAABBBEUWwDwEWhTbF0MqAsp/oXK1HR2cElhM8oo1uVmL3ZeDKDiTm4ljMr92wfTgIGDqIoxmVqgYIkAOAhuykAVWBzc= user@host',
        description: 'Public keys in OpenSSH format',
      }),
    ),
  ),
})

export const APIKeySchema = t.Object({
  id: t.Optional(t.String({ description: 'unique key identifier' })),
  name: t.Optional(t.String({ description: 'User friendly key name' })),
  key: t.Optional(
    t.String({
      description:
        'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
    }),
  ),
  scope: t.Optional(APIKeyScopeSchema),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  last_use_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    }),
  ),
  expires_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'expiration time as unix timestamp in milliseconds',
    }),
  ),
  description: t.Optional(t.String({ description: 'optional description' })),
  user: t.Optional(
    t.String({
      description:
        'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
    }),
  ),
  admin: t.Optional(
    t.String({
      description:
        'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
    }),
  ),
})

export const QuotaUsageSchema = t.Object({
  used_quota_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  used_quota_files: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
})

export const TransferQuotaUsageSchema = t.Object({
  used_upload_data_transfer: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The value must be specified as bytes',
    }),
  ),
  used_download_data_transfer: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The value must be specified as bytes',
    }),
  ),
})

export const TransferSchema = t.Object({
  operation_type: t.Optional(
    t.UnionEnum(['upload', 'download'], {
      description: 'Operations:\n  * `upload`\n  * `download`\n',
      default: undefined,
    }),
  ),
  path: t.Optional(t.String({ description: 'file path for the upload/download' })),
  start_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'start time as unix timestamp in milliseconds',
    }),
  ),
  size: t.Optional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'bytes transferred' }),
  ),
})

export const ConnectionStatusSchema = t.Object({
  username: t.Optional(t.String({ description: 'connected username' })),
  connection_id: t.Optional(t.String({ description: 'unique connection identifier' })),
  client_version: t.Optional(t.String({ description: 'client version' })),
  remote_address: t.Optional(t.String({ description: 'Remote address for the connected client' })),
  connection_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'connection time as unix timestamp in milliseconds',
    }),
  ),
  command: t.Optional(t.String({ description: 'Last SSH/FTP command or WebDAV method' })),
  last_activity: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last client activity as unix timestamp in milliseconds',
    }),
  ),
  protocol: t.Optional(t.UnionEnum(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV'], { default: undefined })),
  active_transfers: t.Optional(t.Array(TransferSchema)),
  node: t.Optional(
    t.String({ description: 'Node identifier, omitted for single node installations' }),
  ),
})

export const FolderRetentionSchema = t.Object({
  path: t.Optional(
    t.String({
      example: '/',
      description:
        'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
    }),
  ),
  retention: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 24,
      description:
        'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
    }),
  ),
  delete_empty_dirs: t.Optional(
    t.Boolean({ description: 'if enabled, empty directories will be deleted' }),
  ),
})

export const RetentionCheckSchema = t.Object({
  username: t.Optional(t.String({ description: 'username to which the retention check refers' })),
  folders: t.Optional(t.Array(FolderRetentionSchema)),
  start_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'check start time as unix timestamp in milliseconds',
    }),
  ),
})

export const QuotaScanSchema = t.Object({
  username: t.Optional(t.String({ description: 'username to which the quota scan refers' })),
  start_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'scan start time as unix timestamp in milliseconds',
    }),
  ),
})

export const FolderQuotaScanSchema = t.Object({
  name: t.Optional(t.String({ description: 'folder name to which the quota scan refers' })),
  start_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'scan start time as unix timestamp in milliseconds',
    }),
  ),
})

export const DefenderEntrySchema = t.Object({
  id: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  score: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
    }),
  ),
  ban_time: t.Optional(
    t.Date({
      description:
        'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
    }),
  ),
})

export const SSHHostKeySchema = t.Object({
  path: t.Optional(t.String()),
  fingerprint: t.Optional(t.String()),
  algorithms: t.Optional(t.Array(t.String())),
})

export const SSHBindingSchema = t.Object({
  address: t.Optional(t.String({ description: 'TCP address the server listen on' })),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the port used for serving requests' }),
  ),
  apply_proxy_config: t.Optional(
    t.Boolean({ description: 'apply the proxy configuration, if any' }),
  ),
})

export const WebDAVBindingSchema = t.Object({
  address: t.Optional(t.String({ description: 'TCP address the server listen on' })),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the port used for serving requests' }),
  ),
  enable_https: t.Optional(t.Boolean()),
  min_tls_version: t.Optional(TLSVersionsSchema),
  client_auth_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        '1 means that client certificate authentication is required in addition to HTTP basic authentication',
    }),
  ),
  tls_cipher_suites: t.Optional(
    t.Array(t.String(), {
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    }),
  ),
  prefix: t.Optional(
    t.String({
      description:
        'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
    }),
  ),
  proxy_allowed: t.Optional(
    t.Array(t.String(), {
      description: 'List of IP addresses and IP ranges allowed to set proxy headers',
    }),
  ),
})

export const PassiveIPOverrideSchema = t.Object({
  networks: t.Optional(t.Array(t.String())),
  ip: t.Optional(t.String()),
})

export const FTPDBindingSchema = t.Object({
  address: t.Optional(t.String({ description: 'TCP address the server listen on' })),
  port: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'the port used for serving requests' }),
  ),
  apply_proxy_config: t.Optional(
    t.Boolean({ description: 'apply the proxy configuration, if any' }),
  ),
  tls_mode: t.Optional(
    t.UnionEnum([0, 1, 2], {
      description:
        'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
      default: undefined,
    }),
  ),
  min_tls_version: t.Optional(TLSVersionsSchema),
  force_passive_ip: t.Optional(
    t.String({ description: 'External IP address for passive connections' }),
  ),
  passive_ip_overrides: t.Optional(t.Array(PassiveIPOverrideSchema)),
  client_auth_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        '1 means that client certificate authentication is required in addition to FTP authentication',
    }),
  ),
  tls_cipher_suites: t.Optional(
    t.Array(t.String(), {
      description:
        'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
    }),
  ),
  passive_connections_security: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      default: undefined,
    }),
  ),
  active_connections_security: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
      default: undefined,
    }),
  ),
  ignore_ascii_transfer_type: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
      default: undefined,
    }),
  ),
  debug: t.Optional(t.Boolean({ description: 'If enabled any FTP command will be logged' })),
})

export const SSHServiceStatusSchema = t.Object({
  is_active: t.Optional(t.Boolean()),
  bindings: t.Optional(t.Union([t.Array(SSHBindingSchema), t.Null()])),
  host_keys: t.Optional(t.Union([t.Array(SSHHostKeySchema), t.Null()])),
  ssh_commands: t.Optional(t.Array(t.String())),
  authentications: t.Optional(t.Array(SSHAuthenticationsSchema)),
  public_key_algorithms: t.Optional(t.Array(t.String())),
  macs: t.Optional(t.Array(t.String())),
  kex_algorithms: t.Optional(t.Array(t.String())),
  ciphers: t.Optional(t.Array(t.String())),
})

export const FTPPassivePortRangeSchema = t.Object({
  start: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  end: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FTPServiceStatusSchema = t.Object({
  is_active: t.Optional(t.Boolean()),
  bindings: t.Optional(t.Union([t.Array(FTPDBindingSchema), t.Null()])),
  passive_port_range: t.Optional(FTPPassivePortRangeSchema),
})

export const WebDAVServiceStatusSchema = t.Object({
  is_active: t.Optional(t.Boolean()),
  bindings: t.Optional(t.Union([t.Array(WebDAVBindingSchema), t.Null()])),
})

export const DataProviderStatusSchema = t.Object({
  is_active: t.Optional(t.Boolean()),
  driver: t.Optional(t.String()),
  error: t.Optional(t.String()),
})

export const MFAStatusSchema = t.Object({
  is_active: t.Optional(t.Boolean()),
  totp_configs: t.Optional(t.Array(TOTPConfigSchema)),
})

export const ServicesStatusSchema = t.Object({
  ssh: t.Optional(SSHServiceStatusSchema),
  ftp: t.Optional(FTPServiceStatusSchema),
  webdav: t.Optional(WebDAVServiceStatusSchema),
  data_provider: t.Optional(DataProviderStatusSchema),
  defender: t.Optional(t.Object({ is_active: t.Optional(t.Boolean()) })),
  mfa: t.Optional(MFAStatusSchema),
  allow_list: t.Optional(t.Object({ is_active: t.Optional(t.Boolean()) })),
  rate_limiters: t.Optional(
    t.Object({
      is_active: t.Optional(t.Boolean()),
      protocols: t.Optional(t.Array(t.String({ example: 'SSH' }))),
    }),
  ),
})

export const ShareSchema = t.Object({
  id: t.Optional(t.String({ description: 'auto-generated unique share identifier' })),
  name: t.Optional(t.String()),
  description: t.Optional(t.String({ description: 'optional description' })),
  scope: t.Optional(ShareScopeSchema),
  paths: t.Optional(
    t.Array(t.String(), {
      example: ['/dir1', '/dir2/file.txt', '/dir3/subdir'],
      description:
        'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
    }),
  ),
  username: t.Optional(t.String()),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  last_use_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last use time as unix timestamp in milliseconds',
    }),
  ),
  expires_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
    }),
  ),
  password: t.Optional(
    t.String({
      description:
        'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
    }),
  ),
  max_tokens: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'maximum allowed access tokens. 0 means no limit',
    }),
  ),
  used_tokens: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  allow_from: t.Optional(
    t.Array(t.String(), {
      example: ['192.0.2.0/24', '2001:db8::/32'],
      description:
        'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
    }),
  ),
})

export const GroupUserSettingsSchema = t.Object({
  home_dir: t.Optional(t.String()),
  max_sessions: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
    }),
  ),
  quota_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  quota_files: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  permissions: t.Optional(
    t.Record(t.String(), t.Array(PermissionSchema, { minItems: 1 }), {
      minProperties: 1,
      example: { '/': ['*'], '/somedir': ['list', 'download'] },
      description:
        'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
    }),
  ),
  upload_bandwidth: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  download_bandwidth: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
    }),
  ),
  upload_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum data transfer allowed for uploads as MB',
    }),
  ),
  download_data_transfer: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum data transfer allowed for downloads as MB',
    }),
  ),
  total_data_transfer: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Maximum total data transfer as MB' }),
  ),
  expires_in: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Account expiration in number of days from creation. 0 means no expiration',
    }),
  ),
  filters: t.Optional(BaseUserFiltersSchema),
  filesystem: t.Optional(FilesystemConfigSchema),
})

export const RoleSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  name: t.Optional(t.String({ description: 'name is unique' })),
  description: t.Optional(t.String({ description: 'optional description' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  users: t.Optional(
    t.Array(t.String(), { description: 'list of usernames associated with this group' }),
  ),
  admins: t.Optional(
    t.Array(t.String(), { description: 'list of admins usernames associated with this group' }),
  ),
})

export const GroupSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  name: t.Optional(t.String({ description: 'name is unique' })),
  description: t.Optional(t.String({ description: 'optional description' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in milliseconds',
    }),
  ),
  user_settings: t.Optional(GroupUserSettingsSchema),
  virtual_folders: t.Optional(
    t.Array(VirtualFolderSchema, {
      description: 'mapping between virtual SFTPGo paths and folders',
    }),
  ),
  users: t.Optional(
    t.Array(t.String(), { description: 'list of usernames associated with this group' }),
  ),
  admins: t.Optional(
    t.Array(t.String(), { description: 'list of admins usernames associated with this group' }),
  ),
})

export const KeyValueSchema = t.Object({
  key: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const HTTPPartSchema = t.Object({
  name: t.Optional(t.String()),
  headers: t.Optional(
    t.Array(KeyValueSchema, {
      description:
        'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
    }),
  ),
  filepath: t.Optional(t.String({ description: 'path to the file to be sent as an attachment' })),
  body: t.Optional(t.String()),
})

export const EventActionHTTPConfigSchema = t.Object({
  endpoint: t.Optional(t.String({ example: 'https://example.com', description: 'HTTP endpoint' })),
  username: t.Optional(t.String()),
  password: t.Optional(SecretSchema),
  headers: t.Optional(t.Array(KeyValueSchema, { description: 'headers to add' })),
  timeout: t.Optional(
    t.Integer({
      minimum: 1,
      maximum: 180,
      description: 'Ignored for multipart requests with files as attachments',
    }),
  ),
  skip_tls_verify: t.Optional(
    t.Boolean({
      description:
        'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
    }),
  ),
  method: t.Optional(t.UnionEnum(['GET', 'POST', 'PUT', 'DELETE'], { default: undefined })),
  query_parameters: t.Optional(t.Array(KeyValueSchema)),
  body: t.Optional(t.String({ description: 'HTTP POST/PUT body' })),
  parts: t.Optional(
    t.Array(HTTPPartSchema, {
      description:
        'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
    }),
  ),
})

export const EventActionCommandConfigSchema = t.Object({
  cmd: t.Optional(t.String({ description: 'absolute path to the command to execute' })),
  args: t.Optional(t.Array(t.String(), { description: 'command line arguments' })),
  timeout: t.Optional(t.Integer({ minimum: 1, maximum: 120 })),
  env_vars: t.Optional(t.Array(KeyValueSchema)),
})

export const EventActionEmailConfigSchema = t.Object({
  recipients: t.Optional(t.Array(t.String())),
  bcc: t.Optional(t.Array(t.String())),
  subject: t.Optional(t.String()),
  body: t.Optional(t.String()),
  content_type: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'Content type:\n  * `0` text/plain\n  * `1` text/html\n',
      default: undefined,
    }),
  ),
  attachments: t.Optional(
    t.Array(t.String(), {
      description: 'list of file paths to attach. The total size is limited to 10 MB',
    }),
  ),
})

export const EventActionDataRetentionConfigSchema = t.Object({
  folders: t.Optional(t.Array(FolderRetentionSchema)),
})

export const RenameConfigSchema = t.Intersect([
  KeyValueSchema,
  t.Object({
    update_modtime: t.Optional(
      t.Boolean({
        description:
          'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
      }),
    ),
  }),
])

export const EventActionFsCompressSchema = t.Object({
  name: t.Optional(
    t.String({
      description: 'Full path to the (zip) archive to create. The parent dir must exist',
    }),
  ),
  paths: t.Optional(t.Array(t.String(), { description: 'paths to add the archive' })),
})

export const EventActionFilesystemConfigSchema = t.Object({
  type: t.Optional(FilesystemActionTypesSchema),
  renames: t.Optional(t.Array(RenameConfigSchema)),
  mkdirs: t.Optional(t.Array(t.String())),
  deletes: t.Optional(t.Array(t.String())),
  exist: t.Optional(t.Array(t.String())),
  copy: t.Optional(t.Array(KeyValueSchema)),
  compress: t.Optional(EventActionFsCompressSchema),
})

export const EventActionPasswordExpirationSchema = t.Object({
  threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
    }),
  ),
})

export const EventActionUserInactivitySchema = t.Object({
  disable_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Inactivity threshold, in days, before disabling the account',
    }),
  ),
  delete_threshold: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Inactivity threshold, in days, before deleting the account',
    }),
  ),
})

export const EventActionIDPAccountCheckSchema = t.Object({
  mode: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
      default: undefined,
    }),
  ),
  template_user: t.Optional(t.String({ description: 'SFTPGo user template in JSON format' })),
  template_admin: t.Optional(t.String({ description: 'SFTPGo admin template in JSON format' })),
})

export const BaseEventActionOptionsSchema = t.Object({
  http_config: t.Optional(EventActionHTTPConfigSchema),
  cmd_config: t.Optional(EventActionCommandConfigSchema),
  email_config: t.Optional(EventActionEmailConfigSchema),
  retention_config: t.Optional(EventActionDataRetentionConfigSchema),
  fs_config: t.Optional(EventActionFilesystemConfigSchema),
  pwd_expiration_config: t.Optional(EventActionPasswordExpirationSchema),
  user_inactivity_config: t.Optional(EventActionUserInactivitySchema),
  idp_config: t.Optional(EventActionIDPAccountCheckSchema),
})

export const BaseEventActionSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  name: t.Optional(t.String({ description: 'unique name' })),
  description: t.Optional(t.String({ description: 'optional description' })),
  type: t.Optional(EventActionTypesSchema),
  options: t.Optional(BaseEventActionOptionsSchema),
  rules: t.Optional(
    t.Array(t.String(), { description: 'list of event rules names associated with this action' }),
  ),
})

export const EventActionOptionsSchema = t.Object({
  is_failure_action: t.Optional(t.Boolean()),
  stop_on_failure: t.Optional(t.Boolean()),
  execute_sync: t.Optional(t.Boolean()),
})

export const EventActionSchema = t.Intersect([
  BaseEventActionSchema,
  t.Object({
    order: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'execution order' })),
    relation_options: t.Optional(EventActionOptionsSchema),
  }),
])

export const ScheduleSchema = t.Object({
  hour: t.Optional(t.String()),
  day_of_week: t.Optional(t.String()),
  day_of_month: t.Optional(t.String()),
  month: t.Optional(t.String()),
})

export const ConditionPatternSchema = t.Object({
  pattern: t.Optional(t.String()),
  inverse_match: t.Optional(t.Boolean()),
})

export const ConditionOptionsSchema = t.Object({
  names: t.Optional(t.Array(ConditionPatternSchema)),
  group_names: t.Optional(t.Array(ConditionPatternSchema)),
  role_names: t.Optional(t.Array(ConditionPatternSchema)),
  fs_paths: t.Optional(
    t.Array(ConditionPatternSchema, {
      description:
        'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
    }),
  ),
  protocols: t.Optional(
    t.Array(
      t.UnionEnum(['SFTP', 'SCP', 'SSH', 'FTP', 'DAV', 'HTTP', 'HTTPShare', 'OIDC'], {
        default: undefined,
      }),
    ),
  ),
  provider_objects: t.Optional(
    t.Array(
      t.UnionEnum(['user', 'group', 'admin', 'api_key', 'share', 'event_action', 'event_rule'], {
        default: undefined,
      }),
    ),
  ),
  min_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  max_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  event_statuses: t.Optional(
    t.Array(
      t.UnionEnum([1, 2, 3], {
        description: 'Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n',
        default: undefined,
      }),
    ),
  ),
  concurrent_execution: t.Optional(
    t.Boolean({ description: 'allow concurrent execution from multiple nodes' }),
  ),
})

export const EventConditionsSchema = t.Object({
  fs_events: t.Optional(
    t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
    ),
  ),
  provider_events: t.Optional(
    t.Array(t.UnionEnum(['add', 'update', 'delete'], { default: undefined })),
  ),
  schedules: t.Optional(t.Array(ScheduleSchema)),
  idp_login_event: t.Optional(
    t.UnionEnum([0, 1, 2], {
      description:
        'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
      default: undefined,
    }),
  ),
  options: t.Optional(ConditionOptionsSchema),
})

export const BaseEventRuleSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 2147483647 })),
  name: t.Optional(t.String({ description: 'unique name' })),
  status: t.Optional(
    t.UnionEnum([0, 1], {
      description: 'status:\n  * `0` disabled\n  * `1` enabled\n',
      default: undefined,
    }),
  ),
  description: t.Optional(t.String({ description: 'optional description' })),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in millisecond',
    }),
  ),
  trigger: t.Optional(EventTriggerTypesSchema),
  conditions: t.Optional(EventConditionsSchema),
})

export const EventRuleSchema = t.Intersect([
  BaseEventRuleSchema,
  t.Object({ actions: t.Optional(t.Array(EventActionSchema)) }),
])

export const BackupDataSchema = t.Object({
  users: t.Optional(t.Array(UserSchema)),
  folders: t.Optional(t.Array(BaseVirtualFolderSchema)),
  groups: t.Optional(t.Array(GroupSchema)),
  admins: t.Optional(t.Array(AdminSchema)),
  api_keys: t.Optional(t.Array(APIKeySchema)),
  shares: t.Optional(t.Array(ShareSchema)),
  event_actions: t.Optional(t.Array(EventActionSchema)),
  event_rules: t.Optional(t.Array(EventRuleSchema)),
  roles: t.Optional(t.Array(RoleSchema)),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const PwdChangeSchema = t.Object({
  current_password: t.Optional(t.String()),
  new_password: t.Optional(t.String()),
})

export const DirEntrySchema = t.Object({
  name: t.Optional(
    t.String({
      description:
        'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
    }),
  ),
  size: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'file size, omitted for folders and non regular files',
    }),
  ),
  mode: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
    }),
  ),
  last_modified: t.Optional(t.Date()),
})

export const FsEventSchema = t.Object({
  id: t.Optional(t.String()),
  timestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'unix timestamp in nanoseconds',
    }),
  ),
  action: t.Optional(FsEventActionSchema),
  username: t.Optional(t.String()),
  fs_path: t.Optional(t.String()),
  fs_target_path: t.Optional(t.String()),
  virtual_path: t.Optional(t.String()),
  virtual_target_path: t.Optional(t.String()),
  ssh_cmd: t.Optional(t.String()),
  file_size: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  elapsed: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'elapsed time as milliseconds',
    }),
  ),
  status: t.Optional(FsEventStatusSchema),
  protocol: t.Optional(EventProtocolsSchema),
  ip: t.Optional(t.String()),
  session_id: t.Optional(t.String()),
  fs_provider: t.Optional(FsProvidersSchema),
  bucket: t.Optional(t.String()),
  endpoint: t.Optional(t.String()),
  open_flags: t.Optional(t.String()),
  role: t.Optional(t.String()),
  instance_id: t.Optional(t.String()),
})

export const ProviderEventSchema = t.Object({
  id: t.Optional(t.String()),
  timestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'unix timestamp in nanoseconds',
    }),
  ),
  action: t.Optional(ProviderEventActionSchema),
  username: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  object_type: t.Optional(ProviderEventObjectTypeSchema),
  object_name: t.Optional(t.String()),
  object_data: t.Optional(
    t.String({
      format: 'byte',
      description: 'base64 of the JSON serialized object with sensitive fields removed',
    }),
  ),
  role: t.Optional(t.String()),
  instance_id: t.Optional(t.String()),
})

export const LogEventSchema = t.Object({
  id: t.Optional(t.String()),
  timestamp: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'unix timestamp in nanoseconds',
    }),
  ),
  event: t.Optional(LogEventTypeSchema),
  protocol: t.Optional(EventProtocolsSchema),
  username: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  message: t.Optional(t.String()),
  role: t.Optional(t.String()),
  instance_id: t.Optional(t.String()),
})

export const EventActionMinimalSchema = t.Object({
  name: t.Optional(t.String()),
  order: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'execution order' })),
  relation_options: t.Optional(EventActionOptionsSchema),
})

export const EventRuleMinimalSchema = t.Intersect([
  BaseEventRuleSchema,
  t.Object({ actions: t.Optional(t.Array(EventActionMinimalSchema)) }),
])

export const IPListEntrySchema = t.Object({
  ipornet: t.Optional(
    t.String({
      description:
        'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
    }),
  ),
  description: t.Optional(t.String({ description: 'optional description' })),
  type: t.Optional(IPListTypeSchema),
  mode: t.Optional(IPListModeSchema),
  protocols: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
    }),
  ),
  created_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'creation time as unix timestamp in milliseconds',
    }),
  ),
  updated_at: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'last update time as unix timestamp in millisecond',
    }),
  ),
})

export const ApiResponseSchema = t.Object({
  message: t.Optional(t.String({ description: 'message, can be empty' })),
  error: t.Optional(t.String({ description: 'error description if any' })),
})

export const VersionInfoSchema = t.Object({
  version: t.Optional(t.String()),
  build_date: t.Optional(t.String()),
  commit_hash: t.Optional(t.String()),
  features: t.Optional(
    t.Array(t.String(), {
      description:
        'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
    }),
  ),
})

export const TokenSchema = t.Object({
  access_token: t.Optional(t.String()),
  expires_at: t.Optional(t.Date()),
})
