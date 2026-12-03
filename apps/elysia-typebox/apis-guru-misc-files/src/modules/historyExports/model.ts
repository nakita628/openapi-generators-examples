import { t, type UnwrapSchema } from 'elysia'

export const HistoryExportsModel = {
  PostHistoryExportsBody: t.Form({
    end_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'End date/time of export range.' }),
    ),
    query_action: t.Optional(
      t.String({
        example: 'read',
        description:
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
      }),
    ),
    query_destination: t.Optional(
      t.String({
        example: 'DestFolder',
        description: 'Return results that are file moves with this path as destination.',
      }),
    ),
    query_failure_type: t.Optional(
      t.String({
        example: 'bad_password',
        description:
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
      }),
    ),
    query_file_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are file actions related to the file indicated by this File ID',
      }),
    ),
    query_folder: t.Optional(
      t.String({
        example: 'Folder',
        description:
          'Return results that are file actions related to files or folders inside this folder path.',
      }),
    ),
    query_interface: t.Optional(
      t.String({
        example: 'ftp',
        description:
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
      }),
    ),
    query_ip: t.Optional(
      t.String({ example: '127.0.0.1', description: 'Filter results by this IP address.' }),
    ),
    query_parent_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are file actions inside the parent folder specified by this folder ID',
      }),
    ),
    query_path: t.Optional(
      t.String({
        example: 'MyFile.txt',
        description: 'Return results that are file actions related to this path.',
      }),
    ),
    query_src: t.Optional(
      t.String({
        example: 'SrcFolder',
        description: 'Return results that are file moves originating from this path.',
      }),
    ),
    query_target_id: t.Optional(
      t.String({
        example: '1',
        description:
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
      }),
    ),
    query_target_name: t.Optional(
      t.String({
        example: 'full',
        description:
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
      }),
    ),
    query_target_permission: t.Optional(
      t.String({
        example: 'full',
        description:
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
      }),
    ),
    query_target_permission_set: t.Optional(
      t.String({
        example: 'desktop_app',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
      }),
    ),
    query_target_platform: t.Optional(
      t.String({
        example: 'windows',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
      }),
    ),
    query_target_user_id: t.Optional(
      t.String({
        example: '1',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
      }),
    ),
    query_target_username: t.Optional(
      t.String({
        example: 'jerry',
        description:
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
      }),
    ),
    query_user_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Return results that are actions performed by the user indiciated by this User ID',
      }),
    ),
    query_username: t.Optional(
      t.String({ example: 'jerry', description: 'Filter results by this username.' }),
    ),
    start_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'Start date/time of export range.' }),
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
  GetHistoryExportsIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
} as const

export type HistoryExportsModel = {
  [k in keyof typeof HistoryExportsModel]: UnwrapSchema<(typeof HistoryExportsModel)[k]>
}
