import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const workersHandler = new Hono()
  .get(
    '/workers/custom_tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          show_workspace_restriction: Schema.optionalKey(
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
  .get('/workers/get_default_tags', (c) => { throw new Error('Not implemented') })
  .get('/workers/is_default_tags_per_workspace', (c) => { throw new Error('Not implemented') })
  .get('/workers/dev_workspace_isolation', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/list',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
          per_page: Schema.optionalKey(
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
          ping_since: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/exists_workers_with_tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tags: Schema.String, workspace: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/workers/runnable_stats',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_secs: Schema.optionalKey(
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
          worker_group: Schema.optionalKey(Schema.String),
          workspace: Schema.optionalKey(Schema.String),
          order_by: Schema.optionalKey(Schema.Literals(['total_duration', 'max_memory', 'cpu'])),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workers/queue_metrics_series',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window_secs: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/workers/queue_status', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/queue_running_counts', (c) => { throw new Error('Not implemented') })
  .get('/workers/workspace_fairness_events', (c) => { throw new Error('Not implemented') })
