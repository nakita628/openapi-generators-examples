import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const pipelineHandler = new Hono()
  .get(
    '/pipeline',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'org-slug': Schema.optionalKey(Schema.String),
          'page-token': Schema.optionalKey(Schema.String),
          mine: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/pipeline/continue',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'continuation-key': Schema.String.annotate({
            description: 'A pipeline continuation key.',
          }),
          configuration: Schema.String.annotate({
            description: 'A configuration string for the pipeline.',
          }),
          parameters: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String, Schema.Boolean]),
            ).annotate({
              description:
                'An object containing pipeline parameters and their values. Pipeline parameters have the following size limits: 100 max entries, 128 maximum key length, 512 maximum value length.',
              jsonSchemaExamples: [{ deploy_prod: true }],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline-id/workflow',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'pipeline-id': Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ 'page-token': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/pipeline/:pipeline_id/values',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ pipeline_id: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
