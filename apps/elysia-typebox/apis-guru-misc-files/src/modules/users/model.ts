import { t, type UnwrapSchema } from 'elysia'
import {
  ApiKeyEntitySchema,
  GroupUserEntitySchema,
  PermissionEntitySchema,
  PublicKeyEntitySchema,
  UserCipherUseEntitySchema,
  UserEntitySchema,
} from '../../components/schemas'

export const UsersModel = {
  GetUsersQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    ids: t.Optional(t.String()),
    'q[username]': t.Optional(t.String()),
    'q[email]': t.Optional(t.String()),
    'q[notes]': t.Optional(t.String()),
    'q[admin]': t.Optional(t.String()),
    'q[allowed_ips]': t.Optional(t.String()),
    'q[password_validity_days]': t.Optional(t.String()),
    'q[ssl_required]': t.Optional(t.String()),
    search: t.Optional(t.String()),
  }),
  GetUsersResponse200: t.Array(UserEntitySchema),
  PostUsersBody: t.Form({
    allowed_ips: t.Optional(
      t.String({
        example: '127.0.0.1',
        description: 'A list of allowed IPs if applicable.  Newline delimited',
      }),
    ),
    announcements_read: t.Optional(
      t.BooleanString({
        description: 'Signifies that the user has read all the announcements in the UI.',
      }),
    ),
    attachments_permission: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
      }),
    ),
    authenticate_until: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Scheduled Date/Time at which user will be deactivated',
      }),
    ),
    authentication_method: t.Optional(
      t.UnionEnum(
        [
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ],
        { example: 'password', description: 'How is this user authenticated?', default: undefined },
      ),
    ),
    avatar_delete: t.Optional(
      t.BooleanString({ description: 'If true, the avatar will be deleted.' }),
    ),
    avatar_file: t.Optional(t.File({ description: 'An image file for your user avatar.' })),
    billing_permission: t.Optional(
      t.BooleanString({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      }),
    ),
    bypass_inactive_disable: t.Optional(
      t.BooleanString({ description: 'Exempt this user from being disabled based on inactivity?' }),
    ),
    bypass_site_allowed_ips: t.Optional(
      t.BooleanString({ description: 'Allow this user to skip site-wide IP blacklists?' }),
    ),
    change_password: t.Optional(
      t.String({ description: 'Used for changing a password on an existing user.' }),
    ),
    change_password_confirmation: t.Optional(
      t.String({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      }),
    ),
    company: t.Optional(t.String({ example: 'ACME Corp.', description: "User's company" })),
    dav_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user connect with WebDAV?' }),
    ),
    disabled: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
      }),
    ),
    email: t.Optional(t.String({ description: "User's email." })),
    ftp_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user access with FTP/FTPS?' }),
    ),
    grant_permission: t.Optional(
      t.String({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      }),
    ),
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Group ID to associate this user with.',
      }),
    ),
    group_ids: t.Optional(
      t.String({
        description: 'A list of group ids to associate this user with.  Comma delimited.',
      }),
    ),
    header_text: t.Optional(
      t.String({
        example: 'User-specific message.',
        description: 'Text to display to the user in the header of the UI',
      }),
    ),
    imported_password_hash: t.Optional(
      t.String({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Preferred language' })),
    name: t.Optional(t.String({ example: 'John Doe', description: "User's full name" })),
    notes: t.Optional(
      t.String({
        example: 'Internal notes on this user.',
        description: 'Any internal notes on the user',
      }),
    ),
    notification_daily_send_time: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 18,
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
      }),
    ),
    office_integration_enabled: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable integration with Office for the web?',
      }),
    ),
    password: t.Optional(t.String({ description: 'User password.' })),
    password_confirmation: t.Optional(
      t.String({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      }),
    ),
    password_validity_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days to allow user to use the same password',
      }),
    ),
    receive_admin_alerts: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
      }),
    ),
    require_2fa: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: '2FA required setting',
        default: undefined,
      }),
    ),
    require_password_change: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Is a password change required upon next user login?',
      }),
    ),
    restapi_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can this user access the REST API?' }),
    ),
    self_managed: t.Optional(
      t.BooleanString({
        example: true,
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
      }),
    ),
    sftp_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user access with SFTP?' }),
    ),
    site_admin: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Is the user an administrator for this site?',
      }),
    ),
    skip_welcome_screen: t.Optional(
      t.BooleanString({ example: true, description: 'Skip Welcome page in the UI?' }),
    ),
    ssl_required: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: 'SSL required setting',
        default: undefined,
      }),
    ),
    sso_strategy_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
      }),
    ),
    subscribe_to_newsletter: t.Optional(
      t.BooleanString({ example: true, description: 'Is the user subscribed to the newsletter?' }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Pacific Time (US & Canada)', description: 'User time zone' }),
    ),
    user_root: t.Optional(
      t.String({
        example: 'example',
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      }),
    ),
    username: t.Optional(t.String({ example: 'user', description: "User's username" })),
  }),
  GetUsersIdParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteUsersIdParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchUsersIdParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchUsersIdBody: t.Form({
    allowed_ips: t.Optional(
      t.String({
        example: '127.0.0.1',
        description: 'A list of allowed IPs if applicable.  Newline delimited',
      }),
    ),
    announcements_read: t.Optional(
      t.BooleanString({
        description: 'Signifies that the user has read all the announcements in the UI.',
      }),
    ),
    attachments_permission: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'DEPRECATED: Can the user create Bundles (aka Share Links)? Use the bundle permission instead.',
      }),
    ),
    authenticate_until: t.Optional(
      t.Date({
        example: '2000-01-01T01:00:00Z',
        description: 'Scheduled Date/Time at which user will be deactivated',
      }),
    ),
    authentication_method: t.Optional(
      t.UnionEnum(
        [
          'password',
          'unused_former_ldap',
          'sso',
          'none',
          'email_signup',
          'password_with_imported_hash',
        ],
        { example: 'password', description: 'How is this user authenticated?', default: undefined },
      ),
    ),
    avatar_delete: t.Optional(
      t.BooleanString({ description: 'If true, the avatar will be deleted.' }),
    ),
    avatar_file: t.Optional(t.File({ description: 'An image file for your user avatar.' })),
    billing_permission: t.Optional(
      t.BooleanString({
        description:
          'Allow this user to perform operations on the account, payments, and invoices?',
      }),
    ),
    bypass_inactive_disable: t.Optional(
      t.BooleanString({ description: 'Exempt this user from being disabled based on inactivity?' }),
    ),
    bypass_site_allowed_ips: t.Optional(
      t.BooleanString({ description: 'Allow this user to skip site-wide IP blacklists?' }),
    ),
    change_password: t.Optional(
      t.String({ description: 'Used for changing a password on an existing user.' }),
    ),
    change_password_confirmation: t.Optional(
      t.String({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `change_password`.',
      }),
    ),
    company: t.Optional(t.String({ example: 'ACME Corp.', description: "User's company" })),
    dav_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user connect with WebDAV?' }),
    ),
    disabled: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Is user disabled? Disabled users cannot log in, and do not count for billing purposes.  Users can be automatically disabled after an inactivity period via a Site setting.',
      }),
    ),
    email: t.Optional(t.String({ description: "User's email." })),
    ftp_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user access with FTP/FTPS?' }),
    ),
    grant_permission: t.Optional(
      t.String({
        description:
          'Permission to grant on the user root.  Can be blank or `full`, `read`, `write`, `list`, or `history`.',
      }),
    ),
    group_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Group ID to associate this user with.',
      }),
    ),
    group_ids: t.Optional(
      t.String({
        description: 'A list of group ids to associate this user with.  Comma delimited.',
      }),
    ),
    header_text: t.Optional(
      t.String({
        example: 'User-specific message.',
        description: 'Text to display to the user in the header of the UI',
      }),
    ),
    imported_password_hash: t.Optional(
      t.String({
        description:
          "Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash menthods are MD5, SHA1, and SHA256.",
      }),
    ),
    language: t.Optional(t.String({ example: 'en', description: 'Preferred language' })),
    name: t.Optional(t.String({ example: 'John Doe', description: "User's full name" })),
    notes: t.Optional(
      t.String({
        example: 'Internal notes on this user.',
        description: 'Any internal notes on the user',
      }),
    ),
    notification_daily_send_time: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 18,
        description:
          'Hour of the day at which daily notifications should be sent. Can be in range 0 to 23',
      }),
    ),
    office_integration_enabled: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Enable integration with Office for the web?',
      }),
    ),
    password: t.Optional(t.String({ description: 'User password.' })),
    password_confirmation: t.Optional(
      t.String({
        description:
          'Optional, but if provided, we will ensure that it matches the value sent in `password`.',
      }),
    ),
    password_validity_days: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of days to allow user to use the same password',
      }),
    ),
    receive_admin_alerts: t.Optional(
      t.BooleanString({
        example: true,
        description:
          'Should the user receive admin alerts such a certificate expiration notifications and overages?',
      }),
    ),
    require_2fa: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: '2FA required setting',
        default: undefined,
      }),
    ),
    require_password_change: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Is a password change required upon next user login?',
      }),
    ),
    restapi_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can this user access the REST API?' }),
    ),
    self_managed: t.Optional(
      t.BooleanString({
        example: true,
        description: "Does this user manage it's own credentials or is it a shared/bot user?",
      }),
    ),
    sftp_permission: t.Optional(
      t.BooleanString({ example: true, description: 'Can the user access with SFTP?' }),
    ),
    site_admin: t.Optional(
      t.BooleanString({
        example: true,
        description: 'Is the user an administrator for this site?',
      }),
    ),
    skip_welcome_screen: t.Optional(
      t.BooleanString({ example: true, description: 'Skip Welcome page in the UI?' }),
    ),
    ssl_required: t.Optional(
      t.UnionEnum(['use_system_setting', 'always_require', 'never_require'], {
        example: 'always_require',
        description: 'SSL required setting',
        default: undefined,
      }),
    ),
    sso_strategy_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'SSO (Single Sign On) strategy ID for the user, if applicable.',
      }),
    ),
    subscribe_to_newsletter: t.Optional(
      t.BooleanString({ example: true, description: 'Is the user subscribed to the newsletter?' }),
    ),
    time_zone: t.Optional(
      t.String({ example: 'Pacific Time (US & Canada)', description: 'User time zone' }),
    ),
    user_root: t.Optional(
      t.String({
        example: 'example',
        description:
          'Root folder for FTP (and optionally SFTP if the appropriate site-wide setting is set.)  Note that this is not used for API, Desktop, or Web interface.',
      }),
    ),
    username: t.Optional(t.String({ example: 'user', description: "User's username" })),
  }),
  PostUsersId2faResetParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostUsersIdResendWelcomeEmailParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostUsersIdUnlockParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetUsersUserIdApiKeysParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetUsersUserIdApiKeysQuery: t.Object({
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
  GetUsersUserIdApiKeysResponse200: t.Array(ApiKeyEntitySchema),
  PostUsersUserIdApiKeysParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostUsersUserIdApiKeysBody: t.Form({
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
  }),
  GetUsersUserIdCipherUsesParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetUsersUserIdCipherUsesQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUsersUserIdCipherUsesResponse200: t.Array(UserCipherUseEntitySchema),
  GetUsersUserIdGroupsParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetUsersUserIdGroupsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    group_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUsersUserIdGroupsResponse200: t.Array(GroupUserEntitySchema),
  GetUsersUserIdPermissionsParams: t.Object({ user_id: t.String() }),
  GetUsersUserIdPermissionsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    path: t.Optional(t.String()),
    group_id: t.Optional(t.String()),
    include_groups: t.Optional(t.Boolean()),
  }),
  GetUsersUserIdPermissionsResponse200: t.Array(PermissionEntitySchema),
  GetUsersUserIdPublicKeysParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  GetUsersUserIdPublicKeysQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  GetUsersUserIdPublicKeysResponse200: t.Array(PublicKeyEntitySchema),
  PostUsersUserIdPublicKeysParams: t.Object({
    user_id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PostUsersUserIdPublicKeysBody: t.Form({
    public_key: t.String({ description: 'Actual contents of SSH key.' }),
    title: t.String({ example: 'My Main Key', description: 'Internal reference for key.' }),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
