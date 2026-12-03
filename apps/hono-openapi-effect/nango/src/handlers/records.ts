import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { BadRequestResponse, UnauthorizedResponse } from '../components'

export const recordsHandler = new Hono()
  .get(
    '/records',
    describeRoute({
      summary: 'Get synced records',
      description: 'Returns data synced with Nango Sync',
      responses: {
        '200': {
          description: 'Successfully returned records',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    records: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          'your-properties': Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'The data Nango synced in for you',
                              jsonSchemaExamples: [
                                'Your synced data, in the schema you (or Nango) defined in script',
                              ],
                            }),
                          ),
                          _nango_metadata: Schema.optionalKey(
                            Schema.Struct({
                              deleted_at: Schema.optionalKey(
                                Schema.Union([
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'The timestamp at which Nango detected the record as deleted',
                                }),
                              ),
                              last_action: Schema.optionalKey(
                                Schema.Literals(['ADDED', 'UPDATED', 'DELETED']).annotate({
                                  description: 'The last action seen on this record',
                                }),
                              ),
                              first_seen_at: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description: 'The timestamp at which Nango first saw this record',
                                  jsonSchemaExamples: ['2023-09-18T15:20:35.941305+00:00'],
                                }),
                              ),
                              last_modified_at: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'The timestamp at which Nango last detected a change to this record',
                                  jsonSchemaExamples: ['2023-09-18T15:20:35.941305+00:00'],
                                }),
                              ),
                              cursor: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'The current cursor of the record. Use this to fetch records updated after this record',
                                  jsonSchemaExamples: [
                                    'MjAyNC0wMy0wNFQwNjo1OTo1MS40NzE0NDEtMDU6MDB8fDE1Y2NjODA1LTY0ZDUtNDk0MC1hN2UwLTQ1ZmM3MDQ5OTdhMQ==',
                                  ],
                                }),
                              ),
                              pruned_at: Schema.optionalKey(
                                Schema.Union([
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                    ),
                                  ),
                                  Schema.Null,
                                ]).annotate({
                                  description:
                                    'The timestamp at which the record payload was pruned (emptied)',
                                }),
                              ),
                            }),
                          ),
                        }),
                      ),
                    ),
                    next_cursor: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The base64-encoded cursor for pagination',
                        jsonSchemaExamples: [
                          'MjAyMy0xMS0xN1QxMTo0NzoxNC40NDcrMDI6MDB8fDAzZTA1NzIxLWNiZmQtNGYxNS1iYTNhLWFlNjM2Y2MwNmEw==',
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          filter: Schema.optionalKey(Schema.Literals(['added', 'updated', 'deleted'])),
          modified_after: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          delta: Schema.optionalKey(Schema.String),
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String).check(Schema.isMaxLength(100))),
            ),
          ),
          variant: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    describeRoute({
      summary: 'Prune records',
      description:
        'Prunes synced records for a given connection and model using cursor-based pagination.\n\n**What is pruning:**\nPruning empties the record payload while preserving the record metadata.\n\n**Cursor behavior:**\nRecords are pruned up to and including the specified cursor.',
      responses: {
        '200': {
          description: 'Successfully pruned records',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    count: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of records pruned in this request',
                      jsonSchemaExamples: [150],
                    }),
                    has_more: Schema.Boolean.annotate({
                      description:
                        'Indicates if there are potentially more records to prune.\n- `true`: There may be more records that need pruning\n- `false`: All records up to the cursor have been pruned',
                      jsonSchemaExamples: [true],
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': BadRequestResponse,
        '401': UnauthorizedResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'connection-id': Schema.String, 'provider-config-key': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          model: Schema.String.annotate({ description: 'The data model to prune records from' }),
          variant: Schema.optionalKey(
            Schema.String.annotate({ description: 'The variant of the model' }),
          ),
          until_cursor: Schema.String.annotate({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({
              description:
                'The maximum number of records to prune in this request. Defaults to 1000.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
