import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        end_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'End date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
          })
          .exactOptional(),
        query_action: z
          .string()
          .meta({
            description:
              'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
            examples: ['read'],
          })
          .exactOptional(),
        query_destination: z
          .string()
          .meta({
            description: 'Return results that are file moves with this path as destination.',
            examples: ['DestFolder'],
          })
          .exactOptional(),
        query_failure_type: z
          .string()
          .meta({
            description:
              'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
            examples: ['bad_password'],
          })
          .exactOptional(),
        query_file_id: z
          .string()
          .meta({
            description:
              'Return results that are file actions related to the file indicated by this File ID',
            examples: ['1'],
          })
          .exactOptional(),
        query_folder: z
          .string()
          .meta({
            description:
              'Return results that are file actions related to files or folders inside this folder path.',
            examples: ['Folder'],
          })
          .exactOptional(),
        query_interface: z
          .string()
          .meta({
            description:
              'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
            examples: ['ftp'],
          })
          .exactOptional(),
        query_ip: z
          .string()
          .meta({ description: 'Filter results by this IP address.', examples: ['127.0.0.1'] })
          .exactOptional(),
        query_parent_id: z
          .string()
          .meta({
            description:
              'Return results that are file actions inside the parent folder specified by this folder ID',
            examples: ['1'],
          })
          .exactOptional(),
        query_path: z
          .string()
          .meta({
            description: 'Return results that are file actions related to this path.',
            examples: ['MyFile.txt'],
          })
          .exactOptional(),
        query_src: z
          .string()
          .meta({
            description: 'Return results that are file moves originating from this path.',
            examples: ['SrcFolder'],
          })
          .exactOptional(),
        query_target_id: z
          .string()
          .meta({
            description:
              'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
            examples: ['1'],
          })
          .exactOptional(),
        query_target_name: z
          .string()
          .meta({
            description:
              'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
            examples: ['full'],
          })
          .exactOptional(),
        query_target_permission: z
          .string()
          .meta({
            description:
              'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
            examples: ['full'],
          })
          .exactOptional(),
        query_target_permission_set: z
          .string()
          .meta({
            description:
              'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
            examples: ['desktop_app'],
          })
          .exactOptional(),
        query_target_platform: z
          .string()
          .meta({
            description:
              'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
            examples: ['windows'],
          })
          .exactOptional(),
        query_target_user_id: z
          .string()
          .meta({
            description:
              'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
            examples: ['1'],
          })
          .exactOptional(),
        query_target_username: z
          .string()
          .meta({
            description:
              'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
            examples: ['jerry'],
          })
          .exactOptional(),
        query_user_id: z
          .string()
          .meta({
            description:
              'Return results that are actions performed by the user indiciated by this User ID',
            examples: ['1'],
          })
          .exactOptional(),
        query_username: z
          .string()
          .meta({ description: 'Filter results by this username.', examples: ['jerry'] })
          .exactOptional(),
        start_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Start date/time of export range.',
            examples: ['2000-01-01T01:00:00Z'],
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
