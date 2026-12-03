import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AggregationPipelinePostSchema,
  CustomOutputPostSchema,
  DocumentIdsSchema,
  DocumentModelGetSchema,
  EnrichmentModelPostSchema,
  StatusDataPostSchema,
  TableAnnotationPostSchema,
  VersionCompareSchema,
  VersionPostSchema,
  WorkflowModelSchema,
} from '../components'

export const documentsHandler = new Hono()
  .post(
    '/documents/',
    describeRoute({
      description:
        'This endpoint is a simplified version of the upload document to inbox one - synchronous mode.\n\nThe upload file will be upload to the given inbox if provided, else fallback to the **invoice** inbox.\nThe file will be processed synchronously, ie the request will blocks until the document was processed\n*or* until it timeout; in this case the document might **not** be correctly processed.\n\n\nFor a more reliable processing use the /documents/{inbox_id} endpoint in async mode\n\n\n**Permission required:** upload',
      operationId: 'post_simple_documents_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Upload a new document',
      tags: ['documents'],
    }),
    validator(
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
    describeRoute({
      description:
        'Using the provided filter on documents, will generate a custom output.\n\n**Note:** only excel output is supported at the moment.\n\n**Permission required:** review',
      operationId: 'post_document_custom_output_resource',
      responses: {
        '200': { description: 'File Attached' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Generate custom output for documents',
      tags: ['documents'],
    }),
    validator('json', Schema.toStandardSchemaV1(CustomOutputPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/enrich',
    describeRoute({
      operationId: 'post_enrichment_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      tags: ['documents'],
    }),
    validator('json', Schema.toStandardSchemaV1(EnrichmentModelPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/file_query/:data_type',
    describeRoute({
      operationId: 'post_document_data_resource',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Unsupported argument' },
        '403': { description: 'Permission insufficient' },
        '422': { description: 'Document list invalid' },
      },
      tags: ['documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data_type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('document'))),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/query/:query_type',
    describeRoute({
      operationId: 'post_document_query',
      responses: { '200': { description: 'Success' } },
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ query_type: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(AggregationPipelinePostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id',
    describeRoute({
      description:
        'Simple endpoint that will fetch the given document\n\n**Permission required:** review',
      operationId: 'get_document_delete_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Get the document',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:document_id',
    describeRoute({
      description:
        'how parameter: if how == "FULL", we delete the entire document, including its source files\nif how == "SOURCE_FILES", we only remove the (source) files and we set the archived flag. In practice this means\nall information in the database (json) remains available, but you can no longer download / visualise the original document.\n\n**WARNING** The removal (of source files and in the database) is permanent\n\n\n**Permission required:** review',
      operationId: 'delete_document_delete_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Delete the document',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ how: Schema.optionalKey(Schema.Literals(['FULL', 'SOURCE_FILES'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/compare_versions',
    describeRoute({
      operationId: 'post_document_compare_versions_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VersionCompareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/custom_output',
    describeRoute({
      description:
        'If you have a custom output configured (this is set by contract.fit team), This allows you to\nget the custom output formatted document.\n\n\n**Permission required:** review',
      operationId: 'get_document_transform_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'No custom output' },
      },
      summary: 'Get custom output formatted document',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/feedback',
    describeRoute({
      description:
        'Send a feedback for the given document and optionally evaluate.\n\nWhen a document is to be reviewed, this endpoint is used to send the user feedback.\n\n**Permission required:** submit',
      operationId: 'post_document_submit_eval_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Submit a feedback',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(VersionPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/last_version',
    describeRoute({
      description:
        'Get the latest possible version for this document, optionally with constraints on the source or name\n\n**Permission required:** review',
      operationId: 'get_document_last_version_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Get latest version',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Return the document original file, as attachment.\n\n**Permission required:** review',
      operationId: 'get_document_original_file_resource',
      responses: {
        '200': { description: 'File attached' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get document original file',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page/:page_range',
    describeRoute({
      operationId: 'get_document_page_image_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      tags: ['documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/page_thumbnail/:page_range',
    describeRoute({
      operationId: 'get_document_page_image_thumbnail_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      tags: ['documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ document_id: Schema.String, page_range: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/process_table_annotation',
    describeRoute({
      description:
        'A fast and convenient annotation tool that converts a table-level annotation to cell-level feedback.\n\n**Permission required:** review',
      operationId: 'post_document_process_table_annotation',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Process a table-level annotation',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(TableAnnotationPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/reprocess',
    describeRoute({
      description:
        'This endpoint schedules (async) reprocessing for the given document;\nit will call the async processing with the given desired version name,\nsimilar to the async document upload but skipping OCR.\nIt works asynchronously, so results need to be consulted by a separate call (or webhook)\n\n\n**Permission required:** upload',
      operationId: 'post_reprocess_document_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Schedule document reprocessing',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator(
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
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/reverse/:page_range',
    describeRoute({
      operationId: 'get_document_reverse_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      tags: ['documents'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ page_range: Schema.String, document_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:document_id/status_data',
    describeRoute({
      description:
        'Update the given document status data with the request user and date.\n\nEach document defines some status:\n- lock\n- escalate\n- reject\n- delete\n- archive\n- submitted\n\nThese fields have 3 attributes:\n- status true / false\n- since: datetime (UTC)\n- by: user ID\n\nBy calling this endpoint you can update the given status data with the request user\n(the one authenticated) and the current datetime.\n**Note** : You cannot pass a user in the request nor a datetime\n\n**Permission required:** review',
      operationId: 'post_document_status_data_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(DocumentModelGetSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Update document status',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(StatusDataPostSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/text',
    describeRoute({
      description:
        'Return the optimal text for the document; will either be the OCR text, the native text,\nthe raw text or a translated version.\n\nTo ease the data volume from the DB, we lazy load only the relevant text for the document.\n\n**Permission required:** review',
      operationId: 'get_document_text_resource',
      responses: { '403': { description: 'Permission insufficient' } },
      summary: 'Get the document text',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:document_id/workflow',
    describeRoute({
      description: '**WARNING experimental use only**\n\n\n**Permission required:** upload',
      operationId: 'get_document_workflow_resource',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(WorkflowModelSchema)),
            },
          },
          description: 'Success',
        },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get the document Workflow',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ document_id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/documents/:inbox_id',
    describeRoute({
      description:
        'This endpoint uploads a new file to the given inbox and will process the file.\n\n## Upload mode: sync\n\nWhen sync=true (default), the call will block and wait for the processing to complete.\n\nIf you have a custom output configured (this is set by contract.fit team),\npassing mimetype *application/vnd.cf.custom* will allow you to get the custom output formatted result\n\nSince it might yield inconsistent results if a timeout is raised while waiting,\nit is recommended to use the **async** mode.\n\n## Upload mode: async\n\nWhen sync=false, the call will schedule the processing and return without waiting for completion.\nIt will return the document ID, so that the processed document can be retrieved at a later date.\n\n**Permission required:** upload',
      operationId: 'post_documents_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '415': { description: 'Image Recognition Error' },
      },
      summary: 'Upload a new doc to the inbox',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator(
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
    describeRoute({
      description:
        'Copy documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted, no duplicates\nwill be created\n\n\n**Permission required:** review',
      operationId: 'patch_document_copy_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Copy documents to another inbox',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/documents/:inbox_id/move_inbox',
    describeRoute({
      description:
        'Move documents in the provided list to another inbox.\n\nIf the destination inbox is the same as the original inbox, the request will be aborted.\n\n\n**Permission required:** review',
      operationId: 'patch_document_move_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Move documents to another inbox',
      tags: ['documents'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ inbox_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(DocumentIdsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
