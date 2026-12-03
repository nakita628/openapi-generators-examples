import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { HistoryExportEntitySchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const historyExportsHandler = new Hono()
  .post(
    '/history_exports',
    describeRoute({
      description: 'Create History Export',
      operationId: 'PostHistoryExports',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HistoryExportEntitySchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          end_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'End date/time of export range.',
              examples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          query_action: Type.Optional(
            Type.String({
              description:
                'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
              examples: ['read'],
            }),
          ),
          query_destination: Type.Optional(
            Type.String({
              description: 'Return results that are file moves with this path as destination.',
              examples: ['DestFolder'],
            }),
          ),
          query_failure_type: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
              examples: ['bad_password'],
            }),
          ),
          query_file_id: Type.Optional(
            Type.String({
              description:
                'Return results that are file actions related to the file indicated by this File ID',
              examples: ['1'],
            }),
          ),
          query_folder: Type.Optional(
            Type.String({
              description:
                'Return results that are file actions related to files or folders inside this folder path.',
              examples: ['Folder'],
            }),
          ),
          query_interface: Type.Optional(
            Type.String({
              description:
                'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
              examples: ['ftp'],
            }),
          ),
          query_ip: Type.Optional(
            Type.String({
              description: 'Filter results by this IP address.',
              examples: ['127.0.0.1'],
            }),
          ),
          query_parent_id: Type.Optional(
            Type.String({
              description:
                'Return results that are file actions inside the parent folder specified by this folder ID',
              examples: ['1'],
            }),
          ),
          query_path: Type.Optional(
            Type.String({
              description: 'Return results that are file actions related to this path.',
              examples: ['MyFile.txt'],
            }),
          ),
          query_src: Type.Optional(
            Type.String({
              description: 'Return results that are file moves originating from this path.',
              examples: ['SrcFolder'],
            }),
          ),
          query_target_id: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
              examples: ['1'],
            }),
          ),
          query_target_name: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
              examples: ['full'],
            }),
          ),
          query_target_permission: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
              examples: ['full'],
            }),
          ),
          query_target_permission_set: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
              examples: ['desktop_app'],
            }),
          ),
          query_target_platform: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
              examples: ['windows'],
            }),
          ),
          query_target_user_id: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
              examples: ['1'],
            }),
          ),
          query_target_username: Type.Optional(
            Type.String({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
              examples: ['jerry'],
            }),
          ),
          query_user_id: Type.Optional(
            Type.String({
              description:
                'Return results that are actions performed by the user indiciated by this User ID',
              examples: ['1'],
            }),
          ),
          query_username: Type.Optional(
            Type.String({ description: 'Filter results by this username.', examples: ['jerry'] }),
          ),
          start_at: Type.Optional(
            Type.String({
              format: 'date-time',
              description: 'Start date/time of export range.',
              examples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          user_id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(HistoryExportEntitySchema)) },
          },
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
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
