import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'active_sftp_host_key_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Id of the currently selected custom SFTP Host Key'),
        'allow_bundle_names?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Are manual Bundle names allowed?'),
        'allowed_2fa_method_bypass_for_ftp_sftp_dav?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV?',
          ),
        'allowed_2fa_method_sms?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is SMS two factor authentication allowed?'),
        'allowed_2fa_method_totp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is TOTP two factor authentication allowed?'),
        'allowed_2fa_method_u2f?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is U2F two factor authentication allowed?'),
        'allowed_2fa_method_webauthn?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is WebAuthn two factor authentication allowed?'),
        'allowed_2fa_method_yubi?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is yubikey two factor authentication allowed?'),
        'allowed_countries?': type('string').describe(
          'Comma seperated list of allowed Country codes',
        ),
        'allowed_ips?': type('string').describe('List of allowed IP addresses'),
        'ask_about_overwrites?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If false, rename conflicting files instead of asking for overwrite confirmation.  Only applies to web interface.',
          ),
        'bundle_activity_notifications?': type('string').describe(
          'Do Bundle owners receive activity notifications?',
        ),
        'bundle_expiration?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Site-wide Bundle expiration in days'),
        'bundle_password_required?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Do Bundles require password protection?'),
        'bundle_registration_notifications?': type('string').describe(
          'Do Bundle owners receive registration notification?',
        ),
        'bundle_require_share_recipient?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Do Bundles require recipients for sharing?'),
        'bundle_upload_receipt_notifications?': type('string').describe(
          'Do Bundle uploaders receive upload confirmation notifications?',
        ),
        'bundle_watermark_attachment_delete?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in bundle_watermark_attachment'),
        'bundle_watermark_attachment_file?': 'File',
        'bundle_watermark_value?': type({}).describe(
          'Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value',
        ),
        'color2_left?': type('string').describe('Page link and button color'),
        'color2_link?': type('string').describe('Top bar link color'),
        'color2_text?': type('string').describe('Page link and button color'),
        'color2_top?': type('string').describe('Top bar background color'),
        'color2_top_text?': type('string').describe('Top bar text color'),
        'custom_namespace?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is this site using a custom namespace for users?'),
        'days_to_retain_backups?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Number of days to keep deleted files'),
        'default_time_zone?': type('string').describe('Site default time zone'),
        'desktop_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is the desktop app enabled?'),
        'desktop_app_session_ip_pinning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is desktop app session IP pinning enabled?'),
        'desktop_app_session_lifetime?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Desktop app session lifetime (in hours)'),
        'disable_2fa_with_delay?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If set to true, we will begin the process of disabling 2FA on this site.'),
        'disable_files_certificate_generation?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain.',
          ),
        'disable_password_reset?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is password reset disabled?'),
        'disable_users_from_inactivity_period_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'If greater than zero, users will unable to login if they do not show activity within this number of days.',
          ),
        'disallowed_countries?': type('string').describe(
          'Comma seperated list of disallowed Country codes',
        ),
        'domain?': type('string').describe('Custom domain'),
        'domain_hsts_header?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain?',
          ),
        'domain_letsencrypt_chain?': type('string').describe(
          'Letsencrypt chain to use when registering SSL Certificate for domain.',
        ),
        'email?': type('string').describe('Main email for this site'),
        'folder_permissions_groups_only?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, permissions for this site must be bound to a group (not a user). Otherwise, permissions must be bound to a user.',
          ),
        'ftp_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is FTP enabled?'),
        'icon128_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in icon128'),
        'icon128_file?': 'File',
        'icon16_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in icon16'),
        'icon16_file?': 'File',
        'icon32_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in icon32'),
        'icon32_file?': 'File',
        'icon48_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in icon48'),
        'icon48_file?': 'File',
        'immutable_files?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Are files protected from modification?'),
        'include_password_in_welcome_email?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Include password in emails to new users?'),
        'language?': type('string').describe('Site default language'),
        'ldap_base_dn?': type('string').describe('Base DN for looking up users in LDAP server'),
        'ldap_domain?': type('string').describe('Domain name that will be appended to usernames'),
        'ldap_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Main LDAP setting: is LDAP enabled?'),
        'ldap_group_action?': type('string').describe('Should we sync groups from LDAP server?'),
        'ldap_group_exclusion?': type('string').describe(
          'Comma or newline separated list of group names (with optional wildcards) to exclude when syncing.',
        ),
        'ldap_group_inclusion?': type('string').describe(
          'Comma or newline separated list of group names (with optional wildcards) to include when syncing.',
        ),
        'ldap_host?': type('string').describe('LDAP host'),
        'ldap_host_2?': type('string').describe('LDAP backup host'),
        'ldap_host_3?': type('string').describe('LDAP backup host'),
        'ldap_password_change?': type('string').describe('New LDAP password.'),
        'ldap_password_change_confirmation?': type('string').describe('Confirm new LDAP password.'),
        'ldap_port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('LDAP port'),
        'ldap_secure?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use secure LDAP?'),
        'ldap_type?': type('string').describe('LDAP type'),
        'ldap_user_action?': type('string').describe('Should we sync users from LDAP server?'),
        'ldap_user_include_groups?': type('string').describe(
          'Comma or newline separated list of group names (with optional wildcards) - if provided, only users in these groups will be added or synced.',
        ),
        'ldap_username?': type('string').describe('Username for signing in to LDAP server.'),
        'ldap_username_field?': type('string').describe('LDAP username field'),
        'login_help_text?': type('string').describe('Login help text'),
        'logo_delete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('If true, will delete the file stored in logo'),
        'logo_file?': 'File',
        'max_prior_passwords?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Number of prior passwords to disallow'),
        'mobile_app?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is the mobile app enabled?'),
        'mobile_app_session_ip_pinning?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is mobile app session IP pinning enabled?'),
        'mobile_app_session_lifetime?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Mobile app session lifetime (in hours)'),
        'motd_text?': type('string').describe(
          'A message to show users when they connect via FTP or SFTP.',
        ),
        'motd_use_for_ftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show message to users connecting via FTP'),
        'motd_use_for_sftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show message to users connecting via SFTP'),
        'name?': type('string').describe('Site name'),
        'non_sso_groups_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider.',
          ),
        'non_sso_users_allowed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider.',
          ),
        'office_integration_available?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow users to use Office for the web?'),
        'office_integration_type?': type('string').describe(
          'Office integration application used to edit and view the MS Office documents',
        ),
        'opt_out_global?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use servers in the USA only?'),
        'overage_notify?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Notify site email of overages?'),
        'password_min_length?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Shortest password length for users'),
        'password_require_letter?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Require a letter in passwords?'),
        'password_require_mixed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Require lower and upper case letters in passwords?'),
        'password_require_number?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Require a number in passwords?'),
        'password_require_special?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Require special characters in password?'),
        'password_require_unbreached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Require passwords that have not been previously breached? (see https://haveibeenpwned.com/)',
          ),
        'password_requirements_apply_to_bundles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            "Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords?",
          ),
        'password_validity_days?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Number of days password is valid'),
        'pin_all_remote_servers_to_site_region?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings.',
          ),
        'reply_to_email?': type('string').describe('Reply-to email for this site'),
        'require_2fa?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Require two-factor authentication for all users?'),
        'require_2fa_user_type?': type('string').describe(
          'What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)?',
        ),
        'session_expiry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .describe('Session expiry in hours'),
        'session_expiry_minutes?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Session expiry in minutes'),
        'session_pinned_by_ip?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Are sessions locked to the same IP? (i.e. do users need to log in again if they change IPs?)',
          ),
        'sftp_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is SFTP enabled?'),
        'sftp_host_key_type?': type('string').describe('Sftp Host Key Type'),
        'sftp_insecure_ciphers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe(
            'Are Insecure Ciphers allowed for SFTP?  Note:  Settting TLS Disabled -> True will always allow insecure ciphers for SFTP as well.  Enabling this is insecure.',
          ),
        'sftp_user_root_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Use user FTP roots also for SFTP?'),
        'sharing_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow bundle creation'),
        'show_request_access_link?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Show request access link for users without access?  Currently unused.'),
        'site_footer?': type('string').describe('Custom site footer text'),
        'site_header?': type('string').describe('Custom site header text'),
        'smtp_address?': type('string').describe('SMTP server hostname or IP'),
        'smtp_authentication?': type('string').describe('SMTP server authentication type'),
        'smtp_from?': type('string').describe(
          'From address to use when mailing through custom SMTP',
        ),
        'smtp_password?': type('string').describe('Password for SMTP server.'),
        'smtp_port?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('SMTP server port'),
        'smtp_username?': type('string').describe('SMTP server username'),
        'ssl_required?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Is SSL required?  Disabling this is insecure.'),
        'subdomain?': type('string').describe('Site subdomain'),
        'tls_disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Are Insecure TLS and SFTP Ciphers allowed?  Enabling this is insecure.'),
        'uploads_via_email_authentication?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Do incoming emails in the Inboxes require checking for SPF/DKIM/DMARC?'),
        'use_provided_modified_at?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Allow uploaders to set `provided_modified_at` for uploaded files?'),
        'user_lockout?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Will users be locked out after incorrect login attempts?'),
        'user_lockout_lock_period?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('How many hours to lock user out for failed password?'),
        'user_lockout_tries?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe(
            'Number of login tries within `user_lockout_within` hours before users are locked out',
          ),
        'user_lockout_within?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('Number of hours for user lockout window'),
        'user_requests_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Enable User Requests feature'),
        'user_requests_notify_admins?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        )
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Send email to site admins when a user request is received?'),
        'welcome_custom_text?': type('string').describe('Custom text send in user welcome email'),
        'welcome_email_cc?': type('string').describe(
          'Include this email in welcome emails if enabled',
        ),
        'welcome_email_enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Will the welcome email be sent to new users?'),
        'welcome_email_subject?': type('string').describe(
          'Include this email subject in welcome emails if enabled',
        ),
        'welcome_screen?': type('string').describe('Does the welcome screen appear?'),
        'windows_mode_ftp?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('Does FTP user Windows emulation mode?'),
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
          content: { 'application/json': { schema: resolver(type(ApiKeyEntitySchema).array()) } },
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
      type({
        'user_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort_by?': type({}),
        'filter?': type({}),
        'filter_gt?': type({}),
        'filter_gteq?': type({}),
        'filter_like?': type({}),
        'filter_lt?': type({}),
        'filter_lteq?': type({}),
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
      type({
        'description?': type('string').describe('User-supplied description of API key.'),
        'expires_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('API Key expiration date'),
        'name?': type('string').describe('Internal name for the API Key.  For your use.'),
        'path?': type('string').describe('Folder path restriction for this api key.'),
        'permission_set?': type(
          "'none' | 'full' | 'desktop_app' | 'sync_app' | 'office_integration' | 'mobile_app'",
        ).describe(
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        ),
        'user_id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("User ID.  Provide a value of `0` to operate the current session's user."),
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
          content: {
            'application/json': { schema: resolver(type(DnsRecordEntitySchema).array()) },
          },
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
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
          content: {
            'application/json': { schema: resolver(type(IpAddressEntitySchema).array()) },
          },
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
      type({
        'cursor?': 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'action?': type('string').describe('action for test body'),
        'body?': type({}).describe('Additional body parameters.'),
        'encoding?': type('string').describe(
          'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
        ),
        'headers?': type({}).describe('Additional request headers.'),
        'method?': type('string').describe('HTTP method(GET or POST).'),
        url: type('string').describe('URL for testing the webhook.'),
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
