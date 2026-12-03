import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PipelineStagePatchInputSchema,
  PipelinePatchInputSchema,
  PipelineStageInputSchema,
  PipelineInputSchema,
  PipelineReplaceInputSchema,
  PipelineStageReplaceInputSchema,
} from '../components'

export const crmHandler = new Hono()
  .get(
    '/crm/pipelines/2026-09/:objectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validateDealStageUsagesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineReplaceInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validateDealStageUsagesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validateDealStageUsagesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
          validateReferencesBeforeDelete: Schema.String.check(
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelinePatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/audit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineStageInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineStageReplaceInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PipelineStagePatchInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/crm/pipelines/2026-09/:objectType/:pipelineId/stages/:stageId/audit',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectType: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.check(Schema.isPattern(/.+/)).annotate({
            jsonSchemaExamples: [null],
          }),
          stageId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
