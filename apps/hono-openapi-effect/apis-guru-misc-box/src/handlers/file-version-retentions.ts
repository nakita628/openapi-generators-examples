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
      description: 'Retrieves all file version retentions for the given enterprise.',
      operationId: 'get_file_version_retentions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionRetentionsSchema)),
            },
          },
          description: 'Returns a list of all file version retentions for the enterprise.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'List file version retentions',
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
      description: 'Returns information about a file version retention.',
      operationId: 'get_file_version_retentions_id',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(FileVersionRetentionSchema)),
            },
          },
          description: 'Returns a file version retention object.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ClientErrorSchema)) },
          },
          description: 'An unexpected client error.',
        },
      },
      summary: 'Get retention on file',
      tags: ['File version retentions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ file_version_retention_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
