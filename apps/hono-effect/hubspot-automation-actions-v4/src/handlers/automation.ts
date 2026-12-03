import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
          archived: Schema.String.check(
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicActionDefinitionEggSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          archived: Schema.String.check(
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
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PublicActionDefinitionPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          functionType: Schema.Literals([
            'POST_ACTION_EXECUTION',
            'POST_FETCH_OPTIONS',
            'PRE_ACTION_EXECUTION',
            'PRE_FETCH_OPTIONS',
          ]).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(PublicActionDefinitionRequiresObjectRequestSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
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
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            .annotate({ jsonSchemaExamples: [null] }),
          definitionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          revisionId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    sValidator('json', Schema.toStandardSchemaV1(BatchInputCallbackCompletionBatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ callbackId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CallbackCompletionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
