import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GroupEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  UserEntitySchema,
} from '../components'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    describeRoute({
      description: 'List Groups',
      operationId: 'GetGroups',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GroupEntitySchema)) } },
          description: 'A list of Groups objects.',
          'x-ms-summary': 'A list of Groups objects.',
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
      summary: 'List Groups',
      tags: ['groups'],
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
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        ids: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups',
    describeRoute({
      description: 'Create Group',
      operationId: 'PostGroups',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(GroupEntitySchema) } },
          description: 'The Groups object.',
          'x-ms-summary': 'The Groups object.',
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
      summary: 'Create Group',
      tags: ['groups'],
    }),
    validator(
      'form',
      z.object({
        admin_ids: z
          .string()
          .meta({
            description:
              'A list of group admin user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Group name.' }).exactOptional(),
        notes: z.string().meta({ description: 'Group notes.' }).exactOptional(),
        user_ids: z
          .string()
          .meta({
            description: 'A list of user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:group_id/memberships/:user_id',
    describeRoute({
      description: 'Delete Group User',
      operationId: 'DeleteGroupsGroupIdMembershipsUserId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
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
      summary: 'Delete Group User',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:group_id/memberships/:user_id',
    describeRoute({
      description: 'Update Group User',
      operationId: 'PatchGroupsGroupIdMembershipsUserId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupUserEntitySchema) } },
          description: 'The GroupUsers object.',
          'x-ms-summary': 'The GroupUsers object.',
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
      summary: 'Update Group User',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        user_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        admin: z
          .stringbool()
          .meta({ description: 'Is the user a group administrator?' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/permissions',
    describeRoute({
      description: 'List Permissions',
      operationId: 'GetGroupsGroupIdPermissions',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(PermissionEntitySchema)) } },
          description: 'A list of Permissions objects.',
          'x-ms-summary': 'A list of Permissions objects.',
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
      summary: 'List Permissions',
      tags: ['groups'],
    }),
    validator('param', z.object({ group_id: z.string() })),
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
        sort_by: z.object({}).exactOptional(),
        filter: z.object({}).exactOptional(),
        filter_gt: z.object({}).exactOptional(),
        filter_gteq: z.object({}).exactOptional(),
        filter_like: z.object({}).exactOptional(),
        filter_lt: z.object({}).exactOptional(),
        filter_lteq: z.object({}).exactOptional(),
        path: z.string().exactOptional(),
        user_id: z.string().exactOptional(),
        include_groups: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:group_id/users',
    describeRoute({
      description: 'List Group Users',
      operationId: 'GetGroupsGroupIdUsers',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(GroupUserEntitySchema)) } },
          description: 'A list of GroupUsers objects.',
          'x-ms-summary': 'A list of GroupUsers objects.',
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
      summary: 'List Group Users',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/groups/:group_id/users',
    describeRoute({
      description: 'Create User',
      operationId: 'PostGroupsGroupIdUsers',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(UserEntitySchema) } },
          description: 'The Users object.',
          'x-ms-summary': 'The Users object.',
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
      summary: 'Create User',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        group_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        allowed_ips: z
          .string()
          .meta({
            description: 'A list of allowed IPs if applicable.  Newline delimited',
            examples: ['127.0.0.1'],
          })
          .exactOptional(),
        announcements_read: z
          .stringbool()
          .meta({
            description: 'Signifies that the user has read all the announcements in the UI.',
          })
          .exactOptional(),
        attachments_permission: z
          .stringbool()
          .meta({
            description:
              'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
            examples: [true],
          })
          .exactOptional(),
        authenticate_until: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Scheduled Date/Time at which user will be deactivated',
            examples: ['2000-01-01T01:00:00Z'],
          })
          .exactOptional(),
        authentication_method: z
          .enum([
            'password',
            'unused_former_ldap',
            'sso',
            'none',
            'email_signup',
            'password_with_imported_hash',
          ])
          .meta({ description: 'How is this user authenticated?', examples: ['password'] })
          .exactOptional(),
        avatar_delete: z
          .stringbool()
          .meta({ description: 'If true, the avatar will be deleted.' })
          .exactOptional(),
        avatar_file: z
          .file()
          .meta({ description: 'An image file for your user avatar.' })
          .exactOptional(),
        billing_permission: z
          .stringbool()
          .meta({
            description:
              'Allow this user to perform operations on the account, payments, and invoices?',
          })
          .exactOptional(),
        bypass_inactive_disable: z
          .stringbool()
          .meta({ description: 'Exempt this user from being disabled based on inactivity?' })
          .exactOptional(),
        bypass_site_allowed_ips: z
          .stringbool()
          .meta({ description: 'Allow this user to skip site-wide IP blacklists?' })
          .exactOptional(),
        change_password: z
          .string()
          .meta({ description: 'Used for changing a password on an existing user.' })
          .exactOptional(),
        change_password_confirmation: z
          .string()
          .meta({
            description:
              'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
          })
          .exactOptional(),
        company: z
          .string()
          .meta({ description: "User's company", examples: ['ACME Corp.'] })
          .exactOptional(),
        dav_permission: z
          .stringbool()
          .meta({ description: 'Can the user connect with WebDAV?', examples: [true] })
          .exactOptional(),
        disabled: z
          .stringbool()
          .meta({
            description:
              'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
            examples: [true],
          })
          .exactOptional(),
        email: z.string().meta({ description: "User's email." }).exactOptional(),
        ftp_permission: z
          .stringbool()
          .meta({ description: 'Can the user access with FTP/FTPS?', examples: [true] })
          .exactOptional(),
        grant_permission: z
          .string()
          .meta({
            description:
              'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
          })
          .exactOptional(),
        group_ids: z
          .string()
          .meta({
            description: 'A list of group ids to associate this user with.  Comma delimited.',
          })
          .exactOptional(),
        header_text: z
          .string()
          .meta({
            description: 'Text to display to the user in the header of the UI',
            examples: ['User-specific message.'],
          })
          .exactOptional(),
        imported_password_hash: z
          .string()
          .meta({
            description:
              "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ description: 'Preferred language', examples: ['en'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: "User's full name", examples: ['John Doe'] })
          .exactOptional(),
        notes: z
          .string()
          .meta({
            description: 'Any internal notes on the user',
            examples: ['Internal notes on this user.'],
          })
          .exactOptional(),
        notification_daily_send_time: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
            examples: [18],
          })
          .exactOptional(),
        office_integration_enabled: z
          .stringbool()
          .meta({ description: 'Enable integration with Office for the web?', examples: [true] })
          .exactOptional(),
        password: z.string().meta({ description: 'User password.' }).exactOptional(),
        password_confirmation: z
          .string()
          .meta({
            description:
              'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
          })
          .exactOptional(),
        password_validity_days: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'Number of days to allow user to use the same password',
            examples: [1],
          })
          .exactOptional(),
        receive_admin_alerts: z
          .stringbool()
          .meta({
            description:
              'Should the user receive admin alerts such a certificate expiration notifications and overages?',
            examples: [true],
          })
          .exactOptional(),
        require_2fa: z
          .enum(['use_system_setting', 'always_require', 'never_require'])
          .meta({ description: '2FA required setting', examples: ['always_require'] })
          .exactOptional(),
        require_password_change: z
          .stringbool()
          .meta({
            description: 'Is a password change required upon next user login?',
            examples: [true],
          })
          .exactOptional(),
        restapi_permission: z
          .stringbool()
          .meta({ description: 'Can this user access the REST API?', examples: [true] })
          .exactOptional(),
        self_managed: z
          .stringbool()
          .meta({
            description: "Does this user manage it's own credentials or is it a shared/bot user?",
            examples: [true],
          })
          .exactOptional(),
        sftp_permission: z
          .stringbool()
          .meta({ description: 'Can the user access with SFTP?', examples: [true] })
          .exactOptional(),
        site_admin: z
          .stringbool()
          .meta({ description: 'Is the user an administrator for this site?', examples: [true] })
          .exactOptional(),
        skip_welcome_screen: z
          .stringbool()
          .meta({ description: 'Skip Welcome page in the UI?', examples: [true] })
          .exactOptional(),
        ssl_required: z
          .enum(['use_system_setting', 'always_require', 'never_require'])
          .meta({ description: 'SSL required setting', examples: ['always_require'] })
          .exactOptional(),
        sso_strategy_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
            examples: [1],
          })
          .exactOptional(),
        subscribe_to_newsletter: z
          .stringbool()
          .meta({ description: 'Is the user subscribed to the newsletter?', examples: [true] })
          .exactOptional(),
        time_zone: z
          .string()
          .meta({ description: 'User time zone', examples: ['Pacific Time (US & Canada)'] })
          .exactOptional(),
        user_root: z
          .string()
          .meta({
            description:
              'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
            examples: ['example'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({ description: "User's username", examples: ['user'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/groups/:id',
    describeRoute({
      description: 'Show Group',
      operationId: 'GetGroupsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupEntitySchema) } },
          description: 'The Groups object.',
          'x-ms-summary': 'The Groups object.',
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
      summary: 'Show Group',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/groups/:id',
    describeRoute({
      description: 'Delete Group',
      operationId: 'DeleteGroupsId',
      responses: {
        '204': { description: 'No body.', 'x-ms-summary': 'No body.' },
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
      summary: 'Delete Group',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/groups/:id',
    describeRoute({
      description: 'Update Group',
      operationId: 'PatchGroupsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GroupEntitySchema) } },
          description: 'The Groups object.',
          'x-ms-summary': 'The Groups object.',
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
      summary: 'Update Group',
      tags: ['groups'],
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'form',
      z.object({
        admin_ids: z
          .string()
          .meta({
            description:
              'A list of group admin user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
        name: z.string().meta({ description: 'Group name.' }).exactOptional(),
        notes: z.string().meta({ description: 'Group notes.' }).exactOptional(),
        user_ids: z
          .string()
          .meta({
            description: 'A list of user ids. If sent as a string, should be comma-delimited.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
