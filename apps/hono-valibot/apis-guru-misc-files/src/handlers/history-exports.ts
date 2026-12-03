import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const historyExportsHandler = new Hono()
  .post(
    '/history_exports',
    sValidator(
      'form',
      v.partial(
        v.object({
          end_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('End date/time of export range.'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          query_action: v.pipe(
            v.string(),
            v.description(
              'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
            ),
            v.metadata({ examples: ['read'] }),
          ),
          query_destination: v.pipe(
            v.string(),
            v.description('Return results that are file moves with this path as destination.'),
            v.metadata({ examples: ['DestFolder'] }),
          ),
          query_failure_type: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
            ),
            v.metadata({ examples: ['bad_password'] }),
          ),
          query_file_id: v.pipe(
            v.string(),
            v.description(
              'Return results that are file actions related to the file indicated by this File ID',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          query_folder: v.pipe(
            v.string(),
            v.description(
              'Return results that are file actions related to files or folders inside this folder path.',
            ),
            v.metadata({ examples: ['Folder'] }),
          ),
          query_interface: v.pipe(
            v.string(),
            v.description(
              'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
            ),
            v.metadata({ examples: ['ftp'] }),
          ),
          query_ip: v.pipe(
            v.string(),
            v.description('Filter results by this IP address.'),
            v.metadata({ examples: ['127.0.0.1'] }),
          ),
          query_parent_id: v.pipe(
            v.string(),
            v.description(
              'Return results that are file actions inside the parent folder specified by this folder ID',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          query_path: v.pipe(
            v.string(),
            v.description('Return results that are file actions related to this path.'),
            v.metadata({ examples: ['MyFile.txt'] }),
          ),
          query_src: v.pipe(
            v.string(),
            v.description('Return results that are file moves originating from this path.'),
            v.metadata({ examples: ['SrcFolder'] }),
          ),
          query_target_id: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          query_target_name: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
            ),
            v.metadata({ examples: ['full'] }),
          ),
          query_target_permission: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
            ),
            v.metadata({ examples: ['full'] }),
          ),
          query_target_permission_set: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
            ),
            v.metadata({ examples: ['desktop_app'] }),
          ),
          query_target_platform: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
            ),
            v.metadata({ examples: ['windows'] }),
          ),
          query_target_user_id: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          query_target_username: v.pipe(
            v.string(),
            v.description(
              'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
            ),
            v.metadata({ examples: ['jerry'] }),
          ),
          query_user_id: v.pipe(
            v.string(),
            v.description(
              'Return results that are actions performed by the user indiciated by this User ID',
            ),
            v.metadata({ examples: ['1'] }),
          ),
          query_username: v.pipe(
            v.string(),
            v.description('Filter results by this username.'),
            v.metadata({ examples: ['jerry'] }),
          ),
          start_at: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Start date/time of export range.'),
            v.metadata({ examples: ['2000-01-01T01:00:00Z'] }),
          ),
          user_id: v.pipe(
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
              "User ID.  Provide a value of `0` to operate the current session's user.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/history_exports/:id',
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
