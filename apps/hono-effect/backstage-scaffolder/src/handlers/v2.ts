import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { JsonObjectSchema, ScaffolderScaffoldOptionsSchema } from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/templates/:namespace/:kind/:name/parameter-schema',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ namespace: Schema.String, kind: Schema.String, name: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/actions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/tasks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          createdBy: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          offset: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks',
    sValidator('json', Schema.toStandardSchemaV1(ScaffolderScaffoldOptionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/cancel',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/tasks/:taskId/retry',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/tasks/:taskId/events',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ taskId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          after: Schema.optionalKey(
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
  .post(
    '/v2/dry-run',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          template: Schema.Struct({}),
          values: JsonObjectSchema,
          secrets: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          directoryContents: Schema.Array(
            Schema.Struct({
              path: Schema.optionalKey(Schema.String),
              base64Content: Schema.optionalKey(Schema.String),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/autocomplete/:provider/:resource',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ provider: Schema.String, resource: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          context: Schema.Record(Schema.String, Schema.String),
          token: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/templating-extensions', (c) => { throw new Error('Not implemented') })
