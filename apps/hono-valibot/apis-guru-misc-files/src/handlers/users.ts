import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          ids: v.string(),
          'q[username]': v.string(),
          'q[email]': v.string(),
          'q[notes]': v.string(),
          'q[admin]': v.string(),
          'q[allowed_ips]': v.string(),
          'q[password_validity_days]': v.string(),
          'q[ssl_required]': v.string(),
          search: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users',
    sValidator(
      'form',
      v.partial(
        v.object({
          allowed_ips: v.pipe(
            v.string(),
            v.description('A list of allowed IPs if applicable.  Newline delimited'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
          announcements_read: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Signifies that the user has read all the announcements in the UI.'),
          ),
          attachments_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
            ),
            v.metadata({ examples: [true] }),
          ),
          authenticate_until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Scheduled Date/Time at which user will be deactivated'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          authentication_method: v.pipe(
            v.picklist([
              'password',
              'unused_former_ldap',
              'sso',
              'none',
              'email_signup',
              'password_with_imported_hash',
            ]),
            v.description('How is this user authenticated?'),
            v.metadata({ examples: ['password'] }),
          ),
          avatar_delete: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If true, the avatar will be deleted.'),
          ),
          avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
          billing_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Allow this user to perform operations on the account, payments, and invoices?',
            ),
          ),
          bypass_inactive_disable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Exempt this user from being disabled based on inactivity?'),
          ),
          bypass_site_allowed_ips: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow this user to skip site-wide IP blacklists?'),
          ),
          change_password: v.pipe(
            v.string(),
            v.description('Used for changing a password on an existing user.'),
          ),
          change_password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
            ),
          ),
          company: v.pipe(
            v.string(),
            v.description("User's company"),
            v.metadata({ examples: ['ACME Corp.'] }),
          ),
          dav_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user connect with WebDAV?'),
            v.metadata({ examples: [true] }),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(v.string(), v.description("User's email.")),
          ftp_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user access with FTP/FTPS?'),
            v.metadata({ examples: [true] }),
          ),
          grant_permission: v.pipe(
            v.string(),
            v.description(
              'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
            ),
          ),
          group_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Group ID to associate this user with.'),
          ),
          group_ids: v.pipe(
            v.string(),
            v.description('A list of group ids to associate this user with.  Comma delimited.'),
          ),
          header_text: v.pipe(
            v.string(),
            v.description('Text to display to the user in the header of the UI'),
            v.metadata({ examples: ['User-specific message.'] }),
          ),
          imported_password_hash: v.pipe(
            v.string(),
            v.description(
              "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
            ),
          ),
          language: v.pipe(
            v.string(),
            v.description('Preferred language'),
            v.metadata({ examples: ['en'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description("User's full name"),
            v.metadata({ examples: ['John Doe'] }),
          ),
          notes: v.pipe(
            v.string(),
            v.description('Any internal notes on the user'),
            v.metadata({ examples: ['Internal notes on this user.'] }),
          ),
          notification_daily_send_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
            ),
            v.metadata({ examples: [18] }),
          ),
          office_integration_enabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable integration with Office for the web?'),
            v.metadata({ examples: [true] }),
          ),
          password: v.pipe(v.string(), v.description('User password.')),
          password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
            ),
          ),
          password_validity_days: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Number of days to allow user to use the same password'),
            v.metadata({ examples: [1] }),
          ),
          receive_admin_alerts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Should the user receive admin alerts such a certificate expiration notifications and overages?',
            ),
            v.metadata({ examples: [true] }),
          ),
          require_2fa: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('2FA required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          require_password_change: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is a password change required upon next user login?'),
            v.metadata({ examples: [true] }),
          ),
          restapi_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can this user access the REST API?'),
            v.metadata({ examples: [true] }),
          ),
          self_managed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
            v.metadata({ examples: [true] }),
          ),
          sftp_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user access with SFTP?'),
            v.metadata({ examples: [true] }),
          ),
          site_admin: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is the user an administrator for this site?'),
            v.metadata({ examples: [true] }),
          ),
          skip_welcome_screen: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Skip Welcome page in the UI?'),
            v.metadata({ examples: [true] }),
          ),
          ssl_required: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('SSL required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          sso_strategy_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
            v.metadata({ examples: [1] }),
          ),
          subscribe_to_newsletter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is the user subscribed to the newsletter?'),
            v.metadata({ examples: [true] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('User time zone'),
            v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
          ),
          user_root: v.pipe(
            v.string(),
            v.description(
              'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description("User's username"),
            v.metadata({ examples: ['user'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:id',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'form',
      v.partial(
        v.object({
          allowed_ips: v.pipe(
            v.string(),
            v.description('A list of allowed IPs if applicable.  Newline delimited'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
          announcements_read: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Signifies that the user has read all the announcements in the UI.'),
          ),
          attachments_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
            ),
            v.metadata({ examples: [true] }),
          ),
          authenticate_until: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Scheduled Date/Time at which user will be deactivated'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          authentication_method: v.pipe(
            v.picklist([
              'password',
              'unused_former_ldap',
              'sso',
              'none',
              'email_signup',
              'password_with_imported_hash',
            ]),
            v.description('How is this user authenticated?'),
            v.metadata({ examples: ['password'] }),
          ),
          avatar_delete: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('If true, the avatar will be deleted.'),
          ),
          avatar_file: v.pipe(v.file(), v.description('An image file for your user avatar.')),
          billing_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Allow this user to perform operations on the account, payments, and invoices?',
            ),
          ),
          bypass_inactive_disable: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Exempt this user from being disabled based on inactivity?'),
          ),
          bypass_site_allowed_ips: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Allow this user to skip site-wide IP blacklists?'),
          ),
          change_password: v.pipe(
            v.string(),
            v.description('Used for changing a password on an existing user.'),
          ),
          change_password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
            ),
          ),
          company: v.pipe(
            v.string(),
            v.description("User's company"),
            v.metadata({ examples: ['ACME Corp.'] }),
          ),
          dav_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user connect with WebDAV?'),
            v.metadata({ examples: [true] }),
          ),
          disabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
            ),
            v.metadata({ examples: [true] }),
          ),
          email: v.pipe(v.string(), v.description("User's email.")),
          ftp_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user access with FTP/FTPS?'),
            v.metadata({ examples: [true] }),
          ),
          grant_permission: v.pipe(
            v.string(),
            v.description(
              'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
            ),
          ),
          group_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Group ID to associate this user with.'),
          ),
          group_ids: v.pipe(
            v.string(),
            v.description('A list of group ids to associate this user with.  Comma delimited.'),
          ),
          header_text: v.pipe(
            v.string(),
            v.description('Text to display to the user in the header of the UI'),
            v.metadata({ examples: ['User-specific message.'] }),
          ),
          imported_password_hash: v.pipe(
            v.string(),
            v.description(
              "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
            ),
          ),
          language: v.pipe(
            v.string(),
            v.description('Preferred language'),
            v.metadata({ examples: ['en'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description("User's full name"),
            v.metadata({ examples: ['John Doe'] }),
          ),
          notes: v.pipe(
            v.string(),
            v.description('Any internal notes on the user'),
            v.metadata({ examples: ['Internal notes on this user.'] }),
          ),
          notification_daily_send_time: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
            ),
            v.metadata({ examples: [18] }),
          ),
          office_integration_enabled: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Enable integration with Office for the web?'),
            v.metadata({ examples: [true] }),
          ),
          password: v.pipe(v.string(), v.description('User password.')),
          password_confirmation: v.pipe(
            v.string(),
            v.description(
              'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
            ),
          ),
          password_validity_days: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('Number of days to allow user to use the same password'),
            v.metadata({ examples: [1] }),
          ),
          receive_admin_alerts: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'Should the user receive admin alerts such a certificate expiration notifications and overages?',
            ),
            v.metadata({ examples: [true] }),
          ),
          require_2fa: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('2FA required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          require_password_change: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is a password change required upon next user login?'),
            v.metadata({ examples: [true] }),
          ),
          restapi_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can this user access the REST API?'),
            v.metadata({ examples: [true] }),
          ),
          self_managed: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description("Does this user manage it's own credentials or is it a shared/bot user?"),
            v.metadata({ examples: [true] }),
          ),
          sftp_permission: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Can the user access with SFTP?'),
            v.metadata({ examples: [true] }),
          ),
          site_admin: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is the user an administrator for this site?'),
            v.metadata({ examples: [true] }),
          ),
          skip_welcome_screen: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Skip Welcome page in the UI?'),
            v.metadata({ examples: [true] }),
          ),
          ssl_required: v.pipe(
            v.picklist(['use_system_setting', 'always_require', 'never_require']),
            v.description('SSL required setting'),
            v.metadata({ examples: ['always_require'] }),
          ),
          sso_strategy_id: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description('SSO (Single Sign On) strategy ID for the user, if applicable.'),
            v.metadata({ examples: [1] }),
          ),
          subscribe_to_newsletter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('Is the user subscribed to the newsletter?'),
            v.metadata({ examples: [true] }),
          ),
          time_zone: v.pipe(
            v.string(),
            v.description('User time zone'),
            v.metadata({ examples: ['Pacific Time (US & Canada)'] }),
          ),
          user_root: v.pipe(
            v.string(),
            v.description(
              'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
            ),
            v.metadata({ examples: ['example'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description("User's username"),
            v.metadata({ examples: ['user'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/2fa/reset',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/resend_welcome_email',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:id/unlock',
    sValidator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/api_keys',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/api_keys',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('User-supplied description of API key.'),
            v.metadata({ examples: ['example'] }),
          ),
        ),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('API Key expiration date'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Internal name for the API Key.  For your use.'),
            v.metadata({ examples: ['My Main API Key'] }),
          ),
        ),
        path: v.optional(
          v.pipe(
            v.string(),
            v.description('Folder path restriction for this api key.'),
            v.metadata({ examples: ['shared/docs'] }),
          ),
        ),
        permission_set: v.pipe(
          v.optional(
            v.picklist([
              'none',
              'full',
              'desktop_app',
              'sync_app',
              'office_integration',
              'mobile_app',
            ]),
            'full',
          ),
          v.description(
            'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
          ),
          v.metadata({ examples: ['full'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/cipher_uses',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/groups',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          group_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/permissions',
    sValidator('param', v.object({ user_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          sort_by: v.object({}),
          filter: v.object({}),
          filter_gt: v.object({}),
          filter_gteq: v.object({}),
          filter_like: v.object({}),
          filter_lt: v.object({}),
          filter_lteq: v.object({}),
          path: v.string(),
          group_id: v.string(),
          include_groups: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/public_keys',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          cursor: v.string(),
          per_page: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/public_keys',
    sValidator(
      'param',
      v.object({
        user_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    sValidator(
      'form',
      v.object({
        public_key: v.pipe(v.string(), v.description('Actual contents of SSH key.')),
        title: v.pipe(
          v.string(),
          v.description('Internal reference for key.'),
          v.metadata({ examples: ['My Main Key'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
