import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiKeyEntitySchema,
  DnsRecordEntitySchema,
  IpAddressEntitySchema,
  SiteEntitySchema,
  StatusEntitySchema,
  UsageSnapshotEntitySchema,
} from '../components'

export const siteHandler = new Hono()
  .get(
    '/site',
    describeRoute({
      description: 'Show site settings',
      operationId: 'GetSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteEntitySchema) } },
          description: 'The Site object.',
          'x-ms-summary': 'The Site object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show site settings',
      tags: ['site'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/site',
    describeRoute({
      description: 'Update site settings.',
      operationId: 'PatchSite',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SiteEntitySchema) } },
          description: 'The Site object.',
          'x-ms-summary': 'The Site object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Update site settings.',
      tags: ['site'],
    }),
    validator(
      'form',
      z.object({
        active_sftp_host_key_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Id of the currently selected custom SFTP Host Key' })
          .exactOptional(),
        allow_bundle_names: z
          .stringbool()
          .meta({ description: 'Are manual Bundle names allowed?' })
          .exactOptional(),
        allowed_2fa_method_bypass_for_ftp_sftp_dav: z
          .stringbool()
          .meta({
            description:
              'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
          })
          .exactOptional(),
        allowed_2fa_method_sms: z
          .stringbool()
          .meta({ description: 'Is SMS two factor authentication allowed?' })
          .exactOptional(),
        allowed_2fa_method_totp: z
          .stringbool()
          .meta({ description: 'Is TOTP two factor authentication allowed?' })
          .exactOptional(),
        allowed_2fa_method_u2f: z
          .stringbool()
          .meta({ description: 'Is U2F two factor authentication allowed?' })
          .exactOptional(),
        allowed_2fa_method_webauthn: z
          .stringbool()
          .meta({ description: 'Is WebAuthn two factor authentication allowed?' })
          .exactOptional(),
        allowed_2fa_method_yubi: z
          .stringbool()
          .meta({ description: 'Is yubikey two factor authentication allowed?' })
          .exactOptional(),
        allowed_countries: z
          .string()
          .meta({ description: 'Comma seperated list of allowed Country codes' })
          .exactOptional(),
        allowed_ips: z
          .string()
          .meta({ description: 'List of allowed IP addresses' })
          .exactOptional(),
        ask_about_overwrites: z
          .stringbool()
          .meta({
            description:
              'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
          })
          .exactOptional(),
        bundle_activity_notifications: z
          .string()
          .meta({ description: 'Do Bundle owners receive activity notifications?' })
          .exactOptional(),
        bundle_expiration: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Site-wide Bundle expiration in days' })
          .exactOptional(),
        bundle_password_required: z
          .stringbool()
          .meta({ description: 'Do Bundles require password protection?' })
          .exactOptional(),
        bundle_registration_notifications: z
          .string()
          .meta({ description: 'Do Bundle owners receive registration notification?' })
          .exactOptional(),
        bundle_require_share_recipient: z
          .stringbool()
          .meta({ description: 'Do Bundles require recipients for sharing?' })
          .exactOptional(),
        bundle_upload_receipt_notifications: z
          .string()
          .meta({ description: 'Do Bundle uploaders receive upload confirmation notifications?' })
          .exactOptional(),
        bundle_watermark_attachment_delete: z
          .stringbool()
          .meta({
            description: 'If true, will delete the file stored in bundle_watermark_attachment',
          })
          .exactOptional(),
        bundle_watermark_attachment_file: z.file().exactOptional(),
        bundle_watermark_value: z
          .object({})
          .meta({
            description:
              'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
          })
          .exactOptional(),
        color2_left: z.string().meta({ description: 'Page link and button color' }).exactOptional(),
        color2_link: z.string().meta({ description: 'Top bar link color' }).exactOptional(),
        color2_text: z.string().meta({ description: 'Page link and button color' }).exactOptional(),
        color2_top: z.string().meta({ description: 'Top bar background color' }).exactOptional(),
        color2_top_text: z.string().meta({ description: 'Top bar text color' }).exactOptional(),
        custom_namespace: z
          .stringbool()
          .meta({ description: 'Is this site using a custom namespace for users?' })
          .exactOptional(),
        days_to_retain_backups: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Number of days to keep deleted files' })
          .exactOptional(),
        default_time_zone: z
          .string()
          .meta({ description: 'Site default time zone' })
          .exactOptional(),
        desktop_app: z
          .stringbool()
          .meta({ description: 'Is the desktop app enabled?' })
          .exactOptional(),
        desktop_app_session_ip_pinning: z
          .stringbool()
          .meta({ description: 'Is desktop app session IP pinning enabled?' })
          .exactOptional(),
        desktop_app_session_lifetime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Desktop app session lifetime (in hours)' })
          .exactOptional(),
        disable_2fa_with_delay: z
          .stringbool()
          .meta({
            description: 'If set to true, we will begin the process of disabling 2FA on this site.',
          })
          .exactOptional(),
        disable_files_certificate_generation: z
          .stringbool()
          .meta({
            description:
              'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
          })
          .exactOptional(),
        disable_password_reset: z
          .stringbool()
          .meta({ description: 'Is password reset disabled?' })
          .exactOptional(),
        disable_users_from_inactivity_period_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'If greater than zero, users will unable to login if they do not show activity within this number of days.',
          })
          .exactOptional(),
        disallowed_countries: z
          .string()
          .meta({ description: 'Comma seperated list of disallowed Country codes' })
          .exactOptional(),
        domain: z.string().meta({ description: 'Custom domain' }).exactOptional(),
        domain_hsts_header: z
          .stringbool()
          .meta({
            description:
              'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
          })
          .exactOptional(),
        domain_letsencrypt_chain: z
          .string()
          .meta({
            description: 'Letsencrypt chain to use when registering SSL Certificate for domain.',
          })
          .exactOptional(),
        email: z.string().meta({ description: 'Main email for this site' }).exactOptional(),
        folder_permissions_groups_only: z
          .stringbool()
          .meta({
            description:
              'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
          })
          .exactOptional(),
        ftp_enabled: z.stringbool().meta({ description: 'Is FTP enabled?' }).exactOptional(),
        icon128_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in icon128' })
          .exactOptional(),
        icon128_file: z.file().exactOptional(),
        icon16_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in icon16' })
          .exactOptional(),
        icon16_file: z.file().exactOptional(),
        icon32_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in icon32' })
          .exactOptional(),
        icon32_file: z.file().exactOptional(),
        icon48_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in icon48' })
          .exactOptional(),
        icon48_file: z.file().exactOptional(),
        immutable_files: z
          .stringbool()
          .meta({ description: 'Are files protected from modification?' })
          .exactOptional(),
        include_password_in_welcome_email: z
          .stringbool()
          .meta({ description: 'Include password in emails to new users?' })
          .exactOptional(),
        language: z.string().meta({ description: 'Site default language' }).exactOptional(),
        ldap_base_dn: z
          .string()
          .meta({ description: 'Base DN for looking up users in LDAP server' })
          .exactOptional(),
        ldap_domain: z
          .string()
          .meta({ description: 'Domain name that will be appended to usernames' })
          .exactOptional(),
        ldap_enabled: z
          .stringbool()
          .meta({ description: 'Main LDAP setting: is LDAP enabled?' })
          .exactOptional(),
        ldap_group_action: z
          .string()
          .meta({ description: 'Should we sync groups from LDAP server?' })
          .exactOptional(),
        ldap_group_exclusion: z
          .string()
          .meta({
            description:
              'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
          })
          .exactOptional(),
        ldap_group_inclusion: z
          .string()
          .meta({
            description:
              'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
          })
          .exactOptional(),
        ldap_host: z.string().meta({ description: 'LDAP host' }).exactOptional(),
        ldap_host_2: z.string().meta({ description: 'LDAP backup host' }).exactOptional(),
        ldap_host_3: z.string().meta({ description: 'LDAP backup host' }).exactOptional(),
        ldap_password_change: z
          .string()
          .meta({ description: 'New LDAP password.' })
          .exactOptional(),
        ldap_password_change_confirmation: z
          .string()
          .meta({ description: 'Confirm new LDAP password.' })
          .exactOptional(),
        ldap_port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'LDAP port' })
          .exactOptional(),
        ldap_secure: z.stringbool().meta({ description: 'Use secure LDAP?' }).exactOptional(),
        ldap_type: z.string().meta({ description: 'LDAP type' }).exactOptional(),
        ldap_user_action: z
          .string()
          .meta({ description: 'Should we sync users from LDAP server?' })
          .exactOptional(),
        ldap_user_include_groups: z
          .string()
          .meta({
            description:
              'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
          })
          .exactOptional(),
        ldap_username: z
          .string()
          .meta({ description: 'Username for signing in to LDAP server.' })
          .exactOptional(),
        ldap_username_field: z
          .string()
          .meta({ description: 'LDAP username field' })
          .exactOptional(),
        login_help_text: z.string().meta({ description: 'Login help text' }).exactOptional(),
        logo_delete: z
          .stringbool()
          .meta({ description: 'If true, will delete the file stored in logo' })
          .exactOptional(),
        logo_file: z.file().exactOptional(),
        max_prior_passwords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Number of prior passwords to disallow' })
          .exactOptional(),
        mobile_app: z
          .stringbool()
          .meta({ description: 'Is the mobile app enabled?' })
          .exactOptional(),
        mobile_app_session_ip_pinning: z
          .stringbool()
          .meta({ description: 'Is mobile app session IP pinning enabled?' })
          .exactOptional(),
        mobile_app_session_lifetime: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Mobile app session lifetime (in hours)' })
          .exactOptional(),
        motd_text: z
          .string()
          .meta({ description: 'A message to show users when they connect via FTP or SFTP.' })
          .exactOptional(),
        motd_use_for_ftp: z
          .stringbool()
          .meta({ description: 'Show message to users connecting via FTP' })
          .exactOptional(),
        motd_use_for_sftp: z
          .stringbool()
          .meta({ description: 'Show message to users connecting via SFTP' })
          .exactOptional(),
        name: z.string().meta({ description: 'Site name' }).exactOptional(),
        non_sso_groups_allowed: z
          .stringbool()
          .meta({
            description:
              'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
          })
          .exactOptional(),
        non_sso_users_allowed: z
          .stringbool()
          .meta({
            description:
              'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
          })
          .exactOptional(),
        office_integration_available: z
          .stringbool()
          .meta({ description: 'Allow users to use Office for the web?' })
          .exactOptional(),
        office_integration_type: z
          .string()
          .meta({
            description:
              'Office integration application used to edit and view the MS Office documents',
          })
          .exactOptional(),
        opt_out_global: z
          .stringbool()
          .meta({ description: 'Use servers in the USA only?' })
          .exactOptional(),
        overage_notify: z
          .stringbool()
          .meta({ description: 'Notify site email of overages?' })
          .exactOptional(),
        password_min_length: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Shortest password length for users' })
          .exactOptional(),
        password_require_letter: z
          .stringbool()
          .meta({ description: 'Require a letter in passwords?' })
          .exactOptional(),
        password_require_mixed: z
          .stringbool()
          .meta({ description: 'Require lower and upper case letters in passwords?' })
          .exactOptional(),
        password_require_number: z
          .stringbool()
          .meta({ description: 'Require a number in passwords?' })
          .exactOptional(),
        password_require_special: z
          .stringbool()
          .meta({ description: 'Require special characters in password?' })
          .exactOptional(),
        password_require_unbreached: z
          .stringbool()
          .meta({
            description:
              'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
          })
          .exactOptional(),
        password_requirements_apply_to_bundles: z
          .stringbool()
          .meta({
            description:
              "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
          })
          .exactOptional(),
        password_validity_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Number of days password is valid' })
          .exactOptional(),
        pin_all_remote_servers_to_site_region: z
          .stringbool()
          .meta({
            description:
              'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
          })
          .exactOptional(),
        reply_to_email: z
          .string()
          .meta({ description: 'Reply-to email for this site' })
          .exactOptional(),
        require_2fa: z
          .stringbool()
          .meta({ description: 'Require two-factor authentication for all users?' })
          .exactOptional(),
        require_2fa_user_type: z
          .string()
          .meta({
            description:
              'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
          })
          .exactOptional(),
        session_expiry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Session expiry in hours' })
          .exactOptional(),
        session_expiry_minutes: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Session expiry in minutes' })
          .exactOptional(),
        session_pinned_by_ip: z
          .stringbool()
          .meta({
            description:
              'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
          })
          .exactOptional(),
        sftp_enabled: z.stringbool().meta({ description: 'Is SFTP enabled?' }).exactOptional(),
        sftp_host_key_type: z.string().meta({ description: 'Sftp Host Key Type' }).exactOptional(),
        sftp_insecure_ciphers: z
          .stringbool()
          .meta({
            description:
              'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
          })
          .exactOptional(),
        sftp_user_root_enabled: z
          .stringbool()
          .meta({ description: 'Use user FTP roots also for SFTP?' })
          .exactOptional(),
        sharing_enabled: z
          .stringbool()
          .meta({ description: 'Allow bundle creation' })
          .exactOptional(),
        show_request_access_link: z
          .stringbool()
          .meta({
            description: 'Show request access link for users without access?  Currently unused.',
          })
          .exactOptional(),
        site_footer: z.string().meta({ description: 'Custom site footer text' }).exactOptional(),
        site_header: z.string().meta({ description: 'Custom site header text' }).exactOptional(),
        smtp_address: z
          .string()
          .meta({ description: 'SMTP server hostname or IP' })
          .exactOptional(),
        smtp_authentication: z
          .string()
          .meta({ description: 'SMTP server authentication type' })
          .exactOptional(),
        smtp_from: z
          .string()
          .meta({ description: 'From address to use when mailing through custom SMTP' })
          .exactOptional(),
        smtp_password: z
          .string()
          .meta({ description: 'Password for SMTP server.' })
          .exactOptional(),
        smtp_port: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'SMTP server port' })
          .exactOptional(),
        smtp_username: z.string().meta({ description: 'SMTP server username' }).exactOptional(),
        ssl_required: z
          .stringbool()
          .meta({ description: 'Is SSL required?  Disabling this is insecure.' })
          .exactOptional(),
        subdomain: z.string().meta({ description: 'Site subdomain' }).exactOptional(),
        tls_disabled: z
          .stringbool()
          .meta({
            description: 'Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.',
          })
          .exactOptional(),
        uploads_via_email_authentication: z
          .stringbool()
          .meta({
            description: 'Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?',
          })
          .exactOptional(),
        use_provided_modified_at: z
          .stringbool()
          .meta({
            description: 'Allow uploaders to set `provided_modified_at` for uploaded files?',
          })
          .exactOptional(),
        user_lockout: z
          .stringbool()
          .meta({ description: 'Will users be locked out after incorrect login attempts?' })
          .exactOptional(),
        user_lockout_lock_period: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'How many hours to lock user out for failed password?' })
          .exactOptional(),
        user_lockout_tries: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Number of login tries within `user_lockout_within` hours before users are locked out',
          })
          .exactOptional(),
        user_lockout_within: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'Number of hours for user lockout window' })
          .exactOptional(),
        user_requests_enabled: z
          .stringbool()
          .meta({ description: 'Enable User Requests feature' })
          .exactOptional(),
        user_requests_notify_admins: z
          .stringbool()
          .meta({ description: 'Send email to site admins when a user request is received?' })
          .exactOptional(),
        welcome_custom_text: z
          .string()
          .meta({ description: 'Custom text send in user welcome email' })
          .exactOptional(),
        welcome_email_cc: z
          .string()
          .meta({ description: 'Include this email in welcome emails if enabled' })
          .exactOptional(),
        welcome_email_enabled: z
          .stringbool()
          .meta({ description: 'Will the welcome email be sent to new users?' })
          .exactOptional(),
        welcome_email_subject: z
          .string()
          .meta({ description: 'Include this email subject in welcome emails if enabled' })
          .exactOptional(),
        welcome_screen: z
          .string()
          .meta({ description: 'Does the welcome screen appear?' })
          .exactOptional(),
        windows_mode_ftp: z
          .stringbool()
          .meta({ description: 'Does FTP user Windows emulation mode?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/site/api_keys',
    describeRoute({
      description: 'List Api Keys',
      operationId: 'GetSiteApiKeys',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ApiKeyEntitySchema)) } },
          description: 'A list of ApiKeys objects.',
          'x-ms-summary': 'A list of ApiKeys objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List Api Keys',
      tags: ['site'],
    }),
    validator(
      'query',
      z.object({
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/site/api_keys',
    describeRoute({
      description: 'Create Api Key',
      operationId: 'PostSiteApiKeys',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(ApiKeyEntitySchema) } },
          description: 'The ApiKeys object.',
          'x-ms-summary': 'The ApiKeys object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Create Api Key',
      tags: ['site'],
    }),
    validator(
      'form',
      z.object({
        description: z
          .string()
          .meta({ description: 'User-supplied description of API key.', examples: ['example'] })
          .exactOptional(),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'API Key expiration date', examples: ['2000-01-01T01:00:00Z'] })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description: 'Internal name for the API Key.  For your use.',
            examples: ['My Main API Key'],
          })
          .exactOptional(),
        path: z
          .string()
          .meta({
            description: 'Folder path restriction for this api key.',
            examples: ['shared/docs'],
          })
          .exactOptional(),
        permission_set: z
          .enum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'])
          .default('full')
          .meta({
            description:
              'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
            examples: ['full'],
          })
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: "User ID.  Provide a value of `0` to operate the current session's user.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/site/dns_records',
    describeRoute({
      description: 'Show site DNS configuration.',
      operationId: 'GetSiteDnsRecords',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(DnsRecordEntitySchema)) } },
          description: 'A list of DnsRecords objects.',
          'x-ms-summary': 'A list of DnsRecords objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Show site DNS configuration.',
      tags: ['site'],
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/site/ip_addresses',
    describeRoute({
      description: 'List IP Addresses associated with the current site',
      operationId: 'GetSiteIpAddresses',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(IpAddressEntitySchema)) } },
          description: 'A list of IpAddresses objects.',
          'x-ms-summary': 'A list of IpAddresses objects.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'List IP Addresses associated with the current site',
      tags: ['site'],
    }),
    validator(
      'query',
      z.object({
        cursor: z.string().exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/site/test-webhook',
    describeRoute({
      description: 'Test webhook.',
      operationId: 'PostSiteTestWebhook',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(StatusEntitySchema) } },
          description: 'The Behaviors object.',
          'x-ms-summary': 'The Behaviors object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Test webhook.',
      tags: ['site'],
    }),
    validator(
      'form',
      z.object({
        action: z
          .string()
          .meta({ description: 'action for test body', examples: ['test'] })
          .exactOptional(),
        body: z
          .object({})
          .meta({
            description: 'Additional body parameters.',
            examples: [{ 'test-param': 'testvalue' }],
          })
          .exactOptional(),
        encoding: z
          .string()
          .meta({
            description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
            examples: ['RAW'],
          })
          .exactOptional(),
        headers: z
          .object({})
          .meta({
            description: 'Additional request headers.',
            examples: [{ 'x-test-header': 'testvalue' }],
          })
          .exactOptional(),
        method: z
          .string()
          .meta({ description: 'HTTP method(GET or POST).', examples: ['GET'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'URL for testing the webhook.',
            examples: ['https://www.site.com/...'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/site/usage',
    describeRoute({
      description:
        'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      operationId: 'GetSiteUsage',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(UsageSnapshotEntitySchema) } },
          description: 'The Site object.',
          'x-ms-summary': 'The Site object.',
        },
        '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
        '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
        '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
        '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
        '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
        '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
        '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
        '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
        '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
        '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
      },
      summary: 'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
      tags: ['site'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
