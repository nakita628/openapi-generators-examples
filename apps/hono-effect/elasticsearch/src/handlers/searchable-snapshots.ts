import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  TypesNodeIdSchema,
  TypesExpandWildcardSchema,
  SearchableSnapshotsTypesStatsLevelSchema,
} from '../components'

export const searchableSnapshotsHandler = new Hono()
  .get('/_searchable_snapshots/cache/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/_searchable_snapshots/:node_id/cache/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          node_id: Schema.Union([
            TypesNodeIdSchema,
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(TypesNodeIdSchema)),
            ),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_searchable_snapshots/cache/clear',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          allow_no_indices: Schema.optionalKey(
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
          ignore_unavailable: Schema.optionalKey(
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
  .get(
    '/_searchable_snapshots/stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: SearchableSnapshotsTypesStatsLevelSchema.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('indices')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
