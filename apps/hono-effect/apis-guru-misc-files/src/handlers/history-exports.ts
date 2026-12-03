import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const historyExportsHandler = new Hono()
  .post(
    '/history_exports',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'End date/time of export range.',
              jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          query_action: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`, `api_key_destroy`',
              jsonSchemaExamples: ['read'],
            }),
          ),
          query_destination: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Return results that are file moves with this path as destination.',
              jsonSchemaExamples: ['DestFolder'],
            }),
          ),
          query_failure_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about login failures, this parameter restricts results to failures of this specific type.  Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`, `no_dav_permission`, `no_restapi_permission`, `key_mismatch`, `region_mismatch`, `expired_access`, `desktop_ip_mismatch`, `desktop_api_key_not_used_quickly_enough`, `disabled`, `country_mismatch`',
              jsonSchemaExamples: ['bad_password'],
            }),
          ),
          query_file_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return results that are file actions related to the file indicated by this File ID',
              jsonSchemaExamples: ['1'],
            }),
          ),
          query_folder: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return results that are file actions related to files or folders inside this folder path.',
              jsonSchemaExamples: ['Folder'],
            }),
          ),
          query_interface: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`',
              jsonSchemaExamples: ['ftp'],
            }),
          ),
          query_ip: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter results by this IP address.',
              jsonSchemaExamples: ['127.0.0.1'],
            }),
          ),
          query_parent_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return results that are file actions inside the parent folder specified by this folder ID',
              jsonSchemaExamples: ['1'],
            }),
          ),
          query_path: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Return results that are file actions related to this path.',
              jsonSchemaExamples: ['MyFile.txt'],
            }),
          ),
          query_src: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Return results that are file moves originating from this path.',
              jsonSchemaExamples: ['SrcFolder'],
            }),
          ),
          query_target_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about specific objects (such as Users, or API Keys), this paremeter restricts results to objects that match this ID.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          query_target_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username.',
              jsonSchemaExamples: ['full'],
            }),
          ),
          query_target_permission: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about Permisisons, this parameter restricts results to permissions of this level.',
              jsonSchemaExamples: ['full'],
            }),
          ),
          query_target_permission_set: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys with this permission set.',
              jsonSchemaExamples: ['desktop_app'],
            }),
          ),
          query_target_platform: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform.',
              jsonSchemaExamples: ['windows'],
            }),
          ),
          query_target_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID.',
              jsonSchemaExamples: ['1'],
            }),
          ),
          query_target_username: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username.',
              jsonSchemaExamples: ['jerry'],
            }),
          ),
          query_user_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Return results that are actions performed by the user indiciated by this User ID',
              jsonSchemaExamples: ['1'],
            }),
          ),
          query_username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Filter results by this username.',
              jsonSchemaExamples: ['jerry'],
            }),
          ),
          start_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Start date/time of export range.',
              jsonSchemaExamples: ['2000-01-01T01:00:00Z'],
            }),
          ),
          user_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({
                description:
                  "User ID.  Provide a value of `0` to operate the current session's user.",
              }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
