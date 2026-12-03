import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const behaviorsHandler = new Hono()
  .get(
    '/behaviors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
          behavior: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
            }),
          ),
          behavior: Schema.String.annotate({
            description: 'Behavior type.',
            jsonSchemaExamples: ['webhook'],
          }),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description for this behavior.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for this behavior.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          path: Schema.String.annotate({ description: 'Folder behaviors path.' }),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
              jsonSchemaExamples: ['{"method": "GET"}'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/folders/:path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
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
              .check(Schema.isInt32()),
          ),
          sort_by: Schema.optionalKey(Schema.Struct({})),
          filter: Schema.optionalKey(Schema.Struct({})),
          filter_gt: Schema.optionalKey(Schema.Struct({})),
          filter_gteq: Schema.optionalKey(Schema.Struct({})),
          filter_like: Schema.optionalKey(Schema.Struct({})),
          filter_lt: Schema.optionalKey(Schema.Struct({})),
          filter_lteq: Schema.optionalKey(Schema.Struct({})),
          recursive: Schema.optionalKey(Schema.String),
          behavior: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/behaviors/webhook/test',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action: Schema.optionalKey(
            Schema.String.annotate({
              description: 'action for test body',
              jsonSchemaExamples: ['test'],
            }),
          ),
          body: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Additional body parameters.',
              jsonSchemaExamples: [{ 'test-param': 'testvalue' }],
            }),
          ),
          encoding: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP encoding method.  Can be JSON, XML, or RAW (form data).',
              jsonSchemaExamples: ['RAW'],
            }),
          ),
          headers: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Additional request headers.',
              jsonSchemaExamples: [{ 'x-test-header': 'testvalue' }],
            }),
          ),
          method: Schema.optionalKey(
            Schema.String.annotate({
              description: 'HTTP method(GET or POST).',
              jsonSchemaExamples: ['GET'],
            }),
          ),
          url: Schema.String.annotate({
            description: 'URL for testing the webhook.',
            jsonSchemaExamples: ['https://www.site.com/...'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/behaviors/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/behaviors/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/behaviors/:id',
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
            .check(Schema.isInt32()),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          attachment_delete: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ description: 'If true, will delete the file stored in attachment' }),
          ),
          attachment_file: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description:
                'Certain behaviors may require a file, for instance, the "watermark" behavior requires a watermark image',
            }),
          ),
          behavior: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Behavior type.',
              jsonSchemaExamples: ['webhook'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Description for this behavior.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for this behavior.',
              jsonSchemaExamples: ['example'],
            }),
          ),
          path: Schema.optionalKey(
            Schema.String.annotate({ description: 'Folder behaviors path.' }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The value of the folder behavior.  Can be a integer, array, or hash depending on the type of folder behavior. See The Behavior Types section for example values for each type of behavior.',
              jsonSchemaExamples: ['{"method": "GET"}'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
