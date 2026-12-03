import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const configsHandler = new Hono()
  .get('/configs/list_worker_groups', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/get/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/update/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Unknown)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/configs/update/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/configs/list_autoscaling_events/:worker_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/configs/autoscaling_diagnostics/:worker_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include_decisions: Schema.optionalKey(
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
    '/configs/autoscaling_recording/:worker_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ record: Schema.Boolean }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/configs/test_autoscaling/:worker_group',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ worker_group: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          desired_workers: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          integration: Schema.Struct({
            type: Schema.Literals(['script', 'kubernetes', 'dryrun']),
            path: Schema.optionalKey(Schema.String),
            tag: Schema.optionalKey(Schema.String),
          }).annotate({
            description: "The integration to run, as in the worker group's autoscaling config",
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/configs/native_kubernetes_autoscaling_healthcheck', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_available_python_versions', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_workspace_dependencies', (c) => { throw new Error('Not implemented') })
  .get('/configs/list_all_dedicated_with_deps', (c) => { throw new Error('Not implemented') })
