import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { HistoryExportEntitySchema } from '../components'

export const historyExportsHandler = new Hono()
  .post(
    '/history_exports',
    describeRoute({
      description: 'Create History Export',
      operationId: 'PostHistoryExports',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(HistoryExportEntitySchema) } },
          description: 'The HistoryExports object.',
          'x-ms-summary': 'The HistoryExports object.',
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
      summary: 'Create History Export',
      tags: ['history_exports'],
    }),
    validator(
      'form',
      type({
        'end_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('End date/time of export range.'),
        'query_action?': type('string').describe(
          'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
        ),
        'query_destination?': type('string').describe(
          'Return results that are file moves with this path as destination.',
        ),
        'query_failure_type?': type('string').describe(
          'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
        ),
        'query_file_id?': type('string').describe(
          'Return results that are file actions related to the file indicated by this File ID',
        ),
        'query_folder?': type('string').describe(
          'Return results that are file actions related to files or folders inside this folder path.',
        ),
        'query_interface?': type('string').describe(
          'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
        ),
        'query_ip?': type('string').describe('Filter results by this IP address.'),
        'query_parent_id?': type('string').describe(
          'Return results that are file actions inside the parent folder specified by this folder ID',
        ),
        'query_path?': type('string').describe(
          'Return results that are file actions related to this path.',
        ),
        'query_src?': type('string').describe(
          'Return results that are file moves originating from this path.',
        ),
        'query_target_id?': type('string').describe(
          'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
        ),
        'query_target_name?': type('string').describe(
          'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
        ),
        'query_target_permission?': type('string').describe(
          'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
        ),
        'query_target_permission_set?': type('string').describe(
          'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
        ),
        'query_target_platform?': type('string').describe(
          'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
        ),
        'query_target_user_id?': type('string').describe(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
        ),
        'query_target_username?': type('string').describe(
          'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
        ),
        'query_user_id?': type('string').describe(
          'Return results that are actions performed by the user indiciated by this User ID',
        ),
        'query_username?': type('string').describe('Filter results by this username.'),
        'start_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Start date/time of export range.'),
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
    '/history_exports/:id',
    describeRoute({
      description: 'Show History Export',
      operationId: 'GetHistoryExportsId',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(HistoryExportEntitySchema) } },
          description: 'The HistoryExports object.',
          'x-ms-summary': 'The HistoryExports object.',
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
      summary: 'Show History Export',
      tags: ['history_exports'],
    }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
