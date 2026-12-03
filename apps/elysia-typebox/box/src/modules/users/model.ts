import { t, type UnwrapSchema } from 'elysia'
import { TrackingCodeSchema } from '../../components/schemas'

export const UsersModel = {
  get_usersQuery: t.Object({
    filter_term: t.Optional(t.String()),
    user_type: t.Optional(t.UnionEnum(['all', 'managed', 'external'], { default: undefined })),
    external_app_user_id: t.Optional(t.String()),
    fields: t.Optional(t.Array(t.String())),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    usemarker: t.Optional(t.Boolean()),
    marker: t.Optional(t.String()),
  }),
  post_usersQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_usersBody: t.Object({
    name: t.String({ maxLength: 50, example: 'Aaron Levie', description: 'The name of the user.' }),
    login: t.Optional(
      t.String({
        example: 'boss@box.com',
        description:
          'The email address the user uses to log in\n\nRequired, unless `is_platform_access_only`\nis set to `true`.',
      }),
    ),
    is_platform_access_only: t.Optional(
      t.Boolean({ example: true, description: 'Specifies that the user is an app user.' }),
    ),
    role: t.Optional(
      t.UnionEnum(['coadmin', 'user'], {
        example: 'user',
        description: 'The user’s enterprise role.',
        default: undefined,
      }),
    ),
    language: t.Optional(
      t.String({
        example: 'en',
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      }),
    ),
    is_sync_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether the user can use Box Sync.' }),
    ),
    job_title: t.Optional(
      t.String({ maxLength: 100, example: 'CEO', description: 'The user’s job title.' }),
    ),
    phone: t.Optional(
      t.String({ maxLength: 100, example: '6509241374', description: 'The user’s phone number.' }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 255,
        example: '900 Jefferson Ave, Redwood City, CA 94063',
        description: 'The user’s address.',
      }),
    ),
    space_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 11345156112,
        description:
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
      }),
    ),
    tracking_codes: t.Optional(
      t.Array(TrackingCodeSchema, {
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
      }),
    ),
    can_see_managed_users: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user can see other enterprise users in their\ncontact list.',
      }),
    ),
    timezone: t.Optional(
      t.String({ example: 'Africa/Bujumbura', description: "The user's timezone." }),
    ),
    is_external_collab_restricted: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
      }),
    ),
    is_exempt_from_device_limits: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to exempt the user from enterprise device limits.',
      }),
    ),
    is_exempt_from_login_verification: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user must use two-factor authentication.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'], {
        example: 'active',
        description: "The user's account status.",
        default: undefined,
      }),
    ),
    external_app_user_id: t.Optional(
      t.String({
        example: 'my-user-1234',
        description:
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.',
      }),
    ),
  }),
  get_users_meQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_users_terminate_sessionsBody: t.Object({
    user_ids: t.Array(t.String(), {
      example: ['123456', '456789'],
      description: 'A list of user IDs.',
    }),
    user_logins: t.Array(t.String(), {
      example: ['user@sample.com', 'user2@sample.com'],
      description: 'A list of user logins.',
    }),
  }),
  get_users_idParams: t.Object({ user_id: t.String() }),
  get_users_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_users_idParams: t.Object({ user_id: t.String() }),
  put_users_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  put_users_idBody: t.Object({
    enterprise: t.Optional(
      t.Union([
        t.String({
          example: null,
          description:
            'Set this to `null` to roll the user out of the enterprise\nand make them a free user.',
        }),
        t.Null(),
      ]),
    ),
    notify: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the user should receive an email when they\nare rolled out of an enterprise.',
      }),
    ),
    name: t.Optional(
      t.String({ maxLength: 50, example: 'Aaron Levie', description: 'The name of the user.' }),
    ),
    login: t.Optional(
      t.String({
        example: 'somename@box.com',
        description:
          "The email address the user uses to log in\n\nNote: If the target user's email is not confirmed, then the\nprimary login address cannot be changed.",
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['coadmin', 'user'], {
        example: 'user',
        description: 'The user’s enterprise role.',
        default: undefined,
      }),
    ),
    language: t.Optional(
      t.String({
        example: 'en',
        description:
          'The language of the user, formatted in modified version of the\n[ISO 639-1](https://developer.box.com/guides/api-calls/language-codes) format.',
      }),
    ),
    is_sync_enabled: t.Optional(
      t.Boolean({ example: true, description: 'Whether the user can use Box Sync.' }),
    ),
    job_title: t.Optional(
      t.String({ maxLength: 100, example: 'CEO', description: 'The user’s job title.' }),
    ),
    phone: t.Optional(
      t.String({ maxLength: 100, example: '6509241374', description: 'The user’s phone number.' }),
    ),
    address: t.Optional(
      t.String({
        maxLength: 255,
        example: '900 Jefferson Ave, Redwood City, CA 94063',
        description: 'The user’s address.',
      }),
    ),
    tracking_codes: t.Optional(
      t.Array(TrackingCodeSchema, {
        description:
          'Tracking codes allow an admin to generate reports from the\nadmin console and assign an attribute to a specific group\nof users. This setting must be enabled for an enterprise before it\ncan be used.',
      }),
    ),
    can_see_managed_users: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user can see other enterprise users in their\ncontact list.',
      }),
    ),
    timezone: t.Optional(
      t.String({ example: 'Africa/Bujumbura', description: "The user's timezone." }),
    ),
    is_external_collab_restricted: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether the user is allowed to collaborate with users outside\ntheir enterprise.',
      }),
    ),
    is_exempt_from_device_limits: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether to exempt the user from enterprise device limits.',
      }),
    ),
    is_exempt_from_login_verification: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user must use two-factor authentication.',
      }),
    ),
    is_password_reset_required: t.Optional(
      t.Boolean({
        example: true,
        description: 'Whether the user is required to reset their password.',
      }),
    ),
    is_collaborated_content_available_when_owner_inactive: t.Optional(
      t.Boolean({
        example: true,
        description:
          'Whether collaborators can access content owned by the user when\nthe user is inactive. This setting preserves existing\ncollaborator access and does not grant new permissions.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive', 'cannot_delete_edit', 'cannot_delete_edit_upload'], {
        example: 'active',
        description: "The user's account status.",
        default: undefined,
      }),
    ),
    space_amount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 11345156112,
        description:
          'The user’s total available space in bytes. Set this to `-1` to\nindicate unlimited storage.',
      }),
    ),
    notification_email: t.Optional(
      t.Union([
        t.Object(
          {
            email: t.Optional(
              t.String({
                example: 'notifications@example.com',
                description: 'The email address to send the notifications to.',
              }),
            ),
          },
          {
            description:
              "An alternate notification email address to which email\nnotifications are sent. When it's confirmed, this will be\nthe email address to which notifications are sent instead of\nto the primary email address.\n\nSet this value to `null` to remove the notification email.",
          },
        ),
        t.Null(),
      ]),
    ),
    external_app_user_id: t.Optional(
      t.String({
        example: 'my-user-1234',
        description:
          'An external identifier for an app user, which can be used to look\nup the user. This can be used to tie user IDs from external\nidentity providers to Box users.\n\nNote: In order to update this field, you need to request a token\nusing the application that created the app user.',
      }),
    ),
  }),
  delete_users_idParams: t.Object({ user_id: t.String() }),
  delete_users_idQuery: t.Object({
    notify: t.Optional(t.Boolean()),
    force: t.Optional(t.Boolean()),
  }),
  get_users_id_avatarParams: t.Object({ user_id: t.String() }),
  post_users_id_avatarParams: t.Object({ user_id: t.String() }),
  post_users_id_avatarBody: t.Form({
    pic: t.File({
      description:
        'The image file to be uploaded to Box.\nAccepted file extensions are `.jpg` or `.png`.\nThe maximum file size is 1MB.',
    }),
  }),
  delete_users_id_avatarParams: t.Object({ user_id: t.String() }),
  put_users_id_folders_0Params: t.Object({ user_id: t.String() }),
  put_users_id_folders_0Query: t.Object({
    fields: t.Optional(t.Array(t.String())),
    notify: t.Optional(t.Boolean()),
  }),
  put_users_id_folders_0Body: t.Object({
    owned_by: t.Object(
      {
        id: t.String({
          example: '1232234',
          description: 'The ID of the user who the folder will be\ntransferred to.',
        }),
      },
      { description: 'The user who the folder will be transferred to.' },
    ),
  }),
  get_users_id_email_aliasesParams: t.Object({ user_id: t.String() }),
  post_users_id_email_aliasesParams: t.Object({ user_id: t.String() }),
  post_users_id_email_aliasesBody: t.Object({
    email: t.String({
      example: 'alias@example.com',
      description:
        'The email address to add to the account as an alias.\n\nNote: The domain of the email alias needs to be registered\n to your enterprise.\nSee the [domain verification guide](\n  https://support.box.com/hc/en-us/articles/4408619650579-Domain-Verification\n  ) for steps to add a new domain.',
    }),
  }),
  delete_users_id_email_aliases_idParams: t.Object({
    user_id: t.String(),
    email_alias_id: t.String(),
  }),
  get_users_id_membershipsParams: t.Object({ user_id: t.String() }),
  get_users_id_membershipsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', maximum: 1000 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
