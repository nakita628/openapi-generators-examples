import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AggregationPipelinePostSchema,
  CustomOutputPostSchema,
  DocumentIdsSchema,
  EnrichmentModelPostSchema,
  StatusDataPostSchema,
  TableAnnotationPostSchema,
  VersionCompareSchema,
  VersionPostSchema,
} from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents/',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experimental: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Use the experimental processing workflow' }),
          ),
          file: Schema.instanceOf(File).annotate({ description: 'File to process' }),
          inbox_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Inbox to use. Default to the **invoice** inbox',
            }),
          ),
          key_value_flag: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({
              description: 'If true the result will only contains mapping of prediction = value',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/custom_output',
    sValidator('json', Schema.toStandardSchemaV1(CustomOutputPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/enrich',
    sValidator('json', Schema.toStandardSchemaV1(EnrichmentModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/file_query/:data_type',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('document'))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ query_type: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(AggregationPipelinePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:document_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ how: Schema.optionalKey(Schema.Literals(['FULL', 'SOURCE_FILES'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VersionCompareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(VersionPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          is_evaluated: Schema.String.check(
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
    '/documents/:document_id/original_file',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ document_id: Schema.String, page_range: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(TableAnnotationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('reprocessed'))),
          reviewer: Schema.Literals(['Human', 'Machine']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('Machine')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(StatusDataPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          experimental: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'Use the experimental processing workflow' }),
          ),
          file: Schema.instanceOf(File).annotate({ description: 'File to process' }),
          key_value_flag: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description: 'If true the result will only contains mapping of prediction = value',
            }),
          sync: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'Flag enable sync or async processing' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/copy_inbox',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
