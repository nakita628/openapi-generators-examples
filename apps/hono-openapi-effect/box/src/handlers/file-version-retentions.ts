import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ClientErrorSchema,
  FileVersionRetentionSchema,
  FileVersionRetentionsSchema,
} from '../components'

export const fileVersionRetentionsHandler = new Hono()
  .get(
    '/file_version_retentions',
    describeRoute({
      operationId: 'get_file_version_retentions',
      summary: 'List file version retentions',
      description:
        'Retrieves all file version retentions for the given enterprise.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a list of all file version retentions for the enterprise.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionRetentionsSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['File version retentions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_id: Schema.optionalKey(Schema.String),
          file_version_id: Schema.optionalKey(Schema.String),
          policy_id: Schema.optionalKey(Schema.String),
          disposition_action: Schema.optionalKey(
            Schema.Literals(['permanently_delete', 'remove_retention']),
          ),
          disposition_before: Schema.optionalKey(Schema.String),
          disposition_after: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
              Schema.isLessThanOrEqualToBigInt(1000n),
            ),
          ),
          marker: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/file_version_retentions/:file_version_retention_id',
    describeRoute({
      operationId: 'get_file_version_retentions_id',
      summary: 'Get retention on file',
      description:
        'Returns information about a file version retention.\n\n**Note**:\nFile retention API is now **deprecated**.\nTo get information about files and file versions under retention,\nsee [files under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-files-under-retention) or [file versions under retention](https://developer.box.com/reference/get-retention-policy-assignments-id-file-versions-under-retention) endpoints.',
      responses: {
        '200': {
          description: 'Returns a file version retention object.',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionRetentionSchema)),
            },
          },
        },
        default: {
          description: 'An unexpected client error.',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
        },
      },
      tags: ['File version retentions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_version_retention_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
