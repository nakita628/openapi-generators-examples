import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const runsHandler = new Hono()
  .get(
    '/runs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_params: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON-encoded workflow parameters (see RunRequest for details)',
            }),
          ),
          workflow_type: Schema.String.annotate({
            description:
              'Workflow descriptor type, must be "CWL" or "WDL" currently (or another alternative supported by this WES instance)',
          }),
          workflow_type_version: Schema.String.annotate({
            description:
              'The workflow descriptor type version, must be one supported by this WES instance',
          }),
          tags: Schema.optionalKey(
            Schema.String.annotate({
              description: 'JSON-encoded object containing key-value tags for the workflow run',
            }),
          ),
          workflow_engine: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The workflow engine, must be one supported by this WES instance. Required if workflow_engine_version is provided.',
            }),
          ),
          workflow_engine_version: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The workflow engine version, must be one supported by this WES instance.',
            }),
          ),
          workflow_engine_parameters: Schema.optionalKey(
            Schema.String.annotate({ description: 'JSON-encoded engine-specific parameters' }),
          ),
          workflow_url: Schema.String.annotate({
            description:
              'The workflow document. When workflow_attachment is used to attach files, the workflow_url may be a relative path to one of the attachments.',
          }),
          workflow_attachment: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.instanceOf(File))),
            ).annotate({
              description:
                'Files to be staged for workflow execution. You set the filename/path using the Content-Disposition header in the multipart form submission. The files are staged to a temporary directory and can be referenced by relative path in the workflow_url.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/status',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page_size: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          ),
          page_token: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/runs/:run_id/tasks/:task_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String, task_id: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/runs/:run_id/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ run_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
