import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeyEntitySchema,
  DnsRecordEntitySchema,
  IpAddressEntitySchema,
} from '../../components/schemas'

export const SiteModel = {
  PatchSiteBody: t.Form({
    active_sftp_host_key_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Id of the currently selected custom SFTP Host Key',
      }),
    ),
    allow_bundle_names: t.Optional(
      t.BooleanString({ description: 'Are manual Bundle names allowed?' }),
    ),
    allowed_2fa_method_bypass_for_ftp_sftp_dav: t.Optional(
      t.BooleanString({
        description:
          'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
      }),
    ),
    allowed_2fa_method_sms: t.Optional(
      t.BooleanString({ description: 'Is SMS two factor authentication allowed?' }),
    ),
    allowed_2fa_method_totp: t.Optional(
      t.BooleanString({ description: 'Is TOTP two factor authentication allowed?' }),
    ),
    allowed_2fa_method_u2f: t.Optional(
      t.BooleanString({ description: 'Is U2F two factor authentication allowed?' }),
    ),
    allowed_2fa_method_webauthn: t.Optional(
      t.BooleanString({ description: 'Is WebAuthn two factor authentication allowed?' }),
    ),
    allowed_2fa_method_yubi: t.Optional(
      t.BooleanString({ description: 'Is yubikey two factor authentication allowed?' }),
    ),
    allowed_countries: t.Optional(
      t.String({ description: 'Comma seperated list of allowed Country codes' }),
    ),
    allowed_ips: t.Optional(t.String({ description: 'List of allowed IP addresses' })),
    ask_about_overwrites: t.Optional(
      t.BooleanString({
        description:
          'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
      }),
    ),
    bundle_activity_notifications: t.Optional(
      t.String({ description: 'Do Bundle owners receive activity notifications?' }),
    ),
    bundle_expiration: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Site-wide Bundle expiration in days',
      }),
    ),
    bundle_password_required: t.Optional(
      t.BooleanString({ description: 'Do Bundles require password protection?' }),
    ),
    bundle_registration_notifications: t.Optional(
      t.String({ description: 'Do Bundle owners receive registration notification?' }),
    ),
    bundle_require_share_recipient: t.Optional(
      t.BooleanString({ description: 'Do Bundles require recipients for sharing?' }),
    ),
    bundle_upload_receipt_notifications: t.Optional(
      t.String({ description: 'Do Bundle uploaders receive upload confirmation notifications?' }),
    ),
    bundle_watermark_attachment_delete: t.Optional(
      t.BooleanString({
        description: 'If true, will delete the file stored in bundle_watermark_attachment',
      }),
    ),
    bundle_watermark_attachment_file: t.Optional(t.File()),
    bundle_watermark_value: t.Optional(
      t.Form(
        {},
        {
          description:
            'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        },
      ),
    ),
    color2_left: t.Optional(t.String({ description: 'Page link and button color' })),
    color2_link: t.Optional(t.String({ description: 'Top bar link color' })),
    color2_text: t.Optional(t.String({ description: 'Page link and button color' })),
    color2_top: t.Optional(t.String({ description: 'Top bar background color' })),
    color2_top_text: t.Optional(t.String({ description: 'Top bar text color' })),
    custom_namespace: t.Optional(
      t.BooleanString({ description: 'Is this site using a custom namespace for users?' }),
    ),
    days_to_retain_backups: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days to keep deleted files',
      }),
    ),
    default_time_zone: t.Optional(t.String({ description: 'Site default time zone' })),
    desktop_app: t.Optional(t.BooleanString({ description: 'Is the desktop app enabled?' })),
    desktop_app_session_ip_pinning: t.Optional(
      t.BooleanString({ description: 'Is desktop app session IP pinning enabled?' }),
    ),
    desktop_app_session_lifetime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Desktop app session lifetime (in hours)',
      }),
    ),
    disable_2fa_with_delay: t.Optional(
      t.BooleanString({
        description: 'If set to true, we will begin the process of disabling 2FA on this site.',
      }),
    ),
    disable_files_certificate_generation: t.Optional(
      t.BooleanString({
        description:
          'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
      }),
    ),
    disable_password_reset: t.Optional(
      t.BooleanString({ description: 'Is password reset disabled?' }),
    ),
    disable_users_from_inactivity_period_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'If greater than zero, users will unable to login if they do not show activity within this number of days.',
      }),
    ),
    disallowed_countries: t.Optional(
      t.String({ description: 'Comma seperated list of disallowed Country codes' }),
    ),
    domain: t.Optional(t.String({ description: 'Custom domain' })),
    domain_hsts_header: t.Optional(
      t.BooleanString({
        description:
          'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
      }),
    ),
    domain_letsencrypt_chain: t.Optional(
      t.String({
        description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
      }),
    ),
    email: t.Optional(t.String({ description: 'Main email for this site' })),
    folder_permissions_groups_only: t.Optional(
      t.BooleanString({
        description:
          'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
      }),
    ),
    ftp_enabled: t.Optional(t.BooleanString({ description: 'Is FTP enabled?' })),
    icon128_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in icon128' }),
    ),
    icon128_file: t.Optional(t.File()),
    icon16_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in icon16' }),
    ),
    icon16_file: t.Optional(t.File()),
    icon32_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in icon32' }),
    ),
    icon32_file: t.Optional(t.File()),
    icon48_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in icon48' }),
    ),
    icon48_file: t.Optional(t.File()),
    immutable_files: t.Optional(
      t.BooleanString({ description: 'Are files protected from modification?' }),
    ),
    include_password_in_welcome_email: t.Optional(
      t.BooleanString({ description: 'Include password in emails to new users?' }),
    ),
    language: t.Optional(t.String({ description: 'Site default language' })),
    ldap_base_dn: t.Optional(
      t.String({ description: 'Base DN for looking up users in LDAP server' }),
    ),
    ldap_domain: t.Optional(
      t.String({ description: 'Domain name that will be appended to usernames' }),
    ),
    ldap_enabled: t.Optional(
      t.BooleanString({ description: 'Main LDAP setting: is LDAP enabled?' }),
    ),
    ldap_group_action: t.Optional(
      t.String({ description: 'Should we sync groups from LDAP server?' }),
    ),
    ldap_group_exclusion: t.Optional(
      t.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
      }),
    ),
    ldap_group_inclusion: t.Optional(
      t.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
      }),
    ),
    ldap_host: t.Optional(t.String({ description: 'LDAP host' })),
    ldap_host_2: t.Optional(t.String({ description: 'LDAP backup host' })),
    ldap_host_3: t.Optional(t.String({ description: 'LDAP backup host' })),
    ldap_password_change: t.Optional(t.String({ description: 'New LDAP password.' })),
    ldap_password_change_confirmation: t.Optional(
      t.String({ description: 'Confirm new LDAP password.' }),
    ),
    ldap_port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'LDAP port',
      }),
    ),
    ldap_secure: t.Optional(t.BooleanString({ description: 'Use secure LDAP?' })),
    ldap_type: t.Optional(t.String({ description: 'LDAP type' })),
    ldap_user_action: t.Optional(
      t.String({ description: 'Should we sync users from LDAP server?' }),
    ),
    ldap_user_include_groups: t.Optional(
      t.String({
        description:
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
      }),
    ),
    ldap_username: t.Optional(t.String({ description: 'Username for signing in to LDAP server.' })),
    ldap_username_field: t.Optional(t.String({ description: 'LDAP username field' })),
    login_help_text: t.Optional(t.String({ description: 'Login help text' })),
    logo_delete: t.Optional(
      t.BooleanString({ description: 'If true, will delete the file stored in logo' }),
    ),
    logo_file: t.Optional(t.File()),
    max_prior_passwords: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of prior passwords to disallow',
      }),
    ),
    mobile_app: t.Optional(t.BooleanString({ description: 'Is the mobile app enabled?' })),
    mobile_app_session_ip_pinning: t.Optional(
      t.BooleanString({ description: 'Is mobile app session IP pinning enabled?' }),
    ),
    mobile_app_session_lifetime: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Mobile app session lifetime (in hours)',
      }),
    ),
    motd_text: t.Optional(
      t.String({ description: 'A message to show users when they connect via FTP or SFTP.' }),
    ),
    motd_use_for_ftp: t.Optional(
      t.BooleanString({ description: 'Show message to users connecting via FTP' }),
    ),
    motd_use_for_sftp: t.Optional(
      t.BooleanString({ description: 'Show message to users connecting via SFTP' }),
    ),
    name: t.Optional(t.String({ description: 'Site name' })),
    non_sso_groups_allowed: t.Optional(
      t.BooleanString({
        description:
          'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
      }),
    ),
    non_sso_users_allowed: t.Optional(
      t.BooleanString({
        description:
          'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
      }),
    ),
    office_integration_available: t.Optional(
      t.BooleanString({ description: 'Allow users to use Office for the web?' }),
    ),
    office_integration_type: t.Optional(
      t.String({
        description: 'Office integration application used to edit and view the MS Office documents',
      }),
    ),
    opt_out_global: t.Optional(t.BooleanString({ description: 'Use servers in the USA only?' })),
    overage_notify: t.Optional(t.BooleanString({ description: 'Notify site email of overages?' })),
    password_min_length: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Shortest password length for users',
      }),
    ),
    password_require_letter: t.Optional(
      t.BooleanString({ description: 'Require a letter in passwords?' }),
    ),
    password_require_mixed: t.Optional(
      t.BooleanString({ description: 'Require lower and upper case letters in passwords?' }),
    ),
    password_require_number: t.Optional(
      t.BooleanString({ description: 'Require a number in passwords?' }),
    ),
    password_require_special: t.Optional(
      t.BooleanString({ description: 'Require special characters in password?' }),
    ),
    password_require_unbreached: t.Optional(
      t.BooleanString({
        description:
          'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
      }),
    ),
    password_requirements_apply_to_bundles: t.Optional(
      t.BooleanString({
        description:
          "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
      }),
    ),
    password_validity_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of days password is valid',
      }),
    ),
    pin_all_remote_servers_to_site_region: t.Optional(
      t.BooleanString({
        description:
          'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
      }),
    ),
    reply_to_email: t.Optional(t.String({ description: 'Reply-to email for this site' })),
    require_2fa: t.Optional(
      t.BooleanString({ description: 'Require two-factor authentication for all users?' }),
    ),
    require_2fa_user_type: t.Optional(
      t.String({
        description:
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
      }),
    ),
    session_expiry: t.Optional(
      t.Numeric({ format: 'double', description: 'Session expiry in hours' }),
    ),
    session_expiry_minutes: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Session expiry in minutes',
      }),
    ),
    session_pinned_by_ip: t.Optional(
      t.BooleanString({
        description:
          'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
      }),
    ),
    sftp_enabled: t.Optional(t.BooleanString({ description: 'Is SFTP enabled?' })),
    sftp_host_key_type: t.Optional(t.String({ description: 'Sftp Host Key Type' })),
    sftp_insecure_ciphers: t.Optional(
      t.BooleanString({
        description:
          'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
      }),
    ),
    sftp_user_root_enabled: t.Optional(
      t.BooleanString({ description: 'Use user FTP roots also for SFTP?' }),
    ),
    sharing_enabled: t.Optional(t.BooleanString({ description: 'Allow bundle creation' })),
    show_request_access_link: t.Optional(
      t.BooleanString({
        description: 'Show request access link for users without access?  Currently unused.',
      }),
    ),
    site_footer: t.Optional(t.String({ description: 'Custom site footer text' })),
    site_header: t.Optional(t.String({ description: 'Custom site header text' })),
    smtp_address: t.Optional(t.String({ description: 'SMTP server hostname or IP' })),
    smtp_authentication: t.Optional(t.String({ description: 'SMTP server authentication type' })),
    smtp_from: t.Optional(
      t.String({ description: 'From address to use when mailing through custom SMTP' }),
    ),
    smtp_password: t.Optional(t.String({ description: 'Password for SMTP server.' })),
    smtp_port: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'SMTP server port',
      }),
    ),
    smtp_username: t.Optional(t.String({ description: 'SMTP server username' })),
    ssl_required: t.Optional(
      t.BooleanString({ description: 'Is SSL required?  Disabling this is insecure.' }),
    ),
    subdomain: t.Optional(t.String({ description: 'Site subdomain' })),
    tls_disabled: t.Optional(
      t.BooleanString({
        description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
      }),
    ),
    uploads_via_email_authentication: t.Optional(
      t.BooleanString({
        description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
      }),
    ),
    use_provided_modified_at: t.Optional(
      t.BooleanString({
        description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
      }),
    ),
    user_lockout: t.Optional(
      t.BooleanString({ description: 'Will users be locked out after incorrect login attempts?' }),
    ),
    user_lockout_lock_period: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'How many hours to lock user out for failed password?',
      }),
    ),
    user_lockout_tries: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Number of login tries within `user_lockout_within` hours before users are locked out',
      }),
    ),
    user_lockout_within: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of hours for user lockout window',
      }),
    ),
    user_requests_enabled: t.Optional(
      t.BooleanString({ description: 'Enable User Requests feature' }),
    ),
    user_requests_notify_admins: t.Optional(
      t.BooleanString({
        description: 'Send email to site admins when a user request is received?',
      }),
    ),
    welcome_custom_text: t.Optional(
      t.String({ description: 'Custom text send in user welcome email' }),
    ),
    welcome_email_cc: t.Optional(
      t.String({ description: 'Include this email in welcome emails if enabled' }),
    ),
    welcome_email_enabled: t.Optional(
      t.BooleanString({ description: 'Will the welcome email be sent to new users?' }),
    ),
    welcome_email_subject: t.Optional(
      t.String({ description: 'Include this email subject in welcome emails if enabled' }),
    ),
    welcome_screen: t.Optional(t.String({ description: 'Does the welcome screen appear?' })),
    windows_mode_ftp: t.Optional(
      t.BooleanString({ description: 'Does FTP user Windows emulation mode?' }),
    ),
  }),
  GetSiteApiKeysQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetSiteApiKeysResponse200: t.Array(ApiKeyEntitySchema),
  PostSiteApiKeysBody: t.Form({
    description: t.Optional(
      t.String({ example: 'example', description: 'User-supplied description of API key.' }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'API Key expiration date' }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Main API Key',
        description: 'Internal name for the API Key.  For your use.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'shared/docs',
        description: 'Folder path restriction for this api key.',
      }),
    ),
    permission_set: t.Optional(
      t.UnionEnum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'], {
        example: 'full',
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        default: 'full',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetSiteDnsRecordsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetSiteDnsRecordsResponse200: t.Array(DnsRecordEntitySchema),
  GetSiteIpAddressesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetSiteIpAddressesResponse200: t.Array(IpAddressEntitySchema),
  PostSiteTestWebhookBody: t.Form({
    action: t.Optional(t.String({ example: 'test', description: 'action for test body' })),
    body: t.Optional(
      t.Form(
        {},
        { example: { 'test-param': 'testvalue' }, description: 'Additional body parameters.' },
      ),
    ),
    encoding: t.Optional(
      t.String({
        example: 'RAW',
        description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
      }),
    ),
    headers: t.Optional(
      t.Form(
        {},
        { example: { 'x-test-header': 'testvalue' }, description: 'Additional request headers.' },
      ),
    ),
    method: t.Optional(t.String({ example: 'GET', description: 'HTTP method(GET or POST).' })),
    url: t.String({
      example: 'https://www.site.com/...',
      description: 'URL for testing the webhook.',
    }),
  }),
} as const

export type SiteModel = { [k in keyof typeof SiteModel]: UnwrapSchema<(typeof SiteModel)[k]> }
