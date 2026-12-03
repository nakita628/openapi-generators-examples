import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const statsHandler = new Hono()
  .get(
    '/stats/usage',
    describeRoute({
      operationId: 'get_usage_stats_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['stats'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          inbox_id: Schema.optionalKey(Schema.String),
          start_date: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2023-01-31T13:36:39')),
          ),
          end_date: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39')),
          ),
          excel_output: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id',
    describeRoute({
      description:
        'Compute and return statistics on the given inbox, optionally restricted to a date range and a field.\n\nStats will return per field:\n- accuracy\n- precision\n- f1 score\n- recall\n\n**Note** Depending on the date range and fields, computation might be intensive\n\n**Permission required:** view_statistics',
      operationId: 'get_stats_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get inbox statistics',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          field_name: Schema.optionalKey(Schema.String),
          start_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          end_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          version_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/automation_blockers',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_automation_blockers_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get summary or details of automation blockers',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.252495'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.252527'))),
          version_name: Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('predicted')),
          ),
          include_detail: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stats/:inbox_id/blue_dots',
    describeRoute({
      description:
        'Compute and return the blue dots statistics, optionally restricted to date range, fields and versions\n\n**Permission required:** submit',
      operationId: 'post_blue_dots_resource',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Document evaluation missing' },
      },
      summary: 'Get the Blue Dots statistics for the inbox',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.250962'))),
          fields_to_exclude: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ).annotate({ description: 'gross_amount,due_date' }),
          level: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('file')),
          ).annotate({ description: 'possible values: file, field' }),
          option_level_fields: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('')),
          ).annotate({ description: 'invoice,receipt' }),
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.250933'))),
          version_name: Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('submitted')))
            .annotate({ description: 'provide the version name to evaluate' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/evaluated_versions',
    describeRoute({
      description:
        'If filter_on_version_date is True, the document\nversions are filtered by timestamp, otherwise, documents are filtered by receive_time.\n\n**Permission required:** view_statistics',
      operationId: 'get_evaluated_versions',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the documents with evaluated versions',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.251355'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.251385'))),
          filter_versions: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          last_one_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          version_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/processing',
    describeRoute({
      description:
        '**This endpoint is in _preview_ and its interface may change.**\n\nCompute statistics over the documents in the inbox. These stats include:\n- mean\n- min\n- max\n- standard deviation\n- 50th percentile\n- 95th percentile\n- 99th percentile\n\nDocuments are grouped by their page count: this is currently the *only* supported group by attribute.\n\nDocuments can be further filter by any given start or end date: the filter will apply to the start\nprocessing date, and *not* to the done date.\n\n**Permission required:** view_statistics',
      operationId: 'get_processing_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get processing runtime stats',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.251761'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.251794'))),
          group_by: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('pages'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:inbox_id/volume',
    describeRoute({
      operationId: 'get_volume_stats',
      responses: {
        '400': { description: 'Not Supported' },
        '403': { description: 'Permission insufficient' },
      },
      summary: '**Permission required:** view_statistics',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.252098'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.252127'))),
          status: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('to_review'))),
          user: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/accuracy',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_accuracy_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the Accuracy counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.250494'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.250527'))),
          stp_files_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          stp_fields_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          version_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))),
          filter_by: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/:scope/stp',
    describeRoute({
      description: '**Permission required:** view_statistics',
      operationId: 'get_stp_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the STP counts on documents, sections and fields in the given inbox',
      tags: ['stats'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ scope: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-02-02T13:36:39.250021'))),
          end_date: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('2023-03-02T13:36:39.250091'))),
          version_name: Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/)).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('predicted')),
          ),
          filter_by: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-z0-9_-]+$/))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
