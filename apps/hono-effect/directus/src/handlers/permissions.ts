import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const permissionsHandler = new Hono()
  .get(
    '/permissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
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
          groupBy: Schema.optionalKey(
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
          export: Schema.optionalKey(Schema.Literals(['csv', 'csv_utf8', 'json', 'xml', 'yaml'])),
          backlink: Schema.String.check(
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
          meta: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Array(Schema.Literals(['total_count', 'filter_count']))),
              ),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permissions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.String.annotate({
              description: 'What collection this permission applies to.',
              jsonSchemaExamples: ['customers'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'full']).annotate({
              description: 'If the user can post comments.',
            }),
          ),
          create: Schema.optionalKey(
            Schema.Literals(['none', 'full']).annotate({
              description: 'If the user can create items.',
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'always']).annotate({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            }),
          ),
          read: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can read items.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Unique identifier of the role this permission applies to.',
              jsonSchemaExamples: [3],
            }),
          ),
          read_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies read access for specific fields.',
              jsonSchemaExamples: [['featured_image']],
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          write_field_blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Explicitly denies write access for specific fields.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/permissions', (c) => { throw new Error('Not implemented') })
  .patch(
    '/permissions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
          search: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(-1)),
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
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keys: Schema.optionalKey(Schema.Array(Schema.String)),
          data: Schema.optionalKey(
            Schema.Struct({
              collection: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'What collection this permission applies to.',
                  jsonSchemaExamples: ['customers'],
                }),
              ),
              comment: Schema.optionalKey(
                Schema.Literals(['none', 'create', 'update', 'full']).annotate({
                  description: 'If the user can post comments.',
                }),
              ),
              create: Schema.optionalKey(
                Schema.Literals(['none', 'full']).annotate({
                  description: 'If the user can create items.',
                }),
              ),
              delete: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can update items.',
                }),
              ),
              explain: Schema.optionalKey(
                Schema.Literals(['none', 'create', 'update', 'always']).annotate({
                  description:
                    'If the user is required to leave a comment explaining what was changed.',
                }),
              ),
              read: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can read items.',
                }),
              ),
              role: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Unique identifier of the role this permission applies to.',
                  jsonSchemaExamples: [3],
                }),
              ),
              read_field_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Explicitly denies read access for specific fields.',
                  jsonSchemaExamples: [['featured_image']],
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({ description: 'What status this permission applies to.' }),
              ),
              status_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Explicitly denies specific statuses to be used.',
                }),
              ),
              update: Schema.optionalKey(
                Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
                  description: 'If the user can update items.',
                }),
              ),
              write_field_blacklist: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description: 'Explicitly denies write access for specific fields.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/permissions/me', (c) => { throw new Error('Not implemented') })
  .get(
    '/permissions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
  .delete(
    '/permissions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/permissions/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fields: Schema.optionalKey(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          collection: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'What collection this permission applies to.',
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update']).annotate({
              description: 'If the user can post comments. `full`.',
            }),
          ),
          create: Schema.optionalKey(
            Schema.Literals(['none', 'full']).annotate({
              description: 'If the user can create items.',
            }),
          ),
          delete: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          explain: Schema.optionalKey(
            Schema.Literals(['none', 'create', 'update', 'always']).annotate({
              description:
                'If the user is required to leave a comment explaining what was changed.',
            }),
          ),
          read: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can read items.',
            }),
          ),
          read_field_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies read access for specific fields.',
            }),
          ),
          role: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Unique identifier of the role this permission applies to.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Struct({}).annotate({ description: 'What status this permission applies to.' }),
          ),
          status_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies specific statuses to be used.',
            }),
          ),
          update: Schema.optionalKey(
            Schema.Literals(['none', 'mine', 'role', 'full']).annotate({
              description: 'If the user can update items.',
            }),
          ),
          write_field_blacklist: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Explicitly denies write access for specific fields.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
