import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PermissionSchema = type
  .enumerated(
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
  )
  .describe(
    'Permissions:\n  * `*` - all permissions are granted\n  * `list` - list items is allowed\n  * `download` - download files is allowed\n  * `upload` - upload files is allowed\n  * `overwrite` - overwrite an existing file, while uploading, is allowed. upload permission is required to allow file overwrite\n  * `delete` - delete files or directories is allowed\n  * `delete_files` - delete files is allowed\n  * `delete_dirs` - delete directories is allowed\n  * `rename` - rename files or directories is allowed\n  * `rename_files` - rename files is allowed\n  * `rename_dirs` - rename directories is allowed\n  * `create_dirs` - create directories is allowed\n  * `create_symlinks` - accepted for compatibility, without effect: clients cannot create symbolic links\n  * `chmod` changing file or directory permissions is allowed\n  * `chown` changing file or directory owner and group is allowed\n  * `chtimes` changing file or directory access and modification time is allowed\n  * `copy`, server-side copy of files or directories is allowed (REST API, WebClient and the `sftpgo-copy` SSH command)\n',
  )

export type Permission = typeof PermissionSchema.infer

export const AdminPermissionsSchema = type(
  "'*' | 'add_users' | 'edit_users' | 'del_users' | 'view_users' | 'view_conns' | 'close_conns' | 'view_status' | 'manage_folders' | 'manage_groups' | 'quota_scans' | 'manage_defender' | 'view_defender' | 'view_events' | 'disable_mfa'",
).describe(
  'Admin permissions:\n  * `*` - super admin permissions are granted\n  * `add_users` - add new users is allowed\n  * `edit_users` - change existing users is allowed\n  * `del_users` - remove users is allowed\n  * `view_users` - list users is allowed\n  * `view_conns` - list active connections is allowed\n  * `close_conns` - close active connections is allowed\n  * `view_status` - view the server status is allowed\n  * `manage_folders` - manage folders is allowed\n  * `manage_groups` - manage groups is allowed\n  * `quota_scans` - view and start quota scans is allowed\n  * `manage_defender` - remove ip from the dynamic blocklist is allowed\n  * `view_defender` - list the dynamic blocklist is allowed\n  * `view_events` - view and search filesystem and provider events is allowed\n  * `disable_mfa` - allow to disable two-factor authentication for users\n',
)

export type AdminPermissions = typeof AdminPermissionsSchema.infer

export const FsProvidersSchema = type('0 | 1 | 2 | 3 | 4 | 5 | 6').describe(
  'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
)

export type FsProviders = typeof FsProvidersSchema.infer

export const EventActionTypesSchema = type
  .enumerated(1, 2, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 14, 15)
  .describe(
    'Supported event action types:\n  * `1` - HTTP\n  * `2` - Command\n  * `3` - Email\n  * `4` - Backup\n  * `5` - User quota reset\n  * `6` - Folder quota reset\n  * `7` - Transfer quota reset\n  * `8` - Data retention check\n  * `9` - Filesystem\n  * `11` - Password expiration check\n  * `12` - User expiration check\n  * `13` - Identity Provider account check\n  * `14` - User inactivity check\n  * `15` - Rotate log file\n',
  )

export type EventActionTypes = typeof EventActionTypesSchema.infer

export const FilesystemActionTypesSchema = type('1 | 2 | 3 | 4 | 5 | 6').describe(
  'Supported filesystem action types:\n  * `1` - Rename\n  * `2` - Delete\n  * `3` - Mkdis\n  * `4` - Exist\n  * `5` - Compress\n  * `6` - Copy\n',
)

export type FilesystemActionTypes = typeof FilesystemActionTypesSchema.infer

export const EventTriggerTypesSchema = type('1 | 2 | 3 | 4 | 5 | 6 | 7').describe(
  'Supported event trigger types:\n  * `1` - Filesystem event\n  * `2` - Provider event\n  * `3` - Schedule\n  * `4` - IP blocked\n  * `5` - Certificate renewal\n  * `6` - On demand, like schedule but executed on demand\n  * `7` - Identity provider login\n',
)

export type EventTriggerTypes = typeof EventTriggerTypesSchema.infer

export const LoginMethodsSchema = type(
  "'publickey' | 'password' | 'password-over-SSH' | 'keyboard-interactive' | 'publickey+password' | 'publickey+keyboard-interactive' | 'TLSCertificate' | 'TLSCertificate+password'",
).describe(
  'Available login methods. To enable multi-step authentication you have to allow only multi-step login methods\n  * `publickey`\n  * `password`, password for all the supported protocols\n  * `password-over-SSH`, password over SSH protocol (SSH/SFTP/SCP)\n  * `keyboard-interactive`\n  * `publickey+password` - multi-step auth: public key and password\n  * `publickey+keyboard-interactive` - multi-step auth: public key and keyboard interactive\n  * `TLSCertificate`\n  * `TLSCertificate+password` - multi-step auth: TLS client certificate and password\n',
)

export type LoginMethods = typeof LoginMethodsSchema.infer

export const SupportedProtocolsSchema = type("'SSH' | 'FTP' | 'DAV' | 'HTTP'").describe(
  'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV over HTTP/HTTPS\n  * `HTTP` - WebClient/REST API\n',
)

export type SupportedProtocols = typeof SupportedProtocolsSchema.infer

export const MFAProtocolsSchema = type("'SSH' | 'FTP' | 'HTTP'").describe(
  'Protocols:\n  * `SSH` - includes both SFTP and SSH commands\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `HTTP` - WebClient/REST API\n',
)

export type MFAProtocols = typeof MFAProtocolsSchema.infer

export const EventProtocolsSchema = type(
  "'SSH' | 'SFTP' | 'SCP' | 'FTP' | 'DAV' | 'HTTP' | 'HTTPShare' | 'DataRetention' | 'EventAction' | 'OIDC'",
).describe(
  'Protocols:\n  * `SSH` - SSH commands\n  * `SFTP` - SFTP protocol\n  * `SCP` - SCP protocol\n  * `FTP` - plain FTP and FTPES/FTPS\n  * `DAV` - WebDAV\n  * `HTTP` - WebClient/REST API\n  * `HTTPShare` - the event is generated in a public share\n  * `DataRetention` - the event is generated by a data retention check\n  * `EventAction` - the event is generated by an EventManager action\n  * `OIDC` - OpenID Connect\n',
)

export type EventProtocols = typeof EventProtocolsSchema.infer

export const WebClientOptionsSchema = type(
  "'publickey-change-disabled' | 'tls-cert-change-disabled' | 'write-disabled' | 'mfa-disabled' | 'password-change-disabled' | 'api-key-auth-change-disabled' | 'info-change-disabled' | 'shares-disabled' | 'password-reset-disabled' | 'shares-without-password-disabled'",
).describe(
  'Options:\n  * `publickey-change-disabled` - changing SSH public keys is not allowed\n  * `tls-cert-change-disabled` - changing TLS certificates is not allowed\n  * `write-disabled` - upload, rename, delete are not allowed even if the user has permissions for these actions\n  * `mfa-disabled` - enabling multi-factor authentication is not allowed. This option cannot be set if the user has MFA already enabled\n  * `password-change-disabled` - changing password is not allowed\n  * `api-key-auth-change-disabled` - enabling/disabling API key authentication is not allowed\n  * `info-change-disabled` - changing info such as email and description is not allowed\n  * `shares-disabled` - sharing files and directories with external users is not allowed\n  * `password-reset-disabled` - resetting the password is not allowed\n  * `shares-without-password-disabled` - creating shares without password protection is not allowed\n',
)

export type WebClientOptions = typeof WebClientOptionsSchema.infer

export const APIKeyScopeSchema = type('1 | 2').describe(
  'Options:\n  * `1` - admin scope. The API key will be used to impersonate an SFTPGo admin\n  * `2` - user scope. The API key will be used to impersonate an SFTPGo user\n',
)

export type APIKeyScope = typeof APIKeyScopeSchema.infer

export const ShareScopeSchema = type('1 | 2').describe(
  'Options:\n  * `1` - read scope\n  * `2` - write scope\n',
)

export type ShareScope = typeof ShareScopeSchema.infer

export const TOTPHMacAlgoSchema = type("'sha1' | 'sha256' | 'sha512'").describe(
  'Supported HMAC algorithms for Time-based one time passwords',
)

export type TOTPHMacAlgo = typeof TOTPHMacAlgoSchema.infer

export const UserTypeSchema = type("'' | 'LDAPUser' | 'OSUser'").describe(
  'This is an hint for authentication plugins. It is ignored when using SFTPGo internal authentication',
)

export type UserType = typeof UserTypeSchema.infer

export const DumpDataScopesSchema = type(
  "'users' | 'folders' | 'groups' | 'admins' | 'api_keys' | 'shares' | 'actions' | 'rules' | 'roles' | 'ip_lists' | 'configs'",
)

export type DumpDataScopes = typeof DumpDataScopesSchema.infer

export const LogEventTypeSchema = type('1 | 2 | 3 | 4 | 5').describe(
  'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
)

export type LogEventType = typeof LogEventTypeSchema.infer

export const FsEventStatusSchema = type('1 | 2 | 3').describe(
  'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
)

export type FsEventStatus = typeof FsEventStatusSchema.infer

export const FsEventActionSchema = type(
  "'download' | 'upload' | 'first-upload' | 'first-download' | 'delete' | 'rename' | 'mkdir' | 'rmdir' | 'ssh_cmd'",
)

export type FsEventAction = typeof FsEventActionSchema.infer

export const ProviderEventActionSchema = type("'add' | 'update' | 'delete'")

export type ProviderEventAction = typeof ProviderEventActionSchema.infer

export const ProviderEventObjectTypeSchema = type(
  "'user' | 'folder' | 'group' | 'admin' | 'api_key' | 'share' | 'event_action' | 'event_rule' | 'role'",
)

export type ProviderEventObjectType = typeof ProviderEventObjectTypeSchema.infer

export const SSHAuthenticationsSchema = type(
  "'publickey' | 'password' | 'keyboard-interactive' | 'publickey+password' | 'publickey+keyboard-interactive'",
)

export type SSHAuthentications = typeof SSHAuthenticationsSchema.infer

export const TLSVersionsSchema = type('12 | 13').describe(
  'TLS version:\n  * `12` - TLS 1.2\n  * `13` - TLS 1.3\n',
)

export type TLSVersions = typeof TLSVersionsSchema.infer

export const IPListTypeSchema = type('1 | 2 | 3').describe(
  'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
)

export type IPListType = typeof IPListTypeSchema.infer

export const IPListModeSchema = type('1 | 2').describe(
  'IP list modes\n  * `1` - allow\n  * `2` - deny, supported for defender list type only\n',
)

export type IPListMode = typeof IPListModeSchema.infer

export const TOTPConfigSchema = type({
  'name?': 'string',
  'issuer?': 'string',
  'algo?': TOTPHMacAlgoSchema,
})

export type TOTPConfig = typeof TOTPConfigSchema.infer

export const SecretSchema = type({
  'status?': type(
    "'Plain' | 'AES-256-GCM' | 'Secretbox' | 'GCP' | 'AWS' | 'VaultTransit' | 'AzureKeyVault' | 'Redacted'",
  ).describe(
    'Set to "Plain" to add or update an existing secret, set to "Redacted" to preserve the existing value',
  ),
  'payload?': 'string',
  'key?': 'string',
  'additional_data?': 'string',
  'mode?': type('number.integer').describe('1 means encrypted using a master key'),
}).describe(
  'The secret is encrypted before saving, so to set a new secret you must provide a payload and set the status to "Plain". The encryption key and additional data will be generated automatically. If you set the status to "Redacted" the existing secret will be preserved',
)

export type Secret = typeof SecretSchema.infer

export const RecoveryCodeSchema = type({ 'secret?': SecretSchema, 'used?': 'boolean' }).describe(
  'Recovery codes to use if the user loses access to their second factor auth device. Each code can only be used once, you should use these codes to login and disable or reset 2FA for your account',
)

export type RecoveryCode = typeof RecoveryCodeSchema.infer

export const BaseTOTPConfigSchema = type({
  'enabled?': 'boolean',
  'config_name?': type('string').describe(
    'This name must be defined within the "totp" section of the SFTPGo configuration file. You will be unable to save a user/admin referencing a missing config_name',
  ),
  'secret?': SecretSchema,
})

export type BaseTOTPConfig = typeof BaseTOTPConfigSchema.infer

export const AdminTOTPConfigSchema = BaseTOTPConfigSchema

export type AdminTOTPConfig = typeof AdminTOTPConfigSchema.infer

export const UserTOTPConfigSchema = type(BaseTOTPConfigSchema).and(
  type({
    'protocols?': type(MFAProtocolsSchema)
      .array()
      .describe(
        'TOTP will be required for the specified protocols. SSH protocol (SFTP/SCP/SSH commands) will ask for the TOTP passcode if the client uses keyboard interactive authentication. FTP has no standard way to support two factor authentication, if you enable the FTP support, you have to add the TOTP passcode after the password. For example if your password is "password" and your one time passcode is "123456" you have to use "password123456" as password. WebDAV is not supported since each single request must be authenticated and a passcode cannot be reused.',
      ),
  }),
)

export type UserTOTPConfig = typeof UserTOTPConfigSchema.infer

export const PatternsFilterSchema = type({
  'path?': type('string').describe(
    'virtual path as seen by users, if no other specific filter is defined, the filter applies for sub directories too. For example if filters are defined for the paths "/" and "/sub" then the filters for "/" are applied for any file outside the "/sub" directory',
  ),
  'allowed_patterns?': type('string[]').describe(
    'list of, case insensitive, allowed shell like patterns. Allowed patterns are evaluated before the denied ones',
  ),
  'denied_patterns?': type('string[]').describe(
    'list of, case insensitive, denied shell like patterns',
  ),
  'deny_policy?': type('0 | 1').describe(
    'Policies for denied patterns\n  * `0` - default policy. Denied files/directories matching the filters are visible in directory listing but cannot be uploaded/downloaded/overwritten/renamed\n  * `1` - deny policy hide. This policy applies the same restrictions as the default one and denied files/directories matching the filters will also be hidden in directory listing. This mode may cause performance issues for large directories\n',
  ),
})

export type PatternsFilter = typeof PatternsFilterSchema.infer

export const HooksFilterSchema = type({
  'external_auth_disabled?': type('boolean').describe(
    'If true, the external auth hook, if defined, will not be executed',
  ),
  'pre_login_disabled?': type('boolean').describe(
    'If true, the pre-login hook, if defined, will not be executed',
  ),
  'check_password_disabled?': type('boolean').describe(
    'If true, the check password hook, if defined, will not be executed',
  ),
}).describe('User specific hook overrides')

export type HooksFilter = typeof HooksFilterSchema.infer

export const BandwidthLimitSchema = type({
  'sources?': type('string[]').describe(
    'Source networks in CIDR notation as defined in RFC 4632 and RFC 4291 for example `192.0.2.0/24` or `2001:db8::/32`. The limit applies if the defined networks contain the client IP',
  ),
  'upload_bandwidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum upload bandwidth in KB/s per upload, 0 means unlimited'),
  'download_bandwidth?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Maximum download bandwidth in KB/s per upload, 0 means unlimited'),
})

export type BandwidthLimit = typeof BandwidthLimitSchema.infer

export const TimePeriodSchema = type({
  'day_of_week?': type('0 | 1 | 2 | 3 | 4 | 5 | 6').describe('Day of week, 0 Sunday, 6 Saturday'),
  'from?': type('string').describe('Start time in HH:MM format'),
  'to?': type('string').describe('End time in HH:MM format'),
})

export type TimePeriod = typeof TimePeriodSchema.infer

export const BaseUserFiltersSchema = type({
  'allowed_ip?': type('string[]').describe(
    'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
  ),
  'denied_ip?': type('string[]').describe(
    'clients connecting from these IP/Mask are not allowed. Denied rules are evaluated before allowed ones',
  ),
  'denied_login_methods?': type(LoginMethodsSchema)
    .array()
    .describe('if null or empty any available login method is allowed'),
  'denied_protocols?': type(SupportedProtocolsSchema)
    .array()
    .describe('if null or empty any available protocol is allowed'),
  'file_patterns?': type(PatternsFilterSchema)
    .array()
    .describe(
      'filters based on shell like file patterns. These restrictions do not apply to files listing for performance reasons, so a denied file cannot be downloaded/overwritten/renamed but it will still be in the list of files. Please note that these restrictions can be easily bypassed',
    ),
  'max_upload_file_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'maximum allowed size, as bytes, for a single file upload. The upload will be aborted if/when the size of the file being sent exceeds this limit. 0 means unlimited',
    ),
  'tls_username?': type('string').describe(
    'defines the TLS certificate field to use as username. For FTP clients it must match the name provided using the "USER" command. For WebDAV, if no username is provided, the CN will be used as username. For WebDAV clients it must match the implicit or provided username. Ignored if mutual TLS is disabled. Currently the only supported value is `CommonName`',
  ),
  'hooks?': HooksFilterSchema,
  'disable_fs_checks?': type('boolean').describe(
    "Disable checks for existence and automatic creation of home directory and virtual folders. SFTPGo requires that the user's home directory, virtual folder root, and intermediate paths to virtual folders exist to work properly. If you already know that the required directories exist, disabling these checks will speed up login. You could, for example, disable these checks after the first login",
  ),
  'web_client?': type(WebClientOptionsSchema)
    .array()
    .describe('WebClient/user REST API related configuration options'),
  'allow_api_key_auth?': type('boolean').describe(
    'API key authentication allows to impersonate this user with an API key',
  ),
  'user_type?': UserTypeSchema,
  'bandwidth_limits?': type(BandwidthLimitSchema).array(),
  'external_auth_cache_time?': type('number.integer').describe(
    'Defines the cache time, in seconds, for users authenticated using an external auth hook. 0 means no cache',
  ),
  'start_directory?': type('string').describe(
    'Specifies an alternate starting directory. If not set, the default is "/". This option is supported for SFTP/SCP, FTP and HTTP (WebClient/REST API) protocols. Relative paths will use this directory as base.',
  ),
  'two_factor_protocols?': type(MFAProtocolsSchema)
    .array()
    .describe('Defines protocols that require two factor authentication'),
  'ftp_security?': type('0 | 1').describe(
    'Set to `1` to require TLS for both data and control connection. This setting is useful to allow both encrypted and plain text FTP sessions globally and require encrypted sessions on a per-user basis. The requirement is enforced after the authentication, so it holds for accounts resolved during the login as well; cleartext sessions are closed before the password is sent when the account can be resolved beforehand. It has no effect if TLS is already required for all users in the configuration file.',
  ),
  'is_anonymous?': type('boolean').describe(
    'If enabled the user can login with any password or no password at all. Anonymous users are supported for FTP and WebDAV protocols and permissions will be automatically set to "list" and "download" (read only)',
  ),
  'default_shares_expiration?': type('number.integer').describe(
    'Defines the default expiration for newly created shares as number of days. 0 means no expiration',
  ),
  'max_shares_expiration?': type('number.integer').describe(
    'Defines the maximum allowed expiration, as a number of days, when a user creates or updates a share. 0 means no expiration',
  ),
  'password_expiration?': type('number.integer').describe(
    'The password expires after the defined number of days. 0 means no expiration',
  ),
  'password_strength?': type('number.integer').describe(
    'Defines the minimum password strength. 0 means disabled, any password will be accepted. Values in the 50-70 range are suggested for common use cases',
  ),
  'access_time?': type(TimePeriodSchema).array(),
}).describe('Additional user options')

export type BaseUserFilters = typeof BaseUserFiltersSchema.infer

export const UserFiltersSchema = type(BaseUserFiltersSchema).and(
  type({
    'require_password_change?': type('boolean').describe(
      'User must change password from WebClient/REST API at next login',
    ),
    'totp_config?': UserTOTPConfigSchema,
    'recovery_codes?': type(RecoveryCodeSchema).array(),
    'tls_certs?': 'string[]',
    'additional_emails?': 'string.email[]',
  }),
)

export type UserFilters = typeof UserFiltersSchema.infer

export const S3ConfigSchema = type({
  'bucket?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'region?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'access_key?': 'string',
  'access_secret?': SecretSchema,
  'sse_customer_key?': SecretSchema.describe(
    'Customer-provided key for S3 server-side encryption (SSE-C). This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Keep a safe backup: if this key is lost, objects encrypted with it cannot be decrypted, by SFTPGo or by AWS.',
  ),
  'role_arn?': type('string').describe('Optional IAM Role ARN to assume'),
  'session_token?': type('string').describe(
    'Optional Session token that is a part of temporary security credentials provisioned by AWS STS',
  ),
  'endpoint?': type('string').describe('optional endpoint'),
  'storage_class?': 'string',
  'acl?': type('string').describe(
    'The canned ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, see here: https://docs.aws.amazon.com/AmazonS3/latest/userguide/acl-overview.html#canned-acl',
  ),
  'upload_part_size?': type('number.integer').describe(
    'the buffer size (in MB) to use for multipart uploads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5.',
  ),
  'upload_concurrency?': type('number.integer').describe(
    'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
  ),
  'upload_part_max_time?': type('number.integer').describe(
    'the maximum time allowed, in seconds, to upload a single chunk (the chunk size is defined via "upload_part_size"). 0 means no timeout',
  ),
  'download_part_size?': type('number.integer').describe(
    'the buffer size (in MB) to use for multipart downloads. The minimum allowed part size is 5MB, and if this value is set to zero, the default value (5MB) for the AWS SDK will be used. The minimum allowed value is 5. Ignored for partial downloads',
  ),
  'download_concurrency?': type('number.integer').describe(
    'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used. Ignored for partial downloads',
  ),
  'download_part_max_time?': type('number.integer').describe(
    'the maximum time allowed, in seconds, to download a single chunk (the chunk size is defined via "download_part_size"). 0 means no timeout. Ignored for partial downloads.',
  ),
  'force_path_style?': type('boolean').describe(
    'Set this to "true" to force the request to use path-style addressing, i.e., "http://s3.amazonaws.com/BUCKET/KEY". By default, the S3 client will use virtual hosted bucket addressing when possible ("http://BUCKET.s3.amazonaws.com/KEY")',
  ),
  'key_prefix?': type('string').describe(
    'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
  ),
}).describe('S3 Compatible Object Storage configuration details')

export type S3Config = typeof S3ConfigSchema.infer

export const GCSConfigSchema = type({
  'bucket?': type('string').narrow(
    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
  ),
  'credentials?': SecretSchema,
  'automatic_credentials?': type('0 | 1').describe(
    "Automatic credentials:\n  * `0` - disabled, explicit credentials, using a JSON credentials file, must be provided. This is the default value if the field is null\n  * `1` - enabled, we try to use the Application Default Credentials (ADC) strategy to find your application's credentials\n",
  ),
  'storage_class?': 'string',
  'acl?': type('string').describe(
    'The ACL to apply to uploaded objects. Leave empty to use the default ACL. For more information and available ACLs, refer to the JSON API here: https://cloud.google.com/storage/docs/access-control/lists#predefined-acl',
  ),
  'key_prefix?': type('string').describe(
    'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole bucket contents will be available',
  ),
  'upload_part_size?': type('number.integer').describe(
    'The buffer size (in MB) to use for multipart uploads. The default value is 16MB. 0 means use the default',
  ),
  'upload_part_max_time?': type('number.integer').describe(
    'The maximum time allowed, in seconds, to upload a single chunk. The default value is 32. 0 means use the default',
  ),
}).describe(
  'Google Cloud Storage configuration details. The "credentials" field must be populated only when adding/updating a user. It will be always omitted, since there are sensitive data, when you search/get users',
)

export type GCSConfig = typeof GCSConfigSchema.infer

export const AzureBlobFsConfigSchema = type({
  'container?': 'string',
  'account_name?': type('string').describe('Storage Account Name, leave blank to use SAS URL'),
  'account_key?': SecretSchema,
  'sas_url?': SecretSchema,
  'endpoint?': type('string').describe(
    'optional endpoint. Default is "blob.core.windows.net". If you use the emulator the endpoint must include the protocol, for example "http://127.0.0.1:10000"',
  ),
  'upload_part_size?': type('number.integer').describe(
    'the buffer size (in MB) to use for multipart uploads. If this value is set to zero, the default value (5MB) will be used.',
  ),
  'upload_concurrency?': type('number.integer').describe(
    'the number of parts to upload in parallel. If this value is set to zero, the default value (5) will be used',
  ),
  'download_part_size?': type('number.integer').describe(
    'the buffer size (in MB) to use for multipart downloads. If this value is set to zero, the default value (5MB) will be used.',
  ),
  'download_concurrency?': type('number.integer').describe(
    'the number of parts to download in parallel. If this value is set to zero, the default value (5) will be used',
  ),
  'access_tier?': "'' | 'Archive' | 'Hot' | 'Cool'",
  'key_prefix?': type('string').describe(
    'key_prefix is similar to a chroot directory for a local filesystem. If specified the user will only see contents that starts with this prefix and so you can restrict access to a specific virtual folder. The prefix is normalized on save: a leading "/" is removed and a trailing "/" is added; a non-empty value that resolves to the storage root is rejected. If empty the whole container contents will be available',
  ),
  'use_emulator?': 'boolean',
}).describe('Azure Blob Storage configuration details')

export type AzureBlobFsConfig = typeof AzureBlobFsConfigSchema.infer

export const OSFsConfigSchema = type({
  'read_buffer_size?': type('number.integer >= 0 & number.integer <= 10').describe(
    "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
  ),
  'write_buffer_size?': type('number.integer >= 0 & number.integer <= 10').describe(
    "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
  ),
})

export type OSFsConfig = typeof OSFsConfigSchema.infer

export const CryptFsConfigSchema = type({
  'passphrase?': SecretSchema.describe(
    'Master passphrase used to derive the per-file encryption keys. This is encryption key material, not a memorable password: it must be high-entropy and random, for example a base64-encoded random value, since the confidentiality of the stored data depends on its strength. When submitted in plain text it must pass a configurable minimum-entropy check (the "common.secret_min_entropy" setting); this is a heuristic estimate used to reject weak secrets, not a measure of cryptographic strength, so always supply key material generated by a CSPRNG. Store it safely and back it up: if it is lost, the encrypted files are permanently unrecoverable.',
  ),
  'read_buffer_size?': type('number.integer >= 0 & number.integer <= 10').describe(
    "The read buffer size, as MB, to use for downloads. 0 means no buffering, that's fine in most use cases.",
  ),
  'write_buffer_size?': type('number.integer >= 0 & number.integer <= 10').describe(
    "The write buffer size, as MB, to use for uploads. 0 means no buffering, that's fine in most use cases.",
  ),
}).describe('Crypt filesystem configuration details')

export type CryptFsConfig = typeof CryptFsConfigSchema.infer

export const SFTPFsConfigSchema = type({
  'endpoint?': type('string').describe('remote SFTP endpoint as host:port'),
  'username?': type('string').describe(
    'you can specify a password or private key or both. In the latter case the private key will be tried first.',
  ),
  'password?': SecretSchema,
  'private_key?': SecretSchema,
  'key_passphrase?': SecretSchema,
  'fingerprints?': type('string[]').describe(
    "SHA256 fingerprints to use for host key verification. If you don't provide any fingerprint the remote host key will not be verified, this is a security risk",
  ),
  'prefix?': type('string').describe(
    'Specifying a prefix you can restrict all operations to a given path within the remote SFTP server.',
  ),
  'disable_concurrent_reads?': type('boolean').describe(
    'Concurrent reads are safe to use and disabling them will degrade performance. Some servers automatically delete files once they are downloaded. Using concurrent reads is problematic with such servers.',
  ),
  'buffer_size?': type('number.integer >= 0 & number.integer <= 16').describe(
    'The size of the buffer (in MB) to use for transfers. By enabling buffering, the reads and writes, from/to the remote SFTP server, are split in multiple concurrent requests and this allows data to be transferred at a faster rate, over high latency networks, by overlapping round-trip times. With buffering enabled, resuming uploads is not supported and a file cannot be opened for both reading and writing at the same time. 0 means disabled.',
  ),
  'equality_check_mode?': type('0 | 1').describe(
    'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
  ),
})

export type SFTPFsConfig = typeof SFTPFsConfigSchema.infer

export const HTTPFsConfigSchema = type({
  'endpoint?': type('string').describe(
    'HTTP/S endpoint URL. SFTPGo will use this URL as base, for example for the `stat` API, SFTPGo will add `/stat/{name}`',
  ),
  'username?': 'string',
  'password?': SecretSchema,
  'api_key?': SecretSchema,
  'skip_tls_verify?': 'boolean',
  'equality_check_mode?': type('0 | 1').describe(
    'Defines how to check if this config points to the same server as another config. If different configs point to the same server the renaming between the fs configs is allowed:\n * `0` username, API key and endpoint must match. This is the default\n * `1` only the endpoint must match\n',
  ),
})

export type HTTPFsConfig = typeof HTTPFsConfigSchema.infer

export const FilesystemConfigSchema = type({
  'provider?': FsProvidersSchema,
  'osconfig?': OSFsConfigSchema,
  's3config?': S3ConfigSchema,
  'gcsconfig?': GCSConfigSchema,
  'azblobconfig?': AzureBlobFsConfigSchema,
  'cryptconfig?': CryptFsConfigSchema,
  'sftpconfig?': SFTPFsConfigSchema,
  'httpconfig?': HTTPFsConfigSchema,
}).describe('Storage filesystem details')

export type FilesystemConfig = typeof FilesystemConfigSchema.infer

export const BaseVirtualFolderSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'name?': type('string').describe('unique name for this virtual folder'),
  'mapped_path?': type('string').describe('absolute filesystem path to use as virtual folder'),
  'description?': type('string').describe('optional description'),
  'used_quota_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_quota_update?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last quota update as unix timestamp in milliseconds'),
  'users?': type('string[]').describe('list of usernames associated with this virtual folder'),
  'filesystem?': FilesystemConfigSchema,
}).describe(
  'Defines the filesystem for the virtual folder and the used quota limits. The same folder can be shared among multiple users and each user can have different quota limits or a different virtual path.',
)

export type BaseVirtualFolder = typeof BaseVirtualFolderSchema.infer

export const VirtualFolderSchema = type(BaseVirtualFolderSchema)
  .and(
    type({
      virtual_path: 'string',
      'quota_size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Quota as size in bytes. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
        ),
      'quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Quota as number of files. 0 means unlimited, -1 means included in user quota. Quota applies to the whole folder, so every mapping of the same folder uses the same limits. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
      ),
      'subpath?': type('string')
        .narrow((data, ctx) => [...data].length <= 191 || ctx.mustBe('at most 191 characters'))
        .describe(
          'Re-roots the mapping: the mount at `virtual_path` serves the folder starting from this sub-path. Canonical POSIX path with a leading slash. Supported for local, encrypted, S3, GCS, Azure Blob and SFTP folders. On group mappings the `%username%` and `%role%` placeholders are supported.',
        ),
    }),
  )
  .describe(
    'A virtual folder is a mapping between a SFTPGo virtual path and a filesystem path outside the user home directory. The specified paths must be absolute and the virtual path cannot be "/", it must be a sub directory. The parent directory for the specified virtual path must exist. SFTPGo will try to automatically create any missing parent directory for the configured virtual folders at user login.',
  )

export type VirtualFolder = typeof VirtualFolderSchema.infer

export const GroupMappingSchema = type({
  'name?': type('string').describe('group name'),
  'type?': type('1 | 2 | 3').describe(
    'Group type:\n  * `1` - Primary group\n  * `2` - Secondary group\n  * `3` - Membership only, no settings are inherited from this group type\n',
  ),
})

export type GroupMapping = typeof GroupMappingSchema.infer

export const UserSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'status?': type('0 | 1').describe(
    'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
  ),
  'username?': type('string').describe('username is unique'),
  'email?': 'string.email',
  'description?': type('string').describe('optional description, for example the user full name'),
  'expiration_date?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'expiration date as unix timestamp in milliseconds. An expired account cannot login. 0 means no expiration',
    ),
  'password?': type('string').describe(
    'If the password has no known hashing algo prefix it will be stored, by default, using bcrypt, argon2id is supported too. You can send a password hashed as bcrypt ($2a$ prefix), argon2id, pbkdf2 or unix crypt and it will be stored as is. For security reasons this field is omitted when you search/get users',
  ),
  'public_keys?': type('string[]').describe('Public keys in OpenSSH format.'),
  'has_password?': type('boolean').describe('Indicates whether the password is set'),
  'home_dir?': type('string').describe(
    'path to the user home directory. The user cannot upload or download files outside this directory. SFTPGo tries to automatically create this folder if missing. Must be an absolute path',
  ),
  'virtual_folders?': type(VirtualFolderSchema)
    .array()
    .describe('mapping between virtual SFTPGo paths and virtual folders'),
  'uid?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    'if you run SFTPGo as root user, the created files and directories will be assigned to this uid. 0 means no change, the owner will be the user that runs SFTPGo. Ignored on windows',
  ),
  'gid?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 2147483647',
  ).describe(
    'if you run SFTPGo as root user, the created files and directories will be assigned to this gid. 0 means no change, the group will be the one of the user that runs SFTPGo. Ignored on windows',
  ),
  'max_sessions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
  ),
  'quota_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Quota as size in bytes. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
    ),
  'quota_files?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Quota as number of files. 0 means unlimited. Please note that quota is updated if files are added/removed via SFTPGo otherwise a quota scan or a manual quota update is needed',
  ),
  'permissions?': type({})
    .narrow((data) => Object.keys(data).length >= 1)
    .narrow((data) =>
      Object.values(data).every((value) =>
        type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
      ),
    )
    .describe(
      'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
    ),
  'used_quota_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'last_quota_update?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Last quota update as unix timestamp in milliseconds'),
  'upload_bandwidth?': type('number.integer').describe(
    'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
  ),
  'download_bandwidth?': type('number.integer').describe(
    'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
  ),
  'upload_data_transfer?': type('number.integer').describe(
    'Maximum data transfer allowed for uploads as MB. 0 means no limit',
  ),
  'download_data_transfer?': type('number.integer').describe(
    'Maximum data transfer allowed for downloads as MB. 0 means no limit',
  ),
  'total_data_transfer?': type('number.integer').describe(
    'Maximum total data transfer as MB. 0 means unlimited. You can set a total data transfer instead of the individual values for uploads and downloads',
  ),
  'used_upload_data_transfer?': type('number.integer').describe(
    'Uploaded size, as bytes, since the last reset',
  ),
  'used_download_data_transfer?': type('number.integer').describe(
    'Downloaded size, as bytes, since the last reset',
  ),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'creation time as unix timestamp in milliseconds. It will be 0 for users created before v2.2.0',
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'last_login?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    ),
  'first_download?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('first download time as unix timestamp in milliseconds'),
  'first_upload?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('first upload time as unix timestamp in milliseconds'),
  'last_password_change?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last password change time as unix timestamp in milliseconds'),
  'filters?': UserFiltersSchema,
  'filesystem?': FilesystemConfigSchema,
  'additional_info?': type('string').describe('Free form text field for external systems'),
  'groups?': type(GroupMappingSchema).array(),
  'oidc_custom_fields?': type({}).describe(
    'This field is passed to the pre-login hook if custom OIDC token fields have been configured. Field values can be of any type (this is a free form object) and depend on the type of the configured OIDC token fields',
  ),
  'role?': 'string',
})

export type User = typeof UserSchema.infer

export const AdminPreferencesSchema = type({
  'hide_user_page_sections?': type('number.integer').describe(
    'Allow to hide some sections from the user page. These are not security settings and are not enforced server side in any way. They are only intended to simplify the user page in the WebAdmin UI. 1 means hide groups section, 2 means hide filesystem section, "users_base_dir" must be set in the config file otherwise this setting is ignored, 4 means hide virtual folders section, 8 means hide profile section, 16 means hide ACLs section, 32 means hide disk and bandwidth quota limits section, 64 means hide advanced settings section. The settings can be combined',
  ),
  'default_users_expiration?': type('number.integer').describe(
    'Defines the default expiration for newly created users as number of days. 0 means no expiration',
  ),
})

export type AdminPreferences = typeof AdminPreferencesSchema.infer

export const AdminFiltersSchema = type({
  'allow_list?': type('string[]').describe(
    'only clients connecting from these IP/Mask are allowed. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32"',
  ),
  'allow_api_key_auth?': type('boolean').describe(
    'API key auth allows to impersonate this administrator with an API key',
  ),
  'require_two_factor?': 'boolean',
  'require_password_change?': 'boolean',
  'totp_config?': AdminTOTPConfigSchema,
  'recovery_codes?': type(RecoveryCodeSchema).array(),
  'preferences?': AdminPreferencesSchema,
})

export type AdminFilters = typeof AdminFiltersSchema.infer

export const AdminGroupMappingOptionsSchema = type({
  'add_to_users_as?': type('0 | 1 | 2').describe(
    "Add to new users as:\n  * `0` - the admin's group will be added as membership group for new users\n  * `1` - the admin's group will be added as primary group for new users\n  * `2` - the admin's group will be added as secondary group for new users\n",
  ),
})

export type AdminGroupMappingOptions = typeof AdminGroupMappingOptionsSchema.infer

export const AdminGroupMappingSchema = type({
  'name?': type('string').describe('group name'),
  'options?': AdminGroupMappingOptionsSchema,
})

export type AdminGroupMapping = typeof AdminGroupMappingSchema.infer

export const AdminSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'status?': type('0 | 1').describe(
    'status:\n  * `0` user is disabled, login is not allowed\n  * `1` user is enabled\n',
  ),
  'username?': type('string').describe('username is unique'),
  'description?': type('string').describe('optional description, for example the admin full name'),
  'password?': type('string').describe(
    'Admin password. For security reasons this field is omitted when you search/get admins',
  ),
  'email?': 'string.email',
  'permissions?': type(AdminPermissionsSchema).array(),
  'filters?': AdminFiltersSchema,
  'additional_info?': type('string').describe('Free form text field'),
  'groups?': type(AdminGroupMappingSchema)
    .array()
    .describe(
      'Groups automatically selected for new users created by this admin. The admin will still be able to choose different groups. These settings are only used for this admin UI and they will be ignored in REST API/hooks.',
    ),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'creation time as unix timestamp in milliseconds. It will be 0 for admins created before v2.2.0',
    ),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'last_login?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Last user login as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    ),
  'role?': type('string').describe(
    'If set the admin can only administer users with the same role. Role admins cannot have the "*" permission',
  ),
})

export type Admin = typeof AdminSchema.infer

export const AdminProfileSchema = type({
  'email?': 'string.email',
  'description?': 'string',
  'allow_api_key_auth?': type('boolean').describe(
    'If enabled, you can impersonate this admin, in REST API, using an API key. If disabled admin credentials are required for impersonation',
  ),
})

export type AdminProfile = typeof AdminProfileSchema.infer

export const UserProfileSchema = type({
  'email?': 'string.email',
  'description?': 'string',
  'allow_api_key_auth?': type('boolean').describe(
    'If enabled, you can impersonate this user, in REST API, using an API key. If disabled user credentials are required for impersonation',
  ),
  'public_keys?': type(type('string').describe('Public keys in OpenSSH format')).array(),
})

export type UserProfile = typeof UserProfileSchema.infer

export const APIKeySchema = type({
  'id?': type('string').describe('unique key identifier'),
  'name?': type('string').describe('User friendly key name'),
  'key?': type('string').describe(
    'We store the hash of the key. This is just like a password. For security reasons this field is omitted when you search/get API keys',
  ),
  'scope?': APIKeyScopeSchema,
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'last_use_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'last use time as unix timestamp in milliseconds. It is saved at most once every 10 minutes',
    ),
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('expiration time as unix timestamp in milliseconds'),
  'description?': type('string').describe('optional description'),
  'user?': type('string').describe(
    'username associated with this API key. If empty and the scope is "user scope" the key can impersonate any user',
  ),
  'admin?': type('string').describe(
    'admin associated with this API key. If empty and the scope is "admin scope" the key can impersonate any admin',
  ),
})

export type APIKey = typeof APIKeySchema.infer

export const QuotaUsageSchema = type({
  'used_quota_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'used_quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type QuotaUsage = typeof QuotaUsageSchema.infer

export const TransferQuotaUsageSchema = type({
  'used_upload_data_transfer?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value must be specified as bytes'),
  'used_download_data_transfer?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The value must be specified as bytes'),
})

export type TransferQuotaUsage = typeof TransferQuotaUsageSchema.infer

export const TransferSchema = type({
  'operation_type?': type("'upload' | 'download'").describe(
    'Operations:\n  * `upload`\n  * `download`\n',
  ),
  'path?': type('string').describe('file path for the upload/download'),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('start time as unix timestamp in milliseconds'),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('bytes transferred'),
})

export type Transfer = typeof TransferSchema.infer

export const ConnectionStatusSchema = type({
  'username?': type('string').describe('connected username'),
  'connection_id?': type('string').describe('unique connection identifier'),
  'client_version?': type('string').describe('client version'),
  'remote_address?': type('string').describe('Remote address for the connected client'),
  'connection_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('connection time as unix timestamp in milliseconds'),
  'command?': type('string').describe('Last SSH/FTP command or WebDAV method'),
  'last_activity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last client activity as unix timestamp in milliseconds'),
  'protocol?': "'SFTP' | 'SCP' | 'SSH' | 'FTP' | 'DAV'",
  'active_transfers?': type(TransferSchema).array(),
  'node?': type('string').describe('Node identifier, omitted for single node installations'),
})

export type ConnectionStatus = typeof ConnectionStatusSchema.infer

export const FolderRetentionSchema = type({
  'path?': type('string').describe(
    'virtual directory path as seen by users, if no other specific retention is defined, the retention applies for sub directories too. For example if retention is defined for the paths "/" and "/sub" then the retention for "/" is applied for any file outside the "/sub" directory',
  ),
  'retention?': type('number.integer').describe(
    'retention time in hours. All the files with a modification time older than the defined value will be deleted. 0 means exclude this path',
  ),
  'delete_empty_dirs?': type('boolean').describe('if enabled, empty directories will be deleted'),
})

export type FolderRetention = typeof FolderRetentionSchema.infer

export const RetentionCheckSchema = type({
  'username?': type('string').describe('username to which the retention check refers'),
  'folders?': type(FolderRetentionSchema).array(),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('check start time as unix timestamp in milliseconds'),
})

export type RetentionCheck = typeof RetentionCheckSchema.infer

export const QuotaScanSchema = type({
  'username?': type('string').describe('username to which the quota scan refers'),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('scan start time as unix timestamp in milliseconds'),
})

export type QuotaScan = typeof QuotaScanSchema.infer

export const FolderQuotaScanSchema = type({
  'name?': type('string').describe('folder name to which the quota scan refers'),
  'start_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('scan start time as unix timestamp in milliseconds'),
})

export type FolderQuotaScan = typeof FolderQuotaScanSchema.infer

export const DefenderEntrySchema = type({
  'id?': 'string',
  'ip?': 'string',
  'score?': type('number.integer').describe(
    'the score increases whenever a violation is detected, such as an attempt to log in using an incorrect password or invalid username. If the score exceeds the configured threshold, the IP is banned. Omitted for banned IPs',
  ),
  'ban_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'date time until the IP is banned. For already banned hosts, the ban time is increased each time a new violation is detected. Omitted if the IP is not banned',
  ),
})

export type DefenderEntry = typeof DefenderEntrySchema.infer

export const SSHHostKeySchema = type({
  'path?': 'string',
  'fingerprint?': 'string',
  'algorithms?': 'string[]',
})

export type SSHHostKey = typeof SSHHostKeySchema.infer

export const SSHBindingSchema = type({
  'address?': type('string').describe('TCP address the server listen on'),
  'port?': type('number.integer').describe('the port used for serving requests'),
  'apply_proxy_config?': type('boolean').describe('apply the proxy configuration, if any'),
})

export type SSHBinding = typeof SSHBindingSchema.infer

export const WebDAVBindingSchema = type({
  'address?': type('string').describe('TCP address the server listen on'),
  'port?': type('number.integer').describe('the port used for serving requests'),
  'enable_https?': 'boolean',
  'min_tls_version?': TLSVersionsSchema,
  'client_auth_type?': type('number.integer').describe(
    '1 means that client certificate authentication is required in addition to HTTP basic authentication',
  ),
  'tls_cipher_suites?': type('string[]').describe(
    'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
  ),
  'prefix?': type('string').describe(
    'Prefix for WebDAV resources, if empty WebDAV resources will be available at the `/` URI',
  ),
  'proxy_allowed?': type('string[]').describe(
    'List of IP addresses and IP ranges allowed to set proxy headers',
  ),
})

export type WebDAVBinding = typeof WebDAVBindingSchema.infer

export const PassiveIPOverrideSchema = type({ 'networks?': 'string[]', 'ip?': 'string' })

export type PassiveIPOverride = typeof PassiveIPOverrideSchema.infer

export const FTPDBindingSchema = type({
  'address?': type('string').describe('TCP address the server listen on'),
  'port?': type('number.integer').describe('the port used for serving requests'),
  'apply_proxy_config?': type('boolean').describe('apply the proxy configuration, if any'),
  'tls_mode?': type('0 | 1 | 2').describe(
    'TLS mode:\n  * `0` - clear or explicit TLS\n  * `1` - explicit TLS required\n  * `2` - implicit TLS\n',
  ),
  'min_tls_version?': TLSVersionsSchema,
  'force_passive_ip?': type('string').describe('External IP address for passive connections'),
  'passive_ip_overrides?': type(PassiveIPOverrideSchema).array(),
  'client_auth_type?': type('number.integer').describe(
    '1 means that client certificate authentication is required in addition to FTP authentication',
  ),
  'tls_cipher_suites?': type('string[]').describe(
    'List of supported cipher suites for TLS version 1.2. If empty  a default list of secure cipher suites is used, with a preference order based on hardware performance',
  ),
  'passive_connections_security?': type('0 | 1').describe(
    'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
  ),
  'active_connections_security?': type('0 | 1').describe(
    'Active connections security:\n  * `0` - require matching peer IP addresses of control and data connection\n  * `1` - disable any checks\n',
  ),
  'ignore_ascii_transfer_type?': type('0 | 1').describe(
    'Ignore client requests to perform ASCII translations:\n  * `0` - ASCII translations are enabled\n  * `1` - ASCII translations are silently ignored\n',
  ),
  'debug?': type('boolean').describe('If enabled any FTP command will be logged'),
})

export type FTPDBinding = typeof FTPDBindingSchema.infer

export const SSHServiceStatusSchema = type({
  'is_active?': 'boolean',
  'bindings?': type(type(SSHBindingSchema).array()).or('null'),
  'host_keys?': type(type(SSHHostKeySchema).array()).or('null'),
  'ssh_commands?': 'string[]',
  'authentications?': type(SSHAuthenticationsSchema).array(),
  'public_key_algorithms?': 'string[]',
  'macs?': 'string[]',
  'kex_algorithms?': 'string[]',
  'ciphers?': 'string[]',
})

export type SSHServiceStatus = typeof SSHServiceStatusSchema.infer

export const FTPPassivePortRangeSchema = type({
  'start?': 'number.integer',
  'end?': 'number.integer',
})

export type FTPPassivePortRange = typeof FTPPassivePortRangeSchema.infer

export const FTPServiceStatusSchema = type({
  'is_active?': 'boolean',
  'bindings?': type(type(FTPDBindingSchema).array()).or('null'),
  'passive_port_range?': FTPPassivePortRangeSchema,
})

export type FTPServiceStatus = typeof FTPServiceStatusSchema.infer

export const WebDAVServiceStatusSchema = type({
  'is_active?': 'boolean',
  'bindings?': type(type(WebDAVBindingSchema).array()).or('null'),
})

export type WebDAVServiceStatus = typeof WebDAVServiceStatusSchema.infer

export const DataProviderStatusSchema = type({
  'is_active?': 'boolean',
  'driver?': 'string',
  'error?': 'string',
})

export type DataProviderStatus = typeof DataProviderStatusSchema.infer

export const MFAStatusSchema = type({
  'is_active?': 'boolean',
  'totp_configs?': type(TOTPConfigSchema).array(),
})

export type MFAStatus = typeof MFAStatusSchema.infer

export const ServicesStatusSchema = type({
  'ssh?': SSHServiceStatusSchema,
  'ftp?': FTPServiceStatusSchema,
  'webdav?': WebDAVServiceStatusSchema,
  'data_provider?': DataProviderStatusSchema,
  'defender?': type({ 'is_active?': 'boolean' }),
  'mfa?': MFAStatusSchema,
  'allow_list?': type({ 'is_active?': 'boolean' }),
  'rate_limiters?': type({ 'is_active?': 'boolean', 'protocols?': 'string[]' }),
})

export type ServicesStatus = typeof ServicesStatusSchema.infer

export const ShareSchema = type({
  'id?': type('string').describe('auto-generated unique share identifier'),
  'name?': 'string',
  'description?': type('string').describe('optional description'),
  'scope?': ShareScopeSchema,
  'paths?': type('string[]').describe(
    'paths to files or directories, for share scope write this array must contain exactly one directory. Paths will not be validated on save so you can also create them after creating the share',
  ),
  'username?': 'string',
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'last_use_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last use time as unix timestamp in milliseconds'),
  'expires_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'optional share expiration, as unix timestamp in milliseconds. 0 means no expiration',
    ),
  'password?': type('string').describe(
    'optional password to protect the share. The special value "[**redacted**]" means that a password has been set, you can use this value if you want to preserve the current password when you update a share',
  ),
  'max_tokens?': type('number.integer').describe('maximum allowed access tokens. 0 means no limit'),
  'used_tokens?': 'number.integer',
  'allow_from?': type('string[]').describe(
    'Limit the share availability to these IP/Mask. IP/Mask must be in CIDR notation as defined in RFC 4632 and RFC 4291, for example "192.0.2.0/24" or "2001:db8::/32". An empty list means no restrictions',
  ),
})

export type Share = typeof ShareSchema.infer

export const GroupUserSettingsSchema = type({
  'home_dir?': 'string',
  'max_sessions?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum number of concurrent sessions and file transfers for the user. Under bursts of near-simultaneous connections, the count can briefly exceed the configured limit. 0 means unlimited',
  ),
  'quota_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quota_files?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'permissions?': type({})
    .narrow((data) => Object.keys(data).length >= 1)
    .narrow((data) =>
      Object.values(data).every((value) =>
        type(type(PermissionSchema).array()).and(type('unknown[] >= 1')).allows(value),
      ),
    )
    .describe(
      'hash map with directory as key and an array of permissions as value. Directories must be absolute paths, permissions for root directory ("/") are required',
    ),
  'upload_bandwidth?': type('number.integer').describe(
    'Maximum upload bandwidth in KB/s per upload, 0 means unlimited',
  ),
  'download_bandwidth?': type('number.integer').describe(
    'Maximum download bandwidth in KB/s per upload, 0 means unlimited',
  ),
  'upload_data_transfer?': type('number.integer').describe(
    'Maximum data transfer allowed for uploads as MB',
  ),
  'download_data_transfer?': type('number.integer').describe(
    'Maximum data transfer allowed for downloads as MB',
  ),
  'total_data_transfer?': type('number.integer').describe('Maximum total data transfer as MB'),
  'expires_in?': type('number.integer').describe(
    'Account expiration in number of days from creation. 0 means no expiration',
  ),
  'filters?': BaseUserFiltersSchema,
  'filesystem?': FilesystemConfigSchema,
})

export type GroupUserSettings = typeof GroupUserSettingsSchema.infer

export const RoleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'name?': type('string').describe('name is unique'),
  'description?': type('string').describe('optional description'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'users?': type('string[]').describe('list of usernames associated with this group'),
  'admins?': type('string[]').describe('list of admins usernames associated with this group'),
})

export type Role = typeof RoleSchema.infer

export const GroupSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'name?': type('string').describe('name is unique'),
  'description?': type('string').describe('optional description'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in milliseconds'),
  'user_settings?': GroupUserSettingsSchema,
  'virtual_folders?': type(VirtualFolderSchema)
    .array()
    .describe('mapping between virtual SFTPGo paths and folders'),
  'users?': type('string[]').describe('list of usernames associated with this group'),
  'admins?': type('string[]').describe('list of admins usernames associated with this group'),
})

export type Group = typeof GroupSchema.infer

export const KeyValueSchema = type({ 'key?': 'string', 'value?': 'string' })

export type KeyValue = typeof KeyValueSchema.infer

export const HTTPPartSchema = type({
  'name?': 'string',
  'headers?': type(KeyValueSchema)
    .array()
    .describe(
      'Additional headers. Content-Disposition header is automatically set. Content-Type header is automatically detect for files to attach',
    ),
  'filepath?': type('string').describe('path to the file to be sent as an attachment'),
  'body?': 'string',
})

export type HTTPPart = typeof HTTPPartSchema.infer

export const EventActionHTTPConfigSchema = type({
  'endpoint?': type('string').describe('HTTP endpoint'),
  'username?': 'string',
  'password?': SecretSchema,
  'headers?': type(KeyValueSchema).array().describe('headers to add'),
  'timeout?': type('number.integer >= 1 & number.integer <= 180').describe(
    'Ignored for multipart requests with files as attachments',
  ),
  'skip_tls_verify?': type('boolean').describe(
    'if enabled the HTTP client accepts any TLS certificate presented by the server and any host name in that certificate. In this mode, TLS is susceptible to man-in-the-middle attacks. This should be used only for testing.',
  ),
  'method?': "'GET' | 'POST' | 'PUT' | 'DELETE'",
  'query_parameters?': type(KeyValueSchema).array(),
  'body?': type('string').describe('HTTP POST/PUT body'),
  'parts?': type(HTTPPartSchema)
    .array()
    .describe(
      'Multipart requests allow to combine one or more sets of data into a single body. For each part, you can set a file path or a body as text. Placeholders are supported in file path, body, header values.',
    ),
})

export type EventActionHTTPConfig = typeof EventActionHTTPConfigSchema.infer

export const EventActionCommandConfigSchema = type({
  'cmd?': type('string').describe('absolute path to the command to execute'),
  'args?': type('string[]').describe('command line arguments'),
  'timeout?': 'number.integer >= 1 & number.integer <= 120',
  'env_vars?': type(KeyValueSchema).array(),
})

export type EventActionCommandConfig = typeof EventActionCommandConfigSchema.infer

export const EventActionEmailConfigSchema = type({
  'recipients?': 'string[]',
  'bcc?': 'string[]',
  'subject?': 'string',
  'body?': 'string',
  'content_type?': type('0 | 1').describe('Content type:\n  * `0` text/plain\n  * `1` text/html\n'),
  'attachments?': type('string[]').describe(
    'list of file paths to attach. The total size is limited to 10 MB',
  ),
})

export type EventActionEmailConfig = typeof EventActionEmailConfigSchema.infer

export const EventActionDataRetentionConfigSchema = type({
  'folders?': type(FolderRetentionSchema).array(),
})

export type EventActionDataRetentionConfig = typeof EventActionDataRetentionConfigSchema.infer

export const RenameConfigSchema = type(KeyValueSchema).and(
  type({
    'update_modtime?': type('boolean').describe(
      'Update modification time. This setting is not recursive and only applies to storage providers that support changing modification times',
    ),
  }),
)

export type RenameConfig = typeof RenameConfigSchema.infer

export const EventActionFsCompressSchema = type({
  'name?': type('string').describe(
    'Full path to the (zip) archive to create. The parent dir must exist',
  ),
  'paths?': type('string[]').describe('paths to add the archive'),
})

export type EventActionFsCompress = typeof EventActionFsCompressSchema.infer

export const EventActionFilesystemConfigSchema = type({
  'type?': FilesystemActionTypesSchema,
  'renames?': type(RenameConfigSchema).array(),
  'mkdirs?': 'string[]',
  'deletes?': 'string[]',
  'exist?': 'string[]',
  'copy?': type(KeyValueSchema).array(),
  'compress?': EventActionFsCompressSchema,
})

export type EventActionFilesystemConfig = typeof EventActionFilesystemConfigSchema.infer

export const EventActionPasswordExpirationSchema = type({
  'threshold?': type('number.integer').describe(
    'An email notification will be generated for users whose password expires in a number of days less than or equal to this threshold',
  ),
})

export type EventActionPasswordExpiration = typeof EventActionPasswordExpirationSchema.infer

export const EventActionUserInactivitySchema = type({
  'disable_threshold?': type('number.integer').describe(
    'Inactivity threshold, in days, before disabling the account',
  ),
  'delete_threshold?': type('number.integer').describe(
    'Inactivity threshold, in days, before deleting the account',
  ),
})

export type EventActionUserInactivity = typeof EventActionUserInactivitySchema.infer

export const EventActionIDPAccountCheckSchema = type({
  'mode?': type('0 | 1').describe(
    "Account check mode:\n  * `0` Create or update the account\n  * `1` Create the account if it doesn't exist\n",
  ),
  'template_user?': type('string').describe('SFTPGo user template in JSON format'),
  'template_admin?': type('string').describe('SFTPGo admin template in JSON format'),
})

export type EventActionIDPAccountCheck = typeof EventActionIDPAccountCheckSchema.infer

export const BaseEventActionOptionsSchema = type({
  'http_config?': EventActionHTTPConfigSchema,
  'cmd_config?': EventActionCommandConfigSchema,
  'email_config?': EventActionEmailConfigSchema,
  'retention_config?': EventActionDataRetentionConfigSchema,
  'fs_config?': EventActionFilesystemConfigSchema,
  'pwd_expiration_config?': EventActionPasswordExpirationSchema,
  'user_inactivity_config?': EventActionUserInactivitySchema,
  'idp_config?': EventActionIDPAccountCheckSchema,
})

export type BaseEventActionOptions = typeof BaseEventActionOptionsSchema.infer

export const BaseEventActionSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'name?': type('string').describe('unique name'),
  'description?': type('string').describe('optional description'),
  'type?': EventActionTypesSchema,
  'options?': BaseEventActionOptionsSchema,
  'rules?': type('string[]').describe('list of event rules names associated with this action'),
})

export type BaseEventAction = typeof BaseEventActionSchema.infer

export const EventActionOptionsSchema = type({
  'is_failure_action?': 'boolean',
  'stop_on_failure?': 'boolean',
  'execute_sync?': 'boolean',
})

export type EventActionOptions = typeof EventActionOptionsSchema.infer

export const EventActionSchema = type(BaseEventActionSchema).and(
  type({
    'order?': type('number.integer').describe('execution order'),
    'relation_options?': EventActionOptionsSchema,
  }),
)

export type EventAction = typeof EventActionSchema.infer

export const ScheduleSchema = type({
  'hour?': 'string',
  'day_of_week?': 'string',
  'day_of_month?': 'string',
  'month?': 'string',
})

export type Schedule = typeof ScheduleSchema.infer

export const ConditionPatternSchema = type({ 'pattern?': 'string', 'inverse_match?': 'boolean' })

export type ConditionPattern = typeof ConditionPatternSchema.infer

export const ConditionOptionsSchema = type({
  'names?': type(ConditionPatternSchema).array(),
  'group_names?': type(ConditionPatternSchema).array(),
  'role_names?': type(ConditionPatternSchema).array(),
  'fs_paths?': type(ConditionPatternSchema)
    .array()
    .describe(
      'Virtual path patterns to match. On Windows and macOS local storage, pattern and path are compared in lowercase ASCII: ranges work as expected when written with letters of one case, e.g. "[a-z]" or "[A-Z]"',
    ),
  'protocols?': type(
    "'SFTP' | 'SCP' | 'SSH' | 'FTP' | 'DAV' | 'HTTP' | 'HTTPShare' | 'OIDC'",
  ).array(),
  'provider_objects?': type(
    "'user' | 'group' | 'admin' | 'api_key' | 'share' | 'event_action' | 'event_rule'",
  ).array(),
  'min_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'max_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'event_statuses?': type(
    type('1 | 2 | 3').describe(
      'Event status:\n  - `1` OK\n  - `2` Failed\n  - `3` Quota exceeded\n',
    ),
  ).array(),
  'concurrent_execution?': type('boolean').describe(
    'allow concurrent execution from multiple nodes',
  ),
})

export type ConditionOptions = typeof ConditionOptionsSchema.infer

export const EventConditionsSchema = type({
  'fs_events?': type(
    "'upload' | 'download' | 'delete' | 'rename' | 'mkdir' | 'rmdir' | 'copy' | 'ssh_cmd' | 'pre-upload' | 'pre-download' | 'pre-delete' | 'first-upload' | 'first-download'",
  ).array(),
  'provider_events?': type("'add' | 'update' | 'delete'").array(),
  'schedules?': type(ScheduleSchema).array(),
  'idp_login_event?': type('0 | 1 | 2').describe(
    'IDP login events:\n  - `0` any login event\n  - `1` user login event\n  - `2` admin login event\n',
  ),
  'options?': ConditionOptionsSchema,
})

export type EventConditions = typeof EventConditionsSchema.infer

export const BaseEventRuleSchema = type({
  'id?': 'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
  'name?': type('string').describe('unique name'),
  'status?': type('0 | 1').describe('status:\n  * `0` disabled\n  * `1` enabled\n'),
  'description?': type('string').describe('optional description'),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in millisecond'),
  'trigger?': EventTriggerTypesSchema,
  'conditions?': EventConditionsSchema,
})

export type BaseEventRule = typeof BaseEventRuleSchema.infer

export const EventRuleSchema = type(BaseEventRuleSchema).and(
  type({ 'actions?': type(EventActionSchema).array() }),
)

export type EventRule = typeof EventRuleSchema.infer

export const BackupDataSchema = type({
  'users?': type(UserSchema).array(),
  'folders?': type(BaseVirtualFolderSchema).array(),
  'groups?': type(GroupSchema).array(),
  'admins?': type(AdminSchema).array(),
  'api_keys?': type(APIKeySchema).array(),
  'shares?': type(ShareSchema).array(),
  'event_actions?': type(EventActionSchema).array(),
  'event_rules?': type(EventRuleSchema).array(),
  'roles?': type(RoleSchema).array(),
  'version?': 'number.integer',
})

export type BackupData = typeof BackupDataSchema.infer

export const PwdChangeSchema = type({ 'current_password?': 'string', 'new_password?': 'string' })

export type PwdChange = typeof PwdChangeSchema.infer

export const DirEntrySchema = type({
  'name?': type('string').describe(
    'name of the file (or subdirectory) described by the entry. This name is the final element of the path (the base name), not the entire path',
  ),
  'size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('file size, omitted for folders and non regular files'),
  'mode?': type('number.integer').describe(
    "File mode and permission bits. More details here: https://golang.org/pkg/io/fs/#FileMode.\nLet's see some examples:\n- for a directory mode&2147483648 != 0\n- for a symlink mode&134217728 != 0\n- for a regular file mode&2401763328 == 0\n",
  ),
  'last_modified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DirEntry = typeof DirEntrySchema.infer

export const FsEventSchema = type({
  'id?': 'string',
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('unix timestamp in nanoseconds'),
  'action?': FsEventActionSchema,
  'username?': 'string',
  'fs_path?': 'string',
  'fs_target_path?': 'string',
  'virtual_path?': 'string',
  'virtual_target_path?': 'string',
  'ssh_cmd?': 'string',
  'file_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'elapsed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('elapsed time as milliseconds'),
  'status?': FsEventStatusSchema,
  'protocol?': EventProtocolsSchema,
  'ip?': 'string',
  'session_id?': 'string',
  'fs_provider?': FsProvidersSchema,
  'bucket?': 'string',
  'endpoint?': 'string',
  'open_flags?': 'string',
  'role?': 'string',
  'instance_id?': 'string',
})

export type FsEvent = typeof FsEventSchema.infer

export const ProviderEventSchema = type({
  'id?': 'string',
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('unix timestamp in nanoseconds'),
  'action?': ProviderEventActionSchema,
  'username?': 'string',
  'ip?': 'string',
  'object_type?': ProviderEventObjectTypeSchema,
  'object_name?': 'string',
  'object_data?': type('string').describe(
    'base64 of the JSON serialized object with sensitive fields removed',
  ),
  'role?': 'string',
  'instance_id?': 'string',
})

export type ProviderEvent = typeof ProviderEventSchema.infer

export const LogEventSchema = type({
  'id?': 'string',
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('unix timestamp in nanoseconds'),
  'event?': LogEventTypeSchema,
  'protocol?': EventProtocolsSchema,
  'username?': 'string',
  'ip?': 'string',
  'message?': 'string',
  'role?': 'string',
  'instance_id?': 'string',
})

export type LogEvent = typeof LogEventSchema.infer

export const EventActionMinimalSchema = type({
  'name?': 'string',
  'order?': type('number.integer').describe('execution order'),
  'relation_options?': EventActionOptionsSchema,
})

export type EventActionMinimal = typeof EventActionMinimalSchema.infer

export const EventRuleMinimalSchema = type(BaseEventRuleSchema).and(
  type({ 'actions?': type(EventActionMinimalSchema).array() }),
)

export type EventRuleMinimal = typeof EventRuleMinimalSchema.infer

export const IPListEntrySchema = type({
  'ipornet?': type('string').describe(
    'IP address or network in CIDR format, for example `192.168.1.2/32`, `192.168.0.0/24`, `2001:db8::/32`',
  ),
  'description?': type('string').describe('optional description'),
  'type?': IPListTypeSchema,
  'mode?': IPListModeSchema,
  'protocols?': type('number.integer').describe(
    'Defines the protocol the entry applies to. `0` means all the supported protocols, 1 SSH, 2 FTP, 4 WebDAV, 8 HTTP. Protocols can be combined, for example 3 means SSH and FTP',
  ),
  'created_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('creation time as unix timestamp in milliseconds'),
  'updated_at?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last update time as unix timestamp in millisecond'),
})

export type IPListEntry = typeof IPListEntrySchema.infer

export const ApiResponseSchema = type({
  'message?': type('string').describe('message, can be empty'),
  'error?': type('string').describe('error description if any'),
})

export type ApiResponse = typeof ApiResponseSchema.infer

export const VersionInfoSchema = type({
  'version?': 'string',
  'build_date?': 'string',
  'commit_hash?': 'string',
  'features?': type('string[]').describe(
    'Features for the current build. Available features are `portable`, `bolt`, `mysql`, `sqlite`, `pgsql`, `s3`, `gcs`, `azblob`, `metrics`, `unixcrypt`. If a feature is available it has a `+` prefix, otherwise a `-` prefix',
  ),
})

export type VersionInfo = typeof VersionInfoSchema.infer

export const TokenSchema = type({
  'access_token?': 'string',
  'expires_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Token = typeof TokenSchema.infer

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
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'compress?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'filenames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('File[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getSharesIdFilesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ path: 'string' })['~standard'] },
})

export const getSharesIdDirsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': type(DirEntrySchema).array()['~standard'] },
})

export const postSharesIdFileNameHandler = defineHandler({
  param: { '~standard': type({ id: 'string', fileName: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-sftpgo-mtime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-sftpgo-otp?': 'string' })['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getLogoutHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserTokenHandler = defineHandler({
  header: { '~standard': type({ 'x-sftpgo-otp?': 'string' })['~standard'] },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getUserLogoutHandler = defineHandler({
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putUserChangepwdHandler = defineHandler({
  json: { '~standard': PwdChangeSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserProfileHandler = defineHandler({
  response: { '~standard': UserProfileSchema['~standard'] },
})

export const putUserProfileHandler = defineHandler({
  json: { '~standard': UserProfileSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUser2faRecoverycodesHandler = defineHandler({
  response: { '~standard': type(RecoveryCodeSchema).array()['~standard'] },
})

export const postUser2faRecoverycodesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getUserTotpConfigsHandler = defineHandler({
  response: { '~standard': type(TOTPConfigSchema).array()['~standard'] },
})

export const postUserTotpGenerateHandler = defineHandler({
  json: {
    '~standard': type({
      'config_name?': type('string').describe(
        'name of the configuration to use to generate the secret',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'config_name?': 'string',
      'issuer?': 'string',
      'secret?': 'string',
      'qr_code?': type('string').describe('QR code png encoded as BASE64'),
    })['~standard'],
  },
})

export const postUserTotpValidateHandler = defineHandler({
  json: {
    '~standard': type({
      'config_name?': type('string').describe(
        'name of the configuration to use to validate the passcode',
      ),
      'passcode?': type('string').describe('passcode to validate'),
      'secret?': type('string').describe('secret to use to validate the passcode'),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUserTotpSaveHandler = defineHandler({
  json: { '~standard': UserTOTPConfigSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserSharesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(ShareSchema).array()['~standard'] },
})

export const postUserSharesHandler = defineHandler({
  json: { '~standard': ShareSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ShareSchema['~standard'] },
})

export const putUserSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': ShareSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteUserSharesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUserFileActionsCopyHandler = defineHandler({
  query: { '~standard': type({ path: 'string', target: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUserFileActionsMoveHandler = defineHandler({
  query: { '~standard': type({ path: 'string', target: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserDirsHandler = defineHandler({
  query: { '~standard': type({ 'path?': 'string' })['~standard'] },
  response: { '~standard': type(DirEntrySchema).array()['~standard'] },
})

export const postUserDirsHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteUserDirsHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const patchUserDirsHandler = defineHandler({
  query: { '~standard': type({ path: 'string', target: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUserFilesHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
})

export const postUserFilesHandler = defineHandler({
  query: {
    '~standard': type({
      'path?': 'string',
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      'filenames?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('File[]')
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteUserFilesHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const patchUserFilesHandler = defineHandler({
  query: { '~standard': type({ path: 'string', target: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUserFilesUploadHandler = defineHandler({
  query: {
    '~standard': type({
      path: 'string',
      'mkdir_parents?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-sftpgo-mtime?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const patchUserFilesMetadataHandler = defineHandler({
  query: { '~standard': type({ path: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'modification_time?': type('number.integer').describe(
        'File modification time as unix timestamp in milliseconds',
      ),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUserStreamzipHandler = defineHandler({
  json: {
    '~standard': type(type('string').describe('Absolute file or folder path')).array()['~standard'],
  },
})

export const getVersionHandler = defineHandler({
  response: { '~standard': VersionInfoSchema['~standard'] },
})

export const putAdminChangepwdHandler = defineHandler({
  json: { '~standard': PwdChangeSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getAdminProfileHandler = defineHandler({
  response: { '~standard': AdminProfileSchema['~standard'] },
})

export const putAdminProfileHandler = defineHandler({
  json: { '~standard': AdminProfileSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getAdmin2faRecoverycodesHandler = defineHandler({
  response: { '~standard': type(RecoveryCodeSchema).array()['~standard'] },
})

export const postAdmin2faRecoverycodesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getAdminTotpConfigsHandler = defineHandler({
  response: { '~standard': type(TOTPConfigSchema).array()['~standard'] },
})

export const postAdminTotpGenerateHandler = defineHandler({
  json: {
    '~standard': type({
      'config_name?': type('string').describe(
        'name of the configuration to use to generate the secret',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'config_name?': 'string',
      'issuer?': 'string',
      'secret?': 'string',
      'url?': 'string',
      'qr_code?': type('string').describe('QR code png encoded as BASE64'),
    })['~standard'],
  },
})

export const postAdminTotpValidateHandler = defineHandler({
  json: {
    '~standard': type({
      'config_name?': type('string').describe(
        'name of the configuration to use to validate the passcode',
      ),
      'passcode?': type('string').describe('passcode to validate'),
      'secret?': type('string').describe('secret to use to validate the passcode'),
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postAdminTotpSaveHandler = defineHandler({
  json: { '~standard': AdminTOTPConfigSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getConnectionsHandler = defineHandler({
  response: { '~standard': type(ConnectionStatusSchema).array()['~standard'] },
})

export const deleteConnectionsConnectionIDHandler = defineHandler({
  param: { '~standard': type({ connectionID: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getIplistsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe(
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'filter?': 'string',
      'from?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(IPListEntrySchema).array()['~standard'] },
})

export const postIplistsTypeHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe(
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        ),
    })['~standard'],
  },
  json: { '~standard': IPListEntrySchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getIplistsTypeIpornetHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe(
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        ),
      ipornet: 'string',
    })['~standard'],
  },
  response: { '~standard': IPListEntrySchema['~standard'] },
})

export const putIplistsTypeIpornetHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe(
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        ),
      ipornet: 'string',
    })['~standard'],
  },
  json: { '~standard': IPListEntrySchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteIplistsTypeIpornetHandler = defineHandler({
  param: {
    '~standard': type({
      type: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('1 | 2 | 3')
        .describe(
          'IP List types:\n  * `1` - allow list\n  * `2` - defender\n  * `3` - rate limiter safe list\n',
        ),
      ipornet: 'string',
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getDefenderHostsHandler = defineHandler({
  response: { '~standard': type(DefenderEntrySchema).array()['~standard'] },
})

export const getDefenderHostsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': DefenderEntrySchema['~standard'] },
})

export const deleteDefenderHostsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getRetentionUsersChecksHandler = defineHandler({
  response: { '~standard': type(RetentionCheckSchema).array()['~standard'] },
})

export const getQuotasUsersScansHandler = defineHandler({
  response: { '~standard': type(QuotaScanSchema).array()['~standard'] },
})

export const postQuotasUsersUsernameScanHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putQuotasUsersUsernameUsageHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': type("'add' | 'reset'").describe(
        'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
      ),
    })['~standard'],
  },
  json: { '~standard': QuotaUsageSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putQuotasUsersUsernameTransferUsageHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': type("'add' | 'reset'").describe(
        'Update type:\n    * `add` - add the specified quota limits to the current used ones\n    * `reset` - reset the values to the specified ones. This is the default\n',
      ),
    })['~standard'],
  },
  json: { '~standard': TransferQuotaUsageSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getQuotasFoldersScansHandler = defineHandler({
  response: { '~standard': type(FolderQuotaScanSchema).array()['~standard'] },
})

export const postQuotasFoldersNameScanHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putQuotasFoldersNameUsageHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'mode?': type("'add' | 'reset'").describe(
        'Update type:\n  * `add` - add the specified quota limits to the current used ones\n  * `reset` - reset the values to the specified ones. This is the default\n',
      ),
    })['~standard'],
  },
  json: { '~standard': QuotaUsageSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(BaseVirtualFolderSchema).array()['~standard'] },
})

export const postFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': BaseVirtualFolderSchema['~standard'] },
  response: { '~standard': BaseVirtualFolderSchema['~standard'] },
})

export const getFoldersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BaseVirtualFolderSchema['~standard'] },
})

export const putFoldersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': BaseVirtualFolderSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteFoldersNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(GroupSchema).array()['~standard'] },
})

export const postGroupsHandler = defineHandler({
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': GroupSchema['~standard'] },
})

export const getGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': GroupSchema['~standard'] },
})

export const putGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': GroupSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteGroupsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(RoleSchema).array()['~standard'] },
})

export const postRolesHandler = defineHandler({
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const getRolesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': RoleSchema['~standard'] },
})

export const putRolesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': RoleSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteRolesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getEventactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(BaseEventActionSchema).array()['~standard'] },
})

export const postEventactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': BaseEventActionSchema['~standard'] },
  response: { '~standard': BaseEventActionSchema['~standard'] },
})

export const getEventactionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': BaseEventActionSchema['~standard'] },
})

export const putEventactionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': BaseEventActionSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteEventactionsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getEventrulesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(EventRuleSchema).array()['~standard'] },
})

export const postEventrulesHandler = defineHandler({
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': EventRuleMinimalSchema['~standard'] },
  response: { '~standard': EventRuleSchema['~standard'] },
})

export const getEventrulesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': EventRuleSchema['~standard'] },
})

export const putEventrulesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  json: { '~standard': EventRuleMinimalSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteEventrulesNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postEventrulesRunNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getEventsFsHandler = defineHandler({
  query: {
    '~standard': type({
      'start_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(FsEventActionSchema).array(),
      ),
      'username?': 'string',
      'ip?': 'string',
      'ssh_cmd?': 'string',
      'fs_provider?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2 | 3 | 4 | 5 | 6')
        .describe(
          'Filesystem providers:\n  * `0` - Local filesystem\n  * `1` - S3 Compatible Object Storage\n  * `2` - Google Cloud Storage\n  * `3` - Azure Blob Storage\n  * `4` - Local filesystem encrypted\n  * `5` - SFTP\n  * `6` - HTTP filesystem\n',
        ),
      'bucket?': 'string',
      'endpoint?': 'string',
      'protocols?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventProtocolsSchema).array(),
      ),
      'statuses?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3')
            .describe(
              'Event status:\n  * `1` - no error\n  * `2` - generic error\n  * `3` - quota exceeded error\n',
            ),
        ).array(),
      ),
      'instance_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_id?': 'string',
      'role?': 'string',
      'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(FsEventSchema).array()['~standard'] },
})

export const getEventsProviderHandler = defineHandler({
  query: {
    '~standard': type({
      'start_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'actions?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ProviderEventActionSchema).array(),
      ),
      'username?': 'string',
      'ip?': 'string',
      'object_name?': 'string',
      'object_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ProviderEventObjectTypeSchema).array(),
      ),
      'instance_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_id?': 'string',
      'role?': 'string',
      'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'omit_object_data?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(ProviderEventSchema).array()['~standard'] },
})

export const getEventsLogsHandler = defineHandler({
  query: {
    '~standard': type({
      'start_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'end_timestamp?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'events?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('1 | 2 | 3 | 4 | 5')
            .describe(
              'Event status:\n  * `1` - Login failed\n  * `2` - Login failed non-existent user\n  * `3` - No login tried\n  * `4` - Algorithm negotiation failed\n  * `5` - Login succeeded\n',
            ),
        ).array(),
      ),
      'username?': 'string',
      'ip?': 'string',
      'protocols?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(EventProtocolsSchema).array(),
      ),
      'instance_ids?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'from_id?': 'string',
      'role?': 'string',
      'csv_export?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(LogEventSchema).array()['~standard'] },
})

export const getApikeysHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(APIKeySchema).array()['~standard'] },
})

export const postApikeysHandler = defineHandler({
  json: { '~standard': APIKeySchema['~standard'] },
  response: {
    '~standard': type({
      'mesage?': 'string',
      'key?': type('string').describe('generated API key'),
    })['~standard'],
  },
})

export const getApikeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': APIKeySchema['~standard'] },
})

export const putApikeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': APIKeySchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteApikeysIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getAdminsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(AdminSchema).array()['~standard'] },
})

export const postAdminsHandler = defineHandler({
  json: { '~standard': AdminSchema['~standard'] },
  response: { '~standard': AdminSchema['~standard'] },
})

export const getAdminsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': AdminSchema['~standard'] },
})

export const putAdminsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': AdminSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteAdminsUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putAdminsUsername2faDisableHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postAdminsUsernameForgotPasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postAdminsUsernameResetPasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': type({ 'code?': 'string', 'password?': 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': "'ASC' | 'DESC'",
    })['~standard'],
  },
  response: { '~standard': type(UserSchema).array()['~standard'] },
})

export const postUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': UserSchema['~standard'] },
})

export const getUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const putUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'disconnect?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
    })['~standard'],
  },
  json: { '~standard': UserSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const deleteUsersUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const putUsersUsername2faDisableHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUsersUsernameForgotPasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postUsersUsernameResetPasswordHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  json: { '~standard': type({ 'code?': 'string', 'password?': 'string' })['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const getStatusHandler = defineHandler({
  response: { '~standard': ServicesStatusSchema['~standard'] },
})

export const getDumpdataHandler = defineHandler({
  query: {
    '~standard': type({
      'output-file?': 'string',
      'output-data?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'indent?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1'),
      'scopes?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(DumpDataScopesSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ApiResponseSchema).or(BackupDataSchema)['~standard'] },
})

export const getLoaddataHandler = defineHandler({
  query: {
    '~standard': type({
      'scan-quota?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'input-file': 'string',
    })['~standard'],
  },
  response: { '~standard': ApiResponseSchema['~standard'] },
})

export const postLoaddataHandler = defineHandler({
  query: {
    '~standard': type({
      'scan-quota?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
      'mode?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('0 | 1 | 2'),
    })['~standard'],
  },
  json: { '~standard': BackupDataSchema['~standard'] },
  response: { '~standard': ApiResponseSchema['~standard'] },
})
