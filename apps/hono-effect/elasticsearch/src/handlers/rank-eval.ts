import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesExpandWildcardSchema,
  TypesSearchTypeSchema,
  GlobalRankEvalRankEvalRequestItemSchema,
  GlobalRankEvalRankEvalMetricSchema,
  GlobalRankEvalRankEvalTemplateSchema,
} from '../components'

export const rankEvalHandler = new Hono()
  .get(
    '/_rank_eval',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.String.check(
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
          expand_wildcards: Schema.Union([
            TypesExpandWildcardSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesExpandWildcardSchema)),
            ),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          ignore_unavailable: Schema.String.check(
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
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requests: Schema.Array(GlobalRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(
            GlobalRankEvalRankEvalMetricSchema.annotate({
              description: 'Definition of the evaluation metric to calculate.',
            }),
          ),
          templates: Schema.optionalKey(
            Schema.Array(GlobalRankEvalRankEvalTemplateSchema).annotate({
              description:
                "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_rank_eval',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allow_no_indices: Schema.String.check(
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
          expand_wildcards: Schema.Union([
            TypesExpandWildcardSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesExpandWildcardSchema)),
            ),
          ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
          ignore_unavailable: Schema.String.check(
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
          search_type: Schema.optionalKey(TypesSearchTypeSchema),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          requests: Schema.Array(GlobalRankEvalRankEvalRequestItemSchema).annotate({
            description: 'A set of typical search requests, together with their provided ratings.',
          }),
          metric: Schema.optionalKey(
            GlobalRankEvalRankEvalMetricSchema.annotate({
              description: 'Definition of the evaluation metric to calculate.',
            }),
          ),
          templates: Schema.optionalKey(
            Schema.Array(GlobalRankEvalRankEvalTemplateSchema).annotate({
              description:
                "Query templates that the rated requests can refer to by their `template_id`.\nThis way, queries that differ only in their parameters don't have to be repeated in `requests`.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
